(() => {
  const demo = document.querySelector('[data-feedback-demo]');
  if (!demo || typeof Element.prototype.animate !== 'function') return;

  const list = demo.querySelector('.feedback-steps');
  const steps = [...list.children];
  const controls = demo.querySelector('.feedback-controls');
  const control = demo.querySelector('[data-feedback-control]');
  const summary = demo.querySelector('[data-feedback-summary]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let animation;
  let sequence = 0;

  function finish() {
    sequence += 1;
    animation?.cancel();
    animation = undefined;
    delete demo.dataset.playing;
    for (const step of steps) delete step.dataset.current;
    control.textContent = '重播修訂過程';
    summary.hidden = true;
  }

  async function play() {
    finish();
    if (reduced.matches) return;
    const run = sequence;
    demo.style.setProperty('--feedback-height', list.offsetHeight + 'px');
    demo.dataset.playing = '';
    control.textContent = '暫停動畫';
    summary.hidden = false;

    for (const step of steps) {
      step.dataset.current = '';
      animation = step.firstElementChild.animate([
        { opacity: 0, transform: 'translateY(8px) scale(.96)', offset: 0, easing: 'cubic-bezier(.23,1,.32,1)' },
        { opacity: 1, transform: 'none', offset: .07 },
        { opacity: 1, transform: 'none', offset: .95, easing: 'cubic-bezier(.23,1,.32,1)' },
        { opacity: 0, transform: 'translateY(-6px) scale(.98)', offset: 1 }
      ], { duration: 3900, fill: 'both' });

      try {
        await animation.finished;
      } catch {
        return;
      }
      if (sequence !== run) return;
      animation.cancel();
      delete step.dataset.current;
    }
    finish();
  }

  control.addEventListener('click', () => {
    if (!animation) {
      play();
    } else if (animation.playState === 'paused') {
      animation.play();
      control.textContent = '暫停動畫';
    } else {
      animation.pause();
      control.textContent = '繼續播放';
    }
  });
  summary.addEventListener('click', () => {
    finish();
    control.focus();
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) finish();
    controls.hidden = reduced.matches;
  });
  controls.hidden = reduced.matches;
  finish();

  if ('IntersectionObserver' in window && !reduced.matches) {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      play();
    }, { threshold: .55 });
    observer.observe(demo);
    control.addEventListener('click', () => observer.disconnect(), { once: true });
  }
})();
