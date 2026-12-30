// A small dot follows the mouse. The normal pointer stays; touch screens and reduced motion do not get it.
if (matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const dot = document.createElement('div');
  dot.className = 'dot';
  dot.setAttribute('aria-hidden', 'true');
  document.body.append(dot);
  let x = 0, y = 0, dx = 0, dy = 0, moving = 0;
  const step = () => {
    dx += (x - dx) * .25; dy += (y - dy) * .25;
    dot.style.transform = `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)`;
    moving = Math.abs(x - dx) + Math.abs(y - dy) > .2 ? requestAnimationFrame(step) : 0;
  };
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY;
    if (!dot.classList.contains('on')) { dx = x; dy = y; dot.classList.add('on'); }
    if (!moving) moving = requestAnimationFrame(step);
  }, {passive: true});
  document.documentElement.addEventListener('pointerleave', () => dot.classList.remove('on'));
}
