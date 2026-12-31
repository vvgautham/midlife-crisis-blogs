# Setup
1. supabase.com: new project. Run supabase/migrations/001_init.sql in the SQL Editor.
2. Authentication: turn off new sign-ups, add yourself as a user, then run:
   insert into admins select id from auth.users where email = 'you@example.com';
3. Upload this folder's contents to a GitHub repository.
4. vercel.com: import the repository. Add the two variables from .env.example (project URL and publishable key). Deploy.
5. Write at /admin.

To run on your computer: copy .env.example to .env.local, fill it in, then `npm install` and `npm run dev`.
