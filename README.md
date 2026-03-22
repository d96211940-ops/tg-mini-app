# Telegram Mini App (минимальный шаблон)

## Запуск локально

```bash
npm start
```

Приложение будет доступно на `http://localhost:8080`.

## Как подключить к Telegram

1. Создай бота через `@BotFather`.
2. Открой настройки Mini App у бота (`/newapp` или `/mybots` → Bot Settings → Menu Button).
3. Укажи URL, где развернуто это приложение по **HTTPS**.
4. Открой бота и запусти Mini App через кнопку меню.

## Что демонстрирует этот шаблон

- Инициализацию `Telegram.WebApp`;
- Чтение данных пользователя из `initDataUnsafe`;
- Отправку данных в бота через `sendData`;
- Запись событий в Supabase.

## Подключение Supabase

1. В Supabase создай таблицу `miniapp_events` (SQL Editor):

```sql
create table if not exists public.miniapp_events (
 id bigint generated always as identity primary key,
 event_type text not null,
 telegram_user_id bigint,
 source text,
 created_at timestamptz not null default now()
);
```

2. Разреши insert для `anon` (RLS policy), если RLS включён:

```sql
alter table public.miniapp_events enable row level security;

create policy "Allow anon insert miniapp_events"
on public.miniapp_events
for insert
to anon
with check (true);
```

3. Открой `app.js` и вставь свои значения:

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

`anon key` можно использовать во фронтенде. Никогда не вставляй `service_role` ключ в клиентский код.

> Для локальной проверки внутри Telegram используй туннель (например, ngrok), чтобы получить HTTPS URL.

