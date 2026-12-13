const folio = document.querySelector('.desk-folio');
const cover = folio.querySelector('summary');
const sheet = folio.querySelector('.tracing-sheet');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let foldAnimation;

cover.addEventListener('click', event => {
  if (!folio.open || motionPreference.matches) return;
  event.preventDefault();
  if (foldAnimation) {
    foldAnimation.cancel();
    return;
  }
  foldAnimation = sheet.animate([
    {transform:'rotate(-2deg)', opacity:1},
    {transform:'translate(10%, 8%) rotate(4deg) rotateY(-46deg)', opacity:0}
  ], {duration:220, easing:'cubic-bezier(.55,0,.9,.45)'});
  foldAnimation.onfinish = () => {
    folio.open = false;
    foldAnimation = null;
  };
  foldAnimation.oncancel = () => { foldAnimation = null; };
});
function selectBriefService(service) {
  const select = document.querySelector('.brief-form select[name="service"]');
  if (select && select.value !== service) {
    select.value = service;
    select.dispatchEvent(new Event('change', {bubbles:true}));
  }
}
folio.querySelector('.use-drawing').addEventListener('click', () => {
  selectBriefService('dispatch');
  const form = document.querySelector('.brief-form');
  const notes = form.elements.workflow;
  const example = 'When a service request arrives, check for an available crew with the right skills. Propose a visit for the dispatcher to confirm, or flag it for review if no crew is available.';
  if (!notes.value.trim()) notes.value = example;
  const attached = form.querySelector('.brief-attachment');
  const inserted = notes.value.includes(example);
  if (inserted) delete form.dataset.example;
  else form.dataset.example = example;
  attached.textContent = inserted
    ? 'Field dispatch example added. Edit it to fit your team.'
    : 'Field dispatch drawing attached to your brief. Your notes are preserved.';
  attached.hidden = false;
  notes.focus({preventScroll:true});
});
for (const detail of document.querySelectorAll('.service-accordions details')) {
  detail.querySelector('summary').addEventListener('click', () => {
    if (!detail.open) selectBriefService(detail.dataset.service);
  });
}
