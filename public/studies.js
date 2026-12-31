(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const list = (root, selector) => [...root.querySelectorAll(selector)];
  const pressed = (item, state) => item.setAttribute('aria-pressed', String(state));
  const pauses = new Map();
  const pauseInside = (root) =>
    pauses.forEach((pause, element) => {
      if (root.contains(element)) pause();
    });
  const restartMotion = (element, frames, ms) => {
    element
      .getAnimations()
      .filter((a) => a.id === 'study')
      .forEach((a) => a.cancel());
    if (!reduced.matches)
      element.animate(frames, { id: 'study', duration: ms, easing: 'cubic-bezier(.18,.78,.22,1)' });
  };
  function useKeys(items, select) {
    items.forEach((item, i) =>
      item.addEventListener('keydown', (e) => {
        if (e.metaKey || e.altKey || e.ctrlKey) return;
        const to = {
          ArrowRight: i + 1,
          ArrowLeft: i - 1,
          ArrowUp: i - 1,
          ArrowDown: i + 1,
          Home: 0,
          End: items.length - 1,
        }[e.key];
        if (to === undefined) return;
        e.preventDefault();
        const index = (to + items.length) % items.length;
        select(index);
        items[index].focus({ preventScroll: true });
      }),
    );
  }

  function orbit(root) {
    const points = list(root, '.trail-point'),
      stories = list(root, '.trail-story'),
      arcs = list(root, '.trail-arc'),
      marks = list(root, '.trail-step i');
    let active = -1;
    function choose(i) {
      if (active === i) return;
      const previous = active;
      active = i;
      points.forEach((item, j) => {
        pressed(item, j === i);
        item.tabIndex = i === j ? 0 : -1;
        stories[j].hidden = i !== j;
        arcs[j].classList.toggle('chosen', i === j);
        marks[j].classList.toggle('chosen', i === j);
      });
      if (previous !== -1) {
        restartMotion(
          stories[i],
          [
            { opacity: 0.25, transform: `translateX(${i > previous ? 10 : -10}px)` },
            { opacity: 1, transform: 'none' },
          ],
          290,
        );
        restartMotion(
          root.querySelector('.orb'),
          [{ transform: 'scale(.96) rotate(-5deg)' }, { transform: 'none' }],
          470,
        );
        const url = new URL(location.href);
        if (i) url.searchParams.set('point', i);
        else url.searchParams.delete('point');
        history.replaceState(history.state, '', url);
      }
    }
    points.forEach((item, i) => item.addEventListener('click', () => choose(i)));
    useKeys(points, choose);
    list(root, '[data-next]').forEach((b) =>
      b.addEventListener('click', () =>
        choose((active + Number(b.dataset.next) + points.length) % points.length),
      ),
    );
    const saved = Number(new URL(location.href).searchParams.get('point'));
    choose(
      points[saved] && (!location.hash || root.closest('.study-view').id === location.hash.slice(1))
        ? saved
        : 0,
    );
    return () => active;
  }

  // Native fragment links continue to work for incoming links, search, and Back.
  function tabs(root) {
    const nav = root.querySelector('.study-switch');
    const anchors = list(nav, 'a'),
      panels = list(root, '.study-view');
    const positions = panels.map((p) => p.querySelector('[data-trail]')).map((t) => t && orbit(t));
    let current = -1;
    function align() {
      const target = anchors[current];
      nav.style.setProperty('--marker', `${target.offsetLeft}px`);
      nav.style.setProperty('--mark-width', `${target.offsetWidth}px`);
    }
    function activate(index) {
      if (current === index) return;
      if (current !== -1) pauseInside(panels[current]);
      current = index;
      panels.forEach((p, i) => {
        p.hidden = i !== index;
        if (i === index) anchors[i].setAttribute('aria-current', 'page');
        else anchors[i].removeAttribute('aria-current');
      });
      align();
    }
    function select(i) {
      activate(i);
      const url = new URL(location.href);
      url.hash = panels[i].id;
      const point = positions[i]?.();
      if (point) url.searchParams.set('point', point);
      else url.searchParams.delete('point');
      history.replaceState(history.state, '', url);
      if (root.getBoundingClientRect().top < 28)
        root.scrollIntoView({ block: 'start', behavior: reduced.matches ? 'instant' : 'smooth' });
    }
    list(root, 'a[href^="#"]').forEach((a) => {
      const i = anchors.findIndex((tab) => tab.hash === a.hash);
      if (i < 0) return;
      a.addEventListener('click', (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        select(i);
        if (!nav.contains(a)) anchors[i].focus({ preventScroll: true });
      });
    });
    useKeys(anchors, select);
    const fromUrl = () => {
      const i = anchors.findIndex((a) => a.hash === location.hash);
      if (i >= 0 || current < 0 || !location.hash) activate(Math.max(i, 0));
      else pauseInside(root);
    };
    fromUrl();
    window.addEventListener('hashchange', fromUrl);
    new ResizeObserver(align).observe(nav);
  }

  function cinema(root) {
    const btn = root.querySelector('.film-play'),
      speed = root.querySelector('.film-speed'),
      slider = root.querySelector('.film-slider'),
      clock = root.querySelector('.film-time');
    const cues = list(root, '[data-cue]'),
      screens = list(root, '.study-frame'),
      notes = list(root, '.film-summary > div');
    const total = Number(slider.max);
    let time = Number(slider.value),
      rate = 1,
      frame = 0,
      previous = 0,
      scene = -1,
      poster = true;
    function draw() {
      const value = Math.round(time);
      const next = cues.findLastIndex((cue) => value >= Number(cue.dataset.cue));
      if (next !== scene) {
        scene = next;
        screens.forEach((s) => {
          s.dataset.scene = scene;
          s.querySelector('strong').textContent = cues[scene].dataset.reply;
        });
        cues.forEach((c, i) => {
          if (i === scene) c.setAttribute('aria-current', 'step');
          else c.removeAttribute('aria-current');
          notes[i].hidden = i !== scene;
        });
      }
      slider.value = value;
      slider.style.setProperty('--fill', `${(value * 100) / total}%`);
      slider.setAttribute('aria-valuetext', `${(value / 100).toFixed(2)} 秒，${cues[scene].textContent}`);
      clock.textContent = `${(value / 100).toFixed(2)} / ${(total / 100).toFixed(2)} s`;
    }
    function state() {
      const action = frame ? '暂停' : poster || time === 0 ? '播放' : time >= total ? '重播' : '继续';
      btn.querySelector('b').textContent = action;
      btn.setAttribute('aria-label', poster ? '从头播放' : action);
      btn.querySelector('span').textContent = frame ? 'Ⅱ' : '▶';
    }
    function pause() {
      cancelAnimationFrame(frame);
      frame = 0;
      state();
    }
    function tick(now) {
      time = Math.min(total, time + (Math.max(0, now - previous) * rate) / 10);
      previous = now;
      draw();
      if (time >= total) pause();
      else frame = requestAnimationFrame(tick);
    }
    function toggle() {
      if (frame) {
        pause();
        return;
      }
      if (poster || time >= total) time = 0;
      poster = false;
      previous = performance.now();
      draw();
      frame = requestAnimationFrame(tick);
      state();
    }
    function seek(t) {
      poster = false;
      time = Math.min(total, Math.max(0, t));
      pause();
      draw();
    }
    btn.addEventListener('click', toggle);
    cues.forEach((c) => c.addEventListener('click', () => seek(Number(c.dataset.cue))));
    root.querySelector('.film-reset').addEventListener('click', () => seek(0));
    speed.addEventListener('click', () => {
      rate = rate === 1 ? 0.5 : 1;
      pressed(speed, rate === 0.5);
      speed.textContent = rate + '×';
    });
    slider.addEventListener('input', () => seek(Number(slider.value)));
    slider.addEventListener('keydown', (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        toggle();
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        seek(time + (e.key === 'ArrowRight' ? 1 : -1) * (e.shiftKey ? 100 : 4));
      }
    });
    const preview = root.querySelector('.film-preview');
    slider.addEventListener('pointermove', (event) => {
      const bounds = slider.getBoundingClientRect();
      const x = Math.max(0, Math.min(bounds.width - 15, event.clientX - bounds.left - 7.5));
      const value = Math.round((x / (bounds.width - 15)) * total);
      const cue = cues.findLast((c) => value >= Number(c.dataset.cue));
      preview.textContent = (value / 100).toFixed(2) + ' s · ' + (cue.dataset.reply || cue.textContent);
      preview.style.left = x + 7.5 + 'px';
      preview.hidden = false;
    });
    slider.addEventListener('pointerleave', () => {
      preview.hidden = true;
    });
    slider.addEventListener('pointerdown', pause);
    pauses.set(root, pause);
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && frame) pause();
    }).observe(root);
    draw();
    state();
  }

  function firstShot(root) {
    const risk = root.querySelector('.rule-risk'),
      swap = root.querySelector('.rule-swap'),
      lab = root.querySelector('.rule-track');
    const lessons = list(root, '.rule-lesson > div'),
      stroke = root.querySelector('.rule-stroke'),
      jump = root.querySelector('.rule-finish');
    const paths = list(root, '.study-ink'),
      pens = list(root, '.study-nib'),
      length = paths[0].getTotalLength();
    const pin = root.querySelector('.rule-pin b'),
      progress = root.querySelector('.rule-pen label span');
    let penAnimation = 0;
    function change() {
      const t = Number(risk.value),
        early = t <= 15;
      lab.style.setProperty('--risk', (t * 100) / 60 + '%');
      lab.classList.toggle('in-sample', early);
      pin.textContent = t + ' s';
      lessons[0].hidden = !early;
      lessons[1].hidden = early;
      lessons[1].querySelector('span').textContent = t;
      risk.setAttribute('aria-valuetext', t + ' 秒');
      swap.textContent = `挪到第 ${early ? 40 : 8} 秒 ↔`;
    }
    function draw() {
      const u = Number(stroke.value) / 100;
      const tip = paths[0].getPointAtLength(u * length);
      // Same pen trajectory. Only the left stroke lags, meeting the tip again at the end.
      paths.forEach((path, i) => {
        const phase = i ? u : u - 0.12 * Math.sin(u * Math.PI);
        path.setAttribute('stroke-dasharray', `${length * phase} ${length + 1}`);
        path.style.opacity = u === 0 ? '0' : '1';
        pens[i].setAttribute('transform', `translate(${tip.x} ${tip.y})`);
      });
      stroke.style.setProperty('--fill', stroke.value + '%');
      stroke.setAttribute('aria-valuetext', stroke.value + '%');
      progress.textContent = stroke.value + '%';
      jump.textContent = u === 1 ? '退回半笔 ←' : '看写完 →';
      root.querySelector('.rule-pen p').textContent =
        u === 1
          ? '两张成品看起来相同。退回半笔，再看笔尖和墨迹。'
          : '左边刻意让墨迹落后。右边用笔尖的位置画到当前帧。';
    }
    const stop = () => {
      cancelAnimationFrame(penAnimation);
      penAnimation = 0;
    };
    // Interpolate the shortcut, but never delay pointer or keyboard changes.
    let jumpAnimation = 0;
    const cancelJump = () => {
      cancelAnimationFrame(jumpAnimation);
      jumpAnimation = 0;
    };
    risk.addEventListener('input', () => {
      cancelJump();
      change();
    });
    risk.addEventListener('pointerdown', cancelJump);
    swap.addEventListener('click', () => {
      cancelJump();
      const from = Number(risk.value),
        to = from <= 15 ? 40 : 8;
      const start = performance.now();
      function step(now) {
        const f = reduced.matches ? 1 : Math.min(1, Math.max(0, (now - start) / 420));
        risk.value = from + (to - from) * (1 - (1 - f) ** 3);
        change();
        if (f < 1) jumpAnimation = requestAnimationFrame(step);
      }
      step(start);
    });
    stroke.addEventListener('input', () => {
      stop();
      draw();
    });
    stroke.addEventListener('pointerdown', stop);
    jump.addEventListener('click', () => {
      stop();
      const start = performance.now(),
        p = Number(stroke.value),
        target = p === 100 ? 62 : 100;
      const run = (now) => {
        const f = reduced.matches ? 1 : Math.min(1, Math.max(0, (now - start) / 550));
        stroke.value = p + ((target - p) * (1 - Math.cos(Math.PI * f))) / 2;
        draw();
        if (f < 1) penAnimation = requestAnimationFrame(run);
      };
      run(start);
    });
    pauses.set(root, () => {
      stop();
      cancelJump();
    });
    change();
    draw();
  }

  list(document, '[data-study-tabs]').forEach(tabs);
  list(document, '[data-study]').forEach((root) =>
    root.dataset.study === 'cinema' ? cinema(root) : firstShot(root),
  );
  const pop = document.getElementById('study-pop');
  if (pop) {
    const trigger = document.querySelector('.study-launch');
    trigger.addEventListener('click', () => pop.showModal());
    pop.addEventListener('keydown', (e) => e.stopPropagation());
    pop.addEventListener('close', () => {
      pauseInside(pop);
      trigger.focus({ preventScroll: true });
    });
    pop.querySelector('[data-dismiss]').addEventListener('click', () => pop.close());
    pop.addEventListener('click', (e) => {
      if (e.target !== pop) return;
      const b = pop.getBoundingClientRect();
      if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) pop.close();
    });
  }
  window.addEventListener('pagehide', () => pauseInside(document));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseInside(document);
  });
})();
