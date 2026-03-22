const tg = window.Telegram?.WebApp;

const statusEl = document.getElementById('status');
const dbStatusEl = document.getElementById('dbStatus');
const userDataEl = document.getElementById('userData');
const sendBtn = document.getElementById('sendBtn');

// ВАЖНО: вставь свои значения из Supabase Project Settings -> API
const SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

const supabase =
 window.supabase &&
 SUPABASE_URL !== 'https://YOUR_PROJECT_ID.supabase.co' &&
 SUPABASE_ANON_KEY !== 'YOUR_SUPABASE_ANON_KEY'
 ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
 : null;

function setDbStatus(text) {
 dbStatusEl.textContent = `База данных: ${text}`;
}

async function saveEvent(eventType, userId) {
 if (!supabase) {
 setDbStatus('не настроена (укажи SUPABASE_URL и SUPABASE_ANON_KEY в app.js)');
 return;
 }

 const { error } = await supabase.from('miniapp_events').insert({
 event_type: eventType,
 telegram_user_id: userId,
 source: 'telegram-mini-app',
 created_at: new Date().toISOString(),
 });

 if (error) {
 setDbStatus(`ошибка записи: ${error.message}`);
 return;
 }

 setDbStatus('событие сохранено');
}

if (!tg) {
 statusEl.textContent = 'Откройте приложение внутри Telegram.';
} else {
 tg.ready();
 tg.expand();

 statusEl.textContent = `Готово. Тема: ${tg.colorScheme}`;
 setDbStatus('готова к записи');

 const user = tg.initDataUnsafe?.user;
 userDataEl.textContent = user
 ? JSON.stringify(user, null,2)
 : 'Данные пользователя недоступны (открыто вне Telegram).';

 if (tg.MainButton) {
 tg.MainButton.setText('Отправить через MainButton');
 tg.MainButton.show();

 tg.MainButton.onClick(async () => {
 const payload = {
 type: 'main_button_click',
 time: Date.now(),
 from: user?.id ?? null,
 };
 tg.sendData(JSON.stringify(payload));
 await saveEvent('main_button_click', user?.id ?? null);
 });
 }
}

sendBtn.addEventListener('click', async () => {
 if (!tg) {
 alert('Это работает только в Telegram Mini App');
 return;
 }

 const userId = tg.initDataUnsafe?.user?.id ?? null;

 const payload = {
 type: 'button_click',
 time: Date.now(),
 from: userId,
 };

 tg.sendData(JSON.stringify(payload));
 await saveEvent('button_click', userId);
});

