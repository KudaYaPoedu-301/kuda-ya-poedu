const dialog = document.querySelector('#feedback');
const openButton = document.querySelector('#feedback-open');
openButton.addEventListener('click', () => dialog.showModal());
dialog.addEventListener('close', () => openButton.focus());
