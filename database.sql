-- Rode este script na aba "SQL Editor" do seu Supabase

create table meals (
  id text primary key,
  name text,
  description text,
  price text,
  image text,
  "isBestSeller" boolean default false
);

-- Isso permite que qualquer pessoa leia as marmitas
create policy "Meals are public"
  on meals for select
  using (true);

-- Já isso permite inserir ou deletar (em produção você deve restringir isso apenas para o Admin, mas para o teste local isso vai funcionar)
create policy "Anyone can insert"
  on meals for insert
  with check (true);

create policy "Anyone can update"
  on meals for update
  using (true);

create policy "Anyone can delete"
  on meals for delete
  using (true);

-- Ativa o RLS (Row Level Security)
alter table meals enable row level security;
