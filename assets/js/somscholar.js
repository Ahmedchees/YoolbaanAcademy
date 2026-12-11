const previewButtons = [...document.querySelectorAll('[data-preview-list] button')];
const previews = [...document.querySelectorAll('[data-preview]')];

function showPreview(activeButton) {
  const activeId = activeButton.getAttribute('aria-controls');

  for (const button of previewButtons) {
    button.setAttribute('aria-pressed', String(button === activeButton));
  }

  for (const preview of previews) {
    const isActive = preview.id === activeId;
    preview.hidden = !isActive;
    preview.classList.toggle('is-current', isActive);
  }
}

for (const button of previewButtons) {
  button.hidden = false;
  button.nextElementSibling.hidden = true;
  button.addEventListener('click', () => showPreview(button));
}

if (previewButtons.length) {
  showPreview(previewButtons[0]);
}
