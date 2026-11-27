# PROJECT HYZEN LAHORE — Supabase setup

The new Supabase project is `PROJECT HYZEN LAHORE` in the Mumbai (`ap-south-1`) region.

## Vercel environment variables

Add these variables to the Vercel project for Preview and Production:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://wjmbkduafjgxycwkthtt.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<copy the browser-safe anon key from Supabase Project Settings>
```

Never add the Supabase service-role key to browser variables or commit it to Git.

## Admin bootstrap

1. Enable Email/Password in Supabase Authentication.
2. Create the first admin user in Authentication.
3. Insert a matching row in `public.admin_profiles` using that auth user UUID and role `super_admin`.
4. Add Vercel variables and redeploy.

The schema is already migrated, has seeded gender-specific hostel packages, a PKR 1,000 transport advance default, finance summary views, numeric money fields, idempotency keys, and Row Level Security policies.
