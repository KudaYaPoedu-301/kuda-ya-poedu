const control = document.querySelector('#width');
const frame = document.querySelector('#preview');
const result = document.querySelector('#result');
const widths = ['320', '768', '1024', '1280', '1440'];
const initial = new URLSearchParams(location.search).get('width');
if (widths.includes(initial)) control.value = initial;
let generation = 0;
async function test() {
  const current = ++generation;
  frame.style.width = control.value + 'px';
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const doc = frame.contentDocument;
  if (!doc || doc.readyState !== 'complete' || !doc.querySelector('.intro')) return;
  await doc.fonts.ready;
  if (current !== generation) return;
  const win = frame.contentWindow;
  const width = win.innerWidth;
  const scrollWidth = doc.documentElement.scrollWidth;
  const images = [...doc.images].every(img => img.complete && img.naturalWidth > 0);
  const headings = doc.querySelectorAll('h1').length === 1;
  const font = doc.fonts.check('400 14px Inter') && doc.fonts.check('700 38px Inter');
  result.textContent = `Viewport: ${width}px; документ: ${scrollWidth}px; горизонтальная прокрутка: ${scrollWidth > width ? 'есть' : 'нет'}; фото: ${images ? 'OK' : 'ошибка'}; Inter: ${font ? 'OK' : 'ошибка'}; H1: ${headings ? 'OK' : 'ошибка'}.`;
}
control.addEventListener('change', test);
frame.addEventListener('load', test);
test();
