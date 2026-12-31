grant insert on contact_messages to anon;
create policy public_send on contact_messages for insert to anon, authenticated with check (true);
