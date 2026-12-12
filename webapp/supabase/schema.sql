-- قاعدة بيانات ويب اب جنبي (Supabase / Postgres)
-- يتشغّل مرة واحدة من Supabase: SQL Editor ← New query ← الصق الملف ← Run

-- ============ الأنواع ============
create type user_role as enum ('customer', 'owner', 'rep', 'admin');
create type request_status as enum ('new', 'accepted', 'rejected', 'done', 'cancelled');

-- ============ المناطق والخدمات ============
create table areas (
  id serial primary key,
  gov text not null,
  markaz text not null,
  active boolean not null default false,
  unique (gov, markaz)
);
insert into areas (gov, markaz, active) values ('البحيرة', 'حوش عيسى', true);

create table services (
  slug text primary key,
  name text not null,
  sort int not null default 0
);
insert into services (slug, name, sort) values
  ('plumber', 'سباك', 1), ('electrician', 'كهربائي', 2), ('mechanic', 'ميكانيكي', 3),
  ('car-electrician', 'كهربائي عربيات', 4), ('body-shop', 'سمكري ودوكو', 5), ('appliances', 'صيانة أجهزة', 6),
  ('barber', 'حلاق', 7), ('restaurants', 'مطاعم', 8), ('bakeries', 'مخابز', 9),
  ('butcher', 'جزار', 10), ('delivery', 'توصيل', 11);

-- ============ المستخدمين ============
-- كل مستخدم بيدخل برقم موبايل وكود (Supabase Auth). الصف ده بيتعمل لوحده أول ما يسجّل.
create table profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  phone text unique,
  name text,
  role user_role not null default 'customer',
  area_id int references areas (id),
  created_at timestamptz not null default now()
);

create function handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, phone) values (new.id, new.phone);
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function handle_new_user();

-- دالة مساعدة: دور المستخدم الحالي
create function my_role() returns user_role
language sql stable security definer set search_path = public as $$
  select role from profiles where id = auth.uid()
$$;

-- ============ المحلات ============
-- verified = المندوب زار المحل. owner_id بيتملى لما صاحب المحل يستلم حسابه.
create table shops (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references profiles (id) on delete set null,
  service text not null references services (slug),
  area_id int not null references areas (id),
  name text not null,
  trade text,
  phone text,
  addr text,
  verified boolean not null default false,
  verified_by uuid references profiles (id),
  verified_at timestamptz,
  is_open boolean not null default true,
  rating_avg numeric(2,1) not null default 0,
  rating_count int not null default 0,
  created_at timestamptz not null default now()
);
create index shops_area_service on shops (area_id, service);

-- ============ الطلبات ============
create table requests (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references profiles (id) on delete cascade,
  shop_id uuid not null references shops (id) on delete cascade,
  details text not null check (char_length(details) between 3 and 1000),
  address text,
  status request_status not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index requests_shop on requests (shop_id, status);
create index requests_customer on requests (customer_id);

-- ============ التقييمات ============
-- تقييم واحد لكل طلب، ومينفعش غير بعد ما الطلب يخلص (done)، ومن الزبون اللي طلب بس.
create table reviews (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null unique references requests (id) on delete cascade,
  shop_id uuid not null references shops (id) on delete cascade,
  customer_id uuid not null references profiles (id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  comment text check (char_length(comment) <= 500),
  created_at timestamptz not null default now()
);

-- تحديث متوسط التقييم في المحل
create function refresh_shop_rating() returns trigger
language plpgsql security definer set search_path = public as $$
declare sid uuid := coalesce(new.shop_id, old.shop_id);
begin
  update shops set
    rating_avg = coalesce((select round(avg(rating)::numeric, 1) from reviews where shop_id = sid), 0),
    rating_count = (select count(*) from reviews where shop_id = sid)
  where id = sid;
  return null;
end $$;

create trigger reviews_rating after insert or update or delete on reviews
  for each row execute function refresh_shop_rating();

-- ============ الصلاحيات (Row Level Security) ============
alter table areas enable row level security;
alter table services enable row level security;
alter table profiles enable row level security;
alter table shops enable row level security;
alter table requests enable row level security;
alter table reviews enable row level security;

-- أي حد يشوف المناطق والخدمات والمحلات والتقييمات
create policy "public read areas" on areas for select using (true);
create policy "public read services" on services for select using (true);
create policy "public read shops" on shops for select using (true);
create policy "public read reviews" on reviews for select using (true);

-- المستخدم يشوف ويعدّل بياناته بس (ومايقدرش يغيّر دوره)
create policy "own profile read" on profiles for select using (id = auth.uid() or my_role() in ('rep', 'admin'));
create policy "own profile update" on profiles for update using (id = auth.uid())
  with check (id = auth.uid() and role = my_role());
create policy "admin manage profiles" on profiles for update using (my_role() = 'admin');

-- المحلات: المندوب والأدمن يضيفوا ويوثّقوا، وصاحب المحل يعدّل بيانات محله
create policy "rep add shops" on shops for insert with check (my_role() in ('rep', 'admin'));
create policy "rep edit shops" on shops for update using (my_role() in ('rep', 'admin'));
create policy "owner edit own shop" on shops for update using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

-- صاحب المحل مايقدرش يوثّق نفسه أو يلعب في التقييم
create function guard_shop_owner_update() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  -- pg_trigger_depth() > 1 = التحديث جاي من دالة تحديث التقييم، فنسيبه
  if pg_trigger_depth() < 2 and my_role() not in ('rep', 'admin') then
    new.verified := old.verified;
    new.verified_by := old.verified_by;
    new.verified_at := old.verified_at;
    new.owner_id := old.owner_id;
    new.rating_avg := old.rating_avg;
    new.rating_count := old.rating_count;
  end if;
  return new;
end $$;
create trigger shops_guard before update on shops for each row execute function guard_shop_owner_update();

-- الطلبات: الزبون يبعت ويشوف طلباته، وصاحب المحل يشوف طلبات محله ويغيّر حالتها
create policy "customer create request" on requests for insert
  with check (customer_id = auth.uid() and exists (select 1 from shops s where s.id = shop_id and s.is_open));
create policy "customer read own requests" on requests for select using (customer_id = auth.uid());
create policy "owner read shop requests" on requests for select
  using (exists (select 1 from shops s where s.id = shop_id and s.owner_id = auth.uid()));
create policy "admin read requests" on requests for select using (my_role() in ('rep', 'admin'));
create policy "owner update shop requests" on requests for update
  using (exists (select 1 from shops s where s.id = shop_id and s.owner_id = auth.uid()));
create policy "customer cancel own request" on requests for update using (customer_id = auth.uid());

-- مين يغيّر الحالة لإيه
create function guard_request_update() returns trigger
language plpgsql security definer set search_path = public as $$
declare is_owner boolean := exists (select 1 from shops s where s.id = new.shop_id and s.owner_id = auth.uid());
begin
  new.customer_id := old.customer_id;
  new.shop_id := old.shop_id;
  if is_owner then
    new.details := old.details;
    new.address := old.address;
    if not ((old.status = 'new' and new.status in ('accepted', 'rejected'))
         or (old.status = 'accepted' and new.status = 'done')
         or new.status = old.status) then
      raise exception 'تغيير حالة غير مسموح';
    end if;
  elsif old.customer_id = auth.uid() then
    if not (old.status in ('new', 'accepted') and new.status = 'cancelled') then
      raise exception 'تقدر تلغي الطلب بس';
    end if;
  end if;
  new.updated_at := now();
  return new;
end $$;
create trigger requests_guard before update on requests for each row execute function guard_request_update();

-- التقييم: من صاحب الطلب، بعد ما يخلص
create policy "customer review done request" on reviews for insert with check (
  customer_id = auth.uid()
  and exists (
    select 1 from requests r
    where r.id = request_id and r.customer_id = auth.uid() and r.status = 'done' and r.shop_id = reviews.shop_id
  )
);
