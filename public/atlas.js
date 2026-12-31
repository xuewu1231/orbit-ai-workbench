(() => {
  const tools = document.querySelector('.orbit-tools');
  if (tools) {
    document.addEventListener('click', (event) => {
      if (!tools.contains(event.target)) tools.open = false;
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && tools.open) {
        tools.open = false;
        tools.querySelector('summary').focus();
      }
    });
  }

  const planets = [...document.querySelectorAll('[data-planet]')];
  if (planets.length) {
    const step = document.getElementById('planet-index');
    const panes = planets.map((button) => document.getElementById(button.getAttribute('aria-controls')));
    let current = 0;
    function show(index, update = true) {
      current = (index + planets.length) % planets.length;
      planets.forEach((button, i) => {
        button.setAttribute('aria-pressed', i === current);
        panes[i].hidden = i !== current;
      });
      step.textContent = String(current + 1).padStart(2, '0');
      if (update) {
        const url = new URL(location.href);
        url.hash = planets[current].dataset.planet;
        history.replaceState(null, '', url);
      }
    }
    function fromUrl() {
      if (location.hash === '#capture') {
        location.replace(document.querySelector('.orbit-tools a[href$="/drafts/"]').href + '#capture');
        return;
      }
      const index = planets.findIndex((p) => p.dataset.planet === location.hash.slice(1));
      show(Math.max(index, 0), false);
    }
    planets.forEach((button, i) => {
      button.addEventListener('click', () => show(i));
      button.addEventListener('keydown', (event) => {
        const delta = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
        if (!delta) return;
        event.preventDefault();
        show(i + delta);
        planets[current].focus({ preventScroll: true });
      });
    });
    document
      .querySelectorAll('[data-step]')
      .forEach((button) =>
        button.addEventListener('click', () => show(current + Number(button.dataset.step))),
      );
    window.addEventListener('hashchange', fromUrl);
    fromUrl();
  }

  const range = document.getElementById('review');
  if (range && document.getElementById('review-bar')) {
    function compare() {
      const minutes = Number(range.value);
      const diff = 4 - minutes;
      document.getElementById('minutes').textContent = minutes;
      document.getElementById('review-bar').style.width = minutes * 10 + '%';
      document.getElementById('saving').textContent =
        `共 ${2 + minutes} 分钟，` +
        (diff === 0 ? '两种做法刚好一样快。' : `${diff > 0 ? '节省' : '多花'} ${Math.abs(diff)} 分钟。`);
    }
    range.addEventListener('input', compare);
    compare();

    const specimen = document.getElementById('specimen');
    for (const toggle of document.querySelectorAll('.type-options input')) {
      const apply = () => specimen.classList.toggle(toggle.dataset.type, toggle.checked);
      toggle.addEventListener('change', apply);
      apply();
    }
    const dot = document.getElementById('gaze-dot');
    const status = document.getElementById('gaze-status');
    const controls = [...document.querySelectorAll('[data-play]')];
    const words = [...'山云林风火河木星雨海光'];
    const pick = (list) => list[Math.floor(Math.random() * list.length)];
    controls.forEach((button) =>
      button.addEventListener('click', () => {
        controls.forEach((b) => {
          b.disabled = true;
        });
        dot.style.left = '50%';
        dot.textContent = '';
        status.textContent = '看着蓝点，记住出现的字。';
        const answer = pick(words);
        setTimeout(() => {
          if (button.dataset.play === 'jump') dot.style.left = pick(['21%', '79%']);
          dot.textContent = answer;
        }, 1100);
        setTimeout(() => {
          dot.textContent = '';
        }, 1330);
        setTimeout(() => {
          dot.style.left = '50%';
          status.textContent = `${button.textContent} · 刚才出现的是「${answer}」。`;
          controls.forEach((b) => {
            b.disabled = false;
          });
        }, 2250);
      }),
    );
  }
})();
