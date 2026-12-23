const print = document.getElementById('print');
document.querySelectorAll('input[name=size]').forEach((el) => el.addEventListener('change', () => {
  const [w, h] = el.value.split('x').map(Number);
  print.style.width = (w / 131 * 100).toFixed(1) + '%';
  print.style.aspectRatio = w + '/' + h;
  document.getElementById('size-label').textContent = w + ' × ' + h + ' in';
}));
document.querySelectorAll('input[name=finish]').forEach((el) => el.addEventListener('change', () => {
  print.classList.toggle('framed', el.value === 'framed');
}));
