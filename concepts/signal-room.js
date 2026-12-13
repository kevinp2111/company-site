const instrument = document.querySelector('.signal-hero');
const rotorControl = instrument.querySelector('.rotor-control');
const picker = instrument.querySelector('.channel-picker');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const channels = {
  sales: {
    source: 'New prospect',
    result: 'Agent drafts the introduction. Sales rep approves the message.',
    trace: 'M2 36h8l9-8h7l10-9h10l8-7h7'
  },
  support: {
    source: 'Support request',
    result: 'Agent collects the case history. Support owner takes over.',
    trace: 'M2 36h11l6-15h14l7 7h6l8-16h7'
  },
  dispatch: {
    source: 'Service request',
    result: 'Agent matches crew skills. Dispatcher confirms the time.',
    trace: 'M2 36h12l9-11h10l10-13h18'
  }
};
let paused = reducedMotion.matches;
let onScreen = false;

function syncInstrument() {
  const running = !paused && onScreen && !document.hidden;
  instrument.dataset.motion = running ? 'running' : 'paused';
  rotorControl.dataset.state = paused ? 'paused' : 'running';
  rotorControl.querySelector('span').textContent = paused ? 'Play rotation' : 'Pause rotation';
}
rotorControl.hidden = false;
picker.hidden = false;
rotorControl.addEventListener('click', () => {
  paused = !paused;
  syncInstrument();
});
reducedMotion.addEventListener('change', () => {
  paused = reducedMotion.matches;
  syncInstrument();
});
document.addEventListener('visibilitychange', syncInstrument);
new IntersectionObserver(([entry]) => {
  onScreen = entry.isIntersecting;
  syncInstrument();
}).observe(instrument.querySelector('.orbital-map'));

picker.addEventListener('change', event => {
  const key = event.target.value;
  const channel = channels[key];
  instrument.dataset.channel = key;
  instrument.querySelector('.record-source').textContent = channel.source;
  instrument.querySelector('.record-result').textContent = channel.result;
  instrument.querySelector('.record-stroke').setAttribute('d', channel.trace);
  const service = document.querySelector('.brief-form select[name="service"]');
  if (service) service.value = key;
});
syncInstrument();

for (const port of instrument.querySelectorAll('.signal-port')) {
  const key = Object.keys(channels).find(channel => port.classList.contains('port-' + channel));
  const radio = picker.querySelector('[value="' + key + '"]');
  const label = port.querySelector('.port-label');
  label.setAttribute('role', 'button');
  label.setAttribute('tabindex', '0');
  label.setAttribute('aria-label', 'Inspect ' + key + ' channel');
  const syncSelected = () => label.setAttribute('aria-pressed', String(radio.checked));
  syncSelected();
  picker.addEventListener('change', syncSelected);
  port.addEventListener('click', () => {
    if (!radio.checked) {
      radio.checked = true;
      radio.dispatchEvent(new Event('change', {bubbles:true}));
    }
  });
  label.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      port.dispatchEvent(new MouseEvent('click', {bubbles:true}));
    }
  });
}
