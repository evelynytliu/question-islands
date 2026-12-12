-- 問號群島：雲端存檔與遊玩紀錄
-- 在 kiddolens 用的那個 Supabase 專案（oyqsqtscblflfnutqayj）的 SQL Editor 執行一次即可。
-- 可以重複執行，不會清掉已經存在的資料。

-- 1. 每個帳號一份進度（整份遊戲狀態存成 JSON）
create table if not exists public.wenhao_saves (
  user_id    uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2. 每玩完一關記一筆
create table if not exists public.wenhao_plays (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  island     text not null,
  level_id   text not null,
  level_name text,
  age        text,
  lines      jsonb not null default '[]'::jsonb,
  stickers   jsonb not null default '[]'::jsonb,
  played_at  timestamptz not null default now()
);
-- 一個帳號底下有好幾個孩子：記下這一筆是哪個孩子玩的（遊戲裡孩子的 id）
alter table public.wenhao_plays add column if not exists kid text;
create index if not exists wenhao_plays_user_time on public.wenhao_plays (user_id, played_at desc);

-- 3. 只能讀寫自己的資料
alter table public.wenhao_saves enable row level security;
alter table public.wenhao_plays enable row level security;

drop policy if exists "wenhao_saves own select" on public.wenhao_saves;
drop policy if exists "wenhao_saves own insert" on public.wenhao_saves;
drop policy if exists "wenhao_saves own update" on public.wenhao_saves;
drop policy if exists "wenhao_saves own delete" on public.wenhao_saves;
create policy "wenhao_saves own select" on public.wenhao_saves for select to authenticated using ((select auth.uid()) = user_id);
create policy "wenhao_saves own insert" on public.wenhao_saves for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "wenhao_saves own update" on public.wenhao_saves for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "wenhao_saves own delete" on public.wenhao_saves for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "wenhao_plays own select" on public.wenhao_plays;
drop policy if exists "wenhao_plays own insert" on public.wenhao_plays;
drop policy if exists "wenhao_plays own delete" on public.wenhao_plays;
create policy "wenhao_plays own select" on public.wenhao_plays for select to authenticated using ((select auth.uid()) = user_id);
create policy "wenhao_plays own insert" on public.wenhao_plays for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "wenhao_plays own delete" on public.wenhao_plays for delete to authenticated using ((select auth.uid()) = user_id);

revoke all on public.wenhao_saves from anon;
revoke all on public.wenhao_plays from anon;
grant select, insert, update, delete on public.wenhao_saves to authenticated;
grant select, insert, delete on public.wenhao_plays to authenticated;
