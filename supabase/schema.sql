create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text,
  favorite_genres text[],
  created_at timestamptz default now()
);
create table if not exists public.watchlist (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  media_id int not null,
  media_type text check (media_type in ('movie','tv')) not null,
  title text not null,
  poster_path text,
  vote_average numeric,
  release_date text,
  watched boolean default false,
  personal_rating int check (personal_rating between 1 and 5),
  notes text,
  created_at timestamptz default now(),
  unique(user_id, media_id, media_type)
);
alter table public.profiles enable row level security;
alter table public.watchlist enable row level security;
create policy "own profile select" on public.profiles for select using (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id);
create policy "own profile insert" on public.profiles for insert with check (auth.uid() = id);
create policy "own watchlist select" on public.watchlist for select using (auth.uid() = user_id);
create policy "own watchlist insert" on public.watchlist for insert with check (auth.uid() = user_id);
create policy "own watchlist update" on public.watchlist for update using (auth.uid() = user_id);
create policy "own watchlist delete" on public.watchlist for delete using (auth.uid() = user_id);