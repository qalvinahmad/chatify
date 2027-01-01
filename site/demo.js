// Two screens, one conversation. Everything stays in this page.
const chats = [...document.querySelectorAll('.chat')];
const names = { laras: 'Laras', nadia: 'Nadia' };
const status = document.getElementById('status');

function send(from, text, animate = true) {
  for (const chat of chats) {
    const item = document.createElement('li');
    const mine = chat.dataset.me === from;
    item.textContent = text;
    item.className = (mine ? 'mine' : '') + (animate ? ' new' : '');
    const who = document.createElement('span');
    who.className = 'sr';
    who.textContent = names[from] + ': ';
    item.prepend(who);
    const log = chat.querySelector('.log');
    log.append(item);
    log.scrollTop = log.scrollHeight;
  }
}

send('nadia', 'Hey! Are we still on for coffee tomorrow?', false);
send('laras', 'Yes! 10am at the usual place?', false);
send('nadia', "Perfect. I'll bring the sketches for the poster ☕", false);

let touched = false;
for (const chat of chats) {
  const input = chat.querySelector('input');
  input.addEventListener('input', () => { touched = true; });
  chat.querySelector('form').addEventListener('submit', (event) => {
    event.preventDefault();
    const text = input.value.trim();
    input.focus();
    if (!text) return;
    touched = true;
    input.value = '';
    send(chat.dataset.me, text);
    const other = chat.dataset.me === 'laras' ? 'nadia' : 'laras';
    status.textContent = `${names[other]} received: ${text}`;
  });
}

// One message arrives after the page opens, unless the visitor is already typing.
setTimeout(() => { if (!touched) send('laras', "Great, can't wait to see them"); }, 1200);

// The video plays by itself, so it can always be stopped.
const video = document.querySelector('.film video');
const toggle = document.getElementById('toggle');
const label = () => { toggle.textContent = video.paused ? 'Play video' : 'Pause video'; };
video.addEventListener('play', label);
video.addEventListener('pause', label);
toggle.addEventListener('click', () => { video.paused ? video.play() : video.pause(); });
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  video.removeAttribute('autoplay');
  video.pause();
}
label();
