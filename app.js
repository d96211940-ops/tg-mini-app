const tg = window.Telegram?.WebApp;

const statusEl = document.getElementById('status');
const userDataEl = document.getElementById('userData');
const sendBtn = document.getElementById('sendBtn');

if (!tg) {
  statusEl.textContent = 'Откройте приложение внутри Telegram.';
} else {
  tg.ready();
  tg.expand();

  statusEl.textContent = `Готово. Тема: ${tg.colorScheme}`;

  const user = tg.initDataUnsafe?.user;
  userDataEl.textContent = user
    ? JSON.stringify(user, null, 2)
    : 'Данные пользователя недоступны (открыто вне Telegram).';

  if (tg.MainButton) {
    tg.MainButton.setText('Отправить через MainButton');
    tg.MainButton.show();

    tg.MainButton.onClick(() => {
      const payload = {
        type: 'main_button_click',
        time: Date.now(),
        from: user?.id ?? null,
      };
      tg.sendData(JSON.stringify(payload));
    });
  }
}

sendBtn.addEventListener('click', () => {
  if (!tg) {
    alert('Это работает только в Telegram Mini App');
    return;
  }

  const payload = {
    type: 'button_click',
    time: Date.now(),
    from: tg.initDataUnsafe?.user?.id ?? null,
  };

  tg.sendData(JSON.stringify(payload));
});
