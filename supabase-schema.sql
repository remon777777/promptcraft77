-- ==========================================
-- PromptCraft — Supabase Database Schema
-- شغّل هذا الكود في Supabase SQL Editor
-- ==========================================

-- جدول الأوامر
create table prompts (
  id          uuid default gen_random_uuid() primary key,
  title       text not null,
  description text,
  category    text not null,
  tool        text not null check (tool in ('Claude','ChatGPT','Gemini','Midjourney')),
  prompt_text text not null,
  result_preview text,
  views       integer default 0,
  likes       integer default 0,
  featured    boolean default false,
  created_at  timestamptz default now()
);

-- جدول مقالات المدونة
create table blog_posts (
  id         uuid default gen_random_uuid() primary key,
  title      text not null,
  slug       text unique not null,
  excerpt    text,
  content    text,
  read_time  integer default 5,
  created_at timestamptz default now()
);

-- السماح بالقراءة للجميع (RLS)
alter table prompts   enable row level security;
alter table blog_posts enable row level security;

create policy "قراءة عامة للأوامر"    on prompts    for select using (true);
create policy "قراءة عامة للمدونة"    on blog_posts  for select using (true);

-- إضافة بيانات تجريبية
insert into prompts (title, description, category, tool, prompt_text, result_preview, views, likes, featured)
values
  ('كاتب القصص القصيرة', 'يحول فكرة بسيطة إلى قصة قصيرة مكتملة', 'كتابة إبداعية', 'Claude',
   'اكتب قصة قصيرة عن [الموضوع] لا تتجاوز 500 كلمة، مع بداية جذابة وشخصية رئيسية تواجه [التحدي].',
   'في ليلة باردة من ليالي كانون، وجد أحمد نفسه أمام باب بيته القديم...', 124, 38, true),

  ('محلل البيانات الخبير', 'يحلل البيانات ويستخرج التوصيات', 'تحليل البيانات', 'ChatGPT',
   'أنت محلل بيانات خبير. حلّل البيانات التالية واستخرج الأنماط والمخاطر والتوصيات: [البيانات]',
   'بناءً على البيانات: نمو ٢٣٪ في Q3، انخفاض في منتج X. أوصي بإعادة التسعير...', 97, 29, false);
