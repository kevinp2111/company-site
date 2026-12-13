for (const menu of document.querySelectorAll('.mobile-menu')) {
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) menu.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  document.addEventListener('pointerdown', event => {
    if (!menu.contains(event.target)) menu.open = false;
  });
}

const railLinks = [...document.querySelectorAll('.rail-nav a')];
if (railLinks.length) {
  const landmarks = railLinks.map(link => document.querySelector(link.hash));
  const updateRail = () => {
    let active = 0;
    landmarks.forEach((region, index) => {
      if (region.getBoundingClientRect().top <= window.innerHeight / 2) active = index;
    });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) active = railLinks.length - 1;
    railLinks.forEach((link, index) => {
      if (active === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  updateRail();
  window.addEventListener('scroll', updateRail, {passive: true});
}

const brief = document.querySelector('.brief-form');
if (brief) {
  const field = brief.elements.workflow;
  const status = brief.querySelector('.form-status');
  const attachment = brief.querySelector('.brief-attachment');
  function clearAttachment() {
    delete brief.dataset.example;
    if (attachment) attachment.hidden = true;
  }
  brief.elements.service.addEventListener('change', clearAttachment);
  field.addEventListener('input', () => {
    field.setCustomValidity('');
    status.textContent = '';
  });
  brief.addEventListener('submit', event => {
    event.preventDefault();
    const description = field.value.trim();
    if (!description) {
      field.setCustomValidity('Describe the workflow you want to improve.');
      field.reportValidity();
      return;
    }
    const focus = brief.elements.service.selectedOptions[0].textContent;
    const notes = [description];
    if (brief.dataset.example && !description.includes(brief.dataset.example)) {
      notes.push('', 'Attached dispatch drawing', brief.dataset.example);
    }
    const contents = ['NeuralForce project brief', 'Workflow focus: ' + focus, '', ...notes, '', 'For discussion', 'What starts the workflow?', 'Which tools and people are involved?', 'Which decisions need human approval?', ''].join('\n');
    const url = URL.createObjectURL(new Blob([contents], {type: 'text/plain;charset=utf-8'}));
    const download = document.createElement('a');
    download.href = url;
    download.download = 'neuralforce-project-brief.txt';
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    status.textContent = 'Download started. Your notes are in neuralforce-project-brief.txt.';
  });
}
