// Minimal interactivity: copy buttons + smooth scroll + nav active state

(function () {
  // Copy buttons on code blocks
  document.querySelectorAll('.copy-block').forEach((wrap) => {
    if (wrap.querySelector('.copy-btn')) return;
    const pre = wrap.querySelector('pre');
    if (!pre) return;
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.type = 'button';
    btn.textContent = 'Copy';
    btn.addEventListener('click', async () => {
      try {
        const text = pre.innerText;
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove('copied');
        }, 1600);
      } catch (e) {
        btn.textContent = 'Press ⌘+C';
        setTimeout(() => (btn.textContent = 'Copy'), 1600);
      }
    });
    wrap.appendChild(btn);
  });

  // Mark active nav link based on filename
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.phase-nav-link').forEach((a) => {
    const href = (a.getAttribute('href') || '').split('/').pop();
    if (href === current) a.classList.add('active');
  });

  // Animate the score ring when it enters the viewport
  const rings = document.querySelectorAll('.score-ring .progress');
  if ('IntersectionObserver' in window && rings.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const path = e.target;
          const target = path.getAttribute('data-offset');
          if (target !== null) {
            requestAnimationFrame(() => (path.style.strokeDashoffset = target));
          }
          io.unobserve(path);
        });
      },
      { threshold: 0.4 }
    );
    rings.forEach((r) => io.observe(r));
  }

  // Animate score bars when they enter viewport
  const bars = document.querySelectorAll('.score-bar-fill[data-width]');
  if ('IntersectionObserver' in window && bars.length) {
    const io2 = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          requestAnimationFrame(() => (el.style.width = el.getAttribute('data-width')));
          io2.unobserve(el);
        });
      },
      { threshold: 0.3 }
    );
    bars.forEach((b) => io2.observe(b));
  }

  // Same for phase-card score bars
  document.querySelectorAll('.phase-card-score-bar .fill[data-width]').forEach((f) => {
    requestAnimationFrame(() => (f.style.width = f.getAttribute('data-width')));
  });
})();
