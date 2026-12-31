create table admins (user_id uuid primary key references auth.users on delete cascade);

create function is_admin() returns boolean
language sql stable security definer set search_path = public
as $$ select exists (select 1 from admins where user_id = auth.uid()) $$;

create table categories (
  id uuid primary key default gen_random_uuid(),
  name text not null, slug text not null unique, position int not null default 0);

create table tags (
  id uuid primary key default gen_random_uuid(),
  name text not null, slug text not null unique);

create table media (
  id uuid primary key default gen_random_uuid(),
  path text not null, alt text not null default '', created_at timestamptz not null default now());

create table articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique, title text not null, subtitle text,
  body text not null default '',
  author text not null default 'The Midlife Crisis',
  cover_id uuid references media on delete set null,
  category_id uuid references categories on delete set null,
  status text not null default 'draft' check (status in ('draft','published')),
  published_at timestamptz,
  featured boolean not null default false,
  seo_title text, seo_description text,
  reading_minutes int generated always as (greatest(1, ceil(coalesce(
    array_length(regexp_split_to_array(trim(body), '\s+'), 1), 0) / 220.0))::int) stored,
  search tsvector generated always as (to_tsvector('english',
    title || ' ' || coalesce(subtitle, '') || ' ' || body)) stored,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (status = 'draft' or published_at is not null));
create index on articles using gin (search);
create index on articles (published_at desc);

create table article_tags (
  article_id uuid references articles on delete cascade,
  tag_id uuid references tags on delete cascade,
  primary key (article_id, tag_id));

create table playlists (
  id uuid primary key default gen_random_uuid(),
  name text not null, position int not null default 0);

create table audio_tracks (
  id uuid primary key default gen_random_uuid(),
  title text not null, description text, category text not null,
  path text not null, artwork_id uuid references media on delete set null,
  licence text not null,  -- where the right to use it comes from
  position int not null default 0);

create table playlist_tracks (
  playlist_id uuid references playlists on delete cascade,
  track_id uuid references audio_tracks on delete cascade,
  position int not null default 0,
  primary key (playlist_id, track_id));

create table observatory_items (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('question','discovery','thought_experiment','observation','fact')),
  title text not null, body text not null default '', source_url text,
  show_on date, visible boolean not null default true);

create table homepage_sections (
  key text primary key, position int not null, visible boolean not null default true,
  content jsonb not null default '{}');

create table site_settings (key text primary key, value jsonb not null);

create table contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(name) <= 100),
  email text not null check (length(email) <= 200),
  message text not null check (length(message) <= 5000),
  created_at timestamptz not null default now());

create function touch() returns trigger language plpgsql
as $$ begin new.updated_at = now(); return new; end $$;
create trigger articles_touch before update on articles for each row execute function touch();

-- Row-level security: admins can do everything
do $$ declare t text; begin
  foreach t in array array['admins','categories','tags','media','articles','article_tags',
    'playlists','audio_tracks','playlist_tracks','observatory_items','homepage_sections',
    'site_settings','contact_messages'] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy admin_all on %I for all to authenticated using (is_admin()) with check (is_admin())', t);
    execute format('grant select, insert, update, delete on %I to authenticated, service_role', t);
  end loop;
  foreach t in array array['categories','tags','media','playlists','audio_tracks',
    'playlist_tracks','homepage_sections','site_settings'] loop
    execute format('create policy public_read on %I for select using (true)', t);
    execute format('grant select on %I to anon', t);
  end loop;
end $$;

create policy public_read on articles for select
  using (status = 'published' and published_at <= now());
create policy public_read on article_tags for select
  using (exists (select 1 from articles a where a.id = article_id));
create policy public_read on observatory_items for select
  using (visible and (show_on is null or show_on <= current_date));
grant select on articles, article_tags, observatory_items to anon;

-- Storage
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('images', 'images', true, 5242880, array['image/jpeg','image/png','image/webp']),
  ('audio', 'audio', true, 15728640, array['audio/mpeg','audio/ogg']);
create policy admin_files on storage.objects for all to authenticated
  using (bucket_id in ('images','audio') and is_admin())
  with check (bucket_id in ('images','audio') and is_admin());

insert into categories (name, slug, position)
select name, slug, position from (values
  ('Philosophy','philosophy',1), ('Personal Essays','personal-essays',2),
  ('Technology and Artificial Intelligence','technology-ai',3), ('Psychology','psychology',4),
  ('Literature and Creative Writing','literature',5), ('Society and Politics','society-politics',6),
  ('Relationships and Human Behaviour','relationships',7),
  ('Science and Discoveries','science',8), ('Film, Cinema and Culture','film-culture',9)
) as v(name, slug, position);
