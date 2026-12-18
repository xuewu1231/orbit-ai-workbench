(function () {
  const htmlEl = document.documentElement;
  const $ = (id) => document.getElementById(id);

  /* ---------------------------------------------------------------------------
     0. Tactile click sound + Dynamic-Island toast
     ------------------------------------------------------------------------- */
  let soundEnabled = true;
  try { if (localStorage.getItem('orbit-sound') === 'off') soundEnabled = false; } catch (e) {}
  const soundBtn = $('sound-toggle');
  let eqPulseTimer = null;
  function pulseSoundEq() {
    if (!soundBtn || !soundEnabled) return;
    soundBtn.classList.add('is-pulsing');
    clearTimeout(eqPulseTimer);
    eqPulseTimer = setTimeout(() => soundBtn.classList.remove('is-pulsing'), 260);
  }

  let audioCtx = null;
  function click(freq = 1150, dur = 0.018) {
    if (!soundEnabled) return;
    pulseSoundEq();
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(220, audioCtx.currentTime + dur);
      gain.gain.setValueAtTime(0.045, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (e) {}
  }

  const toastEl = $('orbit-toast');
  let toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    toastEl.style.animation = 'none';
    void toastEl.offsetWidth;
    toastEl.style.animation = '';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2300);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (err) {}
      document.body.removeChild(ta);
      return true;
    }
  }

  function paintSound() {
    if (!soundBtn) return;
    const en = htmlEl.getAttribute('data-lang') === 'en';
    const label = soundEnabled
      ? (en ? 'Sound is on. Click to mute' : '轻触音效开着，点击关掉')
      : (en ? 'Sound is off. Click to turn on' : '轻触音效关着，点击打开');
    soundBtn.classList.toggle('is-muted', !soundEnabled);
    soundBtn.title = label;
    soundBtn.setAttribute('aria-label', label);
    soundBtn.setAttribute('aria-pressed', soundEnabled ? 'true' : 'false');
  }
  if (soundBtn) {
    paintSound();
    soundBtn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      try { localStorage.setItem('orbit-sound', soundEnabled ? 'on' : 'off'); } catch (e) {}
      paintSound();
      if (soundEnabled) click(1400, 0.022);
      const en = htmlEl.getAttribute('data-lang') === 'en';
      toast(soundEnabled ? (en ? 'Sound on' : '轻触音效已打开') : (en ? 'Sound off' : '轻触音效已关掉'));
    });
  }

  /* ---------------------------------------------------------------------------
     1. Theme / Language
     ------------------------------------------------------------------------- */
  const themeBtn = $('theme-toggle');
  function paintTheme() {
    if (!themeBtn) return;
    const dark = htmlEl.getAttribute('data-theme') === 'dark';
    const en = htmlEl.getAttribute('data-lang') === 'en';
    const label = dark
      ? (en ? 'Dark is on. Switch to light' : '现在是深色，点击换成浅色')
      : (en ? 'Light is on. Switch to dark' : '现在是浅色，点击换成深色');
    themeBtn.title = label;
    themeBtn.setAttribute('aria-label', label);
    themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
  }
  function paintLang() {
    const current = htmlEl.getAttribute('data-lang') === 'en' ? 'en' : 'zh';
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-set-lang') === current ? 'true' : 'false');
    });
    const input = $('global-search-input');
    if (input) {
      input.placeholder = current === 'en'
        ? 'Search collection, reading, studio, journal, products'
        : '搜收藏、阅读、创作、沉淀或产品';
    }
    paintTheme();
    paintSound();
  }
  if (themeBtn) {
    paintTheme();
    themeBtn.addEventListener('click', () => {
      click(920);
      const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', next);
      try { localStorage.setItem('studio-theme', next); } catch (e) {}
      paintTheme();
      const en = htmlEl.getAttribute('data-lang') === 'en';
      toast(next === 'dark' ? (en ? 'Dark' : '已换成深色') : (en ? 'Light' : '已换成浅色'));
    });
  }
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-set-lang') === 'en' ? 'en' : 'zh';
      if (htmlEl.getAttribute('data-lang') === next) return;
      click(1080);
      htmlEl.setAttribute('data-lang', next);
      try { localStorage.setItem('studio-lang', next); } catch (e) {}
      paintLang();
      toast(next === 'zh' ? '已换成中文' : 'Switched to English');
    });
  });
  paintLang();

  /* ---------------------------------------------------------------------------
     2. Scroll progress, back-to-top, side dock with scroll-spy
     ------------------------------------------------------------------------- */
  const progressBar = $('scroll-progress-bar');
  const backTopFab = $('back-top-fab');
  const sideDock = $('side-dock');
  const dockFill = $('dock-progress-fill');
  const dockLinks = Array.from(document.querySelectorAll('[data-dock]'));
  const dockTargets = dockLinks.map((a) => $(a.getAttribute('data-dock'))).filter(Boolean);

  function onScroll() {
    const st = window.scrollY || document.documentElement.scrollTop;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, (st / docH) * 100) : 0;
    if (progressBar) progressBar.style.width = pct.toFixed(1) + '%';
    if (dockFill) dockFill.style.height = pct.toFixed(1) + '%';
    if (backTopFab) backTopFab.hidden = st < 520;
    if (sideDock) sideDock.classList.toggle('is-visible', st > 420);

    if (dockTargets.length) {
      let activeId = dockTargets[0].id;
      for (const sec of dockTargets) {
        if (sec.getBoundingClientRect().top <= window.innerHeight * 0.38) activeId = sec.id;
      }
      dockLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('data-dock') === activeId));
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  dockLinks.forEach((a) => a.addEventListener('click', () => click(1200, 0.014)));
  if (backTopFab) {
    backTopFab.addEventListener('click', () => {
      click(980);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------------------------------------------------------------------------
     3. Hero: tile decks, mini globe, parallax, magnetic buttons
     ------------------------------------------------------------------------- */
  document.querySelectorAll('.tile-deck').forEach((deck, deckIdx) => {
    const cards = Array.from(deck.querySelectorAll('.deck-card'));
    const tooltip = deck.querySelector('.deck-tooltip');
    if (cards.length < 2) return;
    let offset = 0;
    let paused = false;
    function applyOrder() {
      cards.forEach((card, idx) => {
        const pos = (idx - offset + cards.length) % cards.length;
        card.className = 'deck-card pos-' + Math.min(pos, 3);
        if (pos === 0 && tooltip && card.getAttribute('data-chip')) tooltip.textContent = card.getAttribute('data-chip');
      });
    }
    deck.addEventListener('mouseenter', () => { paused = true; });
    deck.addEventListener('mouseleave', () => { paused = false; });
    deck.addEventListener('click', () => {
      click(1320, 0.016);
      offset = (offset + 1) % cards.length;
      applyOrder();
    });
    setInterval(() => {
      if (!paused) {
        offset = (offset + 1) % cards.length;
        applyOrder();
      }
    }, 2700 + deckIdx * 650);
  });

  const globeCanvas = $('mini-globe-canvas');
  if (globeCanvas) {
    const ctx = globeCanvas.getContext('2d');
    const pts = [];
    for (let i = 1; i < 9; i++) {
      const phi = (Math.PI * i) / 9;
      for (let j = 0; j < 18; j++) {
        const theta = (2 * Math.PI * j) / 18;
        pts.push({ x: Math.sin(phi) * Math.cos(theta), y: Math.cos(phi), z: Math.sin(phi) * Math.sin(theta), amber: j % 6 === 0 });
      }
    }
    let angle = 0;
    (function drawGlobe() {
      ctx.clearRect(0, 0, 96, 96);
      angle += 0.014;
      const cosA = Math.cos(angle), sinA = Math.sin(angle), cosT = Math.cos(0.28), sinT = Math.sin(0.28);
      const proj = pts.map((p) => {
        const rx = p.x * cosA - p.z * sinA;
        const rz = p.x * sinA + p.z * cosA;
        const ry = p.y * cosT - rz * sinT;
        const fz = p.y * sinT + rz * cosT;
        return { x: 48 + rx * 34, y: 48 + ry * 34, z: fz, amber: p.amber };
      }).sort((a, b) => a.z - b.z);
      for (const pt of proj) {
        const alpha = pt.z > 0 ? 0.35 + pt.z * 0.65 : 0.12;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.z > 0 ? 1.65 : 1, 0, Math.PI * 2);
        ctx.fillStyle = pt.amber && pt.z > 0.1 ? `rgba(252,211,77,${alpha.toFixed(2)})` : `rgba(255,255,255,${alpha.toFixed(2)})`;
        ctx.fill();
      }
      requestAnimationFrame(drawGlobe);
    })();
  }

  const heroStage = $('hero-stage');
  const parallaxCards = document.querySelectorAll('[data-parallax]');
  if (heroStage && parallaxCards.length) {
    heroStage.addEventListener('mousemove', (e) => {
      const r = heroStage.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      heroStage.style.setProperty('--hx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      heroStage.style.setProperty('--hy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      parallaxCards.forEach((card) => {
        if (card.matches(':hover')) return;
        const f = Number(card.getAttribute('data-parallax') || 12);
        card.style.setProperty('--px', (nx * f).toFixed(1) + 'px');
        card.style.setProperty('--py', (ny * f).toFixed(1) + 'px');
      });
    });
  }

  const productStage = $('product-stage');
  if (productStage) {
    const tabs = [...productStage.querySelectorAll('[data-product-tab]')];
    const panels = [...productStage.querySelectorAll('[data-product-panel]')];
    const bar = productStage.querySelector('.atelier-bar i');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let idx = 0;
    let timer = null;
    let paused = false;
    function showProduct(i) {
      idx = (i + tabs.length) % tabs.length;
      tabs.forEach((tab, n) => {
        const on = n === idx;
        tab.classList.toggle('is-on', on);
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      panels.forEach((panel, n) => panel.classList.toggle('is-on', n === idx));
      if (bar && !reduce) {
        bar.style.animation = 'none';
        void bar.offsetWidth;
        bar.style.animation = '';
      }
    }
    tabs.forEach((tab, n) => {
      tab.addEventListener('click', () => {
        click(1040);
        showProduct(n);
      });
    });
    productStage.addEventListener('mouseenter', () => { paused = true; });
    productStage.addEventListener('mouseleave', () => { paused = false; });
    if (!reduce && tabs.length > 1) {
      timer = setInterval(() => { if (!paused) showProduct(idx + 1); }, 5400);
    }
  }

  document.querySelectorAll('.magnetic-btn').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${((e.clientX - (r.left + r.width / 2)) * 0.16).toFixed(1)}px, ${((e.clientY - (r.top + r.height / 2)) * 0.22).toFixed(1)}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });

  /* ---------------------------------------------------------------------------
     4. Card spotlight + 3D tilt
     ------------------------------------------------------------------------- */
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left).toFixed(0) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top).toFixed(0) + 'px');
    });
  });

  const canHover = window.matchMedia('(hover: hover)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canHover && !reduceMotion) {
    document.querySelectorAll('.mark-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty('--rx', (-ny * 4.5).toFixed(2) + 'deg');
        card.style.setProperty('--ry', (nx * 6).toFixed(2) + 'deg');
      });
      card.addEventListener('mouseleave', () => {
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
      });
    });
  }

  if (canHover) {
    document.querySelectorAll('.tilt-3d').forEach((el) => {
      el.addEventListener('mouseenter', () => { el.style.transition = 'transform 0.12s ease-out'; });
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(1000px) rotateX(${(-ny * 5).toFixed(2)}deg) rotateY(${(nx * 6).toFixed(2)}deg) translateY(-4px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
        el.style.transform = '';
      });
    });
  }

  /* ---------------------------------------------------------------------------
     5. Website hover preview (screenshot with 3D pop + swatch fallback)
     ------------------------------------------------------------------------- */
  const pop = $('site-preview-pop');
  const spImg = $('sp-img');
  const spFallback = $('sp-fallback');
  const spUrl = $('sp-url');
  const spCaption = $('sp-caption');
  let popTimer = null;
  let popCard = null;

  function buildFallback(name, swatches) {
    const sw = swatches.length ? swatches : ['#F6F7F9', '#E5E7EB', '#2563EB', '#0A0A0B'];
    const bg = sw[0];
    const ink = sw[sw.length - 1];
    const accent = sw[Math.min(2, sw.length - 1)];
    spFallback.style.background = `linear-gradient(160deg, ${bg} 0%, ${sw[1] || bg} 100%)`;
    spFallback.innerHTML =
      `<div class="sp-fb-bars"><i style="width:42%;background:${ink}"></i><i style="width:70%;background:${accent}"></i><i style="width:56%;background:${ink};opacity:.35"></i></div>` +
      `<div><div class="sp-fb-name" style="color:${ink}"></div><div class="sp-fb-swatches">${sw.map((c) => `<i style="background:${c}"></i>`).join('')}</div></div>`;
    spFallback.querySelector('.sp-fb-name').textContent = name;
  }

  function positionPop(card) {
    const r = card.getBoundingClientRect();
    const w = 360;
    const h = pop.offsetHeight || 290;
    let left = r.right + 14;
    if (left + w > window.innerWidth - 12) left = r.left - w - 14;
    if (left < 12) left = Math.min(window.innerWidth - w - 12, Math.max(12, r.left + (r.width - w) / 2));
    let top = r.top + 10;
    if (top + h > window.innerHeight - 12) top = window.innerHeight - h - 12;
    if (top < 70) top = 70;
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';
  }

  const warmedShots = new Set();
  let shotToken = 0;

  function warmPreview(src) {
    if (!src || warmedShots.has(src)) return;
    warmedShots.add(src);
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
  }

  function showPop(card) {
    if (!pop) return;
    const url = card.getAttribute('data-preview-url');
    const local = card.getAttribute('data-preview-img');
    const name = card.getAttribute('data-preview-name') || '';
    const swatches = (card.getAttribute('data-preview-swatches') || '').split(',').filter(Boolean);
    const target = local || `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=800&h=500`;
    const token = ++shotToken;

    spUrl.textContent = url.replace(/^https?:\/\//, '');
    spCaption.textContent = local ? '本地截图 · 点卡片右下 ↗ 打开原站' : '实时网页快照（首次加载可能需要几秒）';
    buildFallback(name, swatches);

    const reveal = () => {
      if (token !== shotToken) return;
      if (spImg.naturalWidth > 40) {
        spImg.classList.add('is-loaded');
        spFallback.classList.remove('sp-shimmer');
      }
    };

    spImg.onload = reveal;
    spImg.onerror = () => {
      if (token !== shotToken) return;
      spFallback.classList.remove('sp-shimmer');
    };

    if (spImg.getAttribute('src') !== target) {
      spImg.classList.remove('is-loaded');
      spFallback.classList.add('sp-shimmer');
      spImg.src = target;
    }
    if (spImg.complete && spImg.naturalWidth > 40) reveal();
    else if (spImg.decode) spImg.decode().then(reveal).catch(() => {});

    positionPop(card);
    pop.classList.add('is-on');
  }

  function hidePop() {
    clearTimeout(popTimer);
    popCard = null;
    if (pop) pop.classList.remove('is-on');
  }

  if (pop && canHover) {
    document.querySelectorAll('[data-preview-url]').forEach((card) => {
      card.addEventListener('mouseenter', () => {
        warmPreview(card.getAttribute('data-preview-img'));
        const galleryRoot = card.closest('#vault-gallery-root');
        if (galleryRoot && galleryRoot.getAttribute('data-view') === 'gallery' && card.getAttribute('data-preview-img')) return;
        popCard = card;
        clearTimeout(popTimer);
        popTimer = setTimeout(() => { if (popCard === card) showPop(card); }, 90);
      });
      card.addEventListener('mouseleave', hidePop);
    });
    window.addEventListener('scroll', hidePop, { passive: true });
  }

  /* ---------------------------------------------------------------------------
     6. Copy for AI · prompt modal · shelf copy
     ------------------------------------------------------------------------- */
  const vaultMap = window.__VAULT_MAP__ || {};
  const promptModal = $('prompt-modal');
  const promptSheet = $('prompt-sheet');
  const promptEdit = $('prompt-edit-area');
  const promptEditToggle = $('prompt-edit-toggle');
  let activePromptText = '';

  function flashBtn(btn, label) {
    if (!btn) return;
    const lblEl = btn.querySelector('.btn-label');
    if (lblEl) {
      const origText = lblEl.textContent;
      btn.classList.add('is-done');
      lblEl.textContent = label.replace(/^[✓✦]\s*/, '');
      setTimeout(() => {
        btn.classList.remove('is-done');
        lblEl.textContent = origText;
      }, 1550);
      return;
    }
    const orig = btn.innerHTML;
    btn.classList.add('is-done');
    btn.textContent = label;
    setTimeout(() => {
      btn.classList.remove('is-done');
      btn.innerHTML = orig;
    }, 1550);
  }

  document.querySelectorAll('[data-ai-copy]').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const item = vaultMap[btn.getAttribute('data-ai-copy')];
      if (!item) return;
      click(1420, 0.02);
      await copyText(item.text);
      flashBtn(btn, '✓ 已复制');
      toast('✦ 已复制「' + item.name + '」的提示词，直接粘贴给 AI 即可');
    });
  });

  function renderPromptSheet(item) {
    promptSheet.innerHTML = '';
    item.sections.forEach((s, i) => {
      const row = document.createElement('div');
      row.className = 'ps-row';
      row.style.animationDelay = i * 40 + 'ms';
      const label = document.createElement('span');
      label.className = 'ps-label';
      label.textContent = s.label;
      const body = document.createElement('div');
      body.className = 'ps-body';
      if (s.label === '代表配色') {
        s.body.split(' / ').forEach((hex, idx) => {
          if (idx > 0) body.appendChild(document.createTextNode('  '));
          const sw = document.createElement('span');
          sw.className = 'ps-swatch';
          sw.style.background = hex;
          body.appendChild(sw);
          body.appendChild(document.createTextNode(hex));
        });
      } else {
        body.textContent = s.body;
      }
      row.appendChild(label);
      row.appendChild(body);
      promptSheet.appendChild(row);
    });
  }

  document.querySelectorAll('[data-ai-open]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const item = vaultMap[btn.getAttribute('data-ai-open')];
      if (!item || !promptModal) return;
      click(1150);
      hidePop();
      activePromptText = item.text;
      $('prompt-modal-title').textContent = item.name;
      renderPromptSheet(item);
      promptEdit.hidden = true;
      promptSheet.hidden = false;
      promptEditToggle.textContent = '✎ 改一改再复制';
      promptModal.hidden = false;
    });
  });

  if (promptEditToggle) {
    promptEditToggle.addEventListener('click', () => {
      click(1100);
      const editing = promptEdit.hidden;
      if (editing) {
        promptEdit.value = activePromptText;
        promptEdit.hidden = false;
        promptSheet.hidden = true;
        promptEditToggle.textContent = '↺ 回到分段视图';
        setTimeout(() => promptEdit.focus(), 30);
      } else {
        activePromptText = promptEdit.value;
        promptEdit.hidden = true;
        promptSheet.hidden = false;
        promptEditToggle.textContent = '✎ 改一改再复制';
      }
    });
  }

  const promptCopyBtn = $('prompt-copy-btn');
  if (promptCopyBtn) {
    promptCopyBtn.addEventListener('click', async () => {
      click(1420, 0.02);
      const text = promptEdit.hidden ? activePromptText : promptEdit.value;
      await copyText(text);
      toast('✦ 已复制纯文本提示词，直接粘贴给 AI');
      promptModal.hidden = true;
    });
  }

  const shelfIntro = {
    design: '下面是我收藏的设计参考。请先通读，然后从中挑出最适合我当前项目的 1 到 2 个，说明理由，再按它们的风格给出页面设计方案。只借鉴版式、配色和交互手感，不要照抄品牌元素。',
    learning: '下面是我收藏的学习资料。请先通读，提炼出它们共同的方法论，再结合我当前的项目给出 3 条可以直接落地的做法。',
    toolkit: '下面是我常用的 Skill、工作流和工具。请根据我当前的任务，推荐最该先用的 1 到 2 个，并说明怎么接入。',
  };

  document.querySelectorAll('[data-copy-shelf]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const shelf = btn.getAttribute('data-copy-shelf');
      const items = Object.values(vaultMap).filter((i) => i.shelf === shelf);
      if (!items.length) return;
      click(1420, 0.02);
      const lines = items.map((it, idx) => {
        let s = `${idx + 1}. ${it.name}${it.url ? '（' + it.url + '）' : ''}\n好在哪：${it.whyGood}`;
        if (it.borrow && it.borrow.length) s += `\n可借鉴：${it.borrow.join('；')}`;
        return s;
      });
      await copyText(`${shelfIntro[shelf] || ''}\n\n${lines.join('\n\n')}`);
      flashBtn(btn, `✓ 已复制 ${items.length} 条`);
      toast(`✦ 已把整组 ${items.length} 条参考复制给 AI`);
    });
  });

  /* ---------------------------------------------------------------------------
     7. Fill-in templates (human-friendly form → clean plain text)
     ------------------------------------------------------------------------- */
  const tplMap = window.__TEMPLATES_MAP__ || {};
  const tplModal = $('template-modal');
  const tplForm = $('tpl-fill-form');
  let activeTpl = null;

  document.querySelectorAll('[data-open-tpl]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tpl = tplMap[btn.getAttribute('data-open-tpl')];
      if (!tpl || !tplModal) return;
      click(1150);
      activeTpl = tpl;
      $('tpl-modal-title').textContent = tpl.title;
      $('tpl-modal-desc').textContent = tpl.desc;
      $('tpl-intro-text').textContent = tpl.aiIntro;
      tplForm.innerHTML = '';
      (tpl.fields || []).forEach((f, i) => {
        const wrap = document.createElement('div');
        wrap.className = 'tpl-field';
        const label = document.createElement('label');
        label.textContent = f.label;
        label.setAttribute('for', 'tpl-f-' + i);
        const input = document.createElement(f.multiline ? 'textarea' : 'input');
        input.id = 'tpl-f-' + i;
        input.placeholder = f.hint || '';
        if (f.multiline) input.rows = 2;
        wrap.appendChild(label);
        wrap.appendChild(input);
        tplForm.appendChild(wrap);
      });
      tplModal.hidden = false;
      setTimeout(() => { const first = tplForm.querySelector('input,textarea'); if (first) first.focus(); }, 40);
    });
  });

  const tplCopyBtn = $('tpl-modal-copy');
  if (tplCopyBtn) {
    tplCopyBtn.addEventListener('click', async () => {
      if (!activeTpl) return;
      click(1420, 0.02);
      const parts = (activeTpl.fields || []).map((f, i) => {
        const v = ($('tpl-f-' + i).value || '').trim() || '（待补充）';
        return v.includes('\n') ? `${f.label}：\n${v}` : `${f.label}：${v}`;
      });
      await copyText(`${activeTpl.aiIntro}\n\n${parts.join('\n\n')}`);
      toast('✦ 已复制「' + activeTpl.title + '」，直接粘贴给 AI');
      tplModal.hidden = true;
    });
  }
  const tplClear = $('tpl-clear-btn');
  if (tplClear) tplClear.addEventListener('click', () => { click(900); tplForm.reset(); });

  /* ---------------------------------------------------------------------------
     8. Swatches, CLI copy, product votes
     ------------------------------------------------------------------------- */
  document.querySelectorAll('[data-copy-hex]').forEach((dot) => {
    dot.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const hex = dot.getAttribute('data-copy-hex');
      click(1420, 0.016);
      await copyText(hex);
      toast('🎨 已复制色号 ' + hex);
    });
  });

  document.querySelectorAll('.copy-cmd-btn').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const cmd = btn.getAttribute('data-copy');
      click(1280);
      await copyText(cmd);
      const labelEl = btn.querySelector('.dcb-btn-label');
      const orig = labelEl ? labelEl.textContent : btn.textContent;
      if (labelEl) labelEl.textContent = '✓ 已复制';
      else btn.textContent = '✓ 已复制';
      btn.classList.add('is-copied');
      const card = btn.closest('.doc-codeblock');
      if (card) card.classList.add('is-copied');
      const preview = String(cmd || '').replace(/\s+/g, ' ').trim();
      toast('✓ 已复制：' + (preview.length > 36 ? preview.slice(0, 36) + '…' : preview));
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(() => {
        if (labelEl) labelEl.textContent = orig;
        else btn.textContent = orig;
        btn.classList.remove('is-copied');
        if (card) card.classList.remove('is-copied');
      }, 1600);
    });
  });

  document.addEventListener('click', async (e) => {
    const anchorBtn = e.target.closest('[data-copy-anchor]');
    if (!anchorBtn) return;
    e.preventDefault();
    e.stopPropagation();
    const hash = anchorBtn.getAttribute('data-copy-anchor') || '';
    const url = location.origin + location.pathname + hash;
    click(1200);
    await copyText(url);
    anchorBtn.classList.add('is-copied');
    if (history.replaceState && hash) history.replaceState(null, '', hash);
    toast('🔗 已复制本节直达链接');
    clearTimeout(anchorBtn._copyTimer);
    anchorBtn._copyTimer = setTimeout(() => anchorBtn.classList.remove('is-copied'), 1400);
  });

  let wants = {};
  try { wants = JSON.parse(localStorage.getItem('orbit-wants') || '{}'); } catch (e) {}
  document.querySelectorAll('[data-want-count]').forEach((el) => { el.textContent = wants[el.getAttribute('data-want-count')] || 0; });
  document.querySelectorAll('[data-want]').forEach((btn) => {
    const initId = btn.getAttribute('data-want');
    if (wants[initId] > 0) btn.classList.add('is-voted');
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-want');
      wants[id] = (wants[id] || 0) + 1;
      try { localStorage.setItem('orbit-wants', JSON.stringify(wants)); } catch (e) {}
      document.querySelectorAll(`[data-want-count="${id}"]`).forEach((el) => { el.textContent = wants[id]; });
      document.querySelectorAll(`[data-want="${id}"]`).forEach((b) => b.classList.add('is-voted'));
      btn.classList.remove('is-bump');
      void btn.offsetWidth;
      btn.classList.add('is-bump');
      click(1500, 0.02);
      toast('⚡ ＋1 已点亮，高票构想优先推进开发');
    });
  });

  /* ---------------------------------------------------------------------------
     9. Orbit workbench console
     ------------------------------------------------------------------------- */
  const wbButtons = Array.from(document.querySelectorAll('[data-wb-id]'));
  const dossierCard = $('wb-dossier');
  const consoleArea = $('workbench-console-area');
  const tourBar = $('console-tour-bar');
  const playFab = $('stage-autoplay-btn');
  const playIcon = $('stage-play-icon');
  let wbIndex = 0;
  let autoTour = true;
  let hoverPaused = false;
  let tourProgress = 0;

  if (consoleArea) {
    consoleArea.addEventListener('mouseenter', () => { hoverPaused = true; });
    consoleArea.addEventListener('mouseleave', () => { hoverPaused = false; });
  }

  function selectWb(idx, manual) {
    if (!wbButtons[idx] || !window.__WORKBENCH_ITEMS__) return;
    if (manual) click(1180);
    wbIndex = idx;
    tourProgress = 0;
    if (tourBar) tourBar.style.width = '0%';
    const btn = wbButtons[idx];
    const item = window.__WORKBENCH_ITEMS__[btn.getAttribute('data-wb-id')];
    if (!item) return;
    wbButtons.forEach((b) => b.classList.remove('is-selected'));
    btn.classList.add('is-selected');
    if (dossierCard) dossierCard.classList.add('is-switching');
    setTimeout(() => {
      $('wb-tier').textContent = item.tier;
      $('wb-badge').textContent = item.badge;
      $('wb-name').textContent = item.name;
      $('wb-summary').textContent = item.summary;
      $('wb-boundaries').textContent = item.boundaries;
      $('wb-skill').textContent = item.pairedSkill;
      const cb = $('wb-copy-btn');
      if (cb) cb.setAttribute('data-copy', item.pairedSkill);
      const scoresEl = $('wb-scores');
      if (scoresEl && item.scores) {
        scoresEl.innerHTML = item.scores
          .map((sc) => `<div class="score-meter"><div class="score-label-row"><span>${sc.label}</span><strong>${sc.val}%</strong></div><div class="score-track"><div class="score-fill" style="width:0%" data-w="${sc.val}"></div></div></div>`)
          .join('');
        requestAnimationFrame(() => scoresEl.querySelectorAll('[data-w]').forEach((f) => { f.style.width = f.getAttribute('data-w') + '%'; }));
      }
      $('wb-strengths').innerHTML = item.strengths.map((s) => '<li>' + s + '</li>').join('');
      const link = $('wb-article-link');
      if (link) {
        if (item.relatedSlug) {
          link.hidden = false;
          link.href = (window.__BASE_PATH__ || '') + '/read/' + item.relatedSlug;
          link.textContent = item.relatedTitle + ' →';
        } else {
          link.hidden = true;
          link.removeAttribute('href');
          link.textContent = '';
        }
      }
      if (dossierCard) dossierCard.classList.remove('is-switching');
    }, 130);
  }

  wbButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      autoTour = false;
      if (playIcon) playIcon.textContent = '▶';
      selectWb(idx, true);
    });
  });

  if (playFab && wbButtons.length) {
    playFab.addEventListener('click', () => {
      click(1050);
      autoTour = !autoTour;
      if (playIcon) playIcon.textContent = autoTour ? '❚❚' : '▶';
      toast(autoTour ? '▶ 自动巡航已开启' : '❚❚ 已锁定当前工位');
    });
    setInterval(() => {
      if (!autoTour || hoverPaused) return;
      tourProgress += 2.2;
      if (tourBar) tourBar.style.width = Math.min(100, tourProgress) + '%';
      if (tourProgress >= 100) selectWb((wbIndex + 1) % wbButtons.length, false);
    }, 100);
  }

  /* ---------------------------------------------------------------------------
     10. Reveal on scroll, count-up stats, terminal typing
     ------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.02, rootMargin: '0px 0px 140px 0px' });
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = (i % 3) * 35 + 'ms';
      io.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  const countEls = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && countEls.length) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const target = Number(el.getAttribute('data-count')) || 0;
        const start = performance.now();
        (function tick(now) {
          const p = Math.min(1, (now - start) / 900);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        })(start);
        cio.unobserve(el);
      });
    }, { threshold: 0.4 });
    countEls.forEach((el) => cio.observe(el));
  }

  const typeLine = $('term-type-line');
  if (typeLine) {
    const total = Object.keys(vaultMap).length;
    const msgs = [`✓ ${total} references · design / learning / toolkit`, '✓ every item ships with an AI-ready prompt', '→ next: Orbit MCP · search_vault()'];
    let mi = 0, ci = 0;
    (function typeTick() {
      const msg = msgs[mi];
      typeLine.textContent = msg.slice(0, ci) + '▍';
      ci++;
      if (ci > msg.length) {
        mi = (mi + 1) % msgs.length;
        ci = 0;
        setTimeout(typeTick, 1600);
      } else {
        setTimeout(typeTick, 38);
      }
    })();
  }

  /* ---------------------------------------------------------------------------
     11. Filters: catalog (free/pro) + vault shelves
     ------------------------------------------------------------------------- */
  const filterPills = document.querySelectorAll('[data-filter]');
  const catalogSearch = $('catalog-search');
  const articleCards = document.querySelectorAll('.card-shell[data-access]');
  const pressPills = document.querySelectorAll('[data-press]');
  const pressShelves = document.querySelectorAll('[data-press-shelf]');
  const pressEmpty = $('press-empty');
  let curFilter = 'all';
  let pressFilter = 'all';
  let curQuery = '';
  const noteSections = document.querySelectorAll('[data-note-section]');
  const noteLaneTabs = document.querySelectorAll('[data-note-lane]');
  const noteModuleTabs = document.querySelectorAll('[data-note-module]');
  const noteParams = new URLSearchParams(window.location.search);
  let noteLane = noteParams.get('lane') || 'all';
  let noteModule = noteParams.get('module') || 'all';
  if (!document.querySelector(`[data-note-lane="${noteLane}"]`)) noteLane = 'all';
  if (!document.querySelector(`[data-note-module="${noteModule}"]`)) noteModule = 'all';
  if (noteModule !== 'all') noteLane = 'company';

  function syncNoteUrl() {
    const url = new URL(window.location.href);
    if (noteLane === 'all') url.searchParams.delete('lane');
    else url.searchParams.set('lane', noteLane);
    if (noteModule === 'all') url.searchParams.delete('module');
    else url.searchParams.set('module', noteModule);
    history.replaceState(null, '', url);
  }

  function applyNotes() {
    noteSections.forEach((section) => {
      const id = section.getAttribute('data-note-section');
      const laneOn = noteLane === 'all' || noteLane === id;
      section.hidden = !laneOn;
      section.querySelectorAll('[data-note-module-block]').forEach((block) => {
        const mid = block.getAttribute('data-note-module-block');
        block.hidden = !laneOn || (noteModule !== 'all' && noteModule !== mid);
      });
      section.querySelectorAll('.card-shell[data-access]').forEach((card) => {
        const okA = curFilter === 'all' || card.getAttribute('data-access') === curFilter;
        const okQ = !curQuery || (card.getAttribute('data-search') || '').toLowerCase().includes(curQuery);
        card.style.display = okA && okQ ? '' : 'none';
      });
      section.querySelectorAll('[data-note-module-block]').forEach((block) => {
        const any = [...block.querySelectorAll('.card-shell')].some((card) => card.style.display !== 'none');
        const empty = block.querySelector('[data-note-empty]');
        if (empty) empty.hidden = any;
      });
      const any = [...section.querySelectorAll('.card-shell')].some((card) => card.style.display !== 'none');
      const empty = section.querySelector(':scope > [data-note-empty]');
      if (empty) empty.hidden = any;
    });
    markTabs(noteLaneTabs, 'data-note-lane', noteLane);
    markTabs(noteModuleTabs, 'data-note-module', noteModule);
  }

  function applyCatalog() {
    if (noteSections.length) {
      applyNotes();
      return;
    }
    articleCards.forEach((card) => {
      const okA = curFilter === 'all' || card.getAttribute('data-access') === curFilter;
      const okQ = !curQuery || (card.getAttribute('data-search') || '').toLowerCase().includes(curQuery);
      card.style.display = okA && okQ ? '' : 'none';
    });
  }
  function applyPress() {
    let shown = 0;
    pressShelves.forEach((shelf) => {
      const shelfOn = pressFilter === 'all' || shelf.getAttribute('data-press-shelf') === pressFilter;
      let shelfShown = 0;
      shelf.querySelectorAll('.book').forEach((book) => {
        const okQ = !curQuery || (book.getAttribute('data-search') || '').toLowerCase().includes(curQuery);
        const on = shelfOn && okQ;
        book.hidden = !on;
        if (on) shelfShown += 1;
      });
      shelf.hidden = shelfShown === 0;
      shown += shelfShown;
    });
    if (pressEmpty) pressEmpty.hidden = shown !== 0;
  }
  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      click(1120);
      filterPills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      curFilter = pill.getAttribute('data-filter');
      applyCatalog();
    });
  });
  noteLaneTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      click(980);
      noteLane = tab.getAttribute('data-note-lane') || 'all';
      if (noteLane !== 'company') noteModule = 'all';
      syncNoteUrl();
      applyNotes();
    });
  });
  noteModuleTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      click(980);
      noteModule = tab.getAttribute('data-note-module') || 'all';
      noteLane = 'company';
      syncNoteUrl();
      applyNotes();
    });
  });
  if (noteSections.length) applyNotes();
  pressPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      click(1120);
      pressPills.forEach((p) => {
        p.classList.remove('is-active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('is-active');
      pill.setAttribute('aria-selected', 'true');
      pressFilter = pill.getAttribute('data-press');
      applyPress();
    });
  });
  const seenList = $('seen-list');
  const seenHits = seenList ? [...seenList.querySelectorAll('.seen-hit')] : [];
  const seenEmpty = $('seen-empty');
  const seenTags = $('seen-tags');
  const seenEdit = $('seen-edit');
  const seenReset = $('seen-reset');
  const seenHint = $('seen-edit-hint');
  const seenRoom = document.querySelector('.seen-room');
  const seenParams = new URLSearchParams(window.location.search);
  let seenTag = seenParams.get('tag') || 'all';
  const SEEN_KEY = 'orbit-seen-tags';
  let seenDefaults = { colors: {}, pieces: {} };
  const seenDefaultEl = $('seen-defaults');
  if (seenDefaultEl) {
    try { seenDefaults = JSON.parse(seenDefaultEl.textContent); } catch (err) { seenDefaults = { colors: {}, pieces: {} }; }
  }
  const seenColors = {};
  let seenExtra = new Set();
  let seenDropped = new Set();
  const escSeen = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tagsOf = (el) => (el.getAttribute('data-tags') || '').split(',').filter(Boolean);
  function seenColor(tag) {
    if (seenColors[tag]) return seenColors[tag];
    if (seenDefaults.colors[tag]) return seenDefaults.colors[tag];
    let hue = 0;
    for (const ch of String(tag)) hue = (hue * 33 + ch.codePointAt(0)) % 360;
    const sat = 0.62;
    const light = 0.42;
    const a = sat * Math.min(light, 1 - light);
    const f = (n) => {
      const k = (n + hue / 30) % 12;
      const c = light - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * c).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  }
  const seenEditors = () => [...document.querySelectorAll('.post-card.seen-hit[data-slug], [data-piece][data-slug]')];
  function knownTags() {
    const pref = ['Agent', 'AI编程', '提示词', '设计审美', '视频创作', '视觉生图', '自媒体', '产品思维', '认知判断', '表达写作', '学习成长', '创业出海'];
    const set = new Set();
    const keep = (tag) => {
      if (tag && tag !== '全部' && !seenDropped.has(tag)) set.add(tag);
    };
    pref.forEach(keep);
    Object.keys(seenDefaults.colors || {}).forEach(keep);
    seenExtra.forEach(keep);
    Object.keys(seenColors).forEach(keep);
    seenEditors().forEach((el) => tagsOf(el).forEach(keep));
    const rest = [...set].filter((tag) => !pref.includes(tag)).sort((a, b) => a.localeCompare(b, 'zh'));
    return [...pref.filter((tag) => set.has(tag)), ...rest];
  }
  function refreshTagList() {
    let list = $('seen-tag-list');
    if (!list) {
      list = document.createElement('datalist');
      list.id = 'seen-tag-list';
      document.body.appendChild(list);
    }
    list.innerHTML = knownTags().map((tag) => `<option value="${escSeen(tag)}"></option>`).join('');
  }
  function paintSuggest(card) {
    const box = card.querySelector('.tag-suggest');
    if (!box) return;
    const have = new Set(tagsOf(card));
    const missing = knownTags().filter((tag) => !have.has(tag));
    box.innerHTML = missing.length
      ? `<span>加到这篇</span>${missing.map((tag) => `<button type="button" class="tag-suggest-btn" data-add-tag="${escSeen(tag)}" style="--tag:${seenColor(tag)}">${escSeen(tag)}</button>`).join('')}`
      : '';
  }
  function paintQuiet(row) {
    const foot = row.querySelector('.post-foot');
    if (!foot) return;
    foot.querySelectorAll('.post-tag').forEach((node) => node.remove());
    tagsOf(row).forEach((tag) => {
      const chip = document.createElement('span');
      chip.className = 'post-tag is-quiet';
      chip.dataset.tag = tag;
      chip.style.setProperty('--tag', seenColor(tag));
      chip.textContent = tag;
      foot.appendChild(chip);
    });
  }
  function paintCard(card) {
    const box = card.querySelector('.post-tags');
    if (!box) return;
    const form = box.querySelector('.tag-add');
    box.querySelectorAll('.post-tag').forEach((node) => node.remove());
    tagsOf(card).forEach((tag) => {
      const color = seenColor(tag);
      const chip = document.createElement('span');
      chip.className = 'post-tag';
      chip.dataset.tag = tag;
      chip.style.setProperty('--tag', color);
      chip.innerHTML = `<label class="tag-swatch"><input type="color" value="${color}" data-color-for="${escSeen(tag)}" aria-label="改${escSeen(tag)}的颜色"></label><button type="button" class="tag-name">${escSeen(tag)}</button><button type="button" class="tag-x" aria-label="从这篇拿掉${escSeen(tag)}">×</button>`;
      box.insertBefore(chip, form);
    });
    paintSuggest(card);
  }
  function seenCounts() {
    const counts = new Map();
    seenHits.forEach((el) => tagsOf(el).forEach((tag) => counts.set(tag, (counts.get(tag) || 0) + 1)));
    return counts;
  }
  function renderSeenRail() {
    if (!seenTags) return;
    const counts = seenCounts();
    const tags = knownTags();
    const allOn = seenTag === 'all';
    seenTags.innerHTML = `<span class="seen-tag is-all${allOn ? ' is-active' : ''}" data-seen-tag="all" aria-selected="${allOn}"><button type="button" class="seen-tag-name">全部</button> <span class="lane-count">${seenHits.length}</span></span>${tags
      .map((tag) => {
        const color = seenColor(tag);
        const on = tag === seenTag;
        return `<span class="seen-tag${on ? ' is-active' : ''}" data-seen-tag="${escSeen(tag)}" data-tag="${escSeen(tag)}" style="--tag:${color}" aria-selected="${on}"><i class="tag-dot" aria-hidden="true"></i><button type="button" class="seen-tag-name">${escSeen(tag)}</button> <span class="lane-count">${counts.get(tag) || 0}</span><button type="button" class="tag-x" data-drop-tag="${escSeen(tag)}" aria-label="删掉标签${escSeen(tag)}">×</button></span>`;
      })
      .join('')}<form class="tag-add rail-new"><input type="text" maxlength="16" placeholder="新标签" aria-label="添加一个新标签" list="seen-tag-list" /></form>`;
  }
  function applySeenColor(tag, color) {
    seenColors[tag] = color;
    const sel = CSS.escape(tag);
    document.querySelectorAll(`[data-tag="${sel}"]`).forEach((el) => el.style.setProperty('--tag', color));
    const input = document.querySelector(`[data-color-for="${sel}"]`);
    if (input && input.value.toLowerCase() !== color.toLowerCase()) input.value = color;
  }
  function readSavedSeen() {
    try {
      const raw = JSON.parse(localStorage.getItem(SEEN_KEY) || 'null');
      if (!raw || typeof raw !== 'object') return { colors: {}, bySlug: {} };
      return { colors: raw.colors || {}, bySlug: raw.bySlug || {}, extra: raw.extra, dropped: raw.dropped };
    } catch (err) {
      return { colors: {}, bySlug: {} };
    }
  }
  function saveSeen() {
    const prev = readSavedSeen();
    const bySlug = { ...prev.bySlug };
    seenEditors().forEach((card) => {
      const slug = card.getAttribute('data-slug');
      if (!slug) return;
      const tags = tagsOf(card);
      const orig = seenDefaults.pieces[slug] || [];
      if (tags.join('\n') === orig.join('\n')) delete bySlug[slug];
      else bySlug[slug] = tags;
    });
    const colors = { ...prev.colors };
    Object.entries(seenColors).forEach(([tag, color]) => {
      if (!color || color === seenDefaults.colors[tag]) delete colors[tag];
      else colors[tag] = color;
    });
    seenDropped.forEach((tag) => delete colors[tag]);
    const extra = [...seenExtra].filter((tag) => !seenDropped.has(tag) && !seenDefaults.colors[tag]);
    const dropped = [...seenDropped];
    if (!Object.keys(bySlug).length && !Object.keys(colors).length && !extra.length && !dropped.length) localStorage.removeItem(SEEN_KEY);
    else localStorage.setItem(SEEN_KEY, JSON.stringify({ colors, bySlug, extra, dropped }));
    refreshTagList();
  }
  function loadSeen() {
    const saved = readSavedSeen();
    seenExtra = new Set(Array.isArray(saved.extra) ? saved.extra : []);
    seenDropped = new Set(Array.isArray(saved.dropped) ? saved.dropped : []);
    Object.assign(seenColors, saved.colors || {});
    Object.entries(saved.bySlug || {}).forEach(([slug, tags]) => {
      if (!Array.isArray(tags)) return;
      const clean = tags.map((tag) => String(tag).trim()).filter(Boolean).join(',');
      document.querySelectorAll(`[data-slug="${CSS.escape(slug)}"]`).forEach((el) => el.setAttribute('data-tags', clean));
    });
    seenEditors().forEach((el) => {
      if (el.querySelector('.post-tags')) paintCard(el);
    });
    document.querySelectorAll('.post-row[data-slug]').forEach((row) => paintQuiet(row));
    renderSeenRail();
    refreshTagList();
  }
  const RS_KEY = 'orbit-read-status-v1';
  const RS_VALID = new Set(['unread', 'must', 'read', 'reread']);
  const RS_META = {
    unread: { label: '未读', rowText: '未读', toast: '○ 已恢复为「未读」' },
    must: { label: '必精读', rowText: '★ 必精读', toast: '★ 已标为「必精读」· 优先好好看' },
    read: { label: '已读', rowText: '✓ 已读', toast: '✓ 已标为「已读」' },
    reread: { label: '待二刷', rowText: '↻ 待二刷', toast: '↻ 已标为「待二刷」· 留着深入复盘' },
  };
  let seenStatus = seenParams.get('status') || 'all';
  if (!['all', 'unread', 'must', 'read', 'reread'].includes(seenStatus)) seenStatus = 'all';

  function loadReadMap() {
    try {
      const raw = JSON.parse(localStorage.getItem(RS_KEY) || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch (err) {
      return {};
    }
  }
  function saveReadMap(map) {
    try {
      const clean = {};
      Object.entries(map || {}).forEach(([slug, entry]) => {
        if (!slug || !entry) return;
        const st = typeof entry === 'string' ? entry : entry.status;
        if (st && st !== 'unread' && RS_VALID.has(st)) {
          clean[slug] = typeof entry === 'string'
            ? { status: st, updatedAt: Date.now(), reads: st === 'read' || st === 'reread' ? 1 : 0 }
            : { status: st, updatedAt: Number(entry.updatedAt) || Date.now(), reads: Number(entry.reads) || 0, auto: Boolean(entry.auto) };
        }
      });
      if (!Object.keys(clean).length) localStorage.removeItem(RS_KEY);
      else localStorage.setItem(RS_KEY, JSON.stringify(clean));
    } catch (err) {}
  }
  function getReadEntry(slug) {
    const map = loadReadMap();
    const raw = map[slug];
    if (!raw) return { status: 'unread', updatedAt: 0, reads: 0 };
    if (typeof raw === 'string') return { status: RS_VALID.has(raw) ? raw : 'unread', updatedAt: 0, reads: 0 };
    return {
      status: RS_VALID.has(raw.status) ? raw.status : 'unread',
      updatedAt: Number(raw.updatedAt) || 0,
      reads: Number(raw.reads) || 0,
      auto: Boolean(raw.auto),
    };
  }
  function getReadStatus(slug) {
    return getReadEntry(slug).status;
  }
  function fmtShortDate(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    if (Number.isNaN(d.getTime())) return '';
    return `${d.getMonth() + 1}/${d.getDate()}`;
  }
  function setReadStatus(slug, nextStatus, opts = {}) {
    if (!slug || !RS_VALID.has(nextStatus)) return 'unread';
    const map = loadReadMap();
    const prev = getReadEntry(slug);
    if (nextStatus === 'unread') {
      delete map[slug];
    } else {
      const bump = (nextStatus === 'read' || nextStatus === 'reread') && prev.status !== nextStatus ? 1 : 0;
      map[slug] = {
        status: nextStatus,
        updatedAt: Date.now(),
        reads: Math.max(prev.reads + bump, nextStatus === 'read' || nextStatus === 'reread' ? 1 : 0),
        auto: Boolean(opts.auto),
      };
    }
    saveReadMap(map);
    syncAllReadStatusUI();
    if (seenList) applySeen();
    if (!opts.silent) {
      click(nextStatus === 'unread' ? 680 : 1040);
      toast(opts.toastMsg || RS_META[nextStatus].toast);
    }
    return nextStatus;
  }

  function paintReadStatusCard(card) {
    const slug = card.getAttribute('data-slug');
    if (!slug) return;
    const entry = getReadEntry(slug);
    const st = entry.status;
    card.setAttribute('data-read-status', st);
    const badge = card.querySelector('[data-rs-badge]');
    if (badge) {
      badge.className = `rs-badge is-${st}`;
      const dt = st !== 'unread' && entry.updatedAt ? ` · ${fmtShortDate(entry.updatedAt)}` : '';
      const ico = st === 'must' ? '★ ' : st === 'read' ? '✓ ' : st === 'reread' ? '↻ ' : '';
      badge.innerHTML = st === 'unread'
        ? '<i class="rs-dot" aria-hidden="true"></i><span class="rs-label">未读</span>'
        : `<span class="rs-label">${ico}${RS_META[st].label}${dt}</span>`;
    }
    card.querySelectorAll('.rs-quick-btn[data-rs-set]').forEach((btn) => {
      const active = btn.getAttribute('data-rs-set') === st;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function paintReadStatusRow(row) {
    const slug = row.getAttribute('data-slug');
    if (!slug) return;
    const st = getReadStatus(slug);
    row.setAttribute('data-read-status', st);
    const badge = row.querySelector('[data-rs-row-badge]');
    if (!badge) return;
    if (st === 'unread') {
      badge.hidden = true;
      badge.className = 'rs-row-badge';
      badge.textContent = '';
    } else {
      badge.hidden = false;
      badge.className = `rs-row-badge is-${st}`;
      badge.textContent = RS_META[st].rowText;
    }
  }

  function paintReadStatusReader(slug) {
    if (!slug) return;
    const entry = getReadEntry(slug);
    const st = entry.status;
    const dt = entry.updatedAt ? fmtShortDate(entry.updatedAt) : '';
    document.querySelectorAll(`[data-rs-reader-bar="${CSS.escape(slug)}"]`).forEach((bar) => {
      bar.setAttribute('data-read-status', st);
      bar.querySelectorAll('.rss-btn[data-rs-set]').forEach((btn) => {
        const active = btn.getAttribute('data-rs-set') === st;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      const meta = bar.querySelector('[data-rs-meta]');
      if (meta) {
        if (st === 'unread') meta.textContent = '';
        else meta.textContent = `${entry.auto ? '自动标记' : '已标记'}${dt ? ` · ${dt}` : ''}`;
      }
    });
    document.querySelectorAll(`[data-rs-checkin="${CSS.escape(slug)}"]`).forEach((box) => {
      box.setAttribute('data-read-status', st);
      box.querySelectorAll('.rrc-btn[data-rs-set]').forEach((btn) => {
        const t = btn.getAttribute('data-rs-set');
        if (t === 'unread') {
          btn.hidden = st === 'unread';
        } else {
          const active = t === st;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        }
      });
      const titleEl = box.querySelector('[data-rs-checkin-title]');
      const subEl = box.querySelector('[data-rs-checkin-sub]');
      if (titleEl && subEl) {
        if (st === 'must') {
          titleEl.textContent = '★ 已加入「必精读」清单';
          subEl.textContent = '在阅读系统顶部点「必精读」即可随时筛出来专注精读。';
        } else if (st === 'read') {
          titleEl.textContent = `✓ 已标为「已读」${dt ? `（${dt}）` : ''}`;
          subEl.textContent = '如果这篇值得二次深入拆解或复盘实操，可以顺手改标为「待二刷」。';
        } else if (st === 'reread') {
          titleEl.textContent = `↻ 已加入「待二刷」深度清单${dt ? `（${dt}）` : ''}`;
          subEl.textContent = '下次复盘时在阅读系统一键筛选「待二刷」，直接回来看这一篇。';
        } else {
          titleEl.textContent = '读完这篇了？顺手做个标记';
          subEl.textContent = '自动保存在本地浏览器，回到阅读系统一眼分清未读、必精读、已读与待二刷。';
        }
      }
    });
  }

  function updateSeenStatusRailCounts() {
    if (!seenList) return;
    const tally = { all: seenHits.length, unread: 0, must: 0, read: 0, reread: 0 };
    seenHits.forEach((el) => {
      const st = getReadStatus(el.getAttribute('data-slug'));
      tally[st] = (tally[st] || 0) + 1;
    });
    Object.entries(tally).forEach(([k, v]) => {
      document.querySelectorAll(`[data-rs-count="${k}"]`).forEach((node) => {
        node.textContent = String(v);
      });
    });
    document.querySelectorAll('[data-seen-status]').forEach((btn) => {
      const on = btn.getAttribute('data-seen-status') === seenStatus;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const progressEl = $('rs-progress-note');
    if (progressEl) {
      const marked = tally.must + tally.read + tally.reread;
      progressEl.textContent = `已标记 ${marked} / ${tally.all}`;
    }
  }

  function syncAllReadStatusUI() {
    if (seenList) {
      seenHits.forEach((card) => paintReadStatusCard(card));
      updateSeenStatusRailCounts();
    }
    document.querySelectorAll('.post-row[data-slug]').forEach((row) => paintReadStatusRow(row));
    const readerEl = $('reader-sheet');
    if (readerEl) {
      const rSlug = readerEl.getAttribute('data-reader-slug');
      if (rSlug) paintReadStatusReader(rSlug);
    }
  }

  function selectSeenStatus(next) {
    seenStatus = ['all', 'unread', 'must', 'read', 'reread'].includes(next) ? next : 'all';
    const url = new URL(window.location.href);
    if (seenStatus === 'all') url.searchParams.delete('status');
    else url.searchParams.set('status', seenStatus);
    history.replaceState(null, '', url);
    updateSeenStatusRailCounts();
    applySeen();
  }

  function selectSeenTag(next) {
    seenTag = next || 'all';
    const url = new URL(window.location.href);
    if (seenTag === 'all') url.searchParams.delete('tag');
    else url.searchParams.set('tag', seenTag);
    history.replaceState(null, '', url);
    applySeen();
  }
  function applySeen() {
    seenHits.forEach((el) => {
      const slug = el.getAttribute('data-slug') || '';
      const tags = tagsOf(el);
      const blob = `${el.getAttribute('data-search') || ''} ${tags.join(' ')}`.toLowerCase();
      const okTag = seenTag === 'all' || tags.includes(seenTag);
      const okStatus = seenStatus === 'all' || getReadStatus(slug) === seenStatus;
      const okQ = !curQuery || blob.includes(curQuery);
      el.hidden = !(okTag && okStatus && okQ);
    });
    if (seenEmpty) seenEmpty.hidden = seenHits.some((el) => !el.hidden);
    document.querySelectorAll('[data-seen-tag]').forEach((tab) => {
      const on = tab.getAttribute('data-seen-tag') === seenTag;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    updateSeenStatusRailCounts();
    packSeen();
  }
  const SEEN_SORT_KEY = 'orbit-seen-sort';
  let seenSort = 'added';
  try { if (localStorage.getItem(SEEN_SORT_KEY) === 'shelf') seenSort = 'shelf'; } catch (err) {}
  function paintSeenSort() {
    document.querySelectorAll('[data-seen-sort]').forEach((btn) => {
      const on = btn.getAttribute('data-seen-sort') === seenSort;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  function packSeen() {
    if (!seenList) return;
    const n = window.matchMedia('(max-width: 800px)').matches ? 1 : 2;
    let cols = [...seenList.querySelectorAll(':scope > .seen-col')];
    if (cols.length !== n) {
      cols.forEach((col) => {
        while (col.firstChild) seenList.appendChild(col.firstChild);
        col.remove();
      });
      cols = [];
      for (let i = 0; i < n; i += 1) {
        const col = document.createElement('div');
        col.className = 'seen-col';
        seenList.appendChild(col);
        cols.push(col);
      }
    }
    const heights = cols.map(() => 0);
    [...seenHits].sort((a, b) => {
      if (seenSort === 'added') {
        const byAdded = (b.getAttribute('data-added') || '').localeCompare(a.getAttribute('data-added') || '');
        if (byAdded) return byAdded;
      }
      return Number(a.dataset.pack) - Number(b.dataset.pack);
    }).forEach((card) => {
      if (card.hidden) {
        cols[0].appendChild(card);
        return;
      }
      let idx = 0;
      for (let i = 1; i < n; i += 1) if (heights[i] < heights[idx]) idx = i;
      cols[idx].appendChild(card);
      heights[idx] += card.offsetHeight + 10;
    });
    seenList.classList.add('is-packed');
    paintSeenSort();
  }
  function cleanTag(raw) {
    return String(raw || '').trim().replace(/[,，"'<>]/g, '');
  }
  function rememberTag(tag) {
    seenDropped.delete(tag);
    if (!seenDefaults.colors[tag]) seenExtra.add(tag);
  }
  function dropTag(tag) {
    if (!tag || tag === '全部') return;
    seenDropped.add(tag);
    seenExtra.delete(tag);
    delete seenColors[tag];
    const was = seenTag === tag;
    if (was) seenTag = 'all';
    document.querySelectorAll('[data-slug]').forEach((el) => {
      const next = tagsOf(el).filter((item) => item !== tag);
      if (next.join('\n') === tagsOf(el).join('\n')) return;
      el.setAttribute('data-tags', next.join(','));
      if (el.querySelector('.post-tags')) paintCard(el);
      else if (el.classList.contains('post-row')) paintQuiet(el);
    });
    seenEditors().forEach((el) => paintSuggest(el));
    renderSeenRail();
    saveSeen();
    if (!seenList) return;
    if (was) selectSeenTag('all');
    else applySeen();
  }
  function createTag(raw) {
    const tag = cleanTag(raw);
    if (!tag || tag === '全部') return false;
    rememberTag(tag);
    renderSeenRail();
    seenEditors().forEach((card) => paintSuggest(card));
    saveSeen();
    return true;
  }
  function addTag(card, raw) {
    const tag = cleanTag(raw);
    if (!tag || tag === '全部' || tagsOf(card).includes(tag)) return false;
    rememberTag(tag);
    card.setAttribute('data-tags', [...tagsOf(card), tag].join(','));
    paintCard(card);
    renderSeenRail();
    saveSeen();
    if (seenList) applySeen();
    return true;
  }
  if (seenList) {
    seenHits.forEach((card, i) => { card.dataset.pack = String(i); });
    seenList.querySelectorAll('img.post-cover').forEach((img) => {
      if (!img.complete) img.addEventListener('load', () => packSeen(), { once: true });
    });
    let packTimer = 0;
    window.addEventListener('resize', () => {
      clearTimeout(packTimer);
      packTimer = setTimeout(packSeen, 80);
    });
  }
  if (seenList || document.querySelector('[data-piece]')) {
    loadSeen();
    if (seenList && seenTag !== 'all' && !document.querySelector(`[data-seen-tag="${CSS.escape(seenTag)}"]`)) seenTag = 'all';
    document.querySelectorAll('[data-seen-sort]').forEach((btn) => {
      btn.addEventListener('click', () => {
        seenSort = btn.getAttribute('data-seen-sort') === 'shelf' ? 'shelf' : 'added';
        try { localStorage.setItem(SEEN_SORT_KEY, seenSort); } catch (err) {}
        packSeen();
      });
    });
    if (seenTags) {
      seenTags.addEventListener('click', (e) => {
        const drop = e.target.closest('[data-drop-tag]');
        if (drop) {
          if (!seenRoom.classList.contains('is-editing')) return;
          const tag = drop.getAttribute('data-drop-tag');
          if (!window.confirm(`删掉标签「${tag}」？每一篇上的这个标签都会拿掉。`)) return;
          dropTag(tag);
          return;
        }
        if (e.target.closest('input, label, .tag-x')) return;
        const tab = e.target.closest('[data-seen-tag]');
        if (!tab) return;
        click(980);
        selectSeenTag(tab.getAttribute('data-seen-tag') || 'all');
      });
    }
    document.addEventListener('input', (e) => {
      const input = e.target.closest('.post-tag input[type="color"][data-color-for]');
      if (!input) return;
      applySeenColor(input.getAttribute('data-color-for'), input.value);
      seenEditors().forEach((card) => paintSuggest(card));
      saveSeen();
    });
    document.addEventListener('click', (e) => {
      const card = e.target.closest('.post-card.seen-hit, [data-piece]');
      if (!card) return;
      const editing = card.closest('.seen-room.is-editing, .reader-piece.is-editing');
      const addBtn = e.target.closest('[data-add-tag]');
      if (addBtn && addBtn.closest('.tag-suggest')) {
        if (!editing) return;
        addTag(card, addBtn.getAttribute('data-add-tag'));
        return;
      }
      const remove = e.target.closest('.tag-x');
      if (remove) {
        if (!editing) return;
        const tag = remove.closest('.post-tag').dataset.tag;
        card.setAttribute('data-tags', tagsOf(card).filter((item) => item !== tag).join(','));
        if (seenList && seenTag === tag && !seenHits.some((el) => tagsOf(el).includes(tag))) seenTag = 'all';
        paintCard(card);
        renderSeenRail();
        saveSeen();
        if (seenList) applySeen();
        return;
      }
      const name = e.target.closest('.tag-name');
      if (!name || editing) return;
      const tag = name.closest('.post-tag').dataset.tag;
      if (card.hasAttribute('data-piece')) {
        window.location.href = `${window.__BASE_PATH__ || ''}/curated?tag=${encodeURIComponent(tag)}`;
        return;
      }
      click(980);
      selectSeenTag(tag);
    });
    document.addEventListener('submit', (e) => {
      const form = e.target.closest('.tag-add');
      if (!form) return;
      e.preventDefault();
      const input = form.querySelector('input');
      const card = form.closest('.post-card.seen-hit, [data-piece]');
      if (!card) {
        if (!seenRoom || !seenRoom.classList.contains('is-editing')) return;
        createTag(input.value);
        input.value = '';
        return;
      }
      if (!card.closest('.seen-room.is-editing, .reader-piece.is-editing')) return;
      const added = addTag(card, input.value);
      input.value = '';
      if (added) {
        const again = card.querySelector('.tag-add input');
        if (again) again.focus();
      }
    });
    if (seenEdit && seenRoom) {
      seenEdit.addEventListener('click', () => {
        const on = seenRoom.classList.toggle('is-editing');
        seenEdit.textContent = on ? '完成' : '管理标签';
        if (seenReset) seenReset.hidden = !on;
        if (on) seenEditors().forEach((card) => paintSuggest(card));
        packSeen();
      });
    }
    if (seenReset && seenList) {
      seenReset.addEventListener('click', () => {
        localStorage.removeItem(SEEN_KEY);
        window.location.reload();
      });
    }
    const readerEdit = $('reader-tag-edit');
    const readerPiece = document.querySelector('[data-piece]');
    const readerReset = $('reader-tag-reset');
    if (readerEdit && readerPiece) {
      readerEdit.addEventListener('click', () => {
        const on = readerPiece.classList.toggle('is-editing');
        readerEdit.textContent = on ? '完成' : '管理这篇';
        if (readerReset) readerReset.hidden = !on;
        if (on) paintSuggest(readerPiece);
      });
    }
    if (readerReset && readerPiece) {
      readerReset.addEventListener('click', () => {
        const slug = readerPiece.getAttribute('data-slug');
        const orig = (seenDefaults.pieces[slug] || []).filter((tag) => !seenDropped.has(tag));
        readerPiece.setAttribute('data-tags', orig.join(','));
        paintCard(readerPiece);
        saveSeen();
      });
    }
    if (seenList) applySeen();
  }
  // Initialize reading status across /curated/, homepage rows, related rows, and /read/<slug>/
  (function initReadingStatus() {
    let readerManualTouched = false;
    let readerAutoMarked = false;
    const pageEnteredAt = Date.now();

    syncAllReadStatusUI();

    document.addEventListener('click', (e) => {
      const filterBtn = e.target.closest('[data-seen-status]');
      if (filterBtn && seenList) {
        click(960);
        selectSeenStatus(filterBtn.getAttribute('data-seen-status') || 'all');
        return;
      }

      const setBtn = e.target.closest('[data-rs-set][data-rs-slug]');
      if (setBtn) {
        e.preventDefault();
        e.stopPropagation();
        const slug = setBtn.getAttribute('data-rs-slug');
        const target = setBtn.getAttribute('data-rs-set');
        const cur = getReadStatus(slug);
        const isToggleable = setBtn.classList.contains('rs-quick-btn') || (setBtn.classList.contains('rrc-btn') && target !== 'unread');
        const next = isToggleable && cur === target ? 'unread' : target;
        readerManualTouched = true;
        setReadStatus(slug, next);
      }
    });

    // Export / Import JSON backup on /curated/
    const exportBtn = $('rs-export-btn');
    const importBtn = $('rs-import-btn');
    const importFile = $('rs-import-file');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const data = loadReadMap();
        const count = Object.keys(data).length;
        const payload = { version: 1, exportedAt: new Date().toISOString(), items: data };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `orbit-reading-marks-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
        toast(count ? `✓ 已导出 ${count} 条阅读标记备份` : '当前暂无已标记记录，已导出空备份');
      });
    }
    if (importBtn && importFile) {
      importBtn.addEventListener('click', () => importFile.click());
      importFile.addEventListener('change', () => {
        const file = importFile.files && importFile.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || '{}'));
            const incoming = parsed && parsed.items && typeof parsed.items === 'object' ? parsed.items : parsed;
            if (!incoming || typeof incoming !== 'object') throw new Error('invalid');
            const merged = loadReadMap();
            let imported = 0;
            Object.entries(incoming).forEach(([slug, val]) => {
              const st = typeof val === 'string' ? val : val && val.status;
              if (slug && RS_VALID.has(st) && st !== 'unread') {
                merged[slug] = typeof val === 'string'
                  ? { status: st, updatedAt: Date.now(), reads: 1 }
                  : { status: st, updatedAt: Number(val.updatedAt) || Date.now(), reads: Number(val.reads) || 1 };
                imported += 1;
              }
            });
            saveReadMap(merged);
            syncAllReadStatusUI();
            if (seenList) applySeen();
            toast(`✓ 已恢复 ${imported} 条阅读状态标记`);
          } catch (err) {
            toast('导入失败：请选择有效的阅读标记 JSON 文件');
          } finally {
            importFile.value = '';
          }
        };
        reader.readAsText(file);
      });
    }

    // Gentle auto-mark as "read" when scrolling >= 75% on an unread article after >= 5s
    const readerEl = $('reader-sheet');
    const readerSlug = readerEl ? readerEl.getAttribute('data-reader-slug') : '';
    if (readerEl && readerSlug) {
      let checkTimer = 0;
      const checkAutoRead = () => {
        if (readerManualTouched || readerAutoMarked) return;
        if (getReadStatus(readerSlug) !== 'unread') return;
        if (Date.now() - pageEnteredAt < 5000) return;
        const rect = readerEl.getBoundingClientRect();
        const total = Math.max(readerEl.scrollHeight - window.innerHeight, 1);
        const passed = Math.max(0, -rect.top);
        const pct = passed / total;
        if (pct >= 0.75) {
          readerAutoMarked = true;
          setReadStatus(readerSlug, 'read', {
            auto: true,
            toastMsg: '✓ 已自动标为「已读」· 值得深挖可点「待二刷」',
          });
        }
      };
      window.addEventListener('scroll', () => {
        clearTimeout(checkTimer);
        checkTimer = setTimeout(checkAutoRead, 350);
      }, { passive: true });
    }

    // Live sync across open browser tabs
    window.addEventListener('storage', (e) => {
      if (e.key === RS_KEY) {
        syncAllReadStatusUI();
        if (seenList) applySeen();
      }
    });
  })();
  if (catalogSearch) {
    catalogSearch.addEventListener('input', (e) => {
      curQuery = e.target.value.trim().toLowerCase();
      if (seenHits.length) applySeen();
      else if (pressShelves.length) applyPress();
      else applyCatalog();
    });
  }

  if (canHover) {
    document.querySelectorAll('.book').forEach((book) => {
      book.addEventListener('mousemove', (e) => {
        const r = book.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        book.style.setProperty('--tilt-x', (ny * -8).toFixed(2) + 'deg');
        book.style.setProperty('--tilt-y', (nx * 12).toFixed(2) + 'deg');
      });
      book.addEventListener('mouseleave', () => {
        book.style.removeProperty('--tilt-x');
        book.style.removeProperty('--tilt-y');
      });
    });
  }

  const shelfTabs = document.querySelectorAll('[data-shelf-filter]');
  const shelfGroups = document.querySelectorAll('[data-shelf-group]');
  const laneTabs = document.querySelectorAll('[data-lane-filter]');
  const vaultSearch = $('vault-search');
  let activeShelf = 'all';
  let activeLane = 'all';
  let vaultQuery = '';
  let vaultFilterKey = '';
  const VAULT_ORDER_KEY = 'orbit-vault-order';
  let vaultOrder = 'module';
  try {
    if (localStorage.getItem(VAULT_ORDER_KEY) === 'added') vaultOrder = 'added';
  } catch (e) {}
  const timeGrid = $('vault-time');
  const timeNote = $('vault-time-note');
  const timeEmpty = $('vault-time-empty');
  function markTabs(tabs, attr, value) {
    tabs.forEach((tab) => {
      const on = tab.getAttribute(attr) === value;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }
  function paintMarks(root, want) {
    let shown = 0;
    let extraHit = false;
    root.querySelectorAll('.mark-card, .vault-card').forEach((card) => {
      const okQ = !vaultQuery || (card.getAttribute('data-vault-search') || '').toLowerCase().includes(vaultQuery);
      const show = want && okQ;
      card.style.display = show ? '' : 'none';
      if (show) {
        shown += 1;
        if (card.hasAttribute('data-mark-extra')) extraHit = true;
      }
    });
    const stage = root.querySelector('.mark-stage');
    if (stage) {
      const any = [...stage.querySelectorAll('.mark-card')].some((card) => card.style.display !== 'none');
      stage.hidden = !any;
    }
    return { shown, extraHit };
  }
  function syncExpand(root, wantOpen) {
    if (root.classList.contains('is-shut')) wantOpen = false;
    root.classList.toggle('is-hit', wantOpen);
    const btn = root.querySelector('[data-lane-expand]');
    if (!btn) return;
    const extraShown = [...root.querySelectorAll('[data-mark-extra]')].some((card) => card.style.display !== 'none');
    btn.hidden = !!vaultQuery && !extraShown;
    const on = root.classList.contains('is-open') || root.classList.contains('is-hit');
    btn.setAttribute('aria-expanded', on ? 'true' : 'false');
  }
  function syncOrderButtons() {
    document.querySelectorAll('[data-vault-order]').forEach((btn) => {
      const on = btn.getAttribute('data-vault-order') === vaultOrder;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const root = $('vault-gallery-root');
    if (root) root.setAttribute('data-order', vaultOrder);
  }
  function parkForTime() {
    if (!timeGrid || timeGrid.dataset.parked === '1') return;
    const cards = [...document.querySelectorAll('#shelf-design .mark-card')];
    cards.forEach((card) => {
      const marker = document.createComment('vault-slot');
      card.parentNode.insertBefore(marker, card);
      card.__vaultSlot = marker;
    });
    cards.sort((a, b) => {
      const byAdded = (b.getAttribute('data-added') || '').localeCompare(a.getAttribute('data-added') || '');
      if (byAdded) return byAdded;
      const name = (card) => (card.querySelector('h3') ? card.querySelector('h3').textContent : '');
      return name(a).localeCompare(name(b), 'zh');
    });
    cards.forEach((card) => timeGrid.appendChild(card));
    timeGrid.dataset.parked = '1';
  }
  function restoreModule() {
    if (!timeGrid || timeGrid.dataset.parked !== '1') return;
    [...timeGrid.querySelectorAll('.mark-card')].forEach((card) => {
      const marker = card.__vaultSlot;
      if (marker && marker.parentNode) {
        marker.parentNode.insertBefore(card, marker);
        marker.remove();
      }
      delete card.__vaultSlot;
      card.style.display = '';
    });
    timeGrid.dataset.parked = '0';
    timeGrid.hidden = true;
    if (timeNote) timeNote.hidden = true;
    if (timeEmpty) timeEmpty.hidden = true;
  }
  function paintTime() {
    const laneOn = activeLane !== 'all';
    let shown = 0;
    timeGrid.querySelectorAll('.mark-card').forEach((card) => {
      const kind = card.getAttribute('data-vault-kind') || '';
      const okLane = !laneOn || kind === activeLane;
      const okQ = !vaultQuery || (card.getAttribute('data-vault-search') || '').toLowerCase().includes(vaultQuery);
      const show = okLane && okQ;
      card.style.display = show ? '' : 'none';
      if (show) shown += 1;
    });
    document.querySelectorAll('[data-design-lane]').forEach((lane) => {
      lane.style.display = 'none';
    });
    document.querySelectorAll('[data-lane-empty]').forEach((el) => {
      el.hidden = true;
    });
    timeGrid.hidden = shown === 0;
    if (timeNote) timeNote.hidden = false;
    if (timeEmpty) timeEmpty.hidden = shown !== 0;
  }
  function applyVault() {
    if (vaultOrder === 'added' && timeGrid) {
      if (timeGrid.dataset.parked !== '1') parkForTime();
      paintTime();
      return;
    }
    const filterKey = activeLane + '|' + vaultQuery;
    const filterChanged = filterKey !== vaultFilterKey;
    vaultFilterKey = filterKey;
    shelfGroups.forEach((g) => { g.style.display = activeShelf === 'all' || g.getAttribute('data-shelf-group') === activeShelf ? '' : 'none'; });
    const laneOn = activeLane !== 'all';
    document.querySelectorAll('[data-design-lane]').forEach((lane) => {
      if (filterChanged) lane.classList.remove('is-shut');
      const id = lane.getAttribute('data-design-lane');
      const wantLane = !laneOn || id === activeLane;
      const { shown, extraHit } = paintMarks(lane, wantLane);
      lane.style.display = shown ? '' : 'none';
      lane.classList.toggle('is-current', laneOn && id === activeLane && shown > 0);
      syncExpand(lane, wantLane && ((laneOn && id === activeLane) || (!!vaultQuery && extraHit)));
    });
    shelfGroups.forEach((group) => {
      if (group.querySelector('[data-design-lane]')) return;
      if (filterChanged) group.classList.remove('is-shut');
      const visible = group.style.display !== 'none';
      const { extraHit } = paintMarks(group, visible);
      syncExpand(group, visible && !!vaultQuery && extraHit);
    });
    document.querySelectorAll('[data-lane-empty]').forEach((el) => {
      const scope = el.parentElement;
      const any = scope && [...scope.querySelectorAll('[data-design-lane]')].some((lane) => lane.style.display !== 'none');
      el.hidden = !!any;
    });
  }
  document.querySelectorAll('[data-lane-expand]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lane = btn.closest('[data-design-lane], .vault-group');
      if (!lane) return;
      const expanded = lane.classList.contains('is-open') || lane.classList.contains('is-hit');
      if (expanded) {
        lane.classList.remove('is-open', 'is-hit');
        lane.classList.add('is-shut');
      } else {
        lane.classList.add('is-open');
        lane.classList.remove('is-shut');
      }
      const on = lane.classList.contains('is-open') || lane.classList.contains('is-hit');
      btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    });
  });
  shelfTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      click(1160);
      activeShelf = tab.getAttribute('data-shelf-filter');
      markTabs(shelfTabs, 'data-shelf-filter', activeShelf);
      applyVault();
    });
  });
  laneTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      click(980);
      activeLane = tab.getAttribute('data-lane-filter');
      if (shelfTabs.length && activeLane !== 'all') {
        activeShelf = 'design';
        markTabs(shelfTabs, 'data-shelf-filter', activeShelf);
      }
      markTabs(laneTabs, 'data-lane-filter', activeLane);
      applyVault();
    });
  });
  document.querySelectorAll('[data-vault-order]').forEach((btn) => {
    btn.addEventListener('click', () => {
      vaultOrder = btn.getAttribute('data-vault-order') === 'added' ? 'added' : 'module';
      try { localStorage.setItem(VAULT_ORDER_KEY, vaultOrder); } catch (e) {}
      syncOrderButtons();
      if (vaultOrder === 'added') parkForTime();
      else restoreModule();
      vaultFilterKey = '';
      applyVault();
    });
  });
  syncOrderButtons();
  if (vaultOrder === 'added') {
    parkForTime();
    applyVault();
  }
  if (vaultSearch) vaultSearch.addEventListener('input', (e) => { vaultQuery = e.target.value.trim().toLowerCase(); applyVault(); });
  const vaultParams = new URLSearchParams(window.location.search);
  const urlShelf = vaultParams.get('shelf');
  const onCompoundSites = /\/(ecosystem|vault)$/.test(location.pathname.replace(/\/$/, ''));
  if (urlShelf === 'toolkit') {
    window.location.replace((window.__BASE_PATH__ || '') + '/kit');
  }
  if (onCompoundSites && (urlShelf === 'learning' || location.hash === '#shelf-learning')) {
    window.location.replace((window.__BASE_PATH__ || '') + '/learning');
  }
  const urlLane = vaultParams.get('lane');
  if (urlShelf && document.querySelector(`[data-shelf-filter="${urlShelf}"]`)) activeShelf = urlShelf;
  if (urlLane && document.querySelector(`[data-lane-filter="${urlLane}"]`)) activeLane = urlLane;
  if (shelfTabs.length) markTabs(shelfTabs, 'data-shelf-filter', activeShelf);
  if (laneTabs.length) markTabs(laneTabs, 'data-lane-filter', activeLane);
  if (urlShelf || urlLane) applyVault();
  const hashId = decodeURIComponent((location.hash || '').replace(/^#/, ''));
  if (hashId) {
    const hashed = document.getElementById(hashId);
    const hashedLane = hashed && hashed.closest('[data-design-lane], .vault-group');
    if (hashedLane && hashed.hasAttribute('data-mark-extra')) {
      hashedLane.classList.add('is-open');
      hashedLane.classList.remove('is-shut');
      const hashedBtn = hashedLane.querySelector('[data-lane-expand]');
      if (hashedBtn) hashedBtn.setAttribute('aria-expanded', 'true');
    }
  }

  /* ---------------------------------------------------------------------------
     12. ⌘K search
     ------------------------------------------------------------------------- */
  const searchModal = $('search-modal');
  const globalInput = $('global-search-input');
  const globalResults = $('global-search-results');
  let hitIndex = -1;
  function paintHit() {
    if (!globalResults) return;
    const hits = [...globalResults.querySelectorAll('a.search-hit')];
    hits.forEach((hit, i) => {
      const on = i === hitIndex;
      hit.classList.toggle('is-active', on);
      if (on) hit.setAttribute('aria-selected', 'true');
      else hit.removeAttribute('aria-selected');
    });
    if (hits[hitIndex]) hits[hitIndex].scrollIntoView({ block: 'nearest' });
  }
  function renderHits(q) {
    if (!globalResults || !window.__SEARCH_INDEX__) return;
    hitIndex = -1;
    const kw = (q || '').trim().toLowerCase();
    const list = window.__SEARCH_INDEX__.filter((it) => !kw || (it.title + ' ' + it.desc + ' ' + it.type).toLowerCase().includes(kw)).slice(0, 10);
    globalResults.innerHTML = '';
    if (!list.length) {
      const empty = document.createElement('p');
      empty.className = 'search-empty';
      empty.textContent = htmlEl.getAttribute('data-lang') === 'en'
        ? 'Nothing matched. Try another word.'
        : '没找到。换一个词，或者从上面五个系统进去。';
      globalResults.appendChild(empty);
      return;
    }
    list.forEach((it) => {
      const a = document.createElement('a');
      a.className = 'search-hit';
      a.href = it.href;
      a.innerHTML = '<div class="search-hit-top"><strong></strong><span></span></div><p></p>';
      a.querySelector('strong').textContent = it.title;
      a.querySelector('span').textContent = it.type;
      a.querySelector('p').textContent = it.desc;
      globalResults.appendChild(a);
    });
  }
  if (globalInput) {
    renderHits('');
    globalInput.addEventListener('input', (e) => renderHits(e.target.value));
    globalInput.addEventListener('keydown', (e) => {
      const hits = [...(globalResults ? globalResults.querySelectorAll('a.search-hit') : [])];
      if (!hits.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        hitIndex = Math.min(hits.length - 1, hitIndex + 1);
        paintHit();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        hitIndex = Math.max(0, hitIndex - 1);
        paintHit();
      } else if (e.key === 'Enter' && hits[hitIndex]) {
        e.preventDefault();
        window.location.href = hits[hitIndex].href;
      }
    });
  }
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      click(1250);
      if (searchModal) {
        searchModal.hidden = !searchModal.hidden;
        if (!searchModal.hidden && globalInput) setTimeout(() => globalInput.focus(), 30);
      }
    } else if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop').forEach((m) => (m.hidden = true));
    }
  });

  /* ---------------------------------------------------------------------------
     13. Generic modals, reader controls, forms
     ------------------------------------------------------------------------- */
  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      click(1150);
      const m = $(btn.getAttribute('data-open-modal'));
      if (m) {
        m.hidden = false;
        if (m.id === 'search-modal' && globalInput) setTimeout(() => globalInput.focus(), 30);
      }
    });
  });
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => { const m = btn.closest('.modal-backdrop'); if (m) m.hidden = true; });
  });
  document.querySelectorAll('.modal-backdrop').forEach((bd) => {
    bd.addEventListener('click', (e) => { if (e.target === bd) bd.hidden = true; });
  });

  const readerSheet = $('reader-sheet');
  const docToc = document.querySelector('.doc-toc');
  if (docToc) {
    const pairs = [...docToc.querySelectorAll('a')]
      .map((link) => ({ link, section: document.getElementById((link.getAttribute('href') || '').slice(1)) }))
      .filter((pair) => pair.section);
    const mark = (id) => {
      pairs.forEach(({ link }) => link.classList.toggle('is-current', link.getAttribute('href') === `#${id}`));
    };
    const place = () => {
      if (!pairs.length) return;
      const line = window.innerHeight * 0.35;
      let current = pairs[0].section.id;
      pairs.forEach(({ section }) => {
        if (section.getBoundingClientRect().top <= line) current = section.id;
      });
      mark(current);
    };
    place();
    window.addEventListener('scroll', place, { passive: true });
    window.addEventListener('hashchange', place);
  }
  if (readerSheet && !document.getElementById('tri-reader-root')) {
    document.querySelectorAll('button[data-font]').forEach((btn) => {
      btn.addEventListener('click', () => {
        click(1050);
        readerSheet.setAttribute('data-font', btn.getAttribute('data-font'));
        document.querySelectorAll('button[data-font]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
      });
    });
    document.querySelectorAll('button[data-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        click(1150);
        readerSheet.setAttribute('data-size', btn.getAttribute('data-size'));
        document.querySelectorAll('button[data-size]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
      });
    });
  }

  let proUnlocked = false;
  function setPro(on) {
    proUnlocked = on;
    click(1300);
    const gate = $('pro-gate-card');
    const rest = $('pro-rest-content');
    const label = $('pro-mode-state');
    if (gate && rest) { gate.hidden = on; rest.hidden = !on; }
    if (label) label.textContent = on ? 'Pro 已展开全文' : '访客试读锁';
    toast(on ? '✦ 已开启 Pro 全文预览' : '已切回访客视角');
  }
  const founderBtn = $('founder-pro-toggle');
  if (founderBtn) founderBtn.addEventListener('click', () => setPro(!proUnlocked));
  const inlinePro = $('inline-pro-preview-btn');
  if (inlinePro) inlinePro.addEventListener('click', () => setPro(true));
  const modalPro = $('simulate-pro-unlock');
  if (modalPro) modalPro.addEventListener('click', () => { setPro(true); $('pro-modal').hidden = true; });

  const labBench = $('lab-bench');
  if (labBench) {
    const toolFromHash = () => {
      const id = (location.hash || '').replace('#', '');
      const pane = document.getElementById(id);
      return pane && pane.getAttribute('data-lab-pane');
    };
    const openTool = (name) => {
      if (!labBench.querySelector(`[data-lab-pane="${name}"]`)) return;
      labBench.querySelectorAll('[data-lab-tool]').forEach((btn) => {
        const on = btn.getAttribute('data-lab-tool') === name;
        btn.classList.toggle('is-on', on);
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      labBench.querySelectorAll('[data-lab-pane]').forEach((pane) => {
        pane.classList.toggle('is-on', pane.getAttribute('data-lab-pane') === name);
      });
      if (name === 'grain') window.dispatchEvent(new Event('grain-show'));
    };
    labBench.querySelectorAll('[data-lab-tool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        click(980);
        openTool(btn.getAttribute('data-lab-tool'));
      });
    });
    if (toolFromHash()) openTool(toolFromHash());
    window.addEventListener('hashchange', () => {
      const name = toolFromHash();
      if (name) openTool(name);
    });

    const slipFields = ['slip-goal', 'slip-done', 'slip-out', 'slip-files', 'slip-next'];
    const renderSlip = () => {
      const [goal, done, out, files, next] = slipFields.map((id) => $(id).value.trim());
      $('slip-out-view').textContent = `目标\n${goal}\n\n已验证\n${done}\n\n排除过的方向\n${out}\n\n关键文件\n${files}\n\n下一步\n${next}`;
    };
    slipFields.forEach((id) => $(id).addEventListener('input', renderSlip));
    renderSlip();
    $('slip-copy').addEventListener('click', async () => {
      click(1200);
      await copyText($('slip-out-view').textContent);
      toast('✓ 交接单已复制');
    });

    const swatchPresets = {
      paper: ['#FFFFFF', '#F6F7F9', '#0A0A0B', '#2563EB'],
      cloth: ['#F4F1EA', '#2C3358', '#1C223D', '#8E8A7E'],
      ink: ['#0E0E0E', '#EFEAEA', '#1E9E52', '#060607'],
    };
    const swatchNames = ['底', '面', '字', '强调'];
    let swatchColors = swatchPresets.paper.slice();
    const paintSwatches = () => {
      $('swatch-row').innerHTML = swatchColors
        .map((hex, i) => `<span class="swatch-chip"><i style="background:${hex}"></i>${swatchNames[i]} ${hex}</span>`)
        .join('');
      $('swatch-prompt').textContent = `请按这四色做界面。底 ${swatchColors[0]}，面 ${swatchColors[1]}，字 ${swatchColors[2]}，强调只用 ${swatchColors[3]}。`;
    };
    const pickFour = (buckets) => {
      const ranked = [...buckets.values()].filter((p) => p.n > 2).sort((a, b) => b.n - a.n);
      const chosen = [];
      const dist = (a, b) => {
        const dr = a.r - b.r;
        const dg = a.g - b.g;
        const db = a.b - b.b;
        return dr * dr + dg * dg + db * db;
      };
      for (const p of ranked) {
        const avg = { r: p.r / p.n, g: p.g / p.n, b: p.b / p.n };
        if (chosen.every((c) => dist(c, avg) > 1600)) chosen.push(avg);
        if (chosen.length === 4) break;
      }
      while (chosen.length < 4) chosen.push(chosen[chosen.length - 1] || { r: 10, g: 10, b: 11 });
      return chosen.map((c) => {
        const h = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
        return `#${h(c.r)}${h(c.g)}${h(c.b)}`.toUpperCase();
      });
    };
    $('swatch-presets').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-swatch]');
      if (!btn) return;
      click(900);
      swatchColors = swatchPresets[btn.getAttribute('data-swatch')].slice();
      paintSwatches();
    });
    $('swatch-file').addEventListener('change', () => {
      const file = $('swatch-file').files && $('swatch-file').files[0];
      if (!file) return;
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 36;
        canvas.height = 36;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, 36, 36);
        const data = ctx.getImageData(0, 0, 36, 36).data;
        const buckets = new Map();
        for (let i = 0; i < data.length; i += 16) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];
          if (a < 200) continue;
          const key = `${r >> 4},${g >> 4},${b >> 4}`;
          const cur = buckets.get(key) || { n: 0, r: 0, g: 0, b: 0 };
          cur.n += 1;
          cur.r += r;
          cur.g += g;
          cur.b += b;
          buckets.set(key, cur);
        }
        swatchColors = pickFour(buckets);
        paintSwatches();
        URL.revokeObjectURL(img.src);
      };
      img.src = URL.createObjectURL(file);
    });
    paintSwatches();
    $('swatch-copy').addEventListener('click', async () => {
      click(1200);
      await copyText(swatchColors.join(' ') + '\n' + $('swatch-prompt').textContent);
      toast('✓ 四色已复制');
    });

    const renderFolio = () => {
      const raw = $('folio-src').value.trim();
      let paras = raw.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
      if (paras.length < 2) {
        const bits = raw.split(/。/).map((s) => s.trim()).filter(Boolean);
        paras = [];
        for (let i = 0; i < bits.length; i += 2) paras.push(`${bits.slice(i, i + 2).join('。')}。`);
      }
      const escHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
      const sections = paras.map((body, i) => {
        const cut = body.split(/[。？！?]/)[0].trim();
        return { id: `folio-s-${i + 1}`, num: String(i + 1).padStart(2, '0'), title: (cut || body).slice(0, 18), body };
      });
      $('folio-toc').innerHTML = sections
        .map((s) => `<li><a href="#${s.id}">${s.num} ${escHtml(s.title)}</a></li>`)
        .join('');
      $('folio-prose').innerHTML = sections
        .map((s) => `<h4 id="${s.id}">${s.num} ${escHtml(s.title)}</h4><p>${escHtml(s.body).replace(/\n/g, '<br>')}</p>`)
        .join('');
    };
    $('folio-src').addEventListener('input', renderFolio);
    renderFolio();

    const plasticWords = ['智能驱动', '重新定义', '一站式', '底层逻辑', '深度融合', '全新升级', '致力于', '赋能', '打造', '闭环', '抓手', '极致', '全方位', '助力', '颠覆'];
    const renderPlastic = () => {
      const raw = $('plastic-src').value.trim();
      let html = raw.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
      let hits = 0;
      plasticWords.forEach((word) => {
        if (!html.includes(word)) return;
        hits += html.split(word).length - 1;
        html = html.split(word).join(`<mark>${word}</mark>`);
      });
      $('plastic-read').innerHTML = html || '贴一句进来。';
      $('plastic-note').textContent = hits
        ? `点出 ${hits} 处空转。收成一句具体的事：谁，在哪个界面，完成哪一步。`
        : '这句没有碰上词表里的空话。';
    };
    $('plastic-src').addEventListener('input', renderPlastic);
    renderPlastic();

    const nightFields = ['night-done', 'night-stuck', 'night-next'];
    const renderNight = () => {
      const [done, stuck, next] = nightFields.map((id) => $(id).value.trim());
      const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
      $('night-out').textContent = `夜间纸条 · ${day.replace(/-/g, '.')}\n\n做成了\n${done}\n\n卡住了\n${stuck}\n\n明天第一件\n${next}`;
    };
    nightFields.forEach((id) => $(id).addEventListener('input', renderNight));
    renderNight();
    $('night-copy').addEventListener('click', async () => {
      click(1100);
      await copyText($('night-out').textContent);
      toast('✓ 纸条已复制');
    });
  }

  const sourceFolio = document.querySelector('.source-folio');
  if (sourceFolio) {
    const links = [...sourceFolio.querySelectorAll('.source-toc a')];
    const heads = links
      .map((a) => document.getElementById((a.getAttribute('href') || '').slice(1)))
      .filter(Boolean);
    const mark = () => {
      if (!heads.length) return;
      const line = Math.min(240, window.innerHeight * 0.32);
      let current = heads[0];
      for (const head of heads) {
        if (head.getBoundingClientRect().top <= line) current = head;
      }
      links.forEach((a) => a.classList.toggle('is-current', a.getAttribute('href') === `#${current.id}`));
    };
    document.addEventListener('scroll', mark, { passive: true });
    mark();
  }

  const audioBtn = $('audio-companion-btn');
  const audioBar = $('audio-player-bar');
  const audioStop = $('audio-stop-btn');
  if (audioBtn && audioBar) audioBtn.addEventListener('click', () => (audioBar.hidden = !audioBar.hidden));
  if (audioStop && audioBar) audioStop.addEventListener('click', () => (audioBar.hidden = true));

  async function postJson(url, payload) {
    try {
      return await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    } catch (e) { return null; }
  }

  const addForm = $('add-vault-form');
  if (addForm) {
    addForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      click(1400);
      const resp = await postJson('/api/vault-add', Object.fromEntries(new FormData(addForm).entries()));
      if (resp && resp.ok) {
        toast('✓ 已收录，提示词已自动生成，正在刷新…');
        setTimeout(() => window.location.reload(), 700);
      }
    });
  }

  /* ---------------------------------------------------------------------------
     14. In-article sandboxes
     ------------------------------------------------------------------------- */
  const flywheel = {
    research: [
      ['01 · 给自己查', '竞品优缺点对比表', '存进仓库，下次做新功能直接丢给 AI 当背景参考。'],
      ['02 · 原创 / 好文', '《这几款产品做对了什么》', '加上我们的判断发在总站，展示看问题的深度。'],
      ['03 · 存进百宝箱', '竞品拆解工作流', '把调研步骤固化下来，以后半小时搞定。'],
      ['04 · 复制给 AI', '整组参考一键复制', '下次做同类页面，直接把整组参考交给 AI。'],
    ],
    workflow: [
      ['01 · 给自己查', '多模型分工手册', '写清哪步用旗舰模型、哪步用便宜模型。'],
      ['02 · 实战原创', '《审稿耗时压缩 70%》', '用真实前后对比说话。'],
      ['03 · 存进百宝箱', '自动质检 Skill', '团队和 Pro 会员一键装上就能用。'],
      ['04 · 产品孵化', '独立小插件', '外部也高频需要时，包装成独立产品。'],
    ],
    ui: [
      ['01 · 给自己查', '色板与字号表', '统一所有页面的呼吸感。'],
      ['02 · 实战原创', '《去掉 AI 网页的塑料味》', '内嵌对比卡片，一眼看懂差别。'],
      ['03 · 存进百宝箱', 'skill-clean-ui', '开源给同行，持续带来口碑。'],
      ['04 · 复制给 AI', '设计参考提示词', '新页面开工前先把参考复制给 AI。'],
    ],
  };
  document.querySelectorAll('[data-scenario]').forEach((tab) => {
    tab.addEventListener('click', () => {
      click(1120);
      const rows = flywheel[tab.getAttribute('data-scenario')];
      if (!rows) return;
      document.querySelectorAll('[data-scenario]').forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const box = $('flywheel-output');
      if (!box) return;
      box.innerHTML = '';
      rows.forEach((r) => {
        const d = document.createElement('div');
        d.className = 'sandbox-card';
        d.innerHTML = '<span class="sc-step"></span><h4></h4><p></p>';
        d.querySelector('.sc-step').textContent = r[0];
        d.querySelector('h4').textContent = r[1];
        d.querySelector('p').textContent = r[2];
        box.appendChild(d);
      });
    });
  });

  document.querySelectorAll('[data-style-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      click(1160);
      const mode = btn.getAttribute('data-style-mode');
      document.querySelectorAll('[data-style-mode]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const card = $('palette-preview-card');
      if (!card) return;
      const cliche = mode === 'cliche';
      card.className = 'palette-preview ' + (cliche ? 'mode-cliche' : 'mode-editorial');
      card.querySelector('.pp-kicker').textContent = cliche ? 'OVERUSED AI TEMPLATE' : 'CLEAN PRODUCT DESIGN';
      card.querySelector('.pp-title').textContent = cliche ? '颠覆式下一代超智能全链路赋能平台' : '留白干净、重点突出，看多久都不累';
      card.querySelector('.pp-desc').textContent = cliche
        ? '满屏蓝紫发光边框加空洞口号，三秒内让人觉得「又是模板生成的」。'
        : '纯白内卡片嵌在浅灰外框里，只保留纯黑主按钮和一抹克制的蓝，低调但有质感。';
    });
  });

  document.querySelectorAll('[data-sandbox="pick"]').forEach((box) => {
    box.querySelectorAll('[data-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        click(1120);
        box.querySelectorAll('[data-pick]').forEach((other) => {
          const on = other === btn;
          other.classList.toggle('is-active', on);
          other.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        const id = btn.getAttribute('data-pick');
        box.querySelectorAll('[data-panel]').forEach((panel) => {
          panel.hidden = panel.getAttribute('data-panel') !== id;
        });
      });
    });
  });
})();


/* =============================================================================
   V6 · 原站图标联动 + 大胆动效
   ============================================================================= */
(function () {
  const $ = (id) => document.getElementById(id);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const vaultMap = window.__VAULT_MAP__ || {};

  /* 1. Hero 交互点阵：鼠标附近的点会放大、变蓝，并带一圈缓慢的波纹 */
  const canvas = $('hero-dots');
  const stage = $('hero-stage');
  if (canvas && stage && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    const GAP = 26;
    let w = 0, h = 0, dpr = 1, dots = [];
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    let visible = true;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = stage.clientWidth;
      h = stage.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = GAP / 2; y < h; y += GAP) for (let x = GAP / 2; x < w; x += GAP) dots.push({ x, y });
    }
    resize();
    window.addEventListener('resize', resize);

    stage.addEventListener('mousemove', (e) => {
      const r = stage.getBoundingClientRect();
      mouse.tx = e.clientX - r.left;
      mouse.ty = e.clientY - r.top;
    });
    stage.addEventListener('mouseleave', () => { mouse.tx = -9999; mouse.ty = -9999; });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((en) => { visible = en[0].isIntersecting; }).observe(stage);
    }

    let t = 0;
    (function frame() {
      requestAnimationFrame(frame);
      if (!visible) return;
      t += 0.016;
      mouse.x += (mouse.tx - mouse.x) * 0.12;
      mouse.y += (mouse.ty - mouse.y) * 0.12;
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      const base = dark ? '255,255,255' : '15,23,42';
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h * 0.46;
      for (const d of dots) {
        const dx = d.x - mouse.x, dy = d.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const near = Math.max(0, 1 - dist / 170);
        const rd = Math.sqrt((d.x - cx) ** 2 + (d.y - cy) ** 2);
        const wave = (Math.sin(rd / 46 - t * 1.6) + 1) / 2;
        const r = 0.9 + wave * 0.5 + near * 2.1;
        ctx.beginPath();
        ctx.arc(d.x - dx * near * 0.12, d.y - dy * near * 0.12, r, 0, Math.PI * 2);
        if (near > 0.02) {
          ctx.fillStyle = `rgba(37,99,235,${(0.25 + near * 0.6).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(${base},${(0.07 + wave * 0.07).toFixed(3)})`;
        }
        ctx.fill();
      }
    })();
  }

  /* 2. 工作台蓝色舞台：滚动时像屏幕一样从倾斜立起来 */
  const frameEl = document.querySelector('#orbit-console .cobalt-stage-frame');
  if (frameEl && !reduceMotion) {
    const onScroll = () => {
      const r = frameEl.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
      const ease = 1 - Math.pow(1 - p, 3);
      frameEl.style.transform = `rotateX(${(16 * (1 - ease)).toFixed(2)}deg) scale(${(0.92 + 0.08 * ease).toFixed(3)})`;
      frameEl.style.opacity = (0.55 + 0.45 * ease).toFixed(3);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 3. 胶囊标签：滑动的选中底块 */
  function setupGlider(group) {
    const tabs = Array.from(group.querySelectorAll('.pill-tab'));
    if (!tabs.length) return;
    const glider = document.createElement('span');
    glider.className = 'tab-glider';
    group.prepend(glider);
    group.classList.add('has-glider');
    const move = (tab) => {
      if (!tab) return;
      glider.style.left = tab.offsetLeft + 'px';
      glider.style.top = tab.offsetTop + 'px';
      glider.style.width = tab.offsetWidth + 'px';
      glider.style.height = tab.offsetHeight + 'px';
    };
    move(group.querySelector('.pill-tab.is-active') || tabs[0]);
    tabs.forEach((tab) => tab.addEventListener('click', () => requestAnimationFrame(() => move(tab))));
    window.addEventListener('resize', () => move(group.querySelector('.pill-tab.is-active')));
    setTimeout(() => move(group.querySelector('.pill-tab.is-active')), 400);
  }
  document.querySelectorAll('.pill-tabs').forEach(setupGlider);

  /* 4. 「复制给 AI」时迸出彩色粒子 */
  const burstColors = ['#2563EB', '#10B981', '#F59E0B', '#EC4899', '#0EA5E9'];
  function burst(el) {
    if (reduceMotion || !el.animate) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (let i = 0; i < 14; i++) {
      const dot = document.createElement('span');
      dot.className = 'burst-dot';
      dot.style.left = cx + 'px';
      dot.style.top = cy + 'px';
      dot.style.background = burstColors[i % burstColors.length];
      document.body.appendChild(dot);
      const ang = (Math.PI * 2 * i) / 14 + Math.random() * 0.4;
      const dist = 34 + Math.random() * 34;
      dot.animate(
        [
          { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
          { transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px), calc(-50% + ${Math.sin(ang) * dist}px)) scale(0.2)`, opacity: 0 },
        ],
        { duration: 620 + Math.random() * 200, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      ).onfinish = () => dot.remove();
    }
  }
  document.querySelectorAll('[data-ai-copy], [data-copy-shelf], #prompt-copy-btn, #tpl-modal-copy').forEach((btn) => {
    btn.addEventListener('click', () => burst(btn));
  });

  /* 5. 预览弹窗与提示词弹窗显示原站图标 */
  const spFav = $('sp-fav');
  document.querySelectorAll('[data-preview-url]').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      if (!spFav) return;
      const icon = card.getAttribute('data-preview-icon');
      if (icon) spFav.src = icon;
      else spFav.removeAttribute('src');
    });
  });

  const promptFav = $('prompt-fav');
  document.querySelectorAll('[data-ai-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = vaultMap[btn.getAttribute('data-ai-open')];
      if (!promptFav) return;
      const tile = promptFav.parentElement;
      if (item && item.icon) {
        promptFav.src = item.icon;
        tile.classList.remove('is-empty');
      } else {
        tile.classList.add('is-empty');
      }
    });
  });
  if (promptFav) promptFav.addEventListener('error', () => promptFav.parentElement.classList.add('is-empty'));

  /* 6b. Parts that came out of the vault: thinking button + agent status */
  const STATUS_COPY = {
    plan: { zh: '先看哪一块零件能用。', en: 'See which part fits first.' },
    run: { zh: '正在用这一块，先别换。', en: 'This part is in use. Stay with it.' },
    ask: { zh: '这一步要你点头，才继续。', en: 'This step waits for you.' },
  };
  document.querySelectorAll('[data-agent-status]').forEach((group) => {
    const line = group.parentElement.querySelector('[data-status-line]');
    group.querySelectorAll('[data-status]').forEach((btn) => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('[data-status]').forEach((b) => b.classList.remove('is-on'));
        btn.classList.add('is-on');
        const copy = STATUS_COPY[btn.getAttribute('data-status')];
        if (!line || !copy) return;
        const zh = line.querySelector('[data-line-zh]');
        const en = line.querySelector('[data-line-en]');
        if (zh) zh.textContent = copy.zh;
        if (en) en.textContent = copy.en;
      });
    });
  });
  document.querySelectorAll('[data-think-demo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('is-thinking')) return;
      const labels = btn.querySelectorAll('[data-think-label]');
      const write = (key) => {
        labels.forEach((el) => {
          const which = el.classList.contains('i18n-en') ? 'en' : 'zh';
          el.textContent = btn.getAttribute(`data-${key}-${which}`) || '';
        });
      };
      btn.classList.add('is-thinking');
      write('busy');
      setTimeout(() => {
        btn.classList.remove('is-thinking');
        write('done');
        setTimeout(() => write('idle'), 900);
      }, 1400);
    });
  });

  /* 6. 双读卡片的光标微光 */
  document.querySelectorAll('.dual-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left).toFixed(0) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top).toFixed(0) + 'px');
    });
  });
})();

/* Bench tool: grains that part around the pointer and gather home again. */
(function () {
  const root = document.querySelector('.grain-stage');
  const canvas = document.getElementById('grain-stage');
  if (!root || !canvas) return;
  const word = root.getAttribute('data-word') || '散开再聚';
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gap = 3.6;
  const reach = 86;
  const pad = 42;
  let grains = [];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let pointer = null;
  let raf = 0;
  let arrived = false;

  function ink() {
    return getComputedStyle(root).color || '#111';
  }

  function fontSpec() {
    const size = parseFloat(getComputedStyle(root).fontSize) || 96;
    const font = `800 ${size}px "PingFang SC", "Noto Sans CJK SC", "Noto Sans SC", "Source Han Sans SC", "WenQuanYi Micro Hei", "Droid Sans Fallback", sans-serif`;
    return { size, font };
  }

  function layout() {
    const { size, font } = fontSpec();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    const measure = document.createElement('canvas').getContext('2d');
    measure.font = font;
    width = Math.ceil(measure.measureText(word).width + size * 0.08);
    height = Math.ceil(size * 1.08);
    canvas.width = Math.ceil((width + pad * 2) * dpr);
    canvas.height = Math.ceil((height + pad * 2) * dpr);
    canvas.style.width = `${width + pad * 2}px`;
    canvas.style.height = `${height + pad * 2}px`;
    const sample = document.createElement('canvas');
    sample.width = width;
    sample.height = height;
    const pen = sample.getContext('2d');
    pen.font = font;
    pen.fillStyle = '#000';
    pen.textBaseline = 'alphabetic';
    pen.fillText(word, 4, Math.round(size * 0.86));
    const pixels = pen.getImageData(0, 0, width, height).data;
    const next = [];
    for (let y = gap / 2; y < height; y += gap) {
      for (let x = gap / 2; x < width; x += gap) {
        if (pixels[((y | 0) * width + (x | 0)) * 4 + 3] < 150) continue;
        const angle = Math.random() * Math.PI * 2;
        const dist = 22 + Math.random() * 48;
        const sx = x + Math.cos(angle) * dist;
        const sy = y - 18 + Math.sin(angle) * dist * 0.55;
        next.push({
          hx: x,
          hy: y,
          sx,
          sy,
          x: arrived || reduce ? x : sx,
          y: arrived || reduce ? y : sy,
          vx: 0,
          vy: 0,
          wait: (x / Math.max(width, 1)) * 380 + Math.random() * 140,
        });
      }
    }
    grains = next;
    if (grains.length) root.classList.add('is-live');
    wake(performance.now());
  }

  function wake(now) {
    if (raf) return;
    raf = requestAnimationFrame(draw);
    if (!canvas.dataset.born) canvas.dataset.born = String(now || performance.now());
  }

  function draw(now) {
    raf = 0;
    const born = Number(canvas.dataset.born) || now;
    const elapsed = now - born;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width + pad * 2, height + pad * 2);
    ctx.translate(pad, pad);
    ctx.fillStyle = ink();
    let moving = false;
    for (const grain of grains) {
      const intro = reduce || arrived ? 1 : Math.min(1, Math.max(0, (elapsed - grain.wait) / 820));
      if (intro < 1) {
        moving = true;
        const ease = 1 - (1 - intro) ** 3;
        grain.x = grain.sx + (grain.hx - grain.sx) * ease;
        grain.y = grain.sy + (grain.hy - grain.sy) * ease;
      } else {
        let pushX = 0;
        let pushY = 0;
        if (pointer && !reduce) {
          const dx = grain.x - pointer.x;
          const dy = grain.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < reach && dist > 0.4) {
            const force = (1 - dist / reach) * 3.4;
            pushX = (dx / dist) * force;
            pushY = (dy / dist) * force;
          }
        }
        grain.vx = (grain.vx + pushX + (grain.hx - grain.x) * 0.09) * 0.78;
        grain.vy = (grain.vy + pushY + (grain.hy - grain.y) * 0.09) * 0.78;
        grain.x += grain.vx;
        grain.y += grain.vy;
        if (Math.abs(grain.vx) + Math.abs(grain.vy) > 0.04 || Math.abs(grain.hx - grain.x) + Math.abs(grain.hy - grain.y) > 0.12) {
          moving = true;
        } else {
          grain.x = grain.hx;
          grain.y = grain.hy;
          grain.vx = 0;
          grain.vy = 0;
        }
      }
      ctx.beginPath();
      ctx.arc(grain.x, grain.y, 1.25, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!arrived && elapsed > 1400) arrived = true;
    if (moving || pointer) wake();
  }

  function localPoint(event) {
    const box = canvas.getBoundingClientRect();
    const scaleX = (width + pad * 2) / box.width;
    const scaleY = (height + pad * 2) / box.height;
    return {
      x: (event.clientX - box.left) * scaleX - pad,
      y: (event.clientY - box.top) * scaleY - pad,
    };
  }

  const onMove = (event) => {
    pointer = localPoint(event);
    wake();
  };
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('mousemove', onMove);
  const onLeave = () => {
    pointer = null;
    wake();
  };
  canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('mouseleave', onLeave);
  canvas.addEventListener('pointerdown', (event) => {
    if (reduce) return;
    const point = localPoint(event);
    for (const grain of grains) {
      const dx = grain.x - point.x;
      const dy = grain.y - point.y;
      const dist = Math.hypot(dx, dy) || 1;
      if (dist > reach * 1.5) continue;
      const kick = (1 - dist / (reach * 1.5)) * (8 + Math.random() * 7);
      grain.vx += (dx / dist) * kick;
      grain.vy += (dy / dist) * kick - 1.5;
    }
    wake();
  });

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      arrived = true;
      layout();
    }, 160);
  });

  window.addEventListener('grain-show', () => {
    arrived = true;
    layout();
  });

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  else layout();
})();

/* =============================================================================
   V8 · KINETIC MICRO-CONTROLS, VAULT COMPOSER & FRAMESCRIPT VIDEO STUDIO
   ============================================================================= */
(function () {
  const $ = (id) => document.getElementById(id);
  const vaultMap = window.__VAULT_MAP__ || {};

  async function copyPlain(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (err) {}
      document.body.removeChild(ta);
    }
  }

  function showToast(msg) {
    const t = $('orbit-toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    t.style.animation = 'none';
    void t.offsetWidth;
    t.style.animation = '';
    setTimeout(() => { t.hidden = true; }, 2400);
  }

  /* 1. Homepage: 4-State Vector Icon Morpher + 3-Mode Harmonic Orb */
  const morphBtn = $('morph-demo-btn');
  const morphName = $('morph-demo-name');
  const MORPH_STATES = ['01 · Menu 菜单', '02 · Close 关闭', '03 · Run 运行', '04 · Verified 通过'];
  if (morphBtn) {
    morphBtn.addEventListener('click', () => {
      const next = ((Number(morphBtn.getAttribute('data-state')) || 0) + 1) % 4;
      morphBtn.setAttribute('data-state', String(next));
      if (morphName) morphName.textContent = MORPH_STATES[next];
    });
  }

  const orbBtn = $('orb-mode-btn');
  const orbLabel = $('orb-mode-label');
  const ORB_MODES = ['Breathing · 待命呼吸', 'Searching · 深度检索', 'Synthesizing · 高速合成'];
  if (orbBtn) {
    orbBtn.addEventListener('click', () => {
      const next = ((Number(orbBtn.getAttribute('data-orb-mode')) || 0) + 1) % 3;
      orbBtn.setAttribute('data-orb-mode', String(next));
      if (orbLabel) orbLabel.textContent = ORB_MODES[next];
    });
  }

  const statusDot = $('agent-status-dot');
  document.querySelectorAll('[data-agent-status] [data-status]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (statusDot) statusDot.setAttribute('data-mode', btn.getAttribute('data-status') || 'plan');
    });
  });

  /* 2. Vault Page: Gallery ⇄ Compact View Switcher & Multi-Select AI Composer */
  const vaultRoot = $('vault-gallery-root');
  document.querySelectorAll('[data-vault-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.getAttribute('data-vault-view') || 'gallery';
      document.querySelectorAll('[data-vault-view]').forEach((b) => b.classList.toggle('is-on', b === btn));
      if (vaultRoot) vaultRoot.setAttribute('data-view', view);
    });
  });

  const pickedIds = new Set();
  const tray = $('vault-composer-tray');
  const ctCount = $('ct-count');
  const ctChips = $('ct-chips');
  const ctScene = $('ct-scene-select');
  const ctCopyBtn = $('ct-copy-combo-btn');
  const ctClearBtn = $('ct-clear-btn');
  const presetComboBtn = $('preset-combo-btn');

  function syncComposerUI() {
    document.querySelectorAll('[data-vault-pick]').forEach((btn) => {
      const id = btn.getAttribute('data-vault-pick');
      const on = pickedIds.has(id);
      btn.classList.toggle('is-done', on);
      const lbl = btn.querySelector('.vp-label');
      if (lbl) lbl.textContent = on ? '已选' : '组合';
      const card = btn.closest('.vault-card');
      if (card) card.classList.toggle('is-picked-card', on);
    });
    if (!tray) return;
    if (pickedIds.size === 0) {
      tray.hidden = true;
      return;
    }
    tray.hidden = false;
    if (ctCount) ctCount.textContent = String(pickedIds.size);
    if (ctChips) {
      ctChips.innerHTML = '';
      pickedIds.forEach((id) => {
        const item = vaultMap[id];
        if (!item) return;
        const chip = document.createElement('span');
        chip.className = 'ct-chip';
        chip.innerHTML = `<strong>${item.name}</strong><button type="button" aria-label="移除">×</button>`;
        chip.querySelector('button').addEventListener('click', () => {
          pickedIds.delete(id);
          syncComposerUI();
        });
        ctChips.appendChild(chip);
      });
    }
  }

  document.querySelectorAll('[data-vault-pick]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.getAttribute('data-vault-pick');
      if (!id) return;
      if (pickedIds.has(id)) pickedIds.delete(id);
      else pickedIds.add(id);
      syncComposerUI();
    });
  });

  if (presetComboBtn) {
    presetComboBtn.addEventListener('click', () => {
      ['v-agentic-ui', 'v-skimbly', 'v-motion-primitives'].forEach((id) => {
        if (vaultMap[id]) pickedIds.add(id);
      });
      syncComposerUI();
      showToast('✦ 已载入三个网站（Agentic UI + 版式 + 动效），看屏幕底部拼装台');
    });
  }

  if (ctClearBtn) {
    ctClearBtn.addEventListener('click', () => {
      pickedIds.clear();
      syncComposerUI();
    });
  }

  if (ctCopyBtn) {
    ctCopyBtn.addEventListener('click', async () => {
      const list = [...pickedIds].map((id) => vaultMap[id]).filter(Boolean);
      if (!list.length) return;
      const scene = ctScene ? ctScene.value : '新做高质感 Web 界面';
      const blocks = list.map((it, idx) => {
        const lines = [`参考 ${idx + 1}：${it.name}${it.url ? '（' + it.url + '）' : ''}`, `核心亮点：${it.whyGood}`];
        if (it.borrow && it.borrow.length) lines.push(`重点借鉴：${it.borrow.join('；')}`);
        return lines.join('\n');
      });
      const masterPrompt = [
        `任务目标：我要${scene}。请综合下面我为你挑选的 ${list.length} 份百宝箱参考进行设计与实现。`,
        blocks.join('\n\n'),
        '执行要求：\n1. 把各份参考的长处融合进同一套协调的视觉语言里，绝不要拼凑生硬或使用廉价蓝紫发光渐变。\n2. 动手写代码前，先用 4 条要点告诉我你打算分别从每份参考里吸收什么，等我确认后再实现。',
      ].join('\n\n');
      await copyPlain(masterPrompt);
      ctCopyBtn.classList.add('is-done');
      const lbl = ctCopyBtn.querySelector('.btn-label');
      if (lbl) lbl.textContent = '已合并复制';
      showToast(`✦ 已将 ${list.length} 份参考合并成超级提示词，直接粘贴给 AI！`);
      setTimeout(() => {
        ctCopyBtn.classList.remove('is-done');
        if (lbl) lbl.textContent = '合并复制给 AI';
      }, 1700);
    });
  }

  /* 3. Product Lab: FrameScript Interactive Code-to-Video Studio Monitor */
  const fsMonitor = $('fs-monitor');
  const fsCodeView = $('fs-code-view');
  const fsPlayBtn = $('fs-play-toggle');
  const fsPlayhead = $('fs-playhead');
  const fsTimecode = $('fs-timecode');

  const FS_SCENES = {
    hook: `<Sequence from={0} durationInFrames={90} spring="snappy">\n  <KineticHeadline accent="#3B82F6" beatSync />\n  <CaptionTrack voice="zh-studio" text="改一行文案，整支 60fps 成片即刻重渲" />\n</Sequence>`,
    ui: `<Sequence from={90} durationInFrames={120} camera="push-in-1.18x">\n  <MountComponent src="@/components/VaultCard" theme="light" />\n  <CursorChoreography target="[data-ai-copy]" clickAtFrame={138} />\n</Sequence>`,
    chart: `<Sequence from={210} durationInFrames={90} easing="spring(180, 22)">\n  <BenchmarkBars data={[34, 52, 92]} highlightIndex={2} />\n  <EndCard metric="8.5x 提速" export={["16:9_4K.mp4", "9:16_Reel.mp4"]} />\n</Sequence>`,
  };
  const SCENE_ORDER = ['hook', 'ui', 'chart'];

  function setFsScene(sceneKey) {
    if (!fsMonitor) return;
    fsMonitor.setAttribute('data-scene', sceneKey);
    document.querySelectorAll('[data-fs-scene]').forEach((b) => b.classList.toggle('is-on', b.getAttribute('data-fs-scene') === sceneKey));
    document.querySelectorAll('[data-fs-panel]').forEach((p) => p.classList.toggle('is-on', p.getAttribute('data-fs-panel') === sceneKey));
    if (fsCodeView && FS_SCENES[sceneKey]) fsCodeView.textContent = FS_SCENES[sceneKey];
  }

  document.querySelectorAll('[data-fs-scene]').forEach((btn) => {
    btn.addEventListener('click', () => {
      fsPlaying = false;
      if (fsPlayBtn) fsPlayBtn.textContent = '▶';
      const sc = btn.getAttribute('data-fs-scene') || 'hook';
      const idx = SCENE_ORDER.indexOf(sc);
      if (idx >= 0) fsFrame = idx * 180;
      setFsScene(sc);
    });
  });

  document.querySelectorAll('[data-fs-ratio]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ratio = btn.getAttribute('data-fs-ratio') || '16:9';
      document.querySelectorAll('[data-fs-ratio]').forEach((b) => b.classList.toggle('is-on', b === btn));
      if (fsMonitor) fsMonitor.setAttribute('data-ratio', ratio);
    });
  });

  let fsPlaying = true;
  let fsFrame = 0;
  const TOTAL_FRAMES = 540; // 9 seconds @ 60fps
  if (fsPlayBtn) {
    fsPlayBtn.addEventListener('click', () => {
      fsPlaying = !fsPlaying;
      fsPlayBtn.textContent = fsPlaying ? '❚❚' : '▶';
    });
  }

  if (fsMonitor && fsPlayhead && fsTimecode) {
    let lastTs = performance.now();
    (function tickFs(now) {
      requestAnimationFrame(tickFs);
      if (fsPlaying && now - lastTs >= 16) {
        fsFrame = (fsFrame + 1) % TOTAL_FRAMES;
        lastTs = now;
        const pct = (fsFrame / TOTAL_FRAMES) * 100;
        fsPlayhead.style.left = pct.toFixed(2) + '%';
        const sec = Math.floor(fsFrame / 60);
        const frm = fsFrame % 60;
        fsTimecode.textContent = `00:0${sec}:${String(frm).padStart(2, '0')}`;
        const targetScene = SCENE_ORDER[Math.floor(fsFrame / 180)] || 'hook';
        if (fsMonitor.getAttribute('data-scene') !== targetScene) setFsScene(targetScene);
      }
    })(performance.now());
  }
})();


/* =============================================================================
   V9 · AMMUNITION DEPOT, EXCALIDRAW GENERATOR, TELEPROMPTER & SHARE CARD STUDIO
   ============================================================================= */
(function () {
  const $ = (id) => document.getElementById(id);
  const depotData = window.__DEPOT_DATA__ || { contexts: {}, skills: {}, signals: [], creator: {} };

  async function copyPlain(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (err) {}
      document.body.removeChild(ta);
    }
  }

  function toast(msg) {
    const t = $('orbit-toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    t.style.animation = 'none';
    void t.offsetWidth;
    t.style.animation = '';
    setTimeout(() => { t.hidden = true; }, 2500);
  }

  function flashDone(btn, doneLabel, origLabel) {
    btn.classList.add('is-done');
    const lbl = btn.querySelector('.btn-label');
    if (lbl && doneLabel) lbl.textContent = doneLabel;
    setTimeout(() => {
      btn.classList.remove('is-done');
      if (lbl && origLabel) lbl.textContent = origLabel;
    }, 1600);
  }

  /* -------------------------------------------------------------------------
     1. Role-Specific Context Endpoints & Runnable SKILL.md Copy
     ----------------------------------------------------------------------- */
  document.querySelectorAll('[data-copy-context]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const key = btn.getAttribute('data-copy-context');
      const txt = depotData.contexts && depotData.contexts[key];
      if (!txt) return;
      const orig = btn.querySelector('.btn-label')?.textContent || '复制给 AI';
      await copyPlain(txt);
      flashDone(btn, '已整包复制', orig);
      toast(`✦ 已复制 ${key}.txt 完整上下文包，可直接粘贴喂给 AI`);
    });
  });

  document.querySelectorAll('[data-copy-url]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const rel = btn.getAttribute('data-copy-url') || '';
      const fullUrl = new URL(rel, window.location.origin).href;
      await copyPlain(fullUrl);
      toast(`✓ 已复制接口地址：${fullUrl}`);
    });
  });

  document.querySelectorAll('[data-copy-skill]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const slug = btn.getAttribute('data-copy-skill');
      const sk = depotData.skills && depotData.skills[slug];
      if (!sk) return;
      const orig = btn.querySelector('.btn-label')?.textContent || '复制指令给 AI';
      await copyPlain(sk.plainPrompt);
      flashDone(btn, '已复制指令', orig);
      toast(`✦ 已复制「${sk.name}」完整可执行指令`);
    });
  });

  /* -------------------------------------------------------------------------
     2. Future Self Depot (/originals): Tabs, Signals, Radar, Diff Slider, Blueprint
     ----------------------------------------------------------------------- */
  const depotTabs = document.querySelectorAll('[data-depot-tab]');
  const depotPanels = document.querySelectorAll('[data-depot-panel]');
  function setDepotTab(tabId, syncUrl = false) {
    depotTabs.forEach((btn) => btn.classList.toggle('is-active', btn.getAttribute('data-depot-tab') === tabId));
    depotPanels.forEach((sec) => {
      sec.hidden = tabId !== 'all' && sec.getAttribute('data-depot-panel') !== tabId;
    });
    if (syncUrl) {
      const u = new URL(window.location.href);
      if (tabId === 'all') u.searchParams.delete('tab');
      else u.searchParams.set('tab', tabId);
      history.replaceState(null, '', u);
    }
  }
  if (depotTabs.length) {
    const initTab = new URLSearchParams(window.location.search).get('tab') || 'all';
    if (document.querySelector(`[data-depot-tab="${initTab}"]`)) setDepotTab(initTab, false);
    depotTabs.forEach((btn) => {
      btn.addEventListener('click', () => setDepotTab(btn.getAttribute('data-depot-tab') || 'all', true));
    });
  }

  // Quick Signal Capture + Signal Multi-Select Composer
  const signalsMap = new Map((depotData.signals || []).map((s) => [s.id, s]));
  const pickedSignals = new Set();
  const sigTray = $('signal-composer-tray');
  const sigTrayCount = $('sig-tray-count');

  function syncSigTray() {
    if (!sigTray) return;
    sigTray.hidden = pickedSignals.size === 0;
    if (sigTrayCount) sigTrayCount.textContent = String(pickedSignals.size);
  }

  function bindSignalCheckboxes(scope = document) {
    scope.querySelectorAll('[data-sig-check]').forEach((cb) => {
      if (cb.dataset.bound) return;
      cb.dataset.bound = '1';
      cb.addEventListener('change', () => {
        const id = cb.getAttribute('data-sig-check');
        if (cb.checked) pickedSignals.add(id);
        else pickedSignals.delete(id);
        syncSigTray();
      });
    });
  }
  bindSignalCheckboxes();

  const toggleQuickSigBtn = $('toggle-quick-signal-btn');
  const quickSigForm = $('quick-signal-form');
  const signalsList = $('signals-list');
  if (toggleQuickSigBtn && quickSigForm) {
    toggleQuickSigBtn.addEventListener('click', () => {
      quickSigForm.hidden = !quickSigForm.hidden;
      if (!quickSigForm.hidden) $('qs-title')?.focus();
    });
    quickSigForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const kind = $('qs-kind')?.value || '当时判断';
      const title = ($('qs-title')?.value || '').trim();
      const body = ($('qs-body')?.value || '').trim();
      const rawTags = ($('qs-tags')?.value || '').trim();
      if (!title || !body || !signalsList) return;
      const tags = rawTags.split(/\s+/).filter(Boolean).map((t) => (t.startsWith('#') ? t : `#${t}`));
      const id = 'sig-local-' + Date.now();
      const today = new Date().toISOString().slice(0, 10);
      const record = { id, date: today, kind, title, body, tags };
      signalsMap.set(id, record);

      const card = document.createElement('article');
      card.className = 'signal-card spotlight-card';
      card.innerHTML = `
        <div class="sig-meta">
          <time>${today}</time>
          <span class="sig-kind tone-mint">${kind}</span>
          <label class="sig-pick-wrap"><input type="checkbox" data-sig-check="${id}" /><span>勾选串稿</span></label>
        </div>
        <h3></h3>
        <p class="sig-body"></p>
        <div class="sig-foot">
          <div class="sig-tags"></div>
          <div class="sig-actions">
            <button type="button" class="soft-pill-btn sm" data-open-share-card><span>生成分享卡</span></button>
          </div>
        </div>
      `;
      card.querySelector('h3').textContent = title;
      card.querySelector('.sig-body').textContent = body;
      const tagsWrap = card.querySelector('.sig-tags');
      tags.forEach((tg) => {
        const sp = document.createElement('span');
        sp.textContent = tg;
        tagsWrap.appendChild(sp);
      });
      const shareBtn = card.querySelector('[data-open-share-card]');
      shareBtn.setAttribute('data-share-kicker', `${today} · ${kind}`);
      shareBtn.setAttribute('data-share-title', title);
      shareBtn.setAttribute('data-share-body', body);
      shareBtn.setAttribute('data-share-tags', tags.join(' '));
      signalsList.prepend(card);
      bindSignalCheckboxes(card);
      bindShareCardTriggers(card);
      quickSigForm.reset();
      quickSigForm.hidden = true;
      toast('✓ 新闪念卡片已生成！可勾选串成初稿或导出分享图');
    });
  }

  $('sig-tray-clear')?.addEventListener('click', () => {
    pickedSignals.clear();
    document.querySelectorAll('[data-sig-check]').forEach((cb) => { cb.checked = false; });
    syncSigTray();
  });

  $('sig-copy-draft')?.addEventListener('click', async () => {
    const list = [...pickedSignals].map((id) => signalsMap.get(id)).filter(Boolean);
    if (!list.length) return;
    const dnaPrompt = depotData.creator?.voiceDna?.systemPrompt || '';
    const notesBlock = list.map((s, i) => `闪念 ${i + 1}（${s.kind}）：${s.title}\n展开：${s.body}`).join('\n\n');
    const prompt = [
      `任务：请把我平时攒下的这 ${list.length} 条真实思考切片串起来，帮我产出一套「Excalidraw 三格白板结构 + 90 秒自然口播逐字稿 + 小红书发布文案」。`,
      notesBlock,
      dnaPrompt,
    ].filter(Boolean).join('\n\n');
    await copyPlain(prompt);
    toast(`✦ 已将 ${list.length} 条闪念连同你的文风 DNA 合并复制，直接粘贴给 AI！`);
  });

  $('sig-send-creator')?.addEventListener('click', () => {
    const list = [...pickedSignals].map((id) => signalsMap.get(id)).filter(Boolean);
    if (!list.length) return;
    try {
      sessionStorage.setItem('orbit-pending-signals', JSON.stringify(list));
    } catch (e) {}
  });

  // Radar Filter
  const radarBtns = document.querySelectorAll('[data-radar-filter]');
  radarBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const ring = btn.getAttribute('data-radar-filter') || 'all';
      radarBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      document.querySelectorAll('[data-radar-ring]').forEach((card) => {
        card.style.display = ring === 'all' || card.getAttribute('data-radar-ring') === ring ? '' : 'none';
      });
    });
  });

  // Teardown Draggable Split Slider
  document.querySelectorAll('[data-teardown-card]').forEach((card) => {
    const stage = card.querySelector('.td-slider-stage');
    const range = card.querySelector('.tds-range');
    if (stage && range) {
      range.addEventListener('input', () => {
        stage.style.setProperty('--split', `${range.value}%`);
      });
    }
  });

  // Blueprint Persistent Checklist
  const bpChecks = document.querySelectorAll('[data-bp-check]');
  const bpProgress = $('bp-check-progress');
  function syncBpProgress() {
    if (!bpChecks.length) return;
    let done = 0;
    const state = {};
    bpChecks.forEach((cb) => {
      if (cb.checked) done += 1;
      state[cb.getAttribute('data-bp-check')] = cb.checked;
    });
    if (bpProgress) bpProgress.textContent = `${done} / ${bpChecks.length} 已核对`;
    try { localStorage.setItem('orbit-bp-checks', JSON.stringify(state)); } catch (e) {}
  }
  if (bpChecks.length) {
    try {
      const saved = JSON.parse(localStorage.getItem('orbit-bp-checks') || '{}');
      bpChecks.forEach((cb) => {
        const k = cb.getAttribute('data-bp-check');
        if (saved[k]) cb.checked = true;
        cb.addEventListener('change', syncBpProgress);
      });
      syncBpProgress();
    } catch (e) {}
    $('bp-reset-btn')?.addEventListener('click', () => {
      bpChecks.forEach((cb) => { cb.checked = false; });
      syncBpProgress();
      toast('↺ 自检清单已重置');
    });
  }

  /* -------------------------------------------------------------------------
     3. Canvas Visual Card Renderer (Used by both Step 3 Xiaohongshu & Global Modal)
     ----------------------------------------------------------------------- */
  const CARD_THEMES = {
    paper: {
      bg: '#fcfaf5',
      grid: '#e2dcd0',
      cardBg: '#ffffff',
      border: '#1e293b',
      kickerBg: '#fff3bf',
      kickerFg: '#92400e',
      ink: '#0f172a',
      sub: '#334155',
      accent: '#2563eb',
      tagFg: '#1d4ed8',
    },
    obsidian: {
      bg: '#0c0e14',
      grid: '#1e2433',
      cardBg: '#141822',
      border: '#d97706',
      kickerBg: 'rgba(245, 158, 11, 0.18)',
      kickerFg: '#fbbf24',
      ink: '#f8fafc',
      sub: '#cbd5e1',
      accent: '#f59e0b',
      tagFg: '#fbbf24',
    },
    cobalt: {
      bg: '#0f296b',
      grid: '#1d3f91',
      cardBg: '#153482',
      border: '#60a5fa',
      kickerBg: 'rgba(96, 165, 250, 0.24)',
      kickerFg: '#dbeafe',
      ink: '#ffffff',
      sub: '#dbeafe',
      accent: '#38bdf8',
      tagFg: '#93c5fd',
    },
  };

  function wrapCanvasText(ctx, text, maxWidth) {
    const paragraphs = String(text || '').split(/\n+/);
    const lines = [];
    for (const para of paragraphs) {
      let line = '';
      for (const ch of para) {
        const test = line + ch;
        if (ctx.measureText(test).width > maxWidth && line) {
          lines.push(line);
          line = ch;
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);
    }
    return lines;
  }

  function drawShareCanvas(canvas, opts) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const ratio = opts.ratio || '3:4';
    const W = ratio === '16:9' ? 1280 : 900;
    const H = ratio === '16:9' ? 720 : 1200;
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }
    const pal = CARD_THEMES[opts.theme] || CARD_THEMES.paper;

    // Background + subtle dot grid
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = pal.grid;
    for (let y = 28; y < H; y += 28) {
      for (let x = 28; x < W; x += 28) {
        ctx.beginPath();
        ctx.arc(x, y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Inner Frame
    const pad = ratio === '16:9' ? 54 : 56;
    const cardW = W - pad * 2;
    const cardH = H - pad * 2;
    ctx.fillStyle = pal.cardBg;
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(pad, pad, cardW, cardH, 28);
    ctx.fill();
    ctx.stroke();

    // Hard offset shadow accent for paper style
    if (opts.theme === 'paper') {
      ctx.fillStyle = '#1e293b';
      ctx.globalAlpha = 0.08;
      ctx.beginPath();
      ctx.roundRect(pad + 10, pad + 10, cardW, cardH, 28);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    const innerX = pad + 52;
    const maxW = cardW - 104;
    let curY = pad + 68;

    // Kicker Pill
    const kicker = (opts.kicker || 'ORBIT AI WORKBENCH').slice(0, 38);
    ctx.font = '700 22px "Inter", "PingFang SC", sans-serif';
    const kw = Math.min(maxW, ctx.measureText(kicker).width + 36);
    ctx.fillStyle = pal.kickerBg;
    ctx.beginPath();
    ctx.roundRect(innerX, curY, kw, 44, 22);
    ctx.fill();
    ctx.fillStyle = pal.kickerFg;
    ctx.fillText(kicker, innerX + 18, curY + 30);
    curY += 96;

    // Title (auto-scale slightly for longer verbatim podcast quotes so they never cut off mid-sentence)
    const titleLen = String(opts.title || '').length;
    const titleSize = titleLen > 48 ? (ratio === '16:9' ? 34 : 38) : titleLen > 32 ? (ratio === '16:9' ? 40 : 44) : ratio === '16:9' ? 48 : 52;
    const maxTitleLines = titleLen > 48 ? (ratio === '16:9' ? 5 : 7) : 4;
    ctx.font = `800 ${titleSize}px "Plus Jakarta Sans", "PingFang SC", sans-serif`;
    ctx.fillStyle = pal.ink;
    const titleLines = wrapCanvasText(ctx, opts.title || '', maxW).slice(0, maxTitleLines);
    for (const ln of titleLines) {
      ctx.fillText(ln, innerX, curY);
      curY += titleSize * 1.36;
    }

    // Accent Divider
    curY += 14;
    ctx.fillStyle = pal.accent;
    ctx.fillRect(innerX, curY, 88, 6);
    curY += 56;

    // Body Copy
    const bodySize = ratio === '16:9' ? 27 : 30;
    ctx.font = `500 ${bodySize}px "Inter", "PingFang SC", sans-serif`;
    ctx.fillStyle = pal.sub;
    const maxBodyLines = ratio === '16:9' ? 5 : 9;
    const bodyLines = wrapCanvasText(ctx, opts.body || '', maxW).slice(0, maxBodyLines);
    for (const ln of bodyLines) {
      ctx.fillText(ln, innerX, curY);
      curY += bodySize * 1.58;
    }

    // Footer Tags & Brand Stamp
    const footY = pad + cardH - 54;
    ctx.font = '700 23px "Inter", "PingFang SC", sans-serif';
    ctx.fillStyle = pal.tagFg;
    const tagStr = String(opts.tags || '').slice(0, 48);
    ctx.fillText(tagStr, innerX, footY - 36);

    ctx.font = '600 20px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = pal.sub;
    ctx.globalAlpha = 0.72;
    ctx.fillText(depotData.brandName || 'ORBIT · AI WORKBENCH & DEPOT', innerX, footY);
    ctx.globalAlpha = 1;
  }

  function downloadCanvasPng(canvas, filename) {
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  // Global Share Card Modal Binding
  const shareModal = $('share-card-modal');
  const shareCanvas = $('share-card-canvas');
  let scRatio = '3:4';
  let scTheme = 'paper';

  function refreshShareModalCanvas() {
    if (!shareCanvas) return;
    drawShareCanvas(shareCanvas, {
      ratio: scRatio,
      theme: scTheme,
      kicker: $('sc-kicker')?.value || '',
      title: $('sc-title')?.value || '',
      body: $('sc-body')?.value || '',
      tags: $('sc-tags')?.value || '',
    });
    shareCanvas.style.maxWidth = scRatio === '16:9' ? '380px' : '270px';
  }

  function bindShareCardTriggers(scope = document) {
    scope.querySelectorAll('[data-open-share-card]').forEach((btn) => {
      if (btn.dataset.scBound) return;
      btn.dataset.scBound = '1';
      btn.addEventListener('click', () => {
        if (!shareModal) return;
        if ($('sc-kicker')) $('sc-kicker').value = btn.getAttribute('data-share-kicker') || 'ORBIT · 弹药库切片';
        if ($('sc-title')) $('sc-title').value = btn.getAttribute('data-share-title') || '';
        if ($('sc-body')) $('sc-body').value = btn.getAttribute('data-share-body') || '';
        if ($('sc-tags')) $('sc-tags').value = btn.getAttribute('data-share-tags') || '#AI工作流 #实战复盘';
        shareModal.hidden = false;
        refreshShareModalCanvas();
      });
    });
  }
  bindShareCardTriggers();

  if (shareModal) {
    ['sc-kicker', 'sc-title', 'sc-body', 'sc-tags'].forEach((id) => {
      $(id)?.addEventListener('input', refreshShareModalCanvas);
    });
    shareModal.querySelectorAll('[data-sc-ratio]').forEach((btn) => {
      btn.addEventListener('click', () => {
        scRatio = btn.getAttribute('data-sc-ratio') || '3:4';
        shareModal.querySelectorAll('[data-sc-ratio]').forEach((b) => b.classList.toggle('is-active', b === btn));
        refreshShareModalCanvas();
      });
    });
    shareModal.querySelectorAll('[data-sc-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        scTheme = btn.getAttribute('data-sc-theme') || 'paper';
        shareModal.querySelectorAll('[data-sc-theme]').forEach((b) => b.classList.toggle('is-active', b === btn));
        refreshShareModalCanvas();
      });
    });
    $('sc-download-btn')?.addEventListener('click', () => {
      downloadCanvasPng(shareCanvas, `orbit-card-${scRatio.replace(':', 'x')}.png`);
      toast('⬇ 高清分享配图已导出！');
    });
  }

  /* -------------------------------------------------------------------------
     4. Creator System Studio (/creator) — Triangulator + Excalidraw + Prompter + XHS
     ----------------------------------------------------------------------- */
  const triInput = $('tri-topic-input');
  if (!triInput) return; // Only run Creator Studio wiring when on /creator

  const candidates = depotData.creator?.topicCandidates || [];
  const bannedWords = depotData.creator?.voiceDna?.bannedWords || [];
  const sliderHot = $('slider-hot');
  const sliderInt = $('slider-interest');
  const sliderAi = $('slider-ai');

  // Step 00: Venn Triangulator
  function evaluateTopic() {
    const hot = Number(sliderHot?.value || 0);
    const interest = Number(sliderInt?.value || 0);
    const ai = Number(sliderAi?.value || 0);
    if ($('val-hot')) $('val-hot').textContent = String(hot);
    if ($('val-interest')) $('val-interest').textContent = String(interest);
    if ($('val-ai')) $('val-ai').textContent = String(ai);

    const score = Math.round(hot * 0.28 + interest * 0.42 + ai * 0.30);
    if ($('venn-score-num')) $('venn-score-num').textContent = String(score);
    if ($('tri-score-text')) $('tri-score-text').textContent = `综合值得拍指数：${score} / 100`;

    // Move Venn circles closer as scores increase
    const pull = (v) => ((v - 50) / 50) * 14;
    $('venn-c-hot')?.setAttribute('cx', String(114 + pull(hot)));
    $('venn-c-int')?.setAttribute('cx', String(166 - pull(interest)));
    $('venn-c-ai')?.setAttribute('cy', String(148 - pull(ai)));
    $('venn-core-glow')?.setAttribute('r', String(Math.max(10, Math.round(score * 0.28))));

    const box = $('tri-verdict-box');
    const badge = $('tri-verdict-badge');
    const desc = $('tri-verdict-desc');
    if (!box || !badge || !desc) return;

    if (interest < 48 && hot >= 75) {
      box.setAttribute('data-state', 'trap');
      badge.textContent = '⚠️ 流量陷阱预警 · 建议换切角';
      desc.textContent = '热度虽高，但你的真实表达欲偏低。硬蹭通稿录出来容易像毫无感情的念稿机，建议改成「拿自己真实任务实测一处成败」。';
    } else if (hot < 48 && interest >= 75) {
      box.setAttribute('data-state', 'warn');
      badge.textContent = '自嗨小众预警 · 需借大众痛点做钩子';
      desc.textContent = '你自己很有研究热情，但路人第一眼可能觉得跟自己无关。开场前 3 秒必须先挂一个高频痛点（省时间/防翻车）把人留住。';
    } else if (score >= 78) {
      box.setAttribute('data-state', 'gold');
      badge.textContent = '✦ 黄金交集区 · 立刻进 Step 1 画白板';
      desc.textContent = '既有大众共鸣痛点，又有你的亲手实战体感与 AI 硬核增量。顺着下方三格白板锁死骨架即可开录！';
    } else {
      box.setAttribute('data-state', 'warn');
      badge.textContent = '潜力尚可 · 建议再收窄切口';
      desc.textContent = '题目略宽泛，建议点左侧「切角按钮」，只挑一个最扎心的反差细节打透，90 秒干脆收尾。';
    }
  }

  [sliderHot, sliderInt, sliderAi].forEach((s) => s?.addEventListener('input', evaluateTopic));

  // Step 01: Excalidraw Live Preview + .excalidraw JSON File Builder
  const exFields = ['center', 'pain', 'mech', 'action', 'takeaway'];
  let xhsTheme = 'paper';
  const xhsCanvas = $('xhs-inline-canvas');

  function refreshXhsInlineCanvas() {
    const pickedTags = [...document.querySelectorAll('.xhs-tag-pill.is-picked')].map((b) => b.getAttribute('data-xhs-tag'));
    drawShareCanvas(xhsCanvas, {
      ratio: '3:4',
      theme: xhsTheme,
      kicker: 'EXCALIDRAW × AI 实战笔记',
      title: $('xhs-active-title')?.value || $('ex-center')?.value || '',
      body: `${$('ex-pain')?.value || ''}\n\n→ ${$('ex-mech')?.value || ''}\n\n✓ ${$('ex-takeaway')?.value || ''}`,
      tags: pickedTags.slice(0, 4).join(' '),
    });
  }

  function syncExcalidrawPreview() {
    exFields.forEach((k) => {
      const val = $(`ex-${k}`)?.value || '';
      const target = $(`prev-ex-${k}`);
      if (target) target.textContent = val;
    });
    refreshXhsInlineCanvas();
  }
  exFields.forEach((k) => $(`ex-${k}`)?.addEventListener('input', syncExcalidrawPreview));

  function wrapExText(str, maxChars) {
    const clean = String(str || '').trim();
    const out = [];
    for (let i = 0; i < clean.length; i += maxChars) {
      out.push(clean.slice(i, i + maxChars));
    }
    return out.join('\n') || ' ';
  }

  function buildExcalidrawJson() {
    const now = Date.now();
    let seed = 10420;
    const baseEl = (extra) => ({
      angle: 0,
      strokeWidth: 2,
      strokeStyle: 'solid',
      roughness: 1,
      opacity: 100,
      groupIds: [],
      frameId: null,
      seed: (seed += 17),
      version: 1,
      versionNonce: (seed += 31),
      isDeleted: false,
      boundElements: null,
      updated: now,
      link: null,
      locked: false,
      ...extra,
    });

    const boxWithText = (idPrefix, x, y, w, h, bg, stroke, titleTag, content, dashed = false) => {
      const wrapped = `${titleTag}\n${wrapExText(content, Math.floor((w - 36) / 20))}`;
      const linesCount = wrapped.split('\n').length;
      return [
        baseEl({
          id: `${idPrefix}-rect`,
          type: 'rectangle',
          x,
          y,
          width: w,
          height: h,
          strokeColor: stroke,
          backgroundColor: bg,
          fillStyle: 'solid',
          strokeStyle: dashed ? 'dashed' : 'solid',
          roundness: { type: 3 },
        }),
        baseEl({
          id: `${idPrefix}-txt`,
          type: 'text',
          x: x + 20,
          y: y + Math.max(18, (h - linesCount * 28) / 2),
          width: w - 40,
          height: linesCount * 28,
          strokeColor: '#1e1e1e',
          backgroundColor: 'transparent',
          fillStyle: 'solid',
          roundness: null,
          text: wrapped,
          fontSize: 20,
          fontFamily: 1,
          textAlign: 'left',
          verticalAlign: 'top',
          baseline: 20,
          containerId: null,
          originalText: wrapped,
          lineHeight: 1.35,
        }),
      ];
    };

    const arrowEl = (id, x, y, dx, dy) =>
      baseEl({
        id,
        type: 'arrow',
        x,
        y,
        width: Math.abs(dx),
        height: Math.abs(dy),
        strokeColor: '#1e293b',
        backgroundColor: 'transparent',
        fillStyle: 'solid',
        roundness: { type: 2 },
        points: [[0, 0], [dx, dy]],
        lastCommittedPoint: null,
        startBinding: null,
        endBinding: null,
        startArrowhead: null,
        endArrowhead: 'arrow',
      });

    const elements = [
      ...boxWithText('banner', 120, 60, 960, 96, '#fff3bf', '#e67700', '【核心命题】', $('ex-center')?.value || ''),
      ...boxWithText('pain', 120, 210, 280, 190, '#ffe3e3', '#c92a2a', '01 · 痛点 / 旧做法', $('ex-pain')?.value || ''),
      arrowEl('arr-1', 412, 305, 48, 0),
      ...boxWithText('mech', 472, 210, 280, 190, '#e7f5ff', '#1864ab', '02 · 核心机制 / 转折', $('ex-mech')?.value || ''),
      arrowEl('arr-2', 764, 305, 48, 0),
      ...boxWithText('action', 824, 210, 256, 190, '#d3f9d8', '#2b8a3e', '03 · 落地实操方案', $('ex-action')?.value || ''),
      ...boxWithText('takeaway', 120, 452, 960, 92, '#f8f9fa', '#334155', '✦ 一句话带走结论：', $('ex-takeaway')?.value || '', true),
    ];

    return {
      type: 'excalidraw',
      version: 2,
      source: 'https://xuewu1231.github.io/orbit-ai-workbench/creator',
      elements,
      appState: {
        gridSize: 20,
        viewBackgroundColor: '#ffffff',
      },
      files: {},
    };
  }

  $('download-excalidraw-btn')?.addEventListener('click', () => {
    const jsonStr = JSON.stringify(buildExcalidrawJson(), null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'orbit-storyboard.excalidraw';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('⬇ 已下载 orbit-storyboard.excalidraw！可直接拖进 Excalidraw 打开录屏');
  });

  $('excalidraw-prompt-copy')?.addEventListener('click', async () => {
    const sk = depotData.skills?.['excalidraw-storyboard']?.plainPrompt || '';
    const topic = triInput.value.trim();
    await copyPlain(`当前选题：${topic}\n\n${sk}`);
    toast('✦ 已复制 Excalidraw 白板分镜生成指令给 AI');
  });

  // Step 02: Spoken Script Renderer, Stats, Plastic Guard & Scrolling Teleprompter
  const scriptInput = $('spoken-script-input');
  const tpRendered = $('tp-rendered-script');
  const tpViewport = $('tp-viewport');
  const tpBox = $('teleprompter-box');
  const statPill = $('script-stat-pill');
  const plasticGuard = $('script-plastic-guard');

  function renderTeleprompterScript() {
    const raw = scriptInput?.value || '';
    const pureChars = raw.replace(/\[[^\]]*\]/g, '').replace(/\s+/g, '').length;
    const totalSec = Math.max(5, Math.round((pureChars / 225) * 60));
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    if (statPill) {
      statPill.textContent = `${pureChars} 字 · 预计口播 ${min ? `${min} 分 ` : ''}${sec} 秒`;
    }

    const hitBanned = bannedWords.filter((w) => raw.includes(w));
    if (plasticGuard) {
      if (hitBanned.length) {
        plasticGuard.className = 'plastic-guard-badge is-warn';
        plasticGuard.textContent = `⚠️ 发现塑料词：${hitBanned.join('、')}`;
      } else {
        plasticGuard.className = 'plastic-guard-badge is-clean';
        plasticGuard.textContent = '✓ 零塑料套话';
      }
    }

    if (tpRendered) {
      const paras = raw.split(/\n{2,}|\r?\n/).filter((p) => p.trim());
      tpRendered.innerHTML = '';
      paras.forEach((p) => {
        const pEl = document.createElement('p');
        const parts = p.split(/(\[[^\]]+\])/g);
        parts.forEach((part) => {
          if (/^\[[^\]]+\]$/.test(part)) {
            const cue = document.createElement('span');
            cue.className = 'tp-cue';
            cue.textContent = part;
            pEl.appendChild(cue);
          } else if (part) {
            pEl.appendChild(document.createTextNode(part));
          }
        });
        tpRendered.appendChild(pEl);
      });
    }
  }
  scriptInput?.addEventListener('input', renderTeleprompterScript);

  function insertAtCursor(ta, snippet) {
    if (!ta) return;
    const start = ta.selectionStart ?? ta.value.length;
    const end = ta.selectionEnd ?? ta.value.length;
    ta.value = ta.value.slice(0, start) + snippet + ta.value.slice(end);
    ta.focus();
    ta.selectionStart = ta.selectionEnd = start + snippet.length;
    renderTeleprompterScript();
  }
  $('insert-cue-board')?.addEventListener('click', () => insertAtCursor(scriptInput, ' [切白板特写] '));
  $('insert-cue-pause')?.addEventListener('click', () => insertAtCursor(scriptInput, ' [停顿半秒] '));
  $('copy-raw-script')?.addEventListener('click', async () => {
    await copyPlain(scriptInput?.value || '');
    toast('✓ 已复制口播逐字稿');
  });
  $('copy-spoken-prompt')?.addEventListener('click', async () => {
    const sk = depotData.skills?.['xiaohongshu-spoken-pack']?.plainPrompt || '';
    const dna = depotData.creator?.voiceDna?.systemPrompt || '';
    const refBlock = activeVideoRef ? `\n\n【已挂载的动态视频视觉参考】\n${activeVideoRef.aiPrompt}` : '';
    const boardSummary = [
      `中心命题：${$('ex-center')?.value || ''}`,
      `痛点框：${$('ex-pain')?.value || ''}`,
      `机制框：${$('ex-mech')?.value || ''}`,
      `实操框：${$('ex-action')?.value || ''}`,
      `收尾金句：${$('ex-takeaway')?.value || ''}`,
    ].join('\n');
    await copyPlain(`请根据以下白板节点生成自然口播稿与小红书文案：\n${boardSummary}${refBlock}\n\n${sk}\n\n${dna}`);
    toast(activeVideoRef ? `✦ 已复制「白板转口播 + 视觉参考 + 文风 DNA」指令` : '✦ 已复制「白板转口播稿 + 文风 DNA」完整指令给 AI');
  });

  // Teleprompter Smooth Auto-Scroll
  let tpPlaying = false;
  let tpScrollFloat = 0;
  const tpPlayBtn = $('tp-play-toggle');
  const tpSpeedInput = $('tp-speed');
  const tpSpeedVal = $('tp-speed-val');

  function setTpPlaying(next) {
    tpPlaying = next;
    if (tpPlayBtn) tpPlayBtn.textContent = tpPlaying ? '❚❚ 暂停滚动' : '▶ 开启滚动提词';
    if (tpPlaying && tpViewport) tpScrollFloat = tpViewport.scrollTop;
  }

  tpPlayBtn?.addEventListener('click', () => setTpPlaying(!tpPlaying));
  $('tp-reset-btn')?.addEventListener('click', () => {
    setTpPlaying(false);
    tpScrollFloat = 0;
    if (tpViewport) tpViewport.scrollTop = 0;
  });
  tpSpeedInput?.addEventListener('input', () => {
    const mult = (Number(tpSpeedInput.value) / 2.5).toFixed(1);
    if (tpSpeedVal) tpSpeedVal.textContent = `${mult}×`;
  });

  const FONT_SIZES = ['md', 'lg', 'xl'];
  $('tp-font-toggle')?.addEventListener('click', () => {
    if (!tpBox) return;
    const cur = tpBox.getAttribute('data-size') || 'md';
    const next = FONT_SIZES[(FONT_SIZES.indexOf(cur) + 1) % FONT_SIZES.length];
    tpBox.setAttribute('data-size', next);
  });
  $('tp-mirror-toggle')?.addEventListener('click', () => {
    if (!tpBox) return;
    const cur = tpBox.getAttribute('data-mirror') === '1' ? '0' : '1';
    tpBox.setAttribute('data-mirror', cur);
    toast(cur === '1' ? '⇄ 已开启水平镜像模式' : '⇄ 已恢复正常显示');
  });
  $('tp-fullscreen-toggle')?.addEventListener('click', () => {
    if (!tpBox) return;
    if (!document.fullscreenElement && tpBox.requestFullscreen) {
      tpBox.requestFullscreen().catch(() => {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  });

  (function tickPrompter() {
    requestAnimationFrame(tickPrompter);
    if (!tpPlaying || !tpViewport) return;
    const speed = Number(tpSpeedInput?.value || 2.5) * 0.28;
    tpScrollFloat += speed;
    tpViewport.scrollTop = tpScrollFloat;
    if (tpViewport.scrollTop + tpViewport.clientHeight >= tpViewport.scrollHeight - 2) {
      setTpPlaying(false);
    }
  })();

  // Step 03: Xiaohongshu Title Chips, #Tag Toggles & Full Post Copy
  const xhsTitleOptions = $('xhs-title-options');
  const xhsActiveTitle = $('xhs-active-title');
  const xhsBodyInput = $('xhs-body-input');
  const xhsSelectedLine = $('xhs-selected-tags-line');

  function renderXhsTitleChips(titles) {
    if (!xhsTitleOptions) return;
    xhsTitleOptions.innerHTML = '';
    (titles || []).forEach((t, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'xhs-title-chip' + (idx === 0 ? ' is-on' : '');
      btn.textContent = `备选 ${idx + 1}：${t}`;
      btn.addEventListener('click', () => {
        xhsTitleOptions.querySelectorAll('.xhs-title-chip').forEach((b) => b.classList.remove('is-on'));
        btn.classList.add('is-on');
        if (xhsActiveTitle) xhsActiveTitle.value = t;
        refreshXhsInlineCanvas();
      });
      xhsTitleOptions.appendChild(btn);
    });
  }

  function syncSelectedTagsLine() {
    const picked = [...document.querySelectorAll('.xhs-tag-pill.is-picked')].map((b) => b.getAttribute('data-xhs-tag'));
    if (xhsSelectedLine) {
      xhsSelectedLine.textContent = picked.length
        ? `已挂载 ${picked.length} 个话题：${picked.join(' ')}`
        : '暂未选择话题，点击上方胶囊即可挂进文案末尾';
    }
    refreshXhsInlineCanvas();
  }

  function bindTagPills(scope = document) {
    scope.querySelectorAll('[data-xhs-tag]').forEach((btn) => {
      if (btn.dataset.tagBound) return;
      btn.dataset.tagBound = '1';
      btn.addEventListener('click', () => {
        btn.classList.toggle('is-picked');
        syncSelectedTagsLine();
      });
    });
  }
  bindTagPills();

  $('xhs-custom-tag-input')?.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    let val = e.target.value.trim();
    if (!val) return;
    if (!val.startsWith('#')) val = `#${val}`;
    const firstRow = document.querySelector('.xtg-pills');
    if (firstRow) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'xhs-tag-pill is-picked';
      btn.setAttribute('data-xhs-tag', val);
      btn.textContent = val;
      firstRow.prepend(btn);
      bindTagPills(firstRow);
      syncSelectedTagsLine();
    }
    e.target.value = '';
  });

  xhsActiveTitle?.addEventListener('input', refreshXhsInlineCanvas);

  document.querySelectorAll('[data-xhs-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      xhsTheme = btn.getAttribute('data-xhs-theme') || 'paper';
      document.querySelectorAll('[data-xhs-theme]').forEach((b) => b.classList.toggle('is-on', b === btn));
      refreshXhsInlineCanvas();
    });
  });

  $('download-xhs-cover-btn')?.addEventListener('click', () => {
    downloadCanvasPng(xhsCanvas, 'xiaohongshu-cover-3x4.png');
    toast('⬇ 已导出高清 3:4 小红书封面图！');
  });

  $('copy-full-xhs-btn')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    const title = (xhsActiveTitle?.value || '').trim();
    const body = (xhsBodyInput?.value || '').trim();
    const tags = [...document.querySelectorAll('.xhs-tag-pill.is-picked')].map((b) => b.getAttribute('data-xhs-tag')).join(' ');
    const fullPost = [title, body, tags].filter(Boolean).join('\n\n');
    await copyPlain(fullPost);
    flashDone(btn, '已复制整篇文案与话题', '一键复制完整小红书发布包');
    toast('✦ 已复制「标题 + 正文 + #话题」，直接去小红书粘贴即可！');
  });

  // Sync Whiteboard -> Spoken Script & Xiaohongshu
  $('sync-board-to-script')?.addEventListener('click', () => {
    const center = $('ex-center')?.value || '';
    const pain = $('ex-pain')?.value || '';
    const mech = $('ex-mech')?.value || '';
    const action = $('ex-action')?.value || '';
    const takeaway = $('ex-takeaway')?.value || '';

    if (scriptInput) {
      scriptInput.value = [
        `[镜头：特写白板左侧红框] 先看大多数人最容易卡住的地方——${pain}。`,
        `[切白板顶部标题] 所以今天只用这一张白板，跟你聊透：${center}。`,
        `[画笔：圈出中间蓝框] 真正的转折点其实在这儿：${mech}。`,
        `[顺箭头滑到右侧绿框 · 停顿半秒] 具体落到今天就能抄走的做法：${action}。`,
        `[拉回全景收尾] 最后送你白板底下这句话：${takeaway}`,
      ].join('\n\n');
      renderTeleprompterScript();
    }
    if (xhsActiveTitle) xhsActiveTitle.value = center.slice(0, 20);
    if (xhsBodyInput) {
      xhsBodyInput.value = `${pain}\n\n用一张 Excalidraw 三格白板把破局思路梳理清楚了：\n\n1. 关键转折：${mech}\n2. 实操落地：${action}\n\n${takeaway}`;
    }
    refreshXhsInlineCanvas();
    toast('✓ 已按最新白板节点同步刷新 Step 2 口播稿与 Step 3 小红书文案！');
  });

  // Load Candidate Preset Helper
  function loadCandidate(cand) {
    if (!cand) return;
    triInput.value = cand.title;
    if (sliderHot) sliderHot.value = String(cand.hot);
    if (sliderInt) sliderInt.value = String(cand.interest);
    if (sliderAi) sliderAi.value = String(cand.aiDepth);
    evaluateTopic();
    if ($('tri-verdict-desc') && cand.note) $('tri-verdict-desc').textContent = cand.note;

    if (cand.board) {
      if ($('ex-center')) $('ex-center').value = cand.board.center || '';
      if ($('ex-pain')) $('ex-pain').value = cand.board.pain || '';
      if ($('ex-mech')) $('ex-mech').value = cand.board.mechanism || '';
      if ($('ex-action')) $('ex-action').value = cand.board.action || '';
      if ($('ex-takeaway')) $('ex-takeaway').value = cand.board.takeaway || '';
    }
    if (scriptInput) scriptInput.value = cand.script || '';
    renderTeleprompterScript();

    renderXhsTitleChips(cand.xhsTitles || [cand.title]);
    if (xhsActiveTitle) xhsActiveTitle.value = cand.xhsTitles?.[0] || cand.title;
    if (xhsBodyInput) xhsBodyInput.value = cand.xhsBody || '';

    const wanted = new Set(cand.selectedTags || []);
    document.querySelectorAll('.xhs-tag-pill').forEach((pill) => {
      pill.classList.toggle('is-picked', wanted.has(pill.getAttribute('data-xhs-tag')));
    });
    syncExcalidrawPreview();
    syncSelectedTagsLine();
  }

  document.querySelectorAll('[data-topic-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-topic-preset');
      const found = candidates.find((c) => c.id === id);
      if (!found) return;
      document.querySelectorAll('[data-topic-preset]').forEach((b) => b.classList.toggle('is-on', b === btn));
      loadCandidate(found);
      toast(`✓ 已载入选题样张：${found.title.slice(0, 16)}…`);
    });
  });

  // Angle Reframing Buttons
  document.querySelectorAll('[data-apply-angle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-apply-angle');
      const topic = triInput.value.trim() || 'AI 工作流实战';
      if (mode === 'pitfall') {
        if ($('ex-center')) $('ex-center').value = `避坑实测：${topic.slice(0, 14)}`;
        if ($('ex-pain')) $('ex-pain').value = '跟风盲目套用热门方案 · 耗时又不稳定';
        if ($('ex-mech')) $('ex-mech').value = '拆出真正卡脖子的两个边界条件';
        if ($('ex-action')) $('ex-action').value = '只保留最小可用闭环，砍掉花哨步骤';
      } else if (mode === 'board') {
        if ($('ex-center')) $('ex-center').value = `一张白板拆透：${topic.slice(0, 13)}`;
        if ($('ex-pain')) $('ex-pain').value = '概念满天飞 · 听完还是不会自己上手';
        if ($('ex-mech')) $('ex-mech').value = '浓缩成输入 → 处理护栏 → 输出验证三步';
        if ($('ex-action')) $('ex-action').value = '照着这三个手绘框直接套进日常项目';
      } else {
        if ($('ex-center')) $('ex-center').value = `前后反差实测：${topic.slice(0, 13)}`;
        if ($('ex-pain')) $('ex-pain').value = '默认提示词直出 · 一股廉价模板塑料味';
        if ($('ex-mech')) $('ex-mech').value = '挂载私人弹药库标准 + 标杆参考约束';
        if ($('ex-action')) $('ex-action').value = '一遍出精品，沉淀成可复用的 SKILL.md';
      }
      syncExcalidrawPreview();
      $('step-excalidraw')?.scrollIntoView({ behavior: 'smooth' });
      toast('✦ 已按所选切角生成白板框架，可继续微调或下载 .excalidraw');
    });
  });

  $('copy-topic-brainstorm')?.addEventListener('click', async () => {
    const topic = triInput.value.trim();
    const dna = depotData.creator?.voiceDna?.systemPrompt || '';
    const refBlock = activeVideoRef ? `\n\n同时请严格对齐我已挂载的视觉参考样本：\n${activeVideoRef.aiPrompt}` : '';
    await copyPlain(
      `我正在筹备一期 AI 自媒体视频，初步方向是：「${topic}」。\n请结合「热门痛点 × 我的实战体感 × AI 硬核增量」帮我发散 5 个高完播率切入角度（包含：踩坑劝退切角、三格白板拆解切角、前后反差切角），并为每个切角写出前 3 秒开口第一句话。${refBlock}\n\n${dna}`
    );
    toast(activeVideoRef ? `✦ 已复制选题发散指令（已附带「${activeVideoRef.title.slice(0, 12)}…」视觉参考）` : '✦ 已复制选题切角发散指令给 AI');
  });

  // Inject Hook from Hook Vault into Step 2 Script
  document.querySelectorAll('[data-inject-hook]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hook = btn.getAttribute('data-inject-hook') || '';
      if (!scriptInput || !hook) return;
      scriptInput.value = `[镜头：开场前 3 秒直击痛点] ${hook}\n\n` + scriptInput.value;
      renderTeleprompterScript();
      $('step-teleprompter')?.scrollIntoView({ behavior: 'smooth' });
      toast('↑ 已将该黄金钩子塞进 Step 2 口播稿第一句！');
    });
  });

  /* -------------------------------------------------------------------------
     4B. Dynamic Video Language Visual Reference Vault (/creator#video-ref-vault)
     ----------------------------------------------------------------------- */
  let activeVideoRef = null;
  const videoRefs = depotData.videoRefs || [];
  const vrefBasePath = (window.__BASE_PATH__ || '').replace(/\/+$/, '');
  const vrefWithBase = (p) => (p && vrefBasePath && p.startsWith('/') && !p.startsWith(vrefBasePath + '/') ? `${vrefBasePath}${p}` : p || '');

  const vrefCards = [...document.querySelectorAll('.vref-card')];
  const vrefCountEl = $('vref-match-count');
  const vrefEmptyEl = $('vref-empty');
  const vrefActiveBanner = $('vref-active-banner');
  const vrefActiveText = $('vref-active-text');
  let selectedVrefDim = 'all';
  let selectedVrefCraft = 'all';

  function applyVrefFilters() {
    let shown = 0;
    vrefCards.forEach((card) => {
      const dims = (card.getAttribute('data-vref-dims') || '').split(',').filter(Boolean);
      const craft = card.getAttribute('data-vref-craft') || '';
      const okDim = selectedVrefDim === 'all' || dims.includes(selectedVrefDim);
      const okCraft = selectedVrefCraft === 'all' || craft === selectedVrefCraft;
      const visible = okDim && okCraft;
      card.hidden = !visible;
      if (visible) shown += 1;
    });
    if (vrefCountEl) vrefCountEl.textContent = `显示 ${shown} / ${vrefCards.length} 条资产`;
    if (vrefEmptyEl) vrefEmptyEl.hidden = shown > 0;
  }

  document.querySelectorAll('[data-vref-filter-dim]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedVrefDim = btn.getAttribute('data-vref-filter-dim') || 'all';
      document.querySelectorAll('[data-vref-filter-dim]').forEach((b) => b.classList.toggle('is-on', b === btn));
      applyVrefFilters();
    });
  });

  document.querySelectorAll('[data-vref-filter-craft]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedVrefCraft = btn.getAttribute('data-vref-filter-craft') || 'all';
      document.querySelectorAll('[data-vref-filter-craft]').forEach((b) => b.classList.toggle('is-on', b === btn));
      applyVrefFilters();
    });
  });

  $('vref-reset-filters')?.addEventListener('click', () => {
    selectedVrefDim = 'all';
    selectedVrefCraft = 'all';
    document.querySelectorAll('[data-vref-filter-dim]').forEach((b) => b.classList.toggle('is-on', b.getAttribute('data-vref-filter-dim') === 'all'));
    document.querySelectorAll('[data-vref-filter-craft]').forEach((b) => b.classList.toggle('is-on', b.getAttribute('data-vref-filter-craft') === 'all'));
    applyVrefFilters();
  });

  // Inline 5-tile keyframe scrubber on every card
  vrefCards.forEach((card) => {
    const stageImg = card.querySelector('.vref-stage-img');
    const capTc = card.querySelector('.vref-cap-tc');
    const capText = card.querySelector('.vref-cap-text');
    const thumbs = [...card.querySelectorAll('.vref-thumb')];
    thumbs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const thumbImg = btn.querySelector('img');
        if (stageImg && thumbImg) stageImg.src = thumbImg.src;
        const tc = btn.getAttribute('data-frame-tc') || 'COVER';
        const label = btn.getAttribute('data-frame-label') || '';
        const note = btn.getAttribute('data-frame-note') || '';
        if (capTc) capTc.textContent = tc;
        if (capText) capText.textContent = note ? `${label} · ${note}` : label;
        thumbs.forEach((t) => t.classList.toggle('is-active', t === btn));
      });
    });
  });

  // Clickable HEX palette swatches
  document.addEventListener('click', async (e) => {
    const sw = e.target.closest('[data-copy-hex]');
    if (!sw) return;
    const hex = sw.getAttribute('data-copy-hex') || '';
    if (!hex) return;
    await copyPlain(hex);
    toast(`✓ 已复制配色色值 ${hex}`);
  });

  function mountVideoRef(vr, injectIntoScript = true) {
    activeVideoRef = vr || null;
    vrefCards.forEach((c) => c.classList.toggle('is-mounted', Boolean(vr && c.getAttribute('data-vref-id') === vr.id)));
    if (vrefActiveBanner && vrefActiveText) {
      if (vr) {
        vrefActiveText.textContent = `当前挂载视觉参考：${vr.title}（${vr.craft}）· 下方复制选题/口播 AI 指令时将自动附带它的 4 维视听语法`;
        vrefActiveBanner.hidden = false;
      } else {
        vrefActiveBanner.hidden = true;
      }
    }
    if (vr && injectIntoScript && scriptInput) {
      const cueLine = `[视觉参考：${vr.title}｜${vr.craft}｜配色 ${(vr.palette || []).join(' ')}]`;
      const hookLine = vr.hookSeed ? `[参考开场钩子] ${vr.hookSeed}` : '';
      const cleanOld = scriptInput.value.replace(/^\[视觉参考：[^\n]+\]\n(?:\[参考开场钩子\][^\n]+\n\n)?/, '');
      scriptInput.value = `${cueLine}\n${hookLine ? hookLine + '\n\n' : '\n'}${cleanOld}`;
      renderTeleprompterScript();
      $('step-teleprompter')?.scrollIntoView({ behavior: 'smooth' });
      toast(`↓ 已挂载「${vr.title.slice(0, 14)}…」并带入下方口播流`);
    }
  }

  $('vref-clear-active')?.addEventListener('click', () => {
    mountVideoRef(null, false);
    toast('已清除当前挂载的视觉参考');
  });

  // Card 1-click Copy AI Prompt & Apply to Pipeline
  document.querySelectorAll('[data-vref-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-vref-copy');
      const vr = videoRefs.find((x) => x.id === id);
      if (!vr || !vr.aiPrompt) return;
      const orig = btn.querySelector('.btn-label')?.textContent || '复制给 AI 借鉴';
      await copyPlain(vr.aiPrompt);
      flashDone(btn, '已复制指令', orig);
      toast(`✦ 已复制「${vr.title.slice(0, 14)}…」的 4 维视听借鉴指令`);
    });
  });

  document.querySelectorAll('[data-vref-apply]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-vref-apply');
      const vr = videoRefs.find((x) => x.id === id);
      if (vr) mountVideoRef(vr, true);
    });
  });

  // 4D Inspector Modal (#video-ref-modal)
  const vrefModal = $('video-ref-modal');
  let modalActiveVref = null;

  function openVrefInspector(vr) {
    if (!vrefModal || !vr) return;
    modalActiveVref = vr;
    if ($('vrm-craft')) $('vrm-craft').textContent = vr.craft || '';
    if ($('vrm-duration')) $('vrm-duration').textContent = `${vr.platform || ''} · ${vr.duration || ''}`;
    if ($('vrm-title')) $('vrm-title').textContent = vr.title || '';
    if ($('vrm-creator')) $('vrm-creator').textContent = `${vr.creator || ''} · 收录于 ${vr.added || ''}`;

    const palEl = $('vrm-palette');
    if (palEl) {
      palEl.innerHTML = (vr.palette || [])
        .map((hex) => `<button type="button" class="vrm-hex-pill" style="--sw:${hex}" data-copy-hex="${hex}"><i></i>${hex}</button>`)
        .join('');
    }

    const frames = [
      {
        src: vrefWithBase(vr.cover),
        tc: 'COVER',
        label: '原片封面',
        note: vr.breakdown?.cover?.structure || vr.oneLiner || '',
      },
      ...(vr.keyframes || []).map((kf) => ({
        src: vrefWithBase(kf.src),
        tc: kf.tc,
        label: kf.label,
        note: kf.note,
      })),
    ];

    function setModalFrame(idx) {
      const fr = frames[idx] || frames[0];
      if (!fr) return;
      if ($('vrm-main-img')) {
        $('vrm-main-img').src = fr.src;
        $('vrm-main-img').alt = fr.label;
      }
      if ($('vrm-main-tc')) $('vrm-main-tc').textContent = fr.tc;
      if ($('vrm-main-label')) $('vrm-main-label').textContent = fr.label;
      if ($('vrm-main-note')) $('vrm-main-note').textContent = fr.note;
      $('vrm-thumbs')?.querySelectorAll('.vref-thumb').forEach((b, i) => b.classList.toggle('is-active', i === idx));
    }

    const thumbsEl = $('vrm-thumbs');
    if (thumbsEl) {
      thumbsEl.innerHTML = '';
      frames.forEach((fr, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `vref-thumb${idx === 0 ? ' is-active' : ''}`;
        const im = document.createElement('img');
        im.src = fr.src;
        im.alt = fr.label;
        const sp = document.createElement('span');
        sp.textContent = fr.tc === 'COVER' ? '封面' : fr.tc;
        b.appendChild(im);
        b.appendChild(sp);
        b.addEventListener('click', () => setModalFrame(idx));
        thumbsEl.appendChild(b);
      });
    }
    setModalFrame(0);

    const extEl = $('vrm-ext-links');
    if (extEl) {
      extEl.innerHTML = '';
      if (vr.sourceUrl) {
        const a = document.createElement('a');
        a.href = vr.sourceUrl;
        a.target = '_blank';
        a.rel = 'noopener';
        a.className = 'soft-pill-btn sm';
        a.textContent = '跳转查看原视频 ↗';
        extEl.appendChild(a);
      }
      if (vr.relatedArticleSlug) {
        const a2 = document.createElement('a');
        a2.href = vrefWithBase(`/read/${vr.relatedArticleSlug}`);
        a2.className = 'soft-pill-btn sm';
        a2.textContent = '打开站内图文精读 →';
        extEl.appendChild(a2);
      }
    }

    const cov = vr.breakdown?.cover || {};
    if ($('vrm-cover-structure')) $('vrm-cover-structure').textContent = cov.structure || '';
    if ($('vrm-cover-typo')) $('vrm-cover-typo').textContent = cov.typography ? `字效与层级：${cov.typography}` : '';
    if ($('vrm-cover-takeaway')) $('vrm-cover-takeaway').textContent = cov.takeaway ? `可迁移规律：${cov.takeaway}` : '';

    const motionEl = $('vrm-motion-list');
    if (motionEl) {
      motionEl.innerHTML = '';
      (vr.breakdown?.motion || []).forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        motionEl.appendChild(li);
      });
    }

    const fxEl = $('vrm-fx-list');
    if (fxEl) {
      fxEl.innerHTML = '';
      (vr.breakdown?.fx || []).forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        fxEl.appendChild(li);
      });
    }

    const pacingEl = $('vrm-pacing-grid');
    if (pacingEl) {
      const p = vr.breakdown?.pacing || {};
      const rows = [
        ['前 3 秒钩子', p.hookType],
        ['切镜节奏', p.cutCadence],
        ['声音卡点', p.audioCue],
        ['复刻工具链', p.replicateWith],
      ].filter(([, v]) => v);
      pacingEl.innerHTML = '';
      rows.forEach(([k, v]) => {
        const row = document.createElement('div');
        row.className = 'vrm-pacing-row';
        const sp = document.createElement('span');
        sp.textContent = k;
        const st = document.createElement('strong');
        st.textContent = v;
        row.appendChild(sp);
        row.appendChild(st);
        pacingEl.appendChild(row);
      });
    }

    if ($('vrm-prompt-text')) $('vrm-prompt-text').value = vr.aiPrompt || '';
    vrefModal.hidden = false;
  }

  document.querySelectorAll('[data-vref-inspect]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-vref-inspect');
      const vr = videoRefs.find((x) => x.id === id);
      if (vr) openVrefInspector(vr);
    });
  });

  $('vrm-copy-prompt')?.addEventListener('click', async () => {
    const txt = $('vrm-prompt-text')?.value || '';
    if (!txt) return;
    await copyPlain(txt);
    flashDone($('vrm-copy-prompt'), '已复制指令', '复制这条给 AI 借鉴');
    toast('✦ 已复制该爆款视频的 4 维借鉴指令');
  });

  $('vrm-send-pipeline')?.addEventListener('click', () => {
    if (!modalActiveVref) return;
    if (vrefModal) vrefModal.hidden = true;
    mountVideoRef(modalActiveVref, true);
  });

  // Quick Intake Modal (#video-ref-intake-modal)
  const intakeModal = $('video-ref-intake-modal');
  const vriTitle = $('vri-title');
  const vriUrl = $('vri-url');
  const vriCraft = $('vri-craft');
  const vriWhy = $('vri-why');
  const vriOutput = $('vri-output');

  function syncIntakePrompt() {
    if (!vriOutput) return;
    const basePrompt = depotData.videoRefIntakePrompt || '';
    const t = vriTitle?.value.trim() || '（待补充爆款标题）';
    const u = vriUrl?.value.trim() || '（粘贴爆款视频链接或附 3–4 张关键帧截图）';
    const c = vriCraft?.value || '代码动画';
    const w = vriWhy?.value.trim() || '重点拆解它的封面结构、动画转场、特效克制与节奏卡点';
    vriOutput.value = `【收录新爆款到 Orbit 动态视频语言视觉参考库】\n视频名称：${t}\n视频链接：${u}\n预计制作工艺：${c}\n我想重点借鉴的亮点：${w}\n\n${basePrompt}`;
  }

  $('open-vref-intake-btn')?.addEventListener('click', () => {
    syncIntakePrompt();
    if (intakeModal) intakeModal.hidden = false;
  });
  [vriTitle, vriUrl, vriCraft, vriWhy].forEach((el) => el?.addEventListener('input', syncIntakePrompt));

  $('vri-copy-intake')?.addEventListener('click', async () => {
    syncIntakePrompt();
    await copyPlain(vriOutput?.value || '');
    flashDone($('vri-copy-intake'), '已复制指令', '复制入库拆解指令给 AI');
    toast('✦ 已复制入库拆解指令，直接粘贴发给 AI 即可生成标准卡片');
  });

  $('vri-copy-json')?.addEventListener('click', async () => {
    const slug = `vref-${Date.now().toString(36).slice(-5)}`;
    const tpl = {
      id: slug,
      title: vriTitle?.value.trim() || '爆款视频名称',
      creator: '作者 (@handle)',
      platform: 'X / YouTube / B站 / 小红书',
      duration: '01:00',
      added: new Date().toISOString().slice(0, 10),
      craft: vriCraft?.value || '代码动画',
      craftKey: 'code-motion',
      borrowDims: ['cover', 'motion', 'fx', 'pacing'],
      borrowLabels: ['封面结构', '动效转场', '特效包装', '节奏剪辑'],
      sourceUrl: vriUrl?.value.trim() || 'https://...',
      relatedArticleSlug: '',
      cover: '/covers/your-video-cover.jpg',
      palette: ['#0B0D12', '#F7F4EC', '#2563EB', '#F59E0B'],
      oneLiner: vriWhy?.value.trim() || '一句话总结它最值得借鉴的视听语言',
      keyframes: [
        { src: '/articles/your-slug/01.jpg', tc: '00:03', label: '前 3 秒钩子帧', note: '说明抓人点' },
        { src: '/articles/your-slug/02.jpg', tc: '00:15', label: '核心动效帧', note: '说明动画与转场' },
      ],
      breakdown: {
        cover: { structure: '', typography: '', takeaway: '' },
        motion: ['', ''],
        fx: ['', ''],
        pacing: { hookType: '', cutCadence: '', audioCue: '', replicateWith: '' },
      },
      hookSeed: '',
      aiPrompt: '',
    };
    await copyPlain(JSON.stringify(tpl, null, 2));
    toast('✓ 已复制 video-refs.json 标准条目模板');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (vrefModal && !vrefModal.hidden) vrefModal.hidden = true;
      if (intakeModal && !intakeModal.hidden) intakeModal.hidden = true;
    }
  });

  // Check if Signals were sent over from /originals
  let hydratedFromSignals = false;
  try {
    const pendingRaw = sessionStorage.getItem('orbit-pending-signals');
    if (pendingRaw) {
      sessionStorage.removeItem('orbit-pending-signals');
      const sigs = JSON.parse(pendingRaw);
      if (Array.isArray(sigs) && sigs.length) {
        hydratedFromSignals = true;
        triInput.value = sigs[0].title;
        if ($('ex-center')) $('ex-center').value = sigs[0].title.slice(0, 22);
        if ($('ex-pain')) $('ex-pain').value = sigs[0].body.slice(0, 34);
        if ($('ex-mech')) $('ex-mech').value = (sigs[1]?.title || '提炼成可复用的结构与护栏').slice(0, 34);
        if ($('ex-action')) $('ex-action').value = (sigs[2]?.title || '沉淀进个人工作台随时调用').slice(0, 34);
        if ($('ex-takeaway')) $('ex-takeaway').value = '把踩过的坑变成随时能推上膛的弹药。';
        $('sync-board-to-script')?.click();
        toast(`✦ 已将 ${sigs.length} 条闪念自动铺进白板与口播流水线！`);
      }
    }
  } catch (e) {}

  // Initial Boot on /creator
  if (!hydratedFromSignals && candidates[0]) {
    loadCandidate(candidates[0]);
  } else {
    evaluateTopic();
    renderTeleprompterScript();
    syncExcalidrawPreview();
    syncSelectedTagsLine();
  }
})();


/* =============================================================================
   V10 · UNIFIED READER LEFT-RAIL LIVE PROGRESS BAR
   ============================================================================= */
(function () {
  const sheet = document.getElementById('reader-sheet');
  const pctEl = document.getElementById('rail-progress-pct');
  const fillEl = document.getElementById('rail-progress-fill');
  if (!sheet || !pctEl || !fillEl) return;

  function syncReaderProgress() {
    const rect = sheet.getBoundingClientRect();
    const viewH = window.innerHeight || document.documentElement.clientHeight;
    const total = Math.max(1, rect.height - viewH * 0.55);
    const passed = Math.min(total, Math.max(0, -rect.top + viewH * 0.28));
    const pct = Math.round((passed / total) * 100);
    pctEl.textContent = `${pct}%`;
    fillEl.style.width = `${pct}%`;
  }

  syncReaderProgress();
  window.addEventListener('scroll', syncReaderProgress, { passive: true });
  window.addEventListener('resize', syncReaderProgress, { passive: true });
})();


/* =============================================================================
   V11 · DELEGATED [data-copy] PLAIN-TEXT COPY HANDLER
   ============================================================================= */
(function () {
  async function writeClip(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (err) {}
      document.body.removeChild(ta);
    }
  }

  function popToast(msg) {
    const t = document.getElementById('orbit-toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    t.style.animation = 'none';
    void t.offsetWidth;
    t.style.animation = '';
    setTimeout(() => { t.hidden = true; }, 2300);
  }

  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy]:not(.copy-cmd-btn):not(#wb-copy-btn)');
    if (!btn) return;
    const text = btn.getAttribute('data-copy');
    if (!text) return;
    await writeClip(text);
    const lbl = btn.querySelector('.btn-label');
    if (lbl) {
      const prev = lbl.textContent;
      btn.classList.add('is-done');
      lbl.textContent = '已复制';
      setTimeout(() => {
        btn.classList.remove('is-done');
        lbl.textContent = prev;
      }, 1500);
    }
    popToast('✦ 已复制纯文本内容，可直接粘贴给 AI');
  });
})();


/* =============================================================================
   V14 · CODE-VIDEO 5-SKIN DESIGN.MD STUDIO, 12-FX LIVE MATRIX & SPRING LAB
   ============================================================================= */
(function () {
  const hasAnyWidget =
    document.querySelector('[data-cv-skin-studio]') ||
    document.querySelector('[data-cv-fx-canvas]') ||
    document.querySelector('[data-cv-springs]') ||
    document.querySelector('[data-cv-flipbook]');
  if (!hasAnyWidget) return;

  const SKINS = {
    linear: {
      num: '01',
      name: 'Linear 暗黑精密风',
      desc: '深曜石底布配极细点阵与高对比冷白巨字，仅在核心数字与印章处点缀 ≤7% 朱砂红或电光靛，彻底告别廉价霓虹发光框。',
      bg: '#090A0F',
      surface: '#141724',
      fg: '#F4F4F6',
      muted: '#8A8F98',
      border: 'rgba(255,255,255,0.14)',
      grid: 'rgba(255,255,255,0.05)',
      marker: '#5E6AD2',
      hero: '#FF381C',
      invBg: '#F4F4F6',
      invFg: '#090A0F',
      roles: [
        { role: '75% 画布底色', hex: '#090A0F' },
        { role: '内嵌容器面', hex: '#141724' },
        { role: '18% 主墨水字', hex: '#F4F4F6' },
        { role: '≤7% 视觉锤色', hex: '#FF381C' },
      ],
    },
    apple: {
      num: '02',
      name: 'Apple 纯白画廊风',
      desc: '78% 纯净暖灰白画布 + 深炭黑紧凑无衬线大字 + 柔光漫射白卡，画面呼吸感极强，最适合产品发布与功能演示。',
      bg: '#F5F5F7',
      surface: '#FFFFFF',
      fg: '#1D1D1F',
      muted: '#86868B',
      border: 'rgba(0,0,0,0.10)',
      grid: 'rgba(0,0,0,0.04)',
      marker: '#D5E8FF',
      hero: '#0071E3',
      invBg: '#1D1D1F',
      invFg: '#F5F5F7',
      roles: [
        { role: '75% 画布底色', hex: '#F5F5F7' },
        { role: '纯净内卡片', hex: '#FFFFFF' },
        { role: '18% 深炭黑字', hex: '#1D1D1F' },
        { role: '≤7% 科技蓝锤', hex: '#0071E3' },
      ],
    },
    vox: {
      num: '03',
      name: 'Vox 暖纸社论科普风',
      desc: '温暖米白纸张底布配粗墨黑印刷边框，用亮黄荧光马克笔横刷重点词、朱砂红盖结论章，天生自带深度纪录片质感。',
      bg: '#F5F1E6',
      surface: '#FFFFFF',
      fg: '#111111',
      muted: '#57534E',
      border: '#111111',
      grid: 'rgba(17,17,17,0.09)',
      marker: '#FFE500',
      hero: '#FF381C',
      invBg: '#111111',
      invFg: '#F5F1E6',
      roles: [
        { role: '75% 暖白纸底', hex: '#F5F1E6' },
        { role: '18% 印刷重黑', hex: '#111111' },
        { role: '荧光笔高亮', hex: '#FFE500' },
        { role: '≤7% 朱砂红印', hex: '#FF381C' },
      ],
    },
    industrial: {
      num: '04',
      name: 'Teenage 工业机械橙风',
      desc: '哑光铝合金灰底配等宽技术刻度尺与高饱和安全橙（#FF5500），像精密合成器面板一样干脆利落，极客辨识度拉满。',
      bg: '#ECEBE6',
      surface: '#FAFAF7',
      fg: '#141414',
      muted: '#686660',
      border: 'rgba(20,20,20,0.22)',
      grid: 'rgba(20,20,20,0.08)',
      marker: '#FFD4BF',
      hero: '#FF5500',
      invBg: '#141414',
      invFg: '#ECEBE6',
      roles: [
        { role: '75% 铝合金灰', hex: '#ECEBE6' },
        { role: '机械面板白', hex: '#FAFAF7' },
        { role: '18% 蚀刻深黑', hex: '#141414' },
        { role: '≤7% 工业安全橙', hex: '#FF5500' },
      ],
    },
    cinema: {
      num: '05',
      name: 'Cinema 黑金聚光电影风',
      desc: '暖调胶片暗场配香槟金（#D4AF37）核心数字与绯红印记，压暗四周噪点聚焦舞台中心，适合商业人物、逆袭故事与认知金句。',
      bg: '#0B0A09',
      surface: '#171513',
      fg: '#FAF6EE',
      muted: '#9C9488',
      border: 'rgba(212,175,55,0.28)',
      grid: 'rgba(250,246,238,0.045)',
      marker: 'rgba(212,175,55,0.28)',
      hero: '#D4AF37',
      invBg: '#FAF6EE',
      invFg: '#0B0A09',
      roles: [
        { role: '75% 胶片暗底', hex: '#0B0A09' },
        { role: '暗金暖衬底', hex: '#171513' },
        { role: '18% 暖象牙字', hex: '#FAF6EE' },
        { role: '≤7% 香槟金锤', hex: '#D4AF37' },
      ],
    },
  };

  const FX_PROMPTS = {
    clash: '【01 左右反色对撞】开场前 3 秒将 1920x1080 画布沿 14° 斜线一分为二，左半屏深底砸入正面指标，右半屏浅底对撞砸入反差痛点，两屏在 t=0.28s 交汇瞬间触发 6px 衰减震动。',
    stomp: '【02 大字砸下+荧光笔划线】核心关键词采用 180px 字重 900 大字，从 scale(1.38) 经弹簧在 0.32s 内干脆落下；停稳 0.08s 后从左向右快速刷满底部亮色横条。',
    rip: '【03 划掉常见误区】先摆出大众常见错误想法卡片，t=0.9s 时用 10px 斜向红线在 0.16s 内划穿推走，原地弹出真正的反常识结论大字。',
    lock: '【04 压暗四周+给第 3 点上锁】四周叠加 75% 径向压暗聚焦中心，错峰 4 帧依次弹出 3 张要点卡，随后微推第 3 张并扣上悬念锁留到结尾揭晓。',
    macro: '【05 先放大看细节再拉远下结论】外层套 CameraRig：前 2.0s 以 scale(2.4) 特写聚焦在模拟聊天窗口的关键消息上；转折处用 0.48s 高阻尼弹簧拉回 scale(1.0) 全景并盖下结论方印。',
    portal: '【06 穿过圆孔进入下一章】换大章节时先用 0.14s 微退至 scale(0.92) 蓄力，随后锁定数字「0」或圆环中心，0.52s 加速放大至 scale(15) 穿过圆孔无缝切入反色新画面。',
    whip: '【07 0.28s 快速横甩换页】转场控制在 16 帧（0.28s）：旧画面带水平速度残影线快速左移滑出，新画面紧贴右侧顺着惯性减速停稳。',
    dive: '【08 往下深潜看底层】搭建上下双层纵向画布：上半层展示表面概念泡沫，摄像机顺着话音垂直下潜 1080px 穿过地平线与岩层，直抵地底核心数据。',
    motif: '【09 同一个图形连续变形串起全片】选定同一根红色竖条「1」贯穿首尾，通过宽高与圆角插值在各章依次变形为：探地钻头 → 水平拦截红线 → 方印 → 结尾变回 1,000,000 领头的 1。',
    laser: '【10 传送带+激光线拦截】画一条水平传送带让业务包裹向右滑行，上方立 3 道垂直红色激光线，违规包裹撞线瞬间闪红灯拦停。',
    cursor: '【11 仿真鼠标点击+数字滚动】用纯时间函数驱动矢量鼠标沿微弯弧线滑到按钮中心，做 scale(0.92) 按下回弹与波纹，旁边核心指标开启 tabular-nums 按弹簧滚动跳升。',
    physics: '【12 起跳微蹲蓄力+文字慢半拍】告别匀速平移：卡片起跳前先做 0.12s 往下微蹲 8px 蓄力，外框停稳瞬间内部文字延迟 40ms（2~3 帧）完成回弹。',
  };

  let activeSkinKey = 'linear';
  const visibleElements = new Set();

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleElements.add(entry.target);
          else visibleElements.delete(entry.target);
        });
      },
      { rootMargin: '180px 0px' }
    );
    document
      .querySelectorAll('[data-cv-skin-canvas], [data-cv-fx-canvas], [data-cv-springs-canvas], [data-cv-flipbook-canvas]')
      .forEach((el) => io.observe(el));
  } else {
    document
      .querySelectorAll('[data-cv-skin-canvas], [data-cv-fx-canvas], [data-cv-springs-canvas], [data-cv-flipbook-canvas]')
      .forEach((el) => visibleElements.add(el));
  }

  function showToast(msg) {
    const toastEl = document.getElementById('orbit-toast');
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2200);
  }

  async function copyText(txt, msg) {
    try {
      await navigator.clipboard.writeText(txt);
    } catch (e) {}
    showToast(msg);
  }

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, p) { return a + (b - a) * p; }
  function easeOutQuint(x) { return 1 - Math.pow(1 - x, 5); }
  function easeInCubic(x) { return x * x * x; }
  function easeInOutQuint(x) { return x < 0.5 ? 16 * Math.pow(x, 5) : 1 - Math.pow(-2 * x + 2, 5) / 2; }
  function easeOutBack(x) {
    const c1 = 2.05, c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  }
  function evalSpring(t, omega, zeta) {
    if (t <= 0) return 0;
    if (zeta >= 1) return 1 - (1 + omega * t) * Math.exp(-omega * t);
    const wd = omega * Math.sqrt(1 - zeta * zeta);
    return 1 - Math.exp(-zeta * omega * t) * (Math.cos(wd * t) + (zeta / Math.sqrt(1 - zeta * zeta)) * Math.sin(wd * t));
  }

  function setupHiDPICanvas(canvas, logicalH) {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(260, Math.floor(rect.width));
    if (canvas._lw !== w || canvas._lh !== logicalH) {
      canvas._lw = w;
      canvas._lh = logicalH;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(logicalH * dpr);
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    return { ctx: canvas.getContext('2d'), w, h: logicalH };
  }

  function paintBackdrop(ctx, w, h, s) {
    ctx.fillStyle = s.bg;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = s.grid;
    for (let x = 18; x < w; x += 22) {
      for (let y = 18; y < h; y += 22) ctx.fillRect(x, y, 1.5, 1.5);
    }
  }

  /* 1. Sync 5-Skin DESIGN.md Studio Inspector */
  function syncSkinStudios() {
    const s = SKINS[activeSkinKey] || SKINS.linear;
    document.querySelectorAll('[data-cv-skin-select]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-cv-skin-select') === activeSkinKey);
    });
    document.querySelectorAll('[data-cv-skin-studio]').forEach((studio) => {
      const titleEl = studio.querySelector('[data-cv-skin-title]');
      const descEl = studio.querySelector('[data-cv-skin-desc]');
      const ratioEl = studio.querySelector('[data-cv-ratio-bar]');
      const swEl = studio.querySelector('[data-cv-swatches]');
      if (titleEl) titleEl.textContent = `${s.num} · ${s.name}`;
      if (descEl) descEl.textContent = s.desc;
      if (ratioEl) {
        const spans = ratioEl.querySelectorAll('span');
        if (spans[0]) spans[0].style.background = s.bg;
        if (spans[1]) spans[1].style.background = s.fg;
        if (spans[2]) spans[2].style.background = s.hero;
      }
      if (swEl) {
        swEl.innerHTML = s.roles
          .map(
            (r) => `
          <button type="button" class="cv-swatch-chip" data-copy-hex="${r.hex}">
            <span class="cv-sw-box" style="background:${r.hex}"></span>
            <span class="cv-sw-meta"><small>${r.role}</small><code>${r.hex}</code></span>
          </button>`
          )
          .join('');
      }
    });
  }

  document.addEventListener('click', (e) => {
    const skinBtn = e.target.closest('[data-cv-skin-select]');
    if (skinBtn) {
      activeSkinKey = skinBtn.getAttribute('data-cv-skin-select') || 'linear';
      syncSkinStudios();
      renderAllOnce();
      return;
    }
    const hexChip = e.target.closest('[data-copy-hex]');
    if (hexChip) {
      const hex = hexChip.getAttribute('data-copy-hex');
      copyText(hex, `✦ 已复制色值 ${hex}`);
      return;
    }
    const copySkinBtn = e.target.closest('[data-cv-copy-skin]');
    if (copySkinBtn) {
      const s = SKINS[activeSkinKey] || SKINS.linear;
      const md = `# DESIGN.md · ${s.name}\n- Canvas: 1920x1080 @ 60fps, Safe Area >= 8%\n- 75% Canvas Background: ${s.bg}\n- Elevated Card Surface: ${s.surface}\n- 18% Primary Ink: ${s.fg} | Muted Secondary: ${s.muted}\n- <=7% Hero Visual Hammer: ${s.hero} | Highlight Bar: ${s.marker}\n- Video Type Scale: Hero Term 180px (weight 900, tracking -0.04em); Single-Focus Statement 84px (<=12 chars); Simulated UI 32px (tabular-nums).\n- Guardrails: Negative space >= 65%, zero dark neon glowing Bento boxes, zero colorful Emojis.`;
      copyText(md, `✦ 已复制「${s.name}」完整 DESIGN.md，可直接喂给 AI`);
      return;
    }
    const fxCopyBtn = e.target.closest('[data-cv-fx-copy]');
    if (fxCopyBtn) {
      const id = fxCopyBtn.getAttribute('data-cv-fx-copy');
      const s = SKINS[activeSkinKey] || SKINS.linear;
      const txt = `${FX_PROMPTS[id] || ''}\n配色基准：采用「${s.name}」（底色 ${s.bg} / 主字 ${s.fg} / 强调色 ${s.hero}），100% 由 prepareFrame(time) 纯函数加 clamp 钳制驱动。`;
      copyText(txt, `✦ 已复制 ${id.toUpperCase()} 视效 + 当前色系指令`);
    }
  });

  /* 2. Draw 16:9 Live DESIGN.md Skin Stage (5.4s 3-beat loop) */
  function drawSkinStage(canvas, time) {
    const { ctx, w, h } = setupHiDPICanvas(canvas, 300);
    const s = SKINS[activeSkinKey] || SKINS.linear;
    const dur = 5.4;
    const t = time % dur;

    if (t < 1.9) {
      paintBackdrop(ctx, w, h, s);
      // Top minimalist chapter rule
      ctx.fillStyle = s.muted;
      ctx.font = '700 11px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`CHAPTER 01 · ${s.name.toUpperCase()}`, 28, 30);
      ctx.fillStyle = s.hero;
      ctx.fillRect(28, 38, 68 * easeOutQuint(clamp(t / 0.4, 0, 1)), 3);

      const pop = easeOutBack(clamp(t / 0.36, 0, 1));
      const hl = easeOutQuint(clamp((t - 0.14) / 0.42, 0, 1));
      ctx.save();
      ctx.translate(w / 2, h / 2 + 4);
      ctx.scale(1.26 - 0.26 * pop, 1.26 - 0.26 * pop);
      ctx.fillStyle = s.marker;
      ctx.fillRect(-146, 4, 292 * hl, 28);
      ctx.fillStyle = s.fg;
      ctx.font = '900 58px -apple-system, "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('泥坑嗅觉', 0, 0);
      ctx.restore();

      ctx.fillStyle = s.muted;
      ctx.font = '700 12.5px -apple-system, "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('拍次 A · 75% 大留白 + 180px 满屏概念亮牌', w / 2, h - 22);
    } else if (t < 3.8) {
      paintBackdrop(ctx, w, h, s);
      const loc = t - 1.9;
      const pCard = easeOutBack(clamp(loc / 0.4, 0, 1));
      const cw = Math.min(410, w - 56);
      ctx.save();
      ctx.translate(w / 2, h / 2 - 4);
      ctx.scale(0.86 + 0.14 * pCard, 0.86 + 0.14 * pCard);
      ctx.fillStyle = s.surface;
      ctx.strokeStyle = s.border;
      ctx.lineWidth = activeSkinKey === 'vox' ? 2.2 : 1.2;
      ctx.beginPath();
      ctx.roundRect(-cw / 2, -68, cw, 136, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = s.muted;
      ctx.font = '700 11.5px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('LIVE METRIC · TABULAR-NUMS', -cw / 2 + 22, -38);

      const mult = Math.round(1 + 999 * easeOutQuint(clamp((loc - 0.1) / 0.85, 0, 1)));
      ctx.fillStyle = s.fg;
      ctx.font = '900 46px ui-monospace, SFMono-Regular, monospace';
      ctx.fillText(`×${mult}`, -cw / 2 + 22, 14);

      const pStamp = easeOutBack(clamp((loc - 0.45) / 0.34, 0, 1));
      if (pStamp > 0) {
        ctx.save();
        ctx.translate(cw / 2 - 78, 6);
        ctx.scale(pStamp, pStamp);
        ctx.fillStyle = s.hero;
        ctx.beginPath();
        ctx.roundRect(-54, -22, 108, 44, 9);
        ctx.fill();
        ctx.fillStyle = activeSkinKey === 'cinema' ? '#0B0A09' : '#FFFFFF';
        ctx.font = '900 14px -apple-system, "PingFang SC", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('出了事我扛', 0, 0);
        ctx.restore();
      }
      ctx.restore();

      ctx.fillStyle = s.muted;
      ctx.font = '700 12.5px -apple-system, "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('拍次 B · 拟真界面卡片 + 等宽跳动指标 + ≤7% 视觉锤色', w / 2, h - 22);
    } else {
      const loc = t - 3.8;
      ctx.fillStyle = s.invBg;
      ctx.fillRect(0, 0, w, h);
      const p = easeOutBack(clamp(loc / 0.36, 0, 1));
      ctx.save();
      ctx.translate(w / 2, h / 2 - 4);
      ctx.scale(0.84 + 0.16 * p, 0.84 + 0.16 * p);
      ctx.fillStyle = s.hero;
      ctx.font = '900 54px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('1,000,000', 0, -10);
      ctx.fillStyle = s.invFg;
      ctx.font = '800 16px -apple-system, "PingFang SC", sans-serif';
      ctx.fillText('拍次 C · 高潮章节一键底字反色，瞬间拉满呼吸反差', 0, 32);
      ctx.restore();
    }
  }

  /* 3. Draw 12 Distinct 60fps Video FX Canvases */
  const fxStates = new Map();
  document.querySelectorAll('[data-cv-fx-canvas]').forEach((cv) => {
    fxStates.set(cv, { id: cv.getAttribute('data-cv-fx-canvas'), t: 0, speed: 1.0 });
  });

  document.addEventListener('click', (e) => {
    const spBtn = e.target.closest('[data-cv-fx-speed]');
    if (spBtn) {
      const card = spBtn.closest('[data-cv-fx-card]');
      const cv = card && card.querySelector('[data-cv-fx-canvas]');
      const st = cv && fxStates.get(cv);
      if (st) {
        st.speed = st.speed === 1.0 ? 0.3 : 1.0;
        spBtn.classList.toggle('is-slow', st.speed < 1);
        spBtn.textContent = st.speed < 1 ? '0.3x 慢放中' : '1.0x 正常';
      }
      return;
    }
    const rpBtn = e.target.closest('[data-cv-fx-replay]');
    if (rpBtn) {
      const card = rpBtn.closest('[data-cv-fx-card]');
      const cv = card && card.querySelector('[data-cv-fx-canvas]');
      const st = cv && fxStates.get(cv);
      if (st) st.t = 0;
    }
  });

  function drawSingleFx(cv, st) {
    const { ctx, w, h } = setupHiDPICanvas(cv, 184);
    const s = SKINS[activeSkinKey] || SKINS.linear;
    const id = st.id;
    const t = st.t;

    if (id === 'clash') {
      const p = easeOutQuint(clamp(t / 0.34, 0, 1));
      const shake = t > 0.3 && t < 0.56 ? Math.sin(t * 120) * 5 * (1 - (t - 0.3) / 0.26) : 0;
      ctx.save();
      ctx.translate(shake, 0);
      ctx.fillStyle = s.bg;
      ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.beginPath();
      const splitX = lerp(w + 40, w * 0.52, p);
      ctx.moveTo(splitX + 24, 0);
      ctx.lineTo(w, 0);
      ctx.lineTo(w, h);
      ctx.lineTo(splitX - 24, h);
      ctx.closePath();
      ctx.fillStyle = s.invBg;
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = s.fg;
      ctx.font = '900 32px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('×10', w * 0.26 * p, h * 0.48);
      ctx.font = '700 12px -apple-system, "PingFang SC", sans-serif';
      ctx.fillStyle = s.muted;
      ctx.fillText('身价暴涨', w * 0.26 * p, h * 0.68);

      ctx.fillStyle = s.hero;
      ctx.font = '900 32px ui-monospace, SFMono-Regular, monospace';
      ctx.fillText('¥0', lerp(w + 60, w * 0.76, p), h * 0.48);
      ctx.font = '700 12px -apple-system, "PingFang SC", sans-serif';
      ctx.fillStyle = s.invFg;
      ctx.fillText('加速归零', lerp(w + 60, w * 0.76, p), h * 0.68);
      ctx.restore();
    } else if (id === 'stomp') {
      paintBackdrop(ctx, w, h, s);
      const pop = easeOutBack(clamp((t - 0.15) / 0.34, 0, 1));
      const bar = easeOutQuint(clamp((t - 0.38) / 0.36, 0, 1));
      const sh = t > 0.36 && t < 0.56 ? Math.cos(t * 130) * 3.5 : 0;
      ctx.save();
      ctx.translate(w / 2, h / 2 + sh);
      const sc = t < 0.15 ? 1.45 : lerp(1.45, 1.0, pop);
      ctx.scale(sc, sc);
      ctx.fillStyle = s.marker;
      ctx.fillRect(-108, 4, 216 * bar, 22);
      ctx.fillStyle = s.fg;
      ctx.font = '900 40px -apple-system, "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      if (t >= 0.15) ctx.fillText('停止升级!', 0, 0);
      ctx.restore();
    } else if (id === 'rip') {
      paintBackdrop(ctx, w, h, s);
      if (t < 1.55) {
        const slash = easeOutQuint(clamp((t - 0.85) / 0.22, 0, 1));
        ctx.fillStyle = s.surface;
        ctx.strokeStyle = s.border;
        ctx.beginPath();
        ctx.roundRect(w / 2 - 118, h / 2 - 36, 236, 72, 12);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = s.muted;
        ctx.font = '700 15px -apple-system, "PingFang SC", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('大众错觉：死等下一代大模型', w / 2, h / 2);
        if (slash > 0) {
          ctx.strokeStyle = s.hero;
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(w / 2 - 126, h / 2 + 38);
          ctx.lineTo(lerp(w / 2 - 126, w / 2 + 126, slash), lerp(h / 2 + 38, h / 2 - 38, slash));
          ctx.stroke();
        }
      } else {
        const p2 = easeOutBack(clamp((t - 1.55) / 0.36, 0, 1));
        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.scale(p2, p2);
        ctx.fillStyle = s.hero;
        ctx.font = '900 28px -apple-system, "PingFang SC", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('现有算力够吃几十年！', 0, -4);
        ctx.fillStyle = s.muted;
        ctx.font = '700 12px -apple-system, "PingFang SC", sans-serif';
        ctx.fillText('反常识暴论立住钩子', 0, 26);
        ctx.restore();
      }
    } else if (id === 'lock') {
      ctx.fillStyle = s.bg;
      ctx.fillRect(0, 0, w, h);
      const cw = Math.min(82, (w - 64) / 3);
      ['01 泥坑', '02 红线', '03 ???'].forEach((label, idx) => {
        const p = easeOutBack(clamp((t - 0.15 - idx * 0.14) / 0.35, 0, 1));
        if (p <= 0) return;
        const cx = w / 2 + (idx - 1) * (cw + 12);
        ctx.save();
        ctx.translate(cx, h / 2);
        ctx.scale(p, p);
        ctx.fillStyle = idx === 2 ? s.hero : s.surface;
        ctx.strokeStyle = idx === 2 ? s.hero : s.border;
        ctx.beginPath();
        ctx.roundRect(-cw / 2, -40, cw, 80, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = idx === 2 ? '#FFFFFF' : s.fg;
        ctx.font = '800 13px -apple-system, "PingFang SC", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, 0, idx === 2 ? 12 : 0);
        if (idx === 2 && t > 1.0) {
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(0, -14, 7, Math.PI, 0);
          ctx.stroke();
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(-9, -14, 18, 13);
        }
        ctx.restore();
      });
    } else if (id === 'macro') {
      paintBackdrop(ctx, w, h, s);
      const pull = easeInOutQuint(clamp((t - 1.5) / 0.55, 0, 1));
      const z = lerp(2.15, 1.0, pull);
      const px = lerp(74, 0, pull);
      ctx.save();
      ctx.translate(w / 2 + px, h / 2);
      ctx.scale(z, z);
      ctx.fillStyle = s.surface;
      ctx.strokeStyle = s.border;
      ctx.beginPath();
      ctx.roundRect(-142, -44, 178, 88, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = s.muted;
      ctx.font = '700 9.5px -apple-system, "PingFang SC", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('新加微信小号 · 零成交', -128, -24);
      ctx.fillStyle = s.fg;
      ctx.font = '800 13px -apple-system, "PingFang SC", sans-serif';
      ctx.fillText('底价多少？留 500 台~', -128, 2);
      ctx.fillStyle = s.hero;
      ctx.font = '700 10px -apple-system, "PingFang SC", sans-serif';
      ctx.fillText('AI 拟执行：锁死全部库存', -128, 24);

      if (pull > 0.25) {
        const sp = easeOutBack(clamp((t - 1.8) / 0.36, 0, 1));
        ctx.save();
        ctx.translate(92, 0);
        ctx.scale(sp, sp);
        ctx.fillStyle = s.hero;
        ctx.beginPath();
        ctx.roundRect(-48, -32, 96, 64, 9);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.font = '900 13px -apple-system, "PingFang SC", sans-serif';
        ctx.fillText('同行套价!', 0, -4);
        ctx.font = '700 10px -apple-system, "PingFang SC", sans-serif';
        ctx.fillText('急拉叫停', 0, 15);
        ctx.restore();
      }
      ctx.restore();
    } else if (id === 'portal') {
      if (t < 1.75) {
        paintBackdrop(ctx, w, h, s);
        let sc = 1;
        if (t > 0.7 && t < 1.02) sc = 1 - 0.09 * easeOutQuint((t - 0.7) / 0.32);
        else if (t >= 1.02) sc = 0.91 + 14.5 * easeInCubic((t - 1.02) / 0.73);
        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.scale(sc, sc);
        ctx.fillStyle = s.fg;
        ctx.font = '900 28px -apple-system, "PingFang SC", sans-serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText('归零 ¥', -14, 0);
        ctx.strokeStyle = s.hero;
        ctx.lineWidth = 6.5;
        ctx.beginPath();
        ctx.arc(12, 0, 18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.fillStyle = s.invBg;
        ctx.fillRect(0, 0, w, h);
        const p = easeOutBack(clamp((t - 1.75) / 0.4, 0, 1));
        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.scale(0.65 + 0.35 * p, 0.65 + 0.35 * p);
        ctx.fillStyle = s.invFg;
        ctx.font = '900 26px -apple-system, "PingFang SC", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('穿孔一镜到底换新章', 0, 0);
        ctx.restore();
      }
    } else if (id === 'whip') {
      paintBackdrop(ctx, w, h, s);
      const wp = easeInOutQuint(clamp((t - 1.1) / 0.30, 0, 1));
      const off = -w * wp;
      ctx.save();
      ctx.translate(off, 0);
      ctx.fillStyle = s.fg;
      ctx.font = '900 26px -apple-system, "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('旧章节：算力泡沫', w / 2, h / 2);

      ctx.fillStyle = s.invBg;
      ctx.fillRect(w, 0, w, h);
      ctx.fillStyle = s.hero;
      ctx.font = '900 28px -apple-system, "PingFang SC", sans-serif';
      ctx.fillText('新章节：一线真金', w * 1.5, h / 2);
      ctx.restore();

      if (wp > 0.06 && wp < 0.94) {
        ctx.fillStyle = s.hero;
        for (let i = 0; i < 5; i++) {
          ctx.fillRect(20 + i * 32, 34 + i * 28, 120, 3);
        }
      }
    } else if (id === 'dive') {
      paintBackdrop(ctx, w, h, s);
      const dp = easeInOutQuint(clamp((t - 0.6) / 1.15, 0, 1));
      const camY = -h * dp;
      ctx.save();
      ctx.translate(0, camY);
      // Surface layer
      ctx.strokeStyle = s.muted;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(20, h * 0.72);
      ctx.lineTo(w - 20, h * 0.72);
      ctx.stroke();
      ctx.fillStyle = s.muted;
      ctx.font = '700 14px -apple-system, "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('地表之上：PPT 空心概念泡沫', w / 2, h * 0.42);

      // Underground gold layer
      ctx.fillStyle = s.surface;
      ctx.fillRect(0, h, w, h);
      ctx.fillStyle = s.hero;
      ctx.font = '900 36px ui-monospace, SFMono-Regular, monospace';
      ctx.fillText('$290亿 真金矿脉', w / 2, h * 1.48);
      ctx.fillStyle = s.muted;
      ctx.font = '700 12px -apple-system, "PingFang SC", sans-serif';
      ctx.fillText('垂直钻透岩层 · 专属于一线泥坑数据', w / 2, h * 1.72);
      ctx.restore();
    } else if (id === 'motif') {
      paintBackdrop(ctx, w, h, s);
      const cx = w / 2, cy = h / 2 - 8;
      let bw = 16, bh = 68, bx = cx, by = cy, cap = '① 探地钻头';
      if (t < 0.9) {
        by = lerp(cy - 8, cy + 14, easeOutQuint(t / 0.9));
      } else if (t < 1.8) {
        const p = easeInOutQuint((t - 0.9) / 0.45);
        bw = lerp(16, 196, p);
        bh = lerp(68, 9, p);
        cap = '② 旋转 90° 变激光红线';
      } else if (t < 2.7) {
        const p = easeOutBack(clamp((t - 1.8) / 0.45, 0, 1));
        bw = lerp(196, 94, p);
        bh = lerp(9, 48, p);
        cap = '③ 收拢重锤变扛雷方印';
      } else {
        const p = easeInOutQuint(clamp((t - 2.7) / 0.45, 0, 1));
        bx = lerp(cx, cx - 78, p);
        bw = lerp(94, 16, p);
        bh = lerp(48, 64, p);
        cap = '④ 归位立成 1,000,000 支柱';
        if (p > 0.4) {
          ctx.fillStyle = s.fg;
          ctx.font = '900 30px ui-monospace, SFMono-Regular, monospace';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(',000,000', cx - 62, cy);
        }
      }
      ctx.fillStyle = s.hero;
      ctx.beginPath();
      ctx.roundRect(bx - bw / 2, by - bh / 2, bw, bh, 5);
      ctx.fill();
      ctx.fillStyle = s.muted;
      ctx.font = '700 11.5px -apple-system, "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(cap, cx, h - 18);
    } else if (id === 'laser') {
      paintBackdrop(ctx, w, h, s);
      // Conveyor belt
      ctx.strokeStyle = s.border;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(20, h * 0.72);
      ctx.lineTo(w - 20, h * 0.72);
      ctx.stroke();

      const laserX = w * 0.62;
      ctx.strokeStyle = s.hero;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(laserX, 20);
      ctx.lineTo(laserX, h * 0.72);
      ctx.stroke();

      const hitT = 1.35;
      const boxX = t < hitT ? lerp(36, laserX - 24, t / hitT) : laserX - 24 - Math.sin((t - hitT) * 28) * 5 * Math.max(0, 1 - (t - hitT));
      ctx.fillStyle = t >= hitT ? s.hero : s.surface;
      ctx.strokeStyle = s.border;
      ctx.beginPath();
      ctx.roundRect(boxX - 24, h * 0.72 - 36, 48, 34, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = t >= hitT ? s.hero : s.muted;
      ctx.font = '800 12px -apple-system, "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(t >= hitT ? '✕ 越权承诺已被激光拦截！' : '待检回复滑向验收红线…', w / 2, h - 18);
    } else if (id === 'cursor') {
      paintBackdrop(ctx, w, h, s);
      const clickT = 1.1;
      const pressed = t > clickT && t < clickT + 0.22;
      const btnSc = pressed ? 0.91 : 1.0;
      ctx.save();
      ctx.translate(w * 0.32, h * 0.5);
      ctx.scale(btnSc, btnSc);
      ctx.fillStyle = t > clickT ? s.hero : s.surface;
      ctx.strokeStyle = s.border;
      ctx.beginPath();
      ctx.roundRect(-56, -22, 112, 44, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = t > clickT ? '#FFFFFF' : s.fg;
      ctx.font = '800 13px -apple-system, "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(t > clickT ? '✓ 已激活杠杆' : '点击部署 Skill', 0, 0);
      ctx.restore();

      // Bezier cursor
      const cp = easeInOutQuint(clamp(t / clickT, 0, 1));
      const cx = lerp(w * 0.10, w * 0.35, cp);
      const cy = lerp(h * 0.84, h * 0.56, cp) - Math.sin(cp * Math.PI) * 26;
      ctx.fillStyle = s.fg;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + 12, cy + 5);
      ctx.lineTo(cx + 5, cy + 13);
      ctx.closePath();
      ctx.fill();

      if (t > clickT) {
        const rp = clamp((t - clickT) / 0.55, 0, 1);
        ctx.strokeStyle = s.hero;
        ctx.globalAlpha = 1 - rp;
        ctx.beginPath();
        ctx.arc(w * 0.32, h * 0.5, 10 + 34 * rp, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      const val = t < clickT ? 12 : Math.round(12 + 970 * easeOutQuint(clamp((t - clickT) / 1.1, 0, 1)));
      ctx.fillStyle = s.fg;
      ctx.font = '900 32px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${val}%`, w * 0.74, h * 0.5);
    } else {
      // physics
      paintBackdrop(ctx, w, h, s);
      ctx.strokeStyle = s.border;
      ctx.beginPath();
      ctx.moveTo(w / 2, 16);
      ctx.lineTo(w / 2, h - 16);
      ctx.stroke();

      const lp = clamp((t - 0.3) / 0.6, 0, 1);
      const ly = lerp(h * 0.72, h * 0.36, lp);
      ctx.fillStyle = s.surface;
      ctx.strokeStyle = s.border;
      ctx.beginPath();
      ctx.roundRect(w * 0.25 - 56, ly - 19, 112, 38, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = s.muted;
      ctx.font = '700 12px -apple-system, "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✕ 匀速电梯', w * 0.25, ly);

      let ry = h * 0.72, sx = 1, sy = 1;
      if (t >= 0.16 && t < 0.34) {
        const ap = easeOutQuint((t - 0.16) / 0.18);
        ry = h * 0.72 + 10 * ap;
        sx = 1 + 0.09 * ap;
        sy = 1 - 0.09 * ap;
      } else if (t >= 0.34) {
        const sp = clamp((t - 0.34) / 0.58, 0, 1);
        ry = lerp(h * 0.72 + 10, h * 0.36, easeOutBack(sp));
      }
      const tp = clamp((t - 0.39) / 0.62, 0, 1);
      const lag = t >= 0.34 ? (lerp(h * 0.72 + 10, h * 0.36, easeOutBack(tp)) - ry) * 0.7 : 0;

      ctx.save();
      ctx.translate(w * 0.75, ry);
      ctx.scale(sx, sy);
      ctx.fillStyle = s.hero;
      ctx.beginPath();
      ctx.roundRect(-60, -20, 120, 40, 9);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 12.5px -apple-system, "PingFang SC", sans-serif';
      ctx.fillText('✓ 蓄力+滞后', 0, lag);
      ctx.restore();
    }
  }

  /* 4. 4-Track Spring Physics Comparator */
  const springStates = new Map();
  document.querySelectorAll('[data-cv-springs]').forEach((box) => {
    const cv = box.querySelector('[data-cv-springs-canvas]');
    if (cv) springStates.set(cv, { t: 0, speed: 1.0 });
  });

  document.addEventListener('click', (e) => {
    const spReplay = e.target.closest('[data-cv-sp-replay]');
    if (spReplay) {
      const box = spReplay.closest('[data-cv-springs]');
      const cv = box && box.querySelector('[data-cv-springs-canvas]');
      const st = cv && springStates.get(cv);
      if (st) st.t = 0;
      return;
    }
    const spSpeed = e.target.closest('[data-cv-sp-speed]');
    if (spSpeed) {
      const box = spSpeed.closest('[data-cv-springs]');
      const cv = box && box.querySelector('[data-cv-springs-canvas]');
      const st = cv && springStates.get(cv);
      if (st) {
        st.speed = st.speed === 1.0 ? 0.3 : 1.0;
        spSpeed.textContent = `速度 ${st.speed.toFixed(1)}x`;
      }
      return;
    }
    const spCopy = e.target.closest('[data-cv-sp-copy]');
    if (spCopy) {
      copyText(
        `export const CAMERA_SPRING = { stiffness: 150, damping: 26, mass: 1.1 }; // 沉稳推拉零回弹\nexport const CARD_SPRING   = { stiffness: 220, damping: 19, mass: 1.0 }; // 主体卡片清脆入场\nexport const TAP_SPRING    = { stiffness: 340, damping: 15, mass: 0.8 }; // 印章/按钮带蓄力脆弹`,
        '✦ 已复制三档标准物理弹簧常量'
      );
    }
  });

  function drawSpringsLab(cv, st) {
    const { ctx, w, h } = setupHiDPICanvas(cv, 228);
    const s = SKINS[activeSkinKey] || SKINS.linear;
    paintBackdrop(ctx, w, h, s);

    const xStart = Math.min(210, w * 0.34);
    const xEnd = w - 48;
    // Target finish line
    ctx.strokeStyle = s.border;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(xEnd, 18);
    ctx.lineTo(xEnd, h - 18);
    ctx.stroke();
    ctx.setLineDash([]);

    const tracks = [
      { name: '✕ linear 机械匀速', val: clamp((st.t - 0.2) / 0.7, 0, 1), col: s.muted },
      { name: 'CAMERA (沉稳推拉)', val: evalSpring(st.t - 0.2, 11, 0.96), col: '#2563EB' },
      { name: 'CARD (清脆微弹)', val: evalSpring(st.t - 0.2, 14.5, 0.64), col: '#10B981' },
      {
        name: 'TAP (蓄力下蹲脆弹)',
        val: st.t < 0.2 ? -0.07 * easeOutQuint(st.t / 0.2) : evalSpring(st.t - 0.2, 18.5, 0.48),
        col: s.hero,
      },
    ];

    tracks.forEach((tr, idx) => {
      const y = 36 + idx * 48;
      ctx.fillStyle = s.fg;
      ctx.font = '700 12px -apple-system, "PingFang SC", sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(tr.name, 18, y);

      ctx.strokeStyle = s.border;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(xStart, y);
      ctx.lineTo(xEnd, y);
      ctx.stroke();

      const px = lerp(xStart, xEnd, tr.val);
      ctx.fillStyle = tr.col;
      ctx.beginPath();
      ctx.roundRect(px - 16, y - 12, 32, 24, 7);
      ctx.fill();
    });
  }

  /* 5. Interactive Flipbook & Flashlight Demo */
  const fbStates = new Map();
  document.querySelectorAll('[data-cv-flipbook]').forEach((box) => {
    const cv = box.querySelector('[data-cv-flipbook-canvas]');
    if (cv) {
      fbStates.set(cv, {
        box,
        mode: 'flashlight',
        playing: true,
        t: 0,
        rangeEl: box.querySelector('[data-cv-fb-range]'),
        timeEl: box.querySelector('[data-cv-fb-time]'),
        playBtn: box.querySelector('[data-cv-fb-play]'),
      });
    }
  });

  document.addEventListener('click', (e) => {
    const modeBtn = e.target.closest('[data-cv-fb-mode]');
    if (modeBtn) {
      const box = modeBtn.closest('[data-cv-flipbook]');
      const cv = box && box.querySelector('[data-cv-flipbook-canvas]');
      const st = cv && fbStates.get(cv);
      if (st) {
        st.mode = modeBtn.getAttribute('data-cv-fb-mode') || 'flashlight';
        st.t = 0;
        box.querySelectorAll('[data-cv-fb-mode]').forEach((b) => b.classList.toggle('is-active', b === modeBtn));
        drawFlipbook(cv, st);
      }
      return;
    }
    const playBtn = e.target.closest('[data-cv-fb-play]');
    if (playBtn) {
      const box = playBtn.closest('[data-cv-flipbook]');
      const cv = box && box.querySelector('[data-cv-flipbook-canvas]');
      const st = cv && fbStates.get(cv);
      if (st) {
        st.playing = !st.playing;
        playBtn.textContent = st.playing ? '暂停' : '播放';
      }
    }
  });

  document.addEventListener('input', (e) => {
    const range = e.target.closest('[data-cv-fb-range]');
    if (!range) return;
    const box = range.closest('[data-cv-flipbook]');
    const cv = box && box.querySelector('[data-cv-flipbook-canvas]');
    const st = cv && fbStates.get(cv);
    if (st) {
      st.playing = false;
      if (st.playBtn) st.playBtn.textContent = '播放';
      st.t = parseFloat(range.value) || 0;
      if (st.timeEl) st.timeEl.textContent = `t = ${st.t.toFixed(2)}s (Frame ${String(Math.round(st.t * 60)).padStart(3, '0')})`;
      drawFlipbook(cv, st);
    }
  });

  function drawFlipbook(cv, st) {
    const { ctx, w, h } = setupHiDPICanvas(cv, 248);
    const s = SKINS[activeSkinKey] || SKINS.linear;
    if (st.mode === 'bento') {
      ctx.fillStyle = '#0D1017';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#FCA5A5';
      ctx.font = '800 12.5px -apple-system, "PingFang SC", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('✕ 反面教材：同屏塞满双霓虹框 + 80 个小字静止不动，观众 2 秒划走', 22, 28);
      const cw = (w - 58) / 2;
      ctx.strokeStyle = 'rgba(239,68,68,0.55)';
      ctx.fillStyle = 'rgba(239,68,68,0.08)';
      ctx.beginPath(); ctx.roundRect(22, 44, cw, 176, 12); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(16,185,129,0.55)';
      ctx.fillStyle = 'rgba(16,185,129,0.08)';
      ctx.beginPath(); ctx.roundRect(36 + cw, 44, cw, 176, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#CBD5E1';
      ctx.font = '500 12px -apple-system, "PingFang SC", sans-serif';
      ['MODULE 01 · 旧模式困境', '· 标准答案与题库快速贬值', '· 重复周报模板沦为免费算力', '· 缺乏真实业务场景壁垒'].forEach((ln, i) => ctx.fillText(ln, 36, 74 + i * 30));
      ['MODULE 02 · 新时代破局', '· 深入一线泥坑采集非标数据', '· 制定高标准自动化验收红线', '· 关键节点签字拍板承担责任'].forEach((ln, i) => ctx.fillText(ln, 50 + cw, 74 + i * 30));
      return;
    }

    paintBackdrop(ctx, w, h, s);
    if (st.t < 2.1) {
      const pop = easeOutBack(clamp(st.t / 0.38, 0, 1));
      const bar = easeOutQuint(clamp((st.t - 0.15) / 0.42, 0, 1));
      ctx.save();
      ctx.translate(w / 2, h / 2 - 4);
      ctx.scale(1.24 - 0.24 * pop, 1.24 - 0.24 * pop);
      ctx.fillStyle = s.marker;
      ctx.fillRect(-144, 4, 288 * bar, 26);
      ctx.fillStyle = s.fg;
      ctx.font = '900 52px -apple-system, "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('敢拍板兜底', 0, 0);
      ctx.restore();
      ctx.fillStyle = s.muted;
      ctx.font = '700 12.5px -apple-system, "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('0.0s–2.1s · 关灯打手电筒：留白 75%，一秒只照亮 1 个核心词', w / 2, h - 20);
    } else {
      const loc = st.t - 2.1;
      const num = Math.round(1 + 99 * easeOutQuint(clamp(loc / 0.8, 0, 1)));
      const sc = 0.84 + 0.16 * easeOutBack(clamp(loc / 0.4, 0, 1));
      ctx.save();
      ctx.translate(w / 2, h / 2 - 8);
      ctx.scale(sc, sc);
      ctx.fillStyle = s.hero;
      ctx.font = '900 68px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`×${num}`, 0, 0);
      ctx.restore();
      ctx.fillStyle = s.muted;
      ctx.font = '700 12.5px -apple-system, "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('2.1s–4.2s · 下一拍无缝切入单焦点数字视觉锤！', w / 2, h - 20);
    }
  }

  let skinTime = 0;
  function renderAllOnce() {
    document.querySelectorAll('[data-cv-skin-canvas]').forEach((cv) => drawSkinStage(cv, skinTime));
    fxStates.forEach((st, cv) => drawSingleFx(cv, st));
    springStates.forEach((st, cv) => drawSpringsLab(cv, st));
    fbStates.forEach((st, cv) => drawFlipbook(cv, st));
  }

  window.addEventListener('resize', () => {
    document.querySelectorAll('[data-cv-skin-canvas], [data-cv-fx-canvas], [data-cv-springs-canvas], [data-cv-flipbook-canvas]').forEach((c) => {
      c._lw = 0;
    });
    renderAllOnce();
  }, { passive: true });

  let lastTs = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;

    skinTime += dt;
    document.querySelectorAll('[data-cv-skin-canvas]').forEach((cv) => {
      if (visibleElements.has(cv)) drawSkinStage(cv, skinTime);
    });

    fxStates.forEach((st, cv) => {
      if (!visibleElements.has(cv)) return;
      st.t = (st.t + dt * st.speed) % 3.4;
      drawSingleFx(cv, st);
    });

    springStates.forEach((st, cv) => {
      if (!visibleElements.has(cv)) return;
      st.t = (st.t + dt * st.speed) % 2.8;
      drawSpringsLab(cv, st);
    });

    fbStates.forEach((st, cv) => {
      if (!visibleElements.has(cv) || !st.playing) return;
      st.t = (st.t + dt) % 4.2;
      if (st.rangeEl) st.rangeEl.value = st.t.toFixed(2);
      if (st.timeEl) st.timeEl.textContent = `t = ${st.t.toFixed(2)}s (Frame ${String(Math.round(st.t * 60)).padStart(3, '0')})`;
      drawFlipbook(cv, st);
    });

    requestAnimationFrame(loop);
  }

  syncSkinStudios();
  renderAllOnce();
  requestAnimationFrame(loop);
})();


/* =============================================================================
   V15 · EDITORIAL READER (NON-FOCUS MARGIN TOC, FOCUS PAPER MODE & Aa POPOVER)
   ============================================================================= */
(function () {
  const triRoot = document.getElementById('tri-reader-root');
  const sheet = document.getElementById('reader-sheet');
  const resetBtn = document.getElementById('tri-reset-display');
  const hairlineFill = document.getElementById('tri-hairline-fill');
  const remainEl = document.getElementById('rail-remain-time');
  const focusBar = document.getElementById('reader-focus-bar');
  const focusBarPct = document.getElementById('focus-bar-pct');
  const typoPopover = document.getElementById('reader-typo-popover');
  const tocBackdrop = document.getElementById('reader-toc-backdrop');
  const STORE_KEY = 'orbit-editorial-reader-v3';

  if (triRoot && sheet) {
    const desktopMq = window.matchMedia('(min-width: 1180px)');
    const DEFAULTS = {
      toc: 'open',
      focus: false,
      font: 'sans',
      size: 'md',
      leading: 'normal',
      measure: 'normal',
    };
    let state = { ...DEFAULTS };
    let drawerOpen = false;
    let typoOpen = false;
    let activeTypoTrigger = null;
    let focusBarHover = false;
    let focusBarRevealTimer = null;
    let lastScrollY = window.scrollY || 0;
    let upScrollAccum = 0;

    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        state = {
          ...state,
          toc: saved.toc === 'closed' ? 'closed' : 'open',
          focus: Boolean(saved.focus),
          font: ['sans', 'serif'].includes(saved.font) ? saved.font : state.font,
          size: ['sm', 'md', 'lg'].includes(saved.size) ? saved.size : state.size,
          leading: ['snug', 'normal', 'loose'].includes(saved.leading) ? saved.leading : state.leading,
          measure: ['normal', 'wide'].includes(saved.measure) ? saved.measure : state.measure,
        };
      }
    } catch (e) {}

    function save() {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
    }

    function isDrawerMode() {
      return state.focus || !desktopMq.matches;
    }

    function setFocusBarVisible(show, autoHideMs = 0) {
      if (!focusBar) return;
      if (focusBarRevealTimer) {
        clearTimeout(focusBarRevealTimer);
        focusBarRevealTimer = null;
      }
      if (!state.focus) {
        focusBar.classList.remove('is-visible');
        return;
      }
      focusBar.classList.toggle('is-visible', Boolean(show));
      if (show && autoHideMs > 0) {
        focusBarRevealTimer = setTimeout(() => {
          if (!focusBarHover && !typoOpen && !drawerOpen) {
            focusBar.classList.remove('is-visible');
          }
        }, autoHideMs);
      }
    }

    function positionTypoPopover() {
      if (!typoPopover || !typoOpen || !activeTypoTrigger) return;
      const rect = activeTypoTrigger.getBoundingClientRect();
      const popW = Math.min(284, window.innerWidth - 24);
      const popH = typoPopover.offsetHeight || 228;
      let left = rect.right - popW;
      if (left < 12) left = 12;
      if (left + popW > window.innerWidth - 12) left = window.innerWidth - popW - 12;
      let top = rect.bottom + 8;
      if (top + popH > window.innerHeight - 12) {
        top = Math.max(12, rect.top - popH - 8);
      }
      typoPopover.style.left = `${Math.round(left)}px`;
      typoPopover.style.top = `${Math.round(top)}px`;
    }

    function closeTypoPopover() {
      if (!typoPopover) return;
      typoOpen = false;
      typoPopover.hidden = true;
      document.querySelectorAll('[data-reader-typo-toggle]').forEach((b) => {
        b.classList.remove('is-on');
        b.setAttribute('aria-expanded', 'false');
      });
      activeTypoTrigger = null;
    }

    function openTypoPopover(trigger) {
      if (!typoPopover) return;
      if (typoOpen && activeTypoTrigger === trigger) {
        closeTypoPopover();
        return;
      }
      activeTypoTrigger = trigger;
      typoOpen = true;
      typoPopover.hidden = false;
      document.querySelectorAll('[data-reader-typo-toggle]').forEach((b) => {
        const isCurrent = b === trigger;
        b.classList.toggle('is-on', isCurrent);
        b.setAttribute('aria-expanded', isCurrent ? 'true' : 'false');
      });
      positionTypoPopover();
      if (state.focus) setFocusBarVisible(true);
    }

    function setDrawer(open) {
      drawerOpen = Boolean(open);
      triRoot.setAttribute('data-toc-drawer', drawerOpen ? 'open' : 'closed');
      if (tocBackdrop) tocBackdrop.hidden = !drawerOpen;
      if (drawerOpen && state.focus) setFocusBarVisible(false);
      syncButtons();
    }

    function syncButtons() {
      const tocActive = isDrawerMode() ? drawerOpen : state.toc === 'open';
      document.querySelectorAll('[data-reader-toc-toggle]').forEach((b) => {
        b.classList.toggle('is-on', tocActive);
        b.setAttribute('aria-pressed', tocActive ? 'true' : 'false');
      });
      document.querySelectorAll('[data-tri-focus]').forEach((b) => {
        b.classList.toggle('is-on', state.focus);
        b.setAttribute('aria-pressed', state.focus ? 'true' : 'false');
        const lbl = b.querySelector('[data-tri-focus-label]');
        if (lbl) lbl.textContent = state.focus ? '退出专注' : '专注模式';
      });
      ['font', 'size', 'leading', 'measure'].forEach((attr) => {
        if (!typoPopover) return;
        typoPopover.querySelectorAll(`button[data-${attr}]`).forEach((btn) => {
          btn.classList.toggle('is-active', btn.getAttribute(`data-${attr}`) === state[attr]);
        });
      });
      if (resetBtn) {
        const customized =
          state.font !== 'sans' || state.size !== 'md' || state.leading !== 'normal' || state.measure !== 'normal';
        resetBtn.hidden = !customized;
      }
    }

    function applyState() {
      triRoot.setAttribute('data-toc', state.toc);
      triRoot.setAttribute('data-focus', state.focus ? 'on' : 'off');
      if (!isDrawerMode() && drawerOpen) {
        drawerOpen = false;
        triRoot.setAttribute('data-toc-drawer', 'closed');
        if (tocBackdrop) tocBackdrop.hidden = true;
      }

      sheet.setAttribute('data-font', state.font);
      sheet.setAttribute('data-size', state.size);
      sheet.setAttribute('data-leading', state.leading);
      sheet.setAttribute('data-measure', state.measure);

      document.body.classList.toggle('is-reading-focus', state.focus);
      if (!state.focus) {
        document.querySelector('.top-navbar')?.classList.remove('is-peek');
        setFocusBarVisible(false);
      }

      syncButtons();
      window.dispatchEvent(new Event('resize'));
    }

    function syncNavHeight() {
      const nav = document.querySelector('.top-navbar');
      if (nav && !state.focus) {
        document.body.style.setProperty('--r-nav-h', `${Math.round(nav.offsetHeight)}px`);
      }
    }

    function syncHairlineAndRemain() {
      const rect = sheet.getBoundingClientRect();
      const viewH = window.innerHeight || document.documentElement.clientHeight;
      const total = Math.max(1, rect.height - viewH * 0.55);
      const passed = Math.min(total, Math.max(0, -rect.top + viewH * 0.28));
      const ratio = passed / total;
      const pct = Math.round(ratio * 100);
      if (hairlineFill) hairlineFill.style.width = `${pct}%`;
      if (focusBarPct) focusBarPct.textContent = `${pct}%`;
      if (remainEl) {
        const totalMins = Number(remainEl.getAttribute('data-total-mins')) || 8;
        if (pct >= 96) {
          remainEl.textContent = '已读至文末 ✓';
        } else {
          const leftMins = Math.max(1, Math.ceil(totalMins * (1 - ratio)));
          remainEl.textContent = pct <= 3 ? `全文约 ${totalMins} 分钟` : `还剩约 ${leftMins} 分钟`;
        }
      }
    }

    function handleFocusScroll() {
      const curY = window.scrollY || 0;
      const delta = curY - lastScrollY;
      lastScrollY = curY;

      if (!state.focus) return;
      if (curY < 60) {
        if (!focusBarHover && !typoOpen && !drawerOpen) setFocusBarVisible(false);
        upScrollAccum = 0;
        return;
      }
      if (delta < 0) {
        upScrollAccum += Math.abs(delta);
        if (upScrollAccum > 42) {
          setFocusBarVisible(true, 2600);
          upScrollAccum = 0;
        }
      } else if (delta > 14) {
        upScrollAccum = 0;
        if (!focusBarHover && !typoOpen && !drawerOpen) setFocusBarVisible(false);
      }
    }

    window.addEventListener('scroll', () => {
      syncHairlineAndRemain();
      handleFocusScroll();
      if (typoOpen) positionTypoPopover();
    }, { passive: true });
    window.addEventListener('resize', () => {
      syncNavHeight();
      syncHairlineAndRemain();
      if (typoOpen) positionTypoPopover();
    }, { passive: true });
    desktopMq.addEventListener('change', () => {
      applyState();
      syncNavHeight();
    });

    if (focusBar) {
      focusBar.addEventListener('mouseenter', () => {
        focusBarHover = true;
        setFocusBarVisible(true);
      });
      focusBar.addEventListener('mouseleave', () => {
        focusBarHover = false;
        if (!typoOpen && !drawerOpen) setFocusBarVisible(true, 900);
      });
    }

    document.addEventListener('mousemove', (e) => {
      if (!state.focus || !focusBar) return;
      if (e.clientY <= 36) {
        setFocusBarVisible(true);
      } else if (e.clientY > 110 && !focusBarHover && !typoOpen && !drawerOpen && focusBar.classList.contains('is-visible')) {
        setFocusBarVisible(true, 800);
      }
    });

    document.addEventListener('click', async (e) => {
      const typoBtn = e.target.closest('[data-reader-typo-toggle]');
      if (typoBtn) {
        e.stopPropagation();
        openTypoPopover(typoBtn);
        return;
      }

      if (typoOpen && typoPopover && !typoPopover.contains(e.target)) {
        closeTypoPopover();
      }

      const tocToggle = e.target.closest('[data-reader-toc-toggle]');
      if (tocToggle) {
        closeTypoPopover();
        if (isDrawerMode()) {
          setDrawer(!drawerOpen);
        } else {
          state.toc = state.toc === 'open' ? 'closed' : 'open';
          applyState();
          save();
        }
        return;
      }

      if (e.target.closest('[data-reader-toc-close]') || e.target === tocBackdrop) {
        if (isDrawerMode()) {
          setDrawer(false);
        } else {
          state.toc = 'closed';
          applyState();
          save();
        }
        return;
      }

      const focusBtn = e.target.closest('[data-tri-focus]');
      if (focusBtn) {
        closeTypoPopover();
        setDrawer(false);
        state.focus = !state.focus;
        applyState();
        save();
        if (state.focus && (window.scrollY || 0) > 100) {
          setFocusBarVisible(true, 2200);
        }
        return;
      }

      if (e.target.closest('[data-reader-theme-toggle]')) {
        document.getElementById('theme-toggle')?.click();
        return;
      }

      if (resetBtn && e.target.closest('#tri-reset-display')) {
        state.font = 'sans';
        state.size = 'md';
        state.leading = 'normal';
        state.measure = 'normal';
        applyState();
        save();
        return;
      }

      const copyUrlBtn = e.target.closest('[data-copy-page-url]');
      if (copyUrlBtn) {
        try { await navigator.clipboard.writeText(window.location.href); } catch (err) {}
        const toastEl = document.getElementById('orbit-toast');
        if (toastEl) {
          toastEl.textContent = '✦ 已复制本文链接';
          toastEl.hidden = false;
          setTimeout(() => { toastEl.hidden = true; }, 2000);
        }
        return;
      }

      const tocLink = e.target.closest('.reader-toc-list a');
      if (tocLink && isDrawerMode()) {
        setDrawer(false);
      }

      if (typoPopover && typoPopover.contains(e.target)) {
        for (const attr of ['font', 'size', 'leading', 'measure']) {
          const optBtn = e.target.closest(`button[data-${attr}]`);
          if (optBtn) {
            state[attr] = optBtn.getAttribute(`data-${attr}`);
            applyState();
            save();
            return;
          }
        }
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable)) return;

      if (e.key === 'Escape') {
        const anyModal = document.querySelector(
          '.modal-backdrop:not([hidden]), #img-lightbox:not([hidden]), #reader-note-popover:not([hidden]), #reader-hl-toolbar:not([hidden]), #tri-reader-root[data-notes-drawer="open"]'
        );
        if (anyModal) return;
        if (typoOpen) {
          e.preventDefault();
          closeTypoPopover();
        } else if (drawerOpen) {
          e.preventDefault();
          setDrawer(false);
        } else if (state.focus) {
          e.preventDefault();
          state.focus = false;
          applyState();
          save();
        }
        return;
      }

      if (e.key === '[') {
        if (isDrawerMode()) {
          setDrawer(!drawerOpen);
        } else {
          state.toc = state.toc === 'open' ? 'closed' : 'open';
          applyState();
          save();
        }
      } else if (e.key === '\\') {
        closeTypoPopover();
        setDrawer(false);
        state.focus = !state.focus;
        applyState();
        save();
        if (state.focus && (window.scrollY || 0) > 100) {
          setFocusBarVisible(true, 2200);
        }
      }
    });

    applyState();
    syncNavHeight();
    syncHairlineAndRemain();
  }

  /* Interactive 3-Scenario Jargon vs Plain Clarity Switcher */
  const JT_SCENARIOS = [
    {
      bad: '「我们这个新协议基于异步拜占庭容错共识与跨链原子交换原语，重构了去信任化流动性层……」',
      badNote: '听众反应：端着早上的咖啡越听越不信，心里只想念安静。',
      good: '「两个人不用找银行或中间人担保，就能直接在网上把各自手里的东西安全换过来，谁也骗不了谁。」',
      goodNote: '听众反应：三秒钟听懂这件事到底有什么用，立刻愿意接着往下聊。',
    },
    {
      bad: '「本季度我们通过全链路智能化触点矩阵赋能业务抓手，打通了私域转化生态的协同闭环。」',
      badNote: '听众反应：每个字都认识，连在一起不知道你到底干成了什么，只觉得心虚。',
      good: '「以前客服回一个询盘要翻三张表花 10 分钟，现在点一下自动带出历史报价，30 秒就能回完。」',
      goodNote: '听众反应：画面感极强，价值和省下的时间清清楚楚，当场点头。',
    },
    {
      bad: '「所谓费曼学习法，本质上是一种基于认知建构主义的高阶元认知输出倒逼输入机制。」',
      badNote: '听众反应：拿新术语去解释旧术语，连自己都没真正消化透。',
      good: '「假装对面坐着一个十二岁小孩，不用任何行话给他讲明白；卡住讲不顺的地方，就是你自己还没真懂的裂缝。」',
      goodNote: '听众反应：小孩子能懂，大人更懂，而且马上就能照着做。',
    },
  ];

/* ============================================================================
   V19 · PRODUCT SYSTEM — DAILY TO-DO WORKBENCH (/products)
   Date-first daily log, interactive mini calendar, top composer (newest on top),
   rich task detail panel (subtasks, notes, tags, time slot, links, screenshots),
   100% backward-compatible with existing localStorage('orbit-memos') & IndexedDB.
   ============================================================================ */
(function () {
  const root = document.getElementById('todo-workbench');
  if (!root) return;

  const ITEMS_KEY = 'orbit-memos';
  const DAYNOTES_KEY = 'orbit-memo-daynotes';
  const IMAGE_CAP = 6;
  const PRESET_TAGS = ['产品', '开发', '内容', '会议', '日常'];
  const SLOT_LABELS = { morning: '上午', afternoon: '下午', evening: '晚上' };
  const PRI_LABELS = { 1: '低', 2: '中', 3: '高优' };
  const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六'];

  const $ = (id) => document.getElementById(id);
  const calTitleEl = $('td-cal-title');
  const calGridEl = $('td-cal-grid');
  const calPrevBtn = $('td-cal-prev');
  const calNextBtn = $('td-cal-next');
  const calTodayBtn = $('td-cal-today');
  const daysListEl = $('td-days-list');
  const daysTotalEl = $('td-days-total');

  const stageTitleEl = $('td-stage-title');
  const stageBadgeEl = $('td-stage-badge');
  const stageStatsEl = $('td-stage-stats');
  const dayStepperEl = $('td-day-stepper');
  const prevDayBtn = $('td-prev-day');
  const nextDayBtn = $('td-next-day');
  const progressPctEl = $('td-progress-pct');
  const progressFillEl = $('td-progress-fill');

  const overdueBar = $('td-overdue-bar');
  const overdueMsgEl = $('td-overdue-msg');
  const rolloverBtn = $('td-rollover-btn');
  const overdueViewBtn = $('td-overdue-view-btn');

  const composerForm = $('td-composer');
  const compInput = $('td-comp-input');
  const compDayInput = $('td-comp-day');
  const compDayLabel = $('td-comp-day-label');
  const compNoDateBtn = $('td-comp-nodate');
  const compSlotSelect = $('td-comp-slot');
  const compMoreBtn = $('td-comp-more-btn');
  const compExtraEl = $('td-comp-extra');
  const compNoteInput = $('td-comp-note');
  const compSubtasksInput = $('td-comp-subtasks');
  const compLinkInput = $('td-comp-link');

  const filtersEl = $('td-filters');
  const searchInput = $('td-search');
  const sortSelect = $('td-sort');
  const openContainer = $('td-open-container');
  const doneWrap = $('td-done-wrap');
  const doneToggle = $('td-done-toggle');
  const doneLabel = $('td-done-label');
  const donePanel = $('td-done-panel');
  const doneListEl = $('td-done-list');
  const clearDoneBtn = $('td-clear-done');

  const imageFileInput = $('td-image-file');
  const copyMdBtn = $('td-copy-md');
  const exportBtn = $('td-export-json');
  const importBtn = $('td-import-json');
  const importFileInput = $('td-import-file');
  const undoBar = $('td-undo-bar');
  const undoMsgEl = $('td-undo-msg');
  const undoBtn = $('td-undo-btn');

  /* Date Utilities (strictly local timezone) */
  const pad2 = (n) => String(n).padStart(2, '0');
  const stampFromDate = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  const todayStamp = (offset = 0) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return stampFromDate(d);
  };
  const parseStamp = (stamp) => {
    const [y, m, d] = String(stamp || '').split('-').map(Number);
    return new Date(y || 2026, (m || 1) - 1, d || 1);
  };
  const shiftStamp = (stamp, delta) => {
    const d = parseStamp(stamp);
    d.setDate(d.getDate() + delta);
    return stampFromDate(d);
  };
  const weekdayOf = (stamp) => '周' + WEEKDAYS[parseStamp(stamp).getDay()];
  const shortDayLabel = (stamp) => {
    if (!stamp) return '未排期';
    if (stamp === todayStamp(0)) return '今天';
    if (stamp === todayStamp(1)) return '明天';
    if (stamp === todayStamp(-1)) return '昨天';
    const [y, m, d] = stamp.split('-').map(Number);
    if (y === new Date().getFullYear()) return `${m}月${d}日`;
    return `${y}年${m}月${d}日`;
  };
  const calendarDayTitle = (stamp) => {
    const [y, m, d] = stamp.split('-').map(Number);
    const curY = new Date().getFullYear();
    return y === curY ? `${m}月${d}日` : `${y}年${m}月${d}日`;
  };
  const formatClock = (iso) => {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return `${pad2(d.getMonth() + 1)}/${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  };
  const newId = (prefix = 'td') => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

  function showToast(msg) {
    const t = document.getElementById('orbit-toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    t.style.animation = 'none';
    void t.offsetWidth;
    t.style.animation = '';
    clearTimeout(t._tdTimer);
    t._tdTimer = setTimeout(() => { t.hidden = true; }, 2200);
  }

  const MIGRATED_KEY = 'orbit-memos-migrated-v19';

  function normalizeDayString(val) {
    if (typeof val !== 'string') return '';
    const m = val.trim().match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
    if (!m) return '';
    return `${m[1]}-${pad2(Number(m[2]))}-${pad2(Number(m[3]))}`;
  }

  function decodeLegacyTimestamp(id) {
    if (typeof id !== 'string' || id.startsWith('td-') || !/^[a-z0-9]{10,16}$/i.test(id)) return 0;
    const ms = parseInt(id.slice(0, 8), 36);
    const minTs = Date.UTC(2024, 0, 1);
    const maxTs = Date.now() + 86400000;
    return Number.isFinite(ms) && ms >= minTs && ms <= maxTs ? ms : 0;
  }

  /* Backward-compatible Item Normalization */
  function normalizeItem(raw, fallbackIdx = 0) {
    if (!raw || typeof raw !== 'object') return null;
    const rawImages = Array.isArray(raw.images)
      ? raw.images.filter((id) => typeof id === 'string' && id).slice(0, IMAGE_CAP)
      : [];
    const rawText = typeof raw.text === 'string' ? raw.text.trim() : '';
    const text = rawText || (rawImages.length ? '截图备忘' : '');
    if (!text) return null;
    const id = typeof raw.id === 'string' && raw.id ? raw.id : newId('td');
    const legacyMs = !raw.createdAt ? decodeLegacyTimestamp(id) : 0;
    const fallbackCreated = legacyMs
      ? new Date(legacyMs).toISOString()
      : new Date(Date.now() - (fallbackIdx + 1) * 1000).toISOString();
    const item = {
      id,
      text: text.slice(0, 200),
      done: Boolean(raw.done),
      day: normalizeDayString(raw.day),
      timeSlot: ['morning', 'afternoon', 'evening'].includes(raw.timeSlot) ? raw.timeSlot : '',
      dueTime: typeof raw.dueTime === 'string' && /^\d{2}:\d{2}$/.test(raw.dueTime) ? raw.dueTime : '',
      priority: [1, 2, 3].includes(Number(raw.priority)) ? Number(raw.priority) : 0,
      tags: Array.isArray(raw.tags)
        ? [...new Set(raw.tags.map((t) => String(t || '').trim().slice(0, 16)).filter(Boolean))].slice(0, 6)
        : [],
      note: typeof raw.note === 'string' ? raw.note.slice(0, 6000) : '',
      subtasks: Array.isArray(raw.subtasks)
        ? raw.subtasks
            .filter((s) => s && typeof s.text === 'string' && s.text.trim())
            .map((s) => ({
              id: typeof s.id === 'string' && s.id ? s.id : newId('sub'),
              text: s.text.trim().slice(0, 160),
              done: Boolean(s.done),
            }))
            .slice(0, 40)
        : [],
      link: typeof raw.link === 'string' ? raw.link.trim().slice(0, 500) : '',
      images: rawImages,
      createdAt: typeof raw.createdAt === 'string' && raw.createdAt ? raw.createdAt : fallbackCreated,
      completedAt: typeof raw.completedAt === 'string' ? raw.completedAt : '',
    };
    return item;
  }

  /* State Initialization & One-Time Legacy Sync */
  let items = [];
  let dayNotes = {};
  let legacySyncedCount = 0;
  try {
    const saved = JSON.parse(localStorage.getItem(ITEMS_KEY) || '[]');
    if (Array.isArray(saved)) {
      items = saved.map((raw, i) => normalizeItem(raw, i)).filter(Boolean);
    }
  } catch (e) {}
  try {
    const savedNotes = JSON.parse(localStorage.getItem(DAYNOTES_KEY) || '{}');
    if (savedNotes && typeof savedNotes === 'object') dayNotes = savedNotes;
  } catch (e) {}

  try {
    if (localStorage.getItem(MIGRATED_KEY) !== '1') {
      const t0 = todayStamp(0);
      items.forEach((it) => {
        if (!it.day) {
          if (!it.done) {
            it.day = t0;
          } else {
            const legacyMs = decodeLegacyTimestamp(it.id);
            it.day = legacyMs ? stampFromDate(new Date(legacyMs)) : t0;
          }
          legacySyncedCount += 1;
        }
      });
      if (legacySyncedCount > 0) {
        localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
      }
      localStorage.setItem(MIGRATED_KEY, '1');
    }
  } catch (e) {}

  let view = 'today'; // 'today' | 'tomorrow' | 'week' | 'all' | 'inbox' | 'day'
  let selectedDay = todayStamp(0);
  let calYear = new Date().getFullYear();
  let calMonth = new Date().getMonth(); // 0-11
  let filterMode = 'all'; // 'all' | 'open' | 'high' | 'tag:<name>'
  let sortMode = 'newest'; // 'newest' | 'priority' | 'manual'
  let query = '';
  let expandedId = '';
  let justAddedId = '';
  let doneOpen = false;
  let dragId = '';
  let fileTargetId = '';
  let shotHint = '';

  /* Composer Draft State */
  let compDay = todayStamp(0);
  let compDayManual = false;
  let compPriority = 0;
  let compTags = new Set();
  let compExtraOpen = false;

  /* Undo State */
  let undoRecord = null;
  let undoTimer = null;
  let serverSyncTimer = null;
  let renderToken = 0;
  const urls = new Map();

  /* Persistence (localStorage + optional localhost /api/todos sync) */
  function saveAll() {
    try {
      localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
      localStorage.setItem(DAYNOTES_KEY, JSON.stringify(dayNotes));
    } catch (e) {}
    if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
      clearTimeout(serverSyncTimer);
      serverSyncTimer = setTimeout(() => {
        fetch((window.__BASE_PATH__ || '') + '/api/todos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ items, dayNotes }),
        }).catch(() => {});
      }, 400);
    }
  }

  /* Optional localhost hydration when localStorage is empty */
  if ((location.hostname === 'localhost' || location.hostname === '127.0.0.1') && !items.length && !Object.keys(dayNotes).length) {
    fetch((window.__BASE_PATH__ || '') + '/api/todos')
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (!res || !res.ok || !res.data) return;
        const srvItems = Array.isArray(res.data.items)
          ? res.data.items.map((raw, i) => normalizeItem(raw, i)).filter(Boolean)
          : [];
        const srvNotes = res.data.dayNotes && typeof res.data.dayNotes === 'object' ? res.data.dayNotes : {};
        if (srvItems.length || Object.keys(srvNotes).length) {
          items = srvItems;
          dayNotes = srvNotes;
          try {
            localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
            localStorage.setItem(DAYNOTES_KEY, JSON.stringify(dayNotes));
          } catch (e) {}
          render();
        }
      })
      .catch(() => {});
  }

  /* IndexedDB Image Storage (preserves existing 'orbit-memo' DB!) */
  let dbPromise = null;
  const getDb = () => {
    if (!dbPromise) {
      dbPromise = new Promise((resolve, reject) => {
        const req = indexedDB.open('orbit-memo', 1);
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains('images')) req.result.createObjectStore('images');
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      }).catch((err) => {
        dbPromise = null;
        throw err;
      });
    }
    return dbPromise;
  };
  const idbPut = async (id, blob) => {
    const base = await getDb();
    await new Promise((resolve, reject) => {
      const tx = base.transaction('images', 'readwrite');
      tx.objectStore('images').put(blob, id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  };
  const idbGet = async (ids) => {
    if (!ids.length) return [];
    const base = await getDb();
    return new Promise((resolve, reject) => {
      const tx = base.transaction('images', 'readonly');
      const store = tx.objectStore('images');
      const out = [];
      ids.forEach((id) => {
        const req = store.get(id);
        req.onsuccess = () => { if (req.result) out.push([id, req.result]); };
      });
      tx.oncomplete = () => resolve(out);
      tx.onerror = () => reject(tx.error);
    });
  };
  const forgetImages = async (ids) => {
    if (!ids || !ids.length) return;
    ids.forEach((id) => {
      const url = urls.get(id);
      if (url) URL.revokeObjectURL(url);
      urls.delete(id);
    });
    try {
      const base = await getDb();
      await new Promise((resolve, reject) => {
        const tx = base.transaction('images', 'readwrite');
        ids.forEach((id) => tx.objectStore('images').delete(id));
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch (e) {}
  };
  const compressImage = (file) => new Promise((resolve, reject) => {
    const local = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 1600 / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => {
        URL.revokeObjectURL(local);
        if (blob) resolve(blob);
        else reject(new Error('empty'));
      }, 'image/jpeg', 0.84);
    };
    img.onerror = () => {
      URL.revokeObjectURL(local);
      reject(new Error('read'));
    };
    img.src = local;
  });

  const addImagesToItem = async (item, files) => {
    const list = item.images ? item.images.slice() : [];
    const batch = [...files].filter((f) => f && f.type && f.type.startsWith('image/')).slice(0, IMAGE_CAP - list.length);
    if (!batch.length) {
      shotHint = list.length >= IMAGE_CAP ? '单条最多附 6 张截图。' : '无法读取这张图片。';
      render();
      return;
    }
    let stored = 0;
    for (const file of batch) {
      try {
        const blob = await compressImage(file);
        const id = newId('img');
        await idbPut(id, blob);
        urls.set(id, URL.createObjectURL(blob));
        list.push(id);
        stored += 1;
      } catch (e) {}
    }
    if (stored) {
      item.images = list;
      shotHint = '';
      saveAll();
      showToast(`已附加 ${stored} 张截图`);
    } else {
      shotHint = '图片保存失败，请重试。';
    }
    render();
  };

  /* Lightbox for Task Screenshots */
  const lightbox = document.createElement('div');
  lightbox.className = 'td-lightbox';
  lightbox.hidden = true;
  const lbImg = document.createElement('img');
  lbImg.alt = '待办截图大图预览';
  lightbox.appendChild(lbImg);
  lightbox.addEventListener('click', () => { lightbox.hidden = true; });
  document.body.appendChild(lightbox);
  const openLightbox = (url) => {
    if (!url) return;
    lbImg.src = url;
    lightbox.hidden = false;
  };
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) lightbox.hidden = true;
  });

  /* View & Filtering Logic */
  function currentSingleDay() {
    if (view === 'today') return todayStamp(0);
    if (view === 'tomorrow') return todayStamp(1);
    if (view === 'day') return selectedDay;
    return '';
  }

  function defaultComposerDayForView() {
    if (view === 'today') return todayStamp(0);
    if (view === 'tomorrow') return todayStamp(1);
    if (view === 'day') return selectedDay;
    if (view === 'inbox') return '';
    return todayStamp(0);
  }

  function syncComposerDayToView(force = false) {
    if (!force && compDayManual) return;
    compDay = defaultComposerDayForView();
    compDayManual = false;
    paintComposerControls();
  }

  function paintComposerControls() {
    if (compDayInput) compDayInput.value = compDay || '';
    if (compDayLabel) compDayLabel.textContent = compDay ? shortDayLabel(compDay) : '选日期';
    if (compNoDateBtn) compNoDateBtn.classList.toggle('is-on', !compDay);
    root.querySelectorAll('[data-comp-pri]').forEach((btn) => {
      btn.classList.toggle('is-on', Number(btn.getAttribute('data-comp-pri')) === compPriority);
    });
    root.querySelectorAll('[data-comp-tag]').forEach((btn) => {
      const t = btn.getAttribute('data-comp-tag');
      btn.classList.toggle('is-on', compTags.has(t));
    });
    if (compSlotSelect) compSlotSelect.value = compSlotSelect.value || '';
  }

  function inCurrentView(item) {
    const t0 = todayStamp(0);
    const t1 = todayStamp(1);
    const t6 = todayStamp(6);
    if (view === 'today') return item.day === t0;
    if (view === 'tomorrow') return item.day === t1;
    if (view === 'day') return item.day === selectedDay;
    if (view === 'week') return Boolean(item.day && item.day >= t0 && item.day <= t6);
    if (view === 'inbox') return !item.day;
    return true; // 'all'
  }

  function matchesSearch(item) {
    if (!query) return true;
    const hay = [
      item.text,
      item.note || '',
      (item.tags || []).join(' '),
      (item.subtasks || []).map((s) => s.text).join(' '),
      item.link || '',
      item.day || '',
    ].join(' ').toLowerCase();
    return hay.includes(query);
  }

  function matchesFilter(item) {
    if (filterMode === 'high') return item.priority === 3;
    if (filterMode.startsWith('tag:')) {
      const tag = filterMode.slice(4);
      return (item.tags || []).includes(tag);
    }
    return true;
  }

  function sortItems(list) {
    const arr = list.slice();
    if (sortMode === 'manual') return arr;
    if (sortMode === 'priority') {
      return arr.sort((a, b) => {
        const dp = (b.priority || 0) - (a.priority || 0);
        if (dp !== 0) return dp;
        return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
      });
    }
    // Default: 'newest' — newest created item ALWAYS at the very top!
    return arr.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  }

  function commitManualOrderFromGroup(group) {
    if (sortMode !== 'manual') {
      const orderedIds = new Set(group.map((i) => i.id));
      const others = items.filter((i) => !orderedIds.has(i.id));
      items = [...group, ...others];
      sortMode = 'manual';
      if (sortSelect) sortSelect.value = 'manual';
    }
  }

  function moveItemInGroup(item, dir, group) {
    commitManualOrderFromGroup(group);
    const from = group.indexOf(item);
    const to = from + dir;
    if (from < 0 || to < 0 || to >= group.length) return;
    const other = group[to];
    const idxA = items.indexOf(item);
    const idxB = items.indexOf(other);
    if (idxA < 0 || idxB < 0) return;
    items[idxA] = other;
    items[idxB] = item;
    saveAll();
    render();
  }

  function placeItemByDrag(sourceId, targetId, after, group) {
    if (!sourceId || sourceId === targetId) return;
    const src = items.find((i) => i.id === sourceId);
    const tgt = items.find((i) => i.id === targetId);
    if (!src || !tgt || Boolean(src.done) !== Boolean(tgt.done)) return;
    commitManualOrderFromGroup(group);
    if (src.day !== tgt.day && (view === 'week' || view === 'all')) {
      src.day = tgt.day;
    }
    const rest = items.filter((i) => i !== src);
    let idx = rest.indexOf(tgt);
    if (after) idx += 1;
    rest.splice(idx, 0, src);
    items = rest;
    saveAll();
    render();
  }

  function deleteItemWithUndo(item) {
    if (undoRecord && undoRecord.item && undoRecord.item.images && undoRecord.item.images.length) {
      forgetImages(undoRecord.item.images);
    }
    clearTimeout(undoTimer);
    const idx = items.indexOf(item);
    undoRecord = { item, index: idx };
    items = items.filter((i) => i.id !== item.id);
    if (expandedId === item.id) expandedId = '';
    saveAll();
    render();

    if (undoBar && undoMsgEl) {
      const short = item.text.length > 18 ? item.text.slice(0, 18) + '…' : item.text;
      undoMsgEl.textContent = `已删除「${short}」`;
      undoBar.hidden = false;
      undoTimer = setTimeout(() => {
        undoBar.hidden = true;
        if (undoRecord && undoRecord.item && undoRecord.item.images && undoRecord.item.images.length) {
          forgetImages(undoRecord.item.images);
        }
        undoRecord = null;
      }, 5200);
    }
  }

  function formatDomain(url) {
    try {
      const u = new URL(/^https?:\/\//i.test(url) ? url : 'https://' + url);
      return u.hostname.replace(/^www\./, '');
    } catch (e) {
      return url.slice(0, 24);
    }
  }

  function safeHref(url) {
    const raw = String(url || '').trim();
    if (!raw) return '';
    return /^https?:\/\//i.test(raw) ? raw : 'https://' + raw;
  }

  /* Render Single Task Item + Expandable Rich Detail Panel */
  function buildTaskRow(item, index, group, showDatePill) {
    const li = document.createElement('li');
    const isExpanded = expandedId === item.id;
    const subTotal = (item.subtasks || []).length;
    const subDone = (item.subtasks || []).filter((s) => s.done).length;
    const hasDetail = Boolean(item.note || subTotal || (item.images && item.images.length) || item.link);
    li.className =
      'td-item' +
      (item.done ? ' is-done' : '') +
      (item.priority ? ` is-pri-${item.priority}` : '') +
      (isExpanded ? ' is-expanded' : '') +
      (justAddedId === item.id ? ' is-just-added' : '');
    li.dataset.tdId = item.id;

    const top = document.createElement('div');
    top.className = 'td-row-top';

    /* Drag Grip */
    const grip = document.createElement('button');
    grip.type = 'button';
    grip.className = 'td-grip';
    grip.draggable = true;
    grip.setAttribute('aria-label', '拖动调整顺序');
    grip.addEventListener('dragstart', (e) => {
      dragId = item.id;
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', item.id);
      e.dataTransfer.setDragImage(li, 20, 18);
      li.classList.add('is-dragging');
    });
    grip.addEventListener('dragend', () => {
      dragId = '';
      li.classList.remove('is-dragging');
    });

    /* Checkbox */
    const check = document.createElement('button');
    check.type = 'button';
    check.className = 'td-check';
    check.setAttribute('aria-label', item.done ? '恢复为未完成' : '标记已完成');
    check.addEventListener('click', () => {
      item.done = !item.done;
      item.completedAt = item.done ? new Date().toISOString() : '';
      saveAll();
      render();
    });

    /* Main Content Body */
    const body = document.createElement('div');
    body.className = 'td-row-body';

    const titleLine = document.createElement('div');
    titleLine.className = 'td-title-line';

    const titleSpan = document.createElement('span');
    titleSpan.className = 'td-title';
    titleSpan.textContent = item.text;
    titleSpan.title = '点击修改标题';
    titleSpan.addEventListener('click', () => {
      const edit = document.createElement('input');
      edit.type = 'text';
      edit.className = 'td-title-edit';
      edit.maxLength = 200;
      edit.value = item.text;
      edit.setAttribute('aria-label', '编辑待办标题');
      titleSpan.replaceWith(edit);
      edit.focus();
      edit.select();
      let closed = false;
      const commit = () => {
        if (closed) return;
        closed = true;
        const val = edit.value.trim();
        if (val) item.text = val;
        saveAll();
        render();
      };
      edit.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); commit(); }
        else if (e.key === 'Escape') { closed = true; render(); }
      });
      edit.addEventListener('blur', commit);
    });
    titleLine.appendChild(titleSpan);
    body.appendChild(titleLine);

    /* Metadata Chips Row */
    const metaRow = document.createElement('div');
    metaRow.className = 'td-meta-row';

    if (item.priority) {
      const pChip = document.createElement('span');
      pChip.className = `td-pri-chip is-${item.priority}`;
      pChip.textContent = PRI_LABELS[item.priority];
      metaRow.appendChild(pChip);
    }

    if (item.timeSlot || item.dueTime) {
      const sChip = document.createElement('span');
      sChip.className = 'td-slot-chip';
      sChip.textContent = [SLOT_LABELS[item.timeSlot] || '', item.dueTime || ''].filter(Boolean).join(' · ');
      metaRow.appendChild(sChip);
    }

    if (showDatePill && item.day) {
      const dChip = document.createElement('span');
      const late = !item.done && item.day < todayStamp(0);
      dChip.className = 'td-date-chip' + (late ? ' is-late' : '');
      dChip.textContent = late ? `逾期 · ${shortDayLabel(item.day)}` : shortDayLabel(item.day);
      metaRow.appendChild(dChip);
    }

    (item.tags || []).forEach((t) => {
      const tChip = document.createElement('span');
      tChip.className = 'td-tag-chip';
      tChip.textContent = t;
      metaRow.appendChild(tChip);
    });

    if (subTotal > 0) {
      const subChip = document.createElement('span');
      const allDone = subDone === subTotal;
      subChip.className = 'td-sub-chip' + (allDone ? ' is-all-done' : '');
      const pct = Math.round((subDone / subTotal) * 100);
      subChip.innerHTML = `<span>子任务 ${subDone}/${subTotal}</span><span class="td-sub-mini-bar"><i style="width:${pct}%"></i></span>`;
      subChip.title = '展开管理子任务';
      subChip.addEventListener('click', () => {
        expandedId = isExpanded ? '' : item.id;
        render();
      });
      metaRow.appendChild(subChip);
    }

    if (item.link) {
      const lChip = document.createElement('a');
      lChip.className = 'td-link-chip';
      lChip.href = safeHref(item.link);
      lChip.target = '_blank';
      lChip.rel = 'noopener noreferrer';
      lChip.textContent = formatDomain(item.link) + ' ↗';
      metaRow.appendChild(lChip);
    }

    if (metaRow.childNodes.length > 0) body.appendChild(metaRow);

    if (item.note && !isExpanded) {
      const prev = document.createElement('p');
      prev.className = 'td-note-preview';
      prev.textContent = item.note.replace(/\s+/g, ' ').trim();
      prev.addEventListener('click', () => {
        expandedId = item.id;
        render();
      });
      body.appendChild(prev);
    }

    if (item.images && item.images.length && !isExpanded) {
      const mini = document.createElement('div');
      mini.className = 'td-mini-shots';
      item.images.forEach((id) => {
        const img = document.createElement('img');
        img.alt = '附件截图';
        img.setAttribute('data-shot', id);
        if (urls.has(id)) img.src = urls.get(id);
        img.addEventListener('click', () => openLightbox(urls.get(id)));
        mini.appendChild(img);
      });
      body.appendChild(mini);
    }

    /* Right Action Controls */
    const ops = document.createElement('div');
    ops.className = 'td-row-ops';

    const detailBtn = document.createElement('button');
    detailBtn.type = 'button';
    detailBtn.className =
      'td-row-btn is-detail' +
      (hasDetail ? ' is-has-detail' : '') +
      (isExpanded ? ' is-open' : '');
    detailBtn.textContent = isExpanded ? '收起' : '详情';
    detailBtn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
    detailBtn.addEventListener('click', () => {
      expandedId = isExpanded ? '' : item.id;
      shotHint = '';
      render();
    });

    const upBtn = document.createElement('button');
    upBtn.type = 'button';
    upBtn.className = 'td-row-btn is-move';
    upBtn.textContent = '↑';
    upBtn.disabled = index === 0;
    upBtn.setAttribute('aria-label', '上移');
    upBtn.addEventListener('click', () => moveItemInGroup(item, -1, group));

    const downBtn = document.createElement('button');
    downBtn.type = 'button';
    downBtn.className = 'td-row-btn is-move';
    downBtn.textContent = '↓';
    downBtn.disabled = index === group.length - 1;
    downBtn.setAttribute('aria-label', '下移');
    downBtn.addEventListener('click', () => moveItemInGroup(item, 1, group));

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'td-row-btn is-del';
    delBtn.textContent = '×';
    delBtn.setAttribute('aria-label', '删除这一条');
    delBtn.addEventListener('click', () => deleteItemWithUndo(item));

    ops.append(detailBtn, upBtn, downBtn, delBtn);
    top.append(grip, check, body, ops);
    li.appendChild(top);

    /* Drag-and-Drop Handlers */
    li.addEventListener('dragover', (e) => {
      if (!dragId || dragId === item.id) return;
      e.preventDefault();
      const after = e.clientY > li.getBoundingClientRect().top + li.offsetHeight / 2;
      li.classList.toggle('is-drop-before', !after);
      li.classList.toggle('is-drop-after', after);
    });
    li.addEventListener('dragleave', () => {
      li.classList.remove('is-drop-before', 'is-drop-after');
    });
    li.addEventListener('drop', (e) => {
      e.preventDefault();
      const after = li.classList.contains('is-drop-after');
      li.classList.remove('is-drop-before', 'is-drop-after');
      placeItemByDrag(dragId || e.dataTransfer.getData('text/plain'), item.id, after, group);
    });

    if (isExpanded) {
      li.appendChild(buildDetailPanel(item));
    }

    return li;
  }

  function buildDetailPanel(item) {
    const panel = document.createElement('div');
    panel.className = 'td-detail';

    const grid = document.createElement('div');
    grid.className = 'td-det-grid';

    /* Row 1: Date + Time Slot + Exact Time */
    const rowDate = document.createElement('div');
    rowDate.className = 'td-det-row';
    const lblDate = document.createElement('span');
    lblDate.className = 'td-det-label';
    lblDate.textContent = '归属日期';
    rowDate.appendChild(lblDate);

    const setDay = (val) => {
      item.day = val || '';
      saveAll();
      render();
    };
    [
      ['今天', todayStamp(0)],
      ['明天', todayStamp(1)],
      ['后天', todayStamp(2)],
    ].forEach(([txt, st]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'td-det-chip' + (item.day === st ? ' is-on' : '');
      b.textContent = txt;
      b.addEventListener('click', () => setDay(st));
      rowDate.appendChild(b);
    });

    const dateInput = document.createElement('input');
    dateInput.type = 'date';
    dateInput.className = 'td-det-input-sm';
    dateInput.value = item.day || '';
    dateInput.setAttribute('aria-label', '自定义日期');
    dateInput.addEventListener('change', () => setDay(dateInput.value));
    rowDate.appendChild(dateInput);

    const noDateBtn = document.createElement('button');
    noDateBtn.type = 'button';
    noDateBtn.className = 'td-det-chip' + (!item.day ? ' is-on' : '');
    noDateBtn.textContent = '未排期';
    noDateBtn.addEventListener('click', () => setDay(''));
    rowDate.appendChild(noDateBtn);

    const slotSel = document.createElement('select');
    slotSel.className = 'td-det-input-sm';
    slotSel.setAttribute('aria-label', '时间段');
    [
      ['', '全天'],
      ['morning', '上午'],
      ['afternoon', '下午'],
      ['evening', '晚上'],
    ].forEach(([val, txt]) => {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = txt;
      slotSel.appendChild(opt);
    });
    slotSel.value = item.timeSlot || '';
    slotSel.addEventListener('change', () => {
      item.timeSlot = slotSel.value;
      saveAll();
      render();
    });
    rowDate.appendChild(slotSel);

    const timeInput = document.createElement('input');
    timeInput.type = 'time';
    timeInput.className = 'td-det-input-sm';
    timeInput.value = item.dueTime || '';
    timeInput.setAttribute('aria-label', '具体时间');
    timeInput.addEventListener('change', () => {
      item.dueTime = timeInput.value || '';
      saveAll();
      render();
    });
    rowDate.appendChild(timeInput);

    /* Row 2: Priority + Tags */
    const rowPri = document.createElement('div');
    rowPri.className = 'td-det-row';
    const lblPri = document.createElement('span');
    lblPri.className = 'td-det-label';
    lblPri.textContent = '优先级';
    rowPri.appendChild(lblPri);

    [
      [0, '普通'],
      [1, '低'],
      [2, '中'],
      [3, '高优'],
    ].forEach(([lv, txt]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'td-det-chip' + (lv === 3 ? ' is-high' : '') + (item.priority === lv ? ' is-on' : '');
      b.textContent = txt;
      b.addEventListener('click', () => {
        item.priority = lv;
        saveAll();
        render();
      });
      rowPri.appendChild(b);
    });

    const rowTag = document.createElement('div');
    rowTag.className = 'td-det-row';
    const lblTag = document.createElement('span');
    lblTag.className = 'td-det-label';
    lblTag.textContent = '分类标签';
    rowTag.appendChild(lblTag);

    const allTagChoices = [...new Set([...PRESET_TAGS, ...(item.tags || [])])];
    allTagChoices.forEach((tag) => {
      const active = (item.tags || []).includes(tag);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'td-det-chip' + (active ? ' is-on' : '');
      b.textContent = tag;
      b.addEventListener('click', () => {
        const set = new Set(item.tags || []);
        if (set.has(tag)) set.delete(tag);
        else if (set.size < 6) set.add(tag);
        item.tags = [...set];
        saveAll();
        render();
      });
      rowTag.appendChild(b);
    });

    const customTagInput = document.createElement('input');
    customTagInput.type = 'text';
    customTagInput.className = 'td-det-input-sm td-det-tag-add';
    customTagInput.maxLength = 16;
    customTagInput.placeholder = '+ 新标签';
    customTagInput.setAttribute('aria-label', '添加自定义标签');
    customTagInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const val = customTagInput.value.trim();
        if (!val) return;
        const set = new Set(item.tags || []);
        if (set.size < 6) set.add(val);
        item.tags = [...set];
        saveAll();
        render();
      }
    });
    rowTag.appendChild(customTagInput);

    grid.append(rowDate, rowPri, rowTag);
    panel.appendChild(grid);

    /* Subtasks Checklist Box */
    const subBox = document.createElement('div');
    subBox.className = 'td-sub-box';
    const subHead = document.createElement('div');
    subHead.className = 'td-sub-head';
    const subs = item.subtasks || [];
    const doneSubs = subs.filter((s) => s.done).length;
    subHead.innerHTML = `<span>子任务拆解</span><span>${doneSubs} / ${subs.length}</span>`;
    subBox.appendChild(subHead);

    const subForm = document.createElement('form');
    subForm.className = 'td-sub-form';
    const subInput = document.createElement('input');
    subInput.type = 'text';
    subInput.maxLength = 160;
    subInput.placeholder = '输入子步骤，回车添加到子任务清单…';
    subInput.setAttribute('aria-label', '新增子任务');
    const subAddBtn = document.createElement('button');
    subAddBtn.type = 'submit';
    subAddBtn.textContent = '添加';
    subForm.append(subInput, subAddBtn);
    subForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = subInput.value.trim();
      if (!text) return;
      item.subtasks = item.subtasks || [];
      item.subtasks.unshift({ id: newId('sub'), text, done: false });
      saveAll();
      render();
      const nextInput = root.querySelector(`.td-item[data-td-id="${CSS.escape(item.id)}"] .td-sub-form input`);
      if (nextInput) nextInput.focus();
    });
    subBox.appendChild(subForm);

    if (subs.length) {
      const subUl = document.createElement('ul');
      subUl.className = 'td-sub-list';
      subs.forEach((sub) => {
        const sLi = document.createElement('li');
        sLi.className = 'td-sub-item' + (sub.done ? ' is-done' : '');
        const sChk = document.createElement('button');
        sChk.type = 'button';
        sChk.className = 'td-sub-chk';
        sChk.setAttribute('aria-label', sub.done ? '取消完成子任务' : '完成子任务');
        sChk.addEventListener('click', () => {
          sub.done = !sub.done;
          saveAll();
          render();
        });
        const sTxt = document.createElement('span');
        sTxt.className = 'td-sub-txt';
        sTxt.textContent = sub.text;
        const sDel = document.createElement('button');
        sDel.type = 'button';
        sDel.className = 'td-sub-del';
        sDel.textContent = '×';
        sDel.setAttribute('aria-label', '删除子任务');
        sDel.addEventListener('click', () => {
          item.subtasks = item.subtasks.filter((x) => x.id !== sub.id);
          saveAll();
          render();
        });
        sLi.append(sChk, sTxt, sDel);
        subUl.appendChild(sLi);
      });
      subBox.appendChild(subUl);
    }
    panel.appendChild(subBox);

    /* Rich Notes Box */
    const noteBox = document.createElement('div');
    noteBox.className = 'td-note-box';
    const noteHead = document.createElement('div');
    noteHead.className = 'td-note-head';
    const noteLbl = document.createElement('span');
    noteLbl.textContent = '详细说明 / 执行备忘';
    const noteState = document.createElement('span');
    noteState.className = 'td-note-status';
    noteState.textContent = item.note ? '自动保存' : '支持多行记录';
    noteHead.append(noteLbl, noteState);

    const noteArea = document.createElement('textarea');
    noteArea.className = 'td-detail-note';
    noteArea.maxLength = 6000;
    noteArea.placeholder = '记录背景、目标、验收标准、相关人或灵感想法…';
    noteArea.value = item.note || '';
    let nTimer = null;
    const commitNote = () => {
      item.note = noteArea.value.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').slice(0, 6000);
      saveAll();
      noteState.textContent = '已自动保存 ✓';
    };
    noteArea.addEventListener('input', () => {
      noteState.textContent = '输入中…';
      clearTimeout(nTimer);
      nTimer = setTimeout(commitNote, 280);
    });
    noteArea.addEventListener('blur', () => {
      clearTimeout(nTimer);
      commitNote();
    });
    noteBox.append(noteHead, noteArea);
    panel.appendChild(noteBox);

    /* Reference Link & Screenshot Attachments */
    const attachRow = document.createElement('div');
    attachRow.className = 'td-det-attach-row';

    const linkField = document.createElement('input');
    linkField.type = 'url';
    linkField.className = 'td-det-link-input';
    linkField.placeholder = '关联参考链接（https://...，回车或失焦保存）';
    linkField.value = item.link || '';
    const commitLink = () => {
      const next = linkField.value.trim().slice(0, 500);
      if (next !== (item.link || '')) {
        item.link = next;
        saveAll();
        render();
      }
    };
    linkField.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); commitLink(); }
    });
    linkField.addEventListener('blur', commitLink);

    const addShotBtn = document.createElement('button');
    addShotBtn.type = 'button';
    addShotBtn.className = 'td-det-chip';
    addShotBtn.textContent = `添加截图 (${(item.images || []).length}/${IMAGE_CAP})`;
    addShotBtn.addEventListener('click', () => {
      fileTargetId = item.id;
      if (imageFileInput) imageFileInput.click();
    });

    attachRow.append(linkField, addShotBtn);
    panel.appendChild(attachRow);

    if (item.images && item.images.length) {
      const gridShots = document.createElement('div');
      gridShots.className = 'td-shots-grid';
      item.images.forEach((id) => {
        const fig = document.createElement('figure');
        const img = document.createElement('img');
        img.alt = '参考截图';
        img.setAttribute('data-shot', id);
        if (urls.has(id)) img.src = urls.get(id);
        img.addEventListener('click', () => openLightbox(urls.get(id)));
        const rm = document.createElement('button');
        rm.type = 'button';
        rm.className = 'td-shot-x';
        rm.textContent = '×';
        rm.setAttribute('aria-label', '删除截图');
        rm.addEventListener('click', () => {
          item.images = item.images.filter((x) => x !== id);
          saveAll();
          render();
          forgetImages([id]);
        });
        fig.append(img, rm);
        gridShots.appendChild(fig);
      });
      panel.appendChild(gridShots);
    }

    if (shotHint) {
      const hintP = document.createElement('p');
      hintP.className = 'td-shot-hint';
      hintP.textContent = shotHint;
      panel.appendChild(hintP);
    }

    /* Detail Footer: Timestamps & Quick Actions */
    const foot = document.createElement('div');
    foot.className = 'td-det-foot';
    const metaTimes = document.createElement('span');
    metaTimes.textContent =
      `创建于 ${formatClock(item.createdAt) || '刚刚'}` +
      (item.done && item.completedAt ? ` · 完成于 ${formatClock(item.completedAt)}` : '') +
      ' · 可直接 ⌘/Ctrl+V 粘贴截图';

    const footOps = document.createElement('div');
    footOps.className = 'td-det-foot-ops';

    const deferBtn = document.createElement('button');
    deferBtn.type = 'button';
    deferBtn.className = 'td-det-foot-btn';
    deferBtn.textContent = '顺延到明天';
    deferBtn.addEventListener('click', () => {
      item.day = todayStamp(1);
      saveAll();
      render();
      showToast('已顺延到明天');
    });

    const copyOneBtn = document.createElement('button');
    copyOneBtn.type = 'button';
    copyOneBtn.className = 'td-det-foot-btn';
    copyOneBtn.textContent = '复制详情';
    copyOneBtn.addEventListener('click', () => copyMarkdown(buildItemMarkdown(item), '已复制该条待办详情'));

    const delOneBtn = document.createElement('button');
    delOneBtn.type = 'button';
    delOneBtn.className = 'td-det-foot-btn is-danger';
    delOneBtn.textContent = '删除';
    delOneBtn.addEventListener('click', () => deleteItemWithUndo(item));

    footOps.append(deferBtn, copyOneBtn, delOneBtn);
    foot.append(metaTimes, footOps);
    panel.appendChild(foot);

    return panel;
  }

  /* Markdown Builder */
  function buildItemMarkdown(item) {
    const meta = [];
    if (item.priority) meta.push(`优先级:${PRI_LABELS[item.priority]}`);
    if (item.timeSlot) meta.push(SLOT_LABELS[item.timeSlot]);
    if (item.dueTime) meta.push(item.dueTime);
    if (item.tags && item.tags.length) meta.push(item.tags.map((t) => `#${t}`).join(' '));
    const head = `- [${item.done ? 'x' : ' '}] ${item.text}${meta.length ? ` (${meta.join(' · ')})` : ''}`;
    const lines = [head];
    if (item.subtasks && item.subtasks.length) {
      item.subtasks.forEach((s) => lines.push(`  - [${s.done ? 'x' : ' '}] ${s.text}`));
    }
    if (item.note && item.note.trim()) {
      item.note.trim().split('\n').forEach((l) => lines.push(`  > ${l}`));
    }
    if (item.link) lines.push(`  - 参考：${safeHref(item.link)}`);
    return lines.join('\n');
  }

  async function copyMarkdown(text, toastMsg) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (err) {}
      document.body.removeChild(ta);
    }
    showToast(toastMsg || '已复制到剪贴板');
  }

  /* Render Left Mini Calendar & Recorded Days List */
  function renderCalendarAndDays() {
    const t0 = todayStamp(0);
    const activeDay = currentSingleDay();

    /* Count tasks per day */
    const dayStats = new Map(); // stamp -> { open, done }
    items.forEach((it) => {
      if (!it.day) return;
      const cur = dayStats.get(it.day) || { open: 0, done: 0 };
      if (it.done) cur.done += 1;
      else cur.open += 1;
      dayStats.set(it.day, cur);
    });
    Object.keys(dayNotes).forEach((d) => {
      if (String(dayNotes[d] || '').trim() && !dayStats.has(d)) {
        dayStats.set(d, { open: 0, done: 0 });
      }
    });

    /* Mini Monthly Calendar (Monday-first) */
    if (calTitleEl) calTitleEl.textContent = `${calYear}年 ${calMonth + 1}月`;
    if (calGridEl) {
      const firstOfMonth = new Date(calYear, calMonth, 1);
      const startDow = (firstOfMonth.getDay() + 6) % 7; // Mon=0 .. Sun=6
      const startDate = new Date(calYear, calMonth, 1 - startDow);
      const cells = [];
      for (let i = 0; i < 42; i++) {
        const d = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + i);
        const st = stampFromDate(d);
        const inMonth = d.getMonth() === calMonth;
        const stat = dayStats.get(st);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className =
          'td-cal-cell' +
          (inMonth ? '' : ' is-out') +
          (st === t0 ? ' is-today' : '') +
          (st === activeDay ? ' is-selected' : '') +
          (stat && stat.open === 0 && stat.done > 0 ? ' is-all-done' : '');
        btn.textContent = String(d.getDate());
        btn.setAttribute('aria-label', `${st}${stat ? `（待完成 ${stat.open}，已完成 ${stat.done}）` : ''}`);
        if (stat && (stat.open > 0 || stat.done > 0)) {
          const dot = document.createElement('span');
          dot.className = 'td-cal-dot';
          btn.appendChild(dot);
        }
        btn.addEventListener('click', () => selectDate(st));
        cells.push(btn);
      }
      calGridEl.replaceChildren(...cells);
    }

    /* Recorded Days Log (Newest Date at the Top!) */
    const recordedDays = [...dayStats.keys()].sort((a, b) => b.localeCompare(a));
    if (daysTotalEl) daysTotalEl.textContent = `${recordedDays.length} 天`;
    if (daysListEl) {
      if (!recordedDays.length) {
        const p = document.createElement('p');
        p.className = 'td-days-empty';
        p.textContent = '写下第一条待办后，每天的记录会自动按日期沉淀在这里。';
        daysListEl.replaceChildren(p);
      } else {
        const rows = recordedDays.map((st) => {
          const stat = dayStats.get(st);
          const total = stat.open + stat.done;
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'td-day-log-btn' + (st === activeDay ? ' is-on' : '');
          const main = document.createElement('span');
          main.className = 'td-day-log-main';
          const lbl = shortDayLabel(st);
          const md = st.slice(5).replace('-', '/');
          main.innerHTML = `<strong>${lbl === '今天' || lbl === '明天' || lbl === '昨天' ? `${lbl} · ${md}` : md}</strong><small>${weekdayOf(st)}</small>`;
          const statEl = document.createElement('span');
          const cleared = total > 0 && stat.open === 0;
          statEl.className = 'td-day-log-stat' + (cleared ? ' is-cleared' : '');
          statEl.textContent = total === 0 ? '有小结' : cleared ? `✓ ${stat.done}` : `${stat.done}/${total}`;
          b.append(main, statEl);
          b.addEventListener('click', () => selectDate(st));
          return b;
        });
        daysListEl.replaceChildren(...rows);
      }
    }
  }

  function selectDate(stamp) {
    const t0 = todayStamp(0);
    const t1 = todayStamp(1);
    selectedDay = stamp;
    if (stamp === t0) view = 'today';
    else if (stamp === t1) view = 'tomorrow';
    else view = 'day';
    const dt = parseStamp(stamp);
    calYear = dt.getFullYear();
    calMonth = dt.getMonth();
    filterMode = 'all';
    syncComposerDayToView(true);
    render();
  }

  /* Render Nav Badges */
  function renderNavBadges() {
    const t0 = todayStamp(0);
    const t1 = todayStamp(1);
    const t6 = todayStamp(6);
    const openAll = items.filter((i) => !i.done);
    const setCnt = (id, n) => {
      const el = $(id);
      if (el) el.textContent = String(n);
    };
    setCnt('td-cnt-today', openAll.filter((i) => i.day === t0).length);
    setCnt('td-cnt-tomorrow', openAll.filter((i) => i.day === t1).length);
    setCnt('td-cnt-week', openAll.filter((i) => i.day && i.day >= t0 && i.day <= t6).length);
    setCnt('td-cnt-all', openAll.length);
    setCnt('td-cnt-inbox', openAll.filter((i) => !i.day).length);

    root.querySelectorAll('[data-td-view]').forEach((btn) => {
      const v = btn.getAttribute('data-td-view');
      const on = v === view;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  /* Render Dynamic Filter Pills */
  function renderFilters(viewItems) {
    if (!filtersEl) return;
    const usedTags = [...new Set(viewItems.flatMap((i) => i.tags || []))];
    const defs = [
      ['all', '全部'],
      ['high', '高优先'],
      ...usedTags.map((t) => [`tag:${t}`, `# ${t}`]),
    ];
    if (!defs.some(([k]) => k === filterMode)) filterMode = 'all';
    const nodes = defs.map(([key, label]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'td-filter-pill' + (filterMode === key ? ' is-on' : '');
      b.textContent = label;
      b.addEventListener('click', () => {
        filterMode = key;
        render();
      });
      return b;
    });
    filtersEl.replaceChildren(...nodes);
  }

  /* Master Render */
  function render() {
    const token = ++renderToken;
    const t0 = todayStamp(0);
    const singleDay = currentSingleDay();

    renderNavBadges();
    renderCalendarAndDays();
    paintComposerControls();

    /* Stage Header */
    if (singleDay) {
      if (stageTitleEl) stageTitleEl.textContent = calendarDayTitle(singleDay);
      const rel = shortDayLabel(singleDay);
      const badgeTxt =
        rel === '今天' || rel === '明天' || rel === '昨天'
          ? `${rel} · ${weekdayOf(singleDay)}`
          : weekdayOf(singleDay);
      if (stageBadgeEl) stageBadgeEl.textContent = badgeTxt;
      if (dayStepperEl) dayStepperEl.hidden = false;
    } else if (view === 'week') {
      if (stageTitleEl) stageTitleEl.textContent = '近 7 天日程';
      if (stageBadgeEl) stageBadgeEl.textContent = `${t0.slice(5)} ~ ${todayStamp(6).slice(5)}`;
      if (dayStepperEl) dayStepperEl.hidden = true;
    } else if (view === 'inbox') {
      if (stageTitleEl) stageTitleEl.textContent = '未排期待办';
      if (stageBadgeEl) stageBadgeEl.textContent = '收集箱';
      if (dayStepperEl) dayStepperEl.hidden = true;
    } else {
      if (stageTitleEl) stageTitleEl.textContent = '全部日期记录';
      if (stageBadgeEl) stageBadgeEl.textContent = '按最新日期置顶';
      if (dayStepperEl) dayStepperEl.hidden = true;
    }

    /* Overdue Banner (only in Today view) */
    const overdueItems = items.filter((i) => !i.done && i.day && i.day < t0);
    if (overdueBar && overdueMsgEl) {
      const showOverdue = view === 'today' && overdueItems.length > 0;
      overdueBar.hidden = !showOverdue;
      if (showOverdue) {
        overdueMsgEl.textContent = `此前日期还有 ${overdueItems.length} 条未完成待办`;
      }
    }

    /* Filter Items for View */
    const inScope = items.filter(inCurrentView);
    renderFilters(inScope);

    const openScope = sortItems(inScope.filter((i) => !i.done && matchesFilter(i) && matchesSearch(i)));
    const doneScope = sortItems(inScope.filter((i) => i.done && matchesFilter(i) && matchesSearch(i)));

    /* Progress Stats */
    const totalScope = inScope.length;
    const totalDone = inScope.filter((i) => i.done).length;
    const totalOpen = totalScope - totalDone;
    const highOpen = inScope.filter((i) => !i.done && i.priority === 3).length;
    const pct = totalScope > 0 ? Math.round((totalDone / totalScope) * 100) : 0;

    if (progressPctEl) progressPctEl.textContent = `${pct}%`;
    if (progressFillEl) progressFillEl.style.width = `${pct}%`;
    if (stageStatsEl) {
      if (query) {
        stageStatsEl.textContent = `搜索命中 ${openScope.length + doneScope.length} 条`;
      } else if (!totalScope) {
        stageStatsEl.textContent = singleDay ? '这一天还没有安排，直接在上方输入框写下第一件事' : '当前视图暂无记录';
      } else {
        stageStatsEl.textContent =
          `待完成 ${totalOpen} · 已完成 ${totalDone}` +
          (highOpen ? ` · 高优 ${highOpen}` : '');
      }
    }

    /* Render Open List (Flat for single-day/inbox, Date-Grouped for week/all) */
    if (openContainer) {
      const overdueOpen =
        view === 'today'
          ? sortItems(overdueItems.filter((i) => matchesFilter(i) && matchesSearch(i)))
          : [];
      const inboxOpenCount = items.filter((i) => !i.done && !i.day).length;

      if (!openScope.length && !overdueOpen.length) {
        const empty = document.createElement('div');
        empty.className = 'td-empty-state';
        if (query || filterMode !== 'all') {
          empty.innerHTML = '<strong>没有匹配的待办</strong><p>试试清空搜索词或切回「全部」筛选。</p>';
        } else if (totalDone > 0) {
          empty.innerHTML = '<strong>这一天的待办已全部清完</strong><p>有新想法时，直接在上方输入框回车就能置顶添加。</p>';
        } else {
          empty.innerHTML = `<strong>${singleDay ? `${shortDayLabel(singleDay)}还空着` : '还没有待办记录'}</strong><p>在最上面的输入框写下第一件要做的事，回车立即出现在最顶部。</p>`;
          if (view === 'today' && inboxOpenCount > 0) {
            const ops = document.createElement('div');
            ops.className = 'td-empty-actions';
            const syncBtn = document.createElement('button');
            syncBtn.type = 'button';
            syncBtn.className = 'td-overdue-btn is-primary';
            syncBtn.textContent = `把未排期的 ${inboxOpenCount} 条待办同步到今天`;
            syncBtn.addEventListener('click', () => {
              let moved = 0;
              items.forEach((it) => {
                if (!it.done && !it.day) {
                  it.day = t0;
                  moved += 1;
                }
              });
              if (moved) {
                saveAll();
                render();
                showToast(`已将 ${moved} 条未排期待办同步到今天`);
              }
            });
            const goBtn = document.createElement('button');
            goBtn.type = 'button';
            goBtn.className = 'td-overdue-btn';
            goBtn.textContent = '去未排期查看';
            goBtn.addEventListener('click', () => {
              view = 'inbox';
              syncComposerDayToView(true);
              render();
            });
            ops.append(syncBtn, goBtn);
            empty.appendChild(ops);
          }
        }
        openContainer.replaceChildren(empty);
      } else if (view === 'week' || view === 'all') {
        const groupMap = new Map();
        openScope.forEach((it) => {
          const key = it.day || '__inbox__';
          if (!groupMap.has(key)) groupMap.set(key, []);
          groupMap.get(key).push(it);
        });
        const keys = [...groupMap.keys()].sort((a, b) => {
          if (a === '__inbox__') return 1;
          if (b === '__inbox__') return -1;
          // In 'week' (upcoming planning), Today -> Tomorrow -> upcoming;
          // In 'all' (daily journal timeline), NEWEST date at the TOP!
          return view === 'week' ? a.localeCompare(b) : b.localeCompare(a);
        });
        const frag = document.createDocumentFragment();
        keys.forEach((k) => {
          const list = groupMap.get(k);
          const sec = document.createElement('section');
          sec.className = 'td-day-group';
          const head = document.createElement('div');
          head.className = 'td-day-group-head';
          const title = document.createElement('span');
          title.className = 'td-day-group-title' + (k === t0 ? ' is-today' : '');
          if (k === '__inbox__') {
            title.innerHTML = `未排期 <small>${list.length} 项</small>`;
          } else {
            const rel = shortDayLabel(k);
            const full = calendarDayTitle(k);
            const label = rel === '今天' || rel === '明天' || rel === '昨天' ? `${rel} · ${full}` : full;
            title.innerHTML = `${label} <small>${weekdayOf(k)} · ${list.length} 项</small>`;
          }
          const addHere = document.createElement('button');
          addHere.type = 'button';
          addHere.className = 'td-day-group-add';
          addHere.textContent = '+ 记到这天';
          addHere.addEventListener('click', () => {
            compDay = k === '__inbox__' ? '' : k;
            compDayManual = true;
            paintComposerControls();
            if (compInput) {
              compInput.focus();
              compInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          });
          head.append(title, addHere);
          const ul = document.createElement('ul');
          ul.className = 'td-list';
          list.forEach((it, idx) => ul.appendChild(buildTaskRow(it, idx, list, false)));
          sec.append(head, ul);
          frag.appendChild(sec);
        });
        openContainer.replaceChildren(frag);
      } else {
        const frag = document.createDocumentFragment();
        if (openScope.length) {
          const ul = document.createElement('ul');
          ul.className = 'td-list';
          openScope.forEach((it, idx) => ul.appendChild(buildTaskRow(it, idx, openScope, false)));
          frag.appendChild(ul);
        }
        if (overdueOpen.length) {
          const carrySec = document.createElement('section');
          carrySec.className = 'td-day-group is-carryover';
          const head = document.createElement('div');
          head.className = 'td-day-group-head';
          const title = document.createElement('span');
          title.className = 'td-day-group-title';
          title.innerHTML = `此前日期遗留未完成 <small>${overdueOpen.length} 项 · 可直接处理或顺延到今天</small>`;
          const moveAll = document.createElement('button');
          moveAll.type = 'button';
          moveAll.className = 'td-day-group-add';
          moveAll.textContent = '全部移到今天 →';
          moveAll.addEventListener('click', () => {
            if (rolloverBtn) rolloverBtn.click();
          });
          head.append(title, moveAll);
          const ul = document.createElement('ul');
          ul.className = 'td-list';
          overdueOpen.forEach((it, idx) => ul.appendChild(buildTaskRow(it, idx, overdueOpen, true)));
          carrySec.append(head, ul);
          frag.appendChild(carrySec);
        }
        openContainer.replaceChildren(frag);
      }
    }

    /* Completed Drawer */
    if (doneWrap && doneToggle && doneLabel && donePanel && doneListEl) {
      doneWrap.hidden = doneScope.length === 0;
      doneLabel.textContent = `已完成 ${doneScope.length}`;
      const showDone = (doneOpen || Boolean(query)) && doneScope.length > 0;
      doneToggle.setAttribute('aria-expanded', showDone ? 'true' : 'false');
      donePanel.hidden = !showDone;
      doneListEl.replaceChildren(...doneScope.map((it, idx) => buildTaskRow(it, idx, doneScope, view === 'all' || view === 'week')));
    }

    /* Hydrate IndexedDB Screenshots */
    const missing = items.flatMap((i) => i.images || []).filter((id) => !urls.has(id));
    if (missing.length) {
      idbGet(missing)
        .then((found) => {
          if (token !== renderToken) return;
          found.forEach(([id, blob]) => {
            if (!urls.has(id)) urls.set(id, URL.createObjectURL(blob));
          });
          root.querySelectorAll('img[data-shot]').forEach((img) => {
            const id = img.getAttribute('data-shot');
            if (id && urls.has(id) && !img.getAttribute('src')) img.src = urls.get(id);
          });
        })
        .catch(() => {});
    }

    if (justAddedId) {
      const clearId = justAddedId;
      setTimeout(() => {
        if (justAddedId === clearId) justAddedId = '';
      }, 450);
    }
  }

  /* ==================== Event Bindings ==================== */

  /* Left Navigation Smart Views */
  root.querySelectorAll('[data-td-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-td-view') || 'today';
      view = next;
      if (next === 'today') selectedDay = todayStamp(0);
      else if (next === 'tomorrow') selectedDay = todayStamp(1);
      if (next === 'today' || next === 'tomorrow') {
        const dt = parseStamp(selectedDay);
        calYear = dt.getFullYear();
        calMonth = dt.getMonth();
      }
      filterMode = 'all';
      syncComposerDayToView(true);
      render();
    });
  });

  /* Calendar Month Navigation */
  if (calPrevBtn) {
    calPrevBtn.addEventListener('click', () => {
      calMonth -= 1;
      if (calMonth < 0) { calMonth = 11; calYear -= 1; }
      renderCalendarAndDays();
    });
  }
  if (calNextBtn) {
    calNextBtn.addEventListener('click', () => {
      calMonth += 1;
      if (calMonth > 11) { calMonth = 0; calYear += 1; }
      renderCalendarAndDays();
    });
  }
  if (calTodayBtn) {
    calTodayBtn.addEventListener('click', () => selectDate(todayStamp(0)));
  }

  /* Single-Day Stepper (Prev / Next Day) */
  if (prevDayBtn) {
    prevDayBtn.addEventListener('click', () => {
      const base = currentSingleDay() || todayStamp(0);
      selectDate(shiftStamp(base, -1));
    });
  }
  if (nextDayBtn) {
    nextDayBtn.addEventListener('click', () => {
      const base = currentSingleDay() || todayStamp(0);
      selectDate(shiftStamp(base, 1));
    });
  }

  /* Overdue Rollover */
  if (rolloverBtn) {
    rolloverBtn.addEventListener('click', () => {
      const t0 = todayStamp(0);
      let count = 0;
      items.forEach((it) => {
        if (!it.done && it.day && it.day < t0) {
          it.day = t0;
          count += 1;
        }
      });
      if (count) {
        saveAll();
        render();
        showToast(`已将 ${count} 条未完成待办顺延到今天`);
      }
    });
  }
  if (overdueViewBtn) {
    overdueViewBtn.addEventListener('click', () => {
      view = 'all';
      filterMode = 'all';
      render();
    });
  }

  /* Composer Controls */
  if (compDayInput) {
    compDayInput.addEventListener('change', () => {
      compDay = compDayInput.value || '';
      compDayManual = true;
      paintComposerControls();
    });
  }
  if (compNoDateBtn) {
    compNoDateBtn.addEventListener('click', () => {
      compDay = compDay ? '' : (currentSingleDay() || todayStamp(0));
      compDayManual = true;
      paintComposerControls();
    });
  }
  root.querySelectorAll('[data-comp-pri]').forEach((btn) => {
    btn.addEventListener('click', () => {
      compPriority = Number(btn.getAttribute('data-comp-pri')) || 0;
      paintComposerControls();
    });
  });
  root.querySelectorAll('[data-comp-tag]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tag = btn.getAttribute('data-comp-tag');
      if (!tag) return;
      if (compTags.has(tag)) compTags.delete(tag);
      else compTags.add(tag);
      paintComposerControls();
    });
  });
  if (compMoreBtn && compExtraEl) {
    compMoreBtn.addEventListener('click', () => {
      compExtraOpen = !compExtraOpen;
      compExtraEl.hidden = !compExtraOpen;
      compMoreBtn.classList.toggle('is-on', compExtraOpen);
      compMoreBtn.setAttribute('aria-expanded', compExtraOpen ? 'true' : 'false');
      if (compExtraOpen && compNoteInput) compNoteInput.focus();
    });
  }
  if (compNoteInput) {
    compNoteInput.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        composerForm?.requestSubmit();
      }
    });
  }

  /* Submit New Task -> ALWAYS INSERT AT THE VERY TOP! */
  if (composerForm) {
    composerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = (compInput ? compInput.value : '').trim();
      if (!text) {
        if (compInput) compInput.focus();
        return;
      }
      const rawSubs = (compSubtasksInput ? compSubtasksInput.value : '').trim();
      const subtasks = rawSubs
        ? rawSubs
            .split(/[;；\n]+/)
            .map((s) => s.trim())
            .filter(Boolean)
            .slice(0, 20)
            .map((s) => ({ id: newId('sub'), text: s.slice(0, 160), done: false }))
        : [];
      const created = {
        id: newId('td'),
        text: text.slice(0, 200),
        done: false,
        day: compDay || '',
        timeSlot: compSlotSelect ? compSlotSelect.value : '',
        dueTime: '',
        priority: compPriority,
        tags: [...compTags],
        note: compNoteInput ? compNoteInput.value.trim().slice(0, 6000) : '',
        subtasks,
        link: compLinkInput ? compLinkInput.value.trim().slice(0, 500) : '',
        images: [],
        createdAt: new Date().toISOString(),
        completedAt: '',
      };

      /* Always prepend to index 0 so newest item appears at the VERY TOP */
      items.unshift(created);
      justAddedId = created.id;

      /* If user picked a different date in composer than current single-day view, switch cleanly to that day so they immediately see it at top! */
      const activeDay = currentSingleDay();
      if (activeDay && created.day !== activeDay) {
        if (created.day) {
          selectedDay = created.day;
          view = created.day === todayStamp(0) ? 'today' : created.day === todayStamp(1) ? 'tomorrow' : 'day';
          const dt = parseStamp(created.day);
          calYear = dt.getFullYear();
          calMonth = dt.getMonth();
        } else {
          view = 'inbox';
        }
      } else if (view === 'inbox' && created.day) {
        selectedDay = created.day;
        view = created.day === todayStamp(0) ? 'today' : created.day === todayStamp(1) ? 'tomorrow' : 'day';
      }

      /* Reset composer fields (keep current view date ready for next task!) */
      if (compInput) compInput.value = '';
      if (compNoteInput) compNoteInput.value = '';
      if (compSubtasksInput) compSubtasksInput.value = '';
      if (compLinkInput) compLinkInput.value = '';
      if (compSlotSelect) compSlotSelect.value = '';
      compPriority = 0;
      compTags.clear();
      compDayManual = false;
      if (compExtraOpen) {
        compExtraOpen = false;
        if (compExtraEl) compExtraEl.hidden = true;
        if (compMoreBtn) {
          compMoreBtn.classList.remove('is-on');
          compMoreBtn.setAttribute('aria-expanded', 'false');
        }
      }
      syncComposerDayToView(true);
      saveAll();
      render();
      if (compInput) compInput.focus();
    });
  }

  /* Search & Sort */
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      query = searchInput.value.trim().toLowerCase();
      render();
    });
  }
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      sortMode = sortSelect.value || 'newest';
      render();
    });
  }

  /* Completed Drawer Toggle & Clear */
  if (doneToggle) {
    doneToggle.addEventListener('click', () => {
      doneOpen = !doneOpen;
      render();
    });
  }
  if (clearDoneBtn) {
    clearDoneBtn.addEventListener('click', () => {
      const toRemove = items.filter((i) => i.done && inCurrentView(i));
      if (!toRemove.length) return;
      const goneIds = new Set(toRemove.map((i) => i.id));
      const goneImages = toRemove.flatMap((i) => i.images || []);
      items = items.filter((i) => !goneIds.has(i.id));
      doneOpen = false;
      saveAll();
      render();
      forgetImages(goneImages);
      showToast(`已清理 ${toRemove.length} 条已完成待办`);
    });
  }

  /* Image File Picker & Paste Screenshot Support */
  if (imageFileInput) {
    imageFileInput.addEventListener('change', () => {
      const item = items.find((i) => i.id === fileTargetId);
      const files = [...(imageFileInput.files || [])];
      imageFileInput.value = '';
      if (item && files.length) addImagesToItem(item, files);
    });
  }
  root.addEventListener('paste', (e) => {
    const files = [...(e.clipboardData ? e.clipboardData.files : [])].filter((f) => f.type && f.type.startsWith('image/'));
    if (!files.length) return;
    e.preventDefault();
    const expanded = items.find((i) => i.id === expandedId);
    if (expanded) {
      addImagesToItem(expanded, files);
      return;
    }
    const created = {
      id: newId('td'),
      text: (compInput && compInput.value.trim()) || '截图备忘',
      done: false,
      day: compDay || '',
      timeSlot: '',
      dueTime: '',
      priority: compPriority,
      tags: [...compTags],
      note: '',
      subtasks: [],
      link: '',
      images: [],
      createdAt: new Date().toISOString(),
      completedAt: '',
    };
    items.unshift(created);
    if (compInput) compInput.value = '';
    expandedId = created.id;
    justAddedId = created.id;
    addImagesToItem(created, files);
  });

  /* Undo Delete */
  if (undoBtn) {
    undoBtn.addEventListener('click', () => {
      if (!undoRecord) return;
      clearTimeout(undoTimer);
      const { item, index } = undoRecord;
      undoRecord = null;
      if (undoBar) undoBar.hidden = true;
      const insertAt = Math.max(0, Math.min(index, items.length));
      items.splice(insertAt, 0, item);
      saveAll();
      render();
      showToast('已恢复删除的待办');
    });
  }

  /* Copy Markdown Checklist */
  if (copyMdBtn) {
    copyMdBtn.addEventListener('click', () => {
      const scoped = sortItems(items.filter(inCurrentView));
      const open = scoped.filter((i) => !i.done);
      const done = scoped.filter((i) => i.done);
      const day = currentSingleDay();
      const lines = [`# ${stageTitleEl ? stageTitleEl.textContent : '每日待办'}${day ? ` (${day} ${weekdayOf(day)})` : ''}`];
      if (day && dayNotes[day]) lines.push('', `> 当日焦点：${dayNotes[day]}`);
      if (open.length) {
        lines.push('', '## 待完成');
        open.forEach((it) => lines.push(buildItemMarkdown(it)));
      }
      if (done.length) {
        lines.push('', '## 已完成');
        done.forEach((it) => lines.push(buildItemMarkdown(it)));
      }
      if (!open.length && !done.length) {
        showToast('当前视图还没有可复制的待办');
        return;
      }
      copyMarkdown(lines.join('\n'), '已复制当前清单（Markdown）');
    });
  }

  /* Export & Import JSON Backup */
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const payload = {
        version: 2,
        exportedAt: new Date().toISOString(),
        items,
        dayNotes,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `orbit-todos-${todayStamp(0)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('已导出全部待办与每日小结备份');
    });
  }
  if (importBtn && importFileInput) {
    importBtn.addEventListener('click', () => importFileInput.click());
    importFileInput.addEventListener('change', async () => {
      const file = importFileInput.files && importFileInput.files[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        const incomingRaw = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.items) ? parsed.items : null);
        if (!incomingRaw) throw new Error('bad');
        const existingIds = new Set(items.map((i) => i.id));
        const normalized = incomingRaw.map((r, i) => normalizeItem(r, i)).filter(Boolean);
        let added = 0;
        normalized.forEach((it) => {
          if (!existingIds.has(it.id)) {
            items.push(it);
            existingIds.add(it.id);
            added += 1;
          }
        });
        if (parsed && parsed.dayNotes && typeof parsed.dayNotes === 'object') {
          dayNotes = { ...parsed.dayNotes, ...dayNotes };
        }
        saveAll();
        render();
        showToast(`已导入恢复 ${added} 条待办`);
      } catch (err) {
        showToast('备份文件格式无法识别');
      }
      importFileInput.value = '';
    });
  }

  syncComposerDayToView(true);
  render();
  if (legacySyncedCount > 0) {
    showToast(`已自动同步此前 ${legacySyncedCount} 条旧版待办到日期视图`);
  }
})();

document.querySelectorAll('[data-jargon-translator]').forEach((card) => {
    const badEl = card.querySelector('[data-jt-bad]');
    const badNoteEl = card.querySelector('[data-jt-bad-note]');
    const goodEl = card.querySelector('[data-jt-good]');
    const goodNoteEl = card.querySelector('[data-jt-good-note]');
    card.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-jt-idx]');
      if (!tab) return;
      const idx = Number(tab.getAttribute('data-jt-idx')) || 0;
      const item = JT_SCENARIOS[idx] || JT_SCENARIOS[0];
      card.querySelectorAll('[data-jt-idx]').forEach((b) => b.classList.toggle('is-active', b === tab));
      if (badEl) badEl.textContent = item.bad;
      if (badNoteEl) badNoteEl.textContent = item.badNote;
      if (goodEl) goodEl.textContent = item.good;
      if (goodNoteEl) goodNoteEl.textContent = item.goodNote;
    });
  });
})();

/* =============================================================================
   V16 · READER FULL-RESOLUTION FIGURE LIGHTBOX (CLICK TO ZOOM + DETAIL TOGGLE)
   ============================================================================= */
(function () {
  const lbEl = document.getElementById('img-lightbox');
  const lbStage = document.getElementById('ilb-stage');
  const lbImg = document.getElementById('ilb-img');
  const lbCap = document.getElementById('ilb-caption');
  const lbCount = document.getElementById('ilb-counter');
  const lbOrig = document.getElementById('ilb-open-orig');
  const lbPrev = document.getElementById('ilb-prev');
  const lbNext = document.getElementById('ilb-next');
  if (!lbEl || !lbImg) return;

  let lbItems = [];
  let lbIdx = 0;
  let detailZoom = false;

  function setDetailZoom(on) {
    detailZoom = Boolean(on);
    lbEl.classList.toggle('is-detail-zoom', detailZoom);
    if (lbStage) {
      lbStage.scrollTop = 0;
      lbStage.scrollLeft = 0;
    }
  }

  function collectZoomImages() {
    const scope = document.getElementById('reader-sheet') || document;
    return Array.from(scope.querySelectorAll('img.doc-cover, .chapter-prose img, img[data-zoom-img]')).filter((img) => {
      if (img.closest('[hidden]')) return false;
      return Boolean(img.getAttribute('src'));
    });
  }

  function showLbAt(index) {
    if (!lbItems.length) return;
    setDetailZoom(false);
    lbIdx = (index + lbItems.length) % lbItems.length;
    const target = lbItems[lbIdx];
    const src = target.getAttribute('src');
    const fig = target.closest('figure');
    const capEl = fig ? fig.querySelector('figcaption') : null;
    const capText = (capEl && capEl.textContent ? capEl.textContent.trim() : '') || target.getAttribute('alt') || '原图高清预览（再次点击大图可切换 1:1 细节放大）';
    lbImg.src = src;
    lbImg.alt = capText;
    if (lbCap) lbCap.textContent = capText;
    if (lbCount) lbCount.textContent = `${lbIdx + 1} / ${lbItems.length}`;
    if (lbOrig) lbOrig.href = src;
    if (lbPrev) lbPrev.hidden = lbItems.length <= 1;
    if (lbNext) lbNext.hidden = lbItems.length <= 1;
    lbEl.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLb() {
    if (lbEl.hidden) return;
    setDetailZoom(false);
    lbEl.hidden = true;
    lbImg.removeAttribute('src');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    if (!lbEl.hidden && lbEl.contains(e.target)) {
      if (e.target === lbImg) {
        e.preventDefault();
        setDetailZoom(!detailZoom);
        return;
      }
      if (e.target.closest('#ilb-open-orig')) {
        return;
      }
      if (e.target.closest('#ilb-prev')) {
        e.preventDefault();
        showLbAt(lbIdx - 1);
        return;
      }
      if (e.target.closest('#ilb-next')) {
        e.preventDefault();
        showLbAt(lbIdx + 1);
        return;
      }
      if (e.target === lbEl || e.target === lbStage || e.target.closest('#ilb-close')) {
        e.preventDefault();
        closeLb();
        return;
      }
      return;
    }

    const frame = e.target.closest('.doc-fig-frame');
    const coverFrame = e.target.closest('.doc-cover-frame');
    const directImg = e.target.closest('#reader-sheet img.doc-cover, #reader-sheet .chapter-prose img, img[data-zoom-img]');
    const clickedImg =
      directImg ||
      (frame && frame.querySelector('img')) ||
      (coverFrame && coverFrame.querySelector('img.doc-cover'));

    if (clickedImg) {
      e.preventDefault();
      lbItems = collectZoomImages();
      const found = lbItems.indexOf(clickedImg);
      if (!lbItems.length) lbItems = [clickedImg];
      showLbAt(found >= 0 ? found : 0);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (lbEl.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeLb();
    } else if (e.key === 'ArrowLeft' && lbItems.length > 1) {
      e.preventDefault();
      showLbAt(lbIdx - 1);
    } else if (e.key === 'ArrowRight' && lbItems.length > 1) {
      e.preventDefault();
      showLbAt(lbIdx + 1);
    }
  });
})();

/* ============================================================================
   PODCAST KNOWLEDGE SYSTEM — /podcasts & /read/<podcast-slug>
   ============================================================================ */
(function () {
  const toastEl = document.getElementById('orbit-toast');
  let podToastTimer = null;
  function podToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    toastEl.style.animation = 'none';
    void toastEl.offsetWidth;
    toastEl.style.animation = '';
    clearTimeout(podToastTimer);
    podToastTimer = setTimeout(() => { toastEl.hidden = true; }, 2300);
  }

  async function podCopy(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (err) {}
      document.body.removeChild(ta);
      return true;
    }
  }

  // 1. Copy golden quote buttons (works on both /podcasts and /read/<slug>)
  document.addEventListener('click', async (e) => {
    const quoteBtn = e.target.closest('[data-copy-quote]');
    if (quoteBtn) {
      e.preventDefault();
      const text = quoteBtn.getAttribute('data-copy-quote') || '';
      if (!text) return;
      await podCopy(text);
      const orig = quoteBtn.textContent;
      quoteBtn.textContent = '✓ 已复制';
      quoteBtn.classList.add('is-done');
      podToast('✦ 已复制原声金句');
      setTimeout(() => {
        quoteBtn.textContent = orig;
        quoteBtn.classList.remove('is-done');
      }, 1450);
      return;
    }

    const qPromptBtn = e.target.closest('[data-copy-queue-prompt]');
    if (qPromptBtn) {
      e.preventDefault();
      const text = qPromptBtn.getAttribute('data-copy-queue-prompt') || '';
      if (!text) return;
      await podCopy(text);
      const lbl = qPromptBtn.querySelector('.btn-label');
      if (lbl) {
        const orig = lbl.textContent;
        qPromptBtn.classList.add('is-done');
        lbl.textContent = '已复制指令';
        setTimeout(() => {
          qPromptBtn.classList.remove('is-done');
          lbl.textContent = orig;
        }, 1500);
      }
      podToast('✦ 已复制四层播客总结指令，直接发给 AI 即可');
    }
  });

  // 2. Interactive Podcast Action Checklist (persisted in localStorage per slug)
  const ACT_KEY = 'orbit-pod-actions-v1';
  const actionBoxes = document.querySelectorAll('.pod-actions-box');
  if (actionBoxes.length) {
    let savedActs = {};
    try { savedActs = JSON.parse(localStorage.getItem(ACT_KEY) || '{}'); } catch (e) {}
    actionBoxes.forEach((box) => {
      const checks = [...box.querySelectorAll('.pac-check[data-pod-action]')];
      const stat = box.querySelector('[data-pod-actions-stat]');
      const syncStat = () => {
        const done = checks.filter((c) => c.checked).length;
        if (stat) stat.textContent = `${done} / ${checks.length} 已完成`;
      };
      checks.forEach((chk) => {
        const key = chk.getAttribute('data-pod-action');
        if (savedActs[key]) {
          chk.checked = true;
          chk.closest('.pac-item')?.classList.add('is-checked');
        }
        chk.addEventListener('change', () => {
          chk.closest('.pac-item')?.classList.toggle('is-checked', chk.checked);
          if (chk.checked) savedActs[key] = 1;
          else delete savedActs[key];
          try { localStorage.setItem(ACT_KEY, JSON.stringify(savedActs)); } catch (e) {}
          syncStat();
        });
      });
      syncStat();
    });
  }

  // 3. /podcasts Room — Search, Tag Filter, Golden Quotes Wall Toggle & Listening Queue
  const podRoom = document.getElementById('pod-room');
  if (!podRoom) return;

  const podSearch = document.getElementById('pod-search');
  const podTags = document.getElementById('pod-tags');
  const podCards = [...document.querySelectorAll('[data-pod-card]')];
  const podEmpty = document.getElementById('pod-empty');
  let activePodTag = new URL(window.location.href).searchParams.get('tag') || 'all';
  if (activePodTag !== 'all' && !podRoom.querySelector(`[data-pod-tag="${CSS.escape(activePodTag)}"]`)) {
    activePodTag = 'all';
  }

  function applyPodFilter() {
    const q = (podSearch?.value || '').trim().toLowerCase();
    let visible = 0;
    podCards.forEach((card) => {
      const tags = (card.getAttribute('data-tags') || '').split(',').filter(Boolean);
      const blob = (card.getAttribute('data-search') || '').toLowerCase();
      const okTag = activePodTag === 'all' || tags.includes(activePodTag);
      const okQ = !q || blob.includes(q);
      const show = okTag && okQ;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (podEmpty) podEmpty.hidden = visible > 0;
    podRoom.querySelectorAll('[data-pod-tag]').forEach((tab) => {
      const on = tab.getAttribute('data-pod-tag') === activePodTag;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  function selectPodTag(tag) {
    activePodTag = tag || 'all';
    const url = new URL(window.location.href);
    if (activePodTag === 'all') url.searchParams.delete('tag');
    else url.searchParams.set('tag', activePodTag);
    history.replaceState(null, '', url);
    applyPodFilter();
  }

  if (podSearch) podSearch.addEventListener('input', applyPodFilter);
  if (podTags) {
    podTags.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-pod-tag]');
      if (!tab) return;
      selectPodTag(tab.getAttribute('data-pod-tag'));
    });
  }
  podRoom.addEventListener('click', (e) => {
    const jump = e.target.closest('[data-pod-tag-jump]');
    if (!jump) return;
    selectPodTag(jump.getAttribute('data-pod-tag-jump'));
    document.getElementById('pod-digest-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  applyPodFilter();

  // Golden Quotes Wall Expand/Collapse
  const quotesToggle = document.getElementById('pod-quotes-toggle');
  if (quotesToggle) {
    const extras = [...document.querySelectorAll('#pod-wall-grid .is-extra-quote')];
    const total = document.querySelectorAll('#pod-wall-grid .pod-quote-card').length;
    quotesToggle.addEventListener('click', () => {
      const expanded = quotesToggle.getAttribute('data-expanded') === 'true';
      const next = !expanded;
      extras.forEach((el) => { el.hidden = !next; });
      quotesToggle.setAttribute('data-expanded', String(next));
      quotesToggle.textContent = next ? '收起多余金句 ↑' : `展开全部 ${total} 句原声金句 ↓`;
    });
  }

  // Listening & Digest Queue (localStorage-backed status edits + custom Xiaoyuzhou links)
  const QUEUE_KEY = 'orbit-podcast-queue-v1';
  const queueList = document.getElementById('pod-queue-list');
  const queueAddForm = document.getElementById('pq-add-form');
  const queueTabs = document.getElementById('pq-status-tabs');
  const queueEmpty = document.getElementById('pq-empty');
  const queueResetBtn = document.getElementById('pq-reset-btn');
  const queueHeadingCount = document.getElementById('pod-queue-heading-count');
  const queueTotalStat = document.getElementById('pod-queue-total-stat');

  if (!queueList) return;

  const STATUS_CLS = {
    'to-summarize': 'st-blue',
    'to-listen': 'st-amber',
    listening: 'st-mint',
    'listened-pending': 'st-slate',
    digested: 'st-done',
  };

  function escHtml(str = '') {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildQueuePrompt(item) {
    const lines = [
      '任务：请帮我把这期小宇宙播客整理成 Orbit 阅读系统的「X Articles 风格 · 四层精读文章」。',
      `节目与单集：${item.showName || '小宇宙播客'} · 《${item.title || '待补充标题'}》`,
      `小宇宙链接：${item.url || ''}`,
      [
        '排版与文风要求（统一遵循 X Articles 风格）：',
        '- 短段落、直白表达，大章节间用 `---`（居中 `· · ·`）留白。',
        '- 提到的网站、工具或原声链接一律可点击，核心资源用 `:::link 标题 | https://... | 一句话简介 :::` 卡片呈现。',
        '- 可复用方法或提示词必须抽成 ` ```prompt 标题 ` 一键复制卡片，可替换变量用 `[占位符]` 标出。',
        '',
        '内容四层结构：',
        '1. 第一层（`:::tldr` 三分钟省流卡）：一句话核心结论 + 3 个最反直觉或高价值洞见。',
        '2. 第二层（可视化框架图）：提炼 1 个最适合画成 SVG 结构图的核心模型。',
        '3. 第三层（逐章精要 + `:::timeline` 时间轴地图）：按节目逻辑拆解核心案例、真实数字与关键时间戳。',
        '4. 第四层（`:::quotes` 原声金句卡 + `:::actions` 行动清单 + 可直接复制的 `prompt` 卡片 + `:::link` 原声直达卡）。',
      ].join('\n'),
    ];
    return lines.join('\n\n');
  }

  let queueState = { statuses: {}, custom: [], removed: [] };
  try {
    const raw = JSON.parse(localStorage.getItem(QUEUE_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      queueState = {
        statuses: raw.statuses || {},
        custom: Array.isArray(raw.custom) ? raw.custom : [],
        removed: Array.isArray(raw.removed) ? raw.removed : [],
      };
    }
  } catch (e) {}

  let activeQueueFilter = 'all';

  function hasQueueMods() {
    return (
      Object.keys(queueState.statuses).length > 0 ||
      queueState.custom.length > 0 ||
      queueState.removed.length > 0
    );
  }

  function saveQueueState() {
    if (!hasQueueMods()) localStorage.removeItem(QUEUE_KEY);
    else localStorage.setItem(QUEUE_KEY, JSON.stringify(queueState));
    if (queueResetBtn) queueResetBtn.hidden = !hasQueueMods();
  }

  function applySelectTone(sel, status) {
    Object.values(STATUS_CLS).forEach((c) => sel.classList.remove(c));
    sel.classList.add(STATUS_CLS[status] || 'st-slate');
  }

  function createCustomCardEl(item) {
    const article = document.createElement('article');
    article.className = 'pq-card is-custom';
    article.dataset.pqId = item.id;
    article.dataset.pqStatus = item.status || 'to-summarize';
    const cls = STATUS_CLS[item.status] || 'st-blue';
    const promptText = buildQueuePrompt(item);
    article.innerHTML = `
      <div class="pq-top">
        <div class="pq-cover-wrap"><span class="pq-cover is-empty" aria-hidden="true">♪</span></div>
        <div class="pq-meta">
          <div class="pq-head-line">
            <span class="pq-show">${escHtml(item.showName || '小宇宙 · 本地新增')}</span>
            <select class="pq-status-select ${cls}" data-pq-select aria-label="切换这期播客的状态">
              <option value="to-summarize"${item.status === 'to-summarize' ? ' selected' : ''}>待总结</option>
              <option value="to-listen"${item.status === 'to-listen' ? ' selected' : ''}>待听</option>
              <option value="listening"${item.status === 'listening' ? ' selected' : ''}>在听</option>
              <option value="listened-pending"${item.status === 'listened-pending' ? ' selected' : ''}>已听待整理</option>
              <option value="digested"${item.status === 'digested' ? ' selected' : ''}>已消化</option>
            </select>
          </div>
          <h3 class="pq-title">${escHtml(item.title)}</h3>
          <p class="pq-note">本地加入清单 · 点下方一键复制 AI 四层精读指令</p>
        </div>
      </div>
      <footer class="pq-foot">
        <div class="pq-tags">
          <span class="post-tag is-quiet" style="--tag:#2563eb">小宇宙</span>
        </div>
        <div class="pq-actions">
          <button type="button" class="ai-copy-btn sm" data-copy-queue-prompt="${escHtml(promptText)}"><span class="btn-label">复制给 AI 总结</span></button>
          ${item.url ? `<a class="pq-ext" href="${escHtml(item.url)}" target="_blank" rel="noopener">去小宇宙听 ↗</a>` : ''}
          <button type="button" class="pq-del-btn" data-pq-remove="${escHtml(item.id)}" title="从清单移除">移除</button>
        </div>
      </footer>`;
    return article;
  }

  function refreshQueueView() {
    const cards = [...queueList.querySelectorAll('.pq-card')];
    const counts = { all: 0, 'to-summarize': 0, 'to-listen': 0, listening: 0, 'listened-pending': 0, digested: 0 };
    let visible = 0;
    cards.forEach((card) => {
      const st = card.dataset.pqStatus || 'to-listen';
      counts.all += 1;
      if (counts[st] !== undefined) counts[st] += 1;
      const show = activeQueueFilter === 'all' || st === activeQueueFilter;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (queueEmpty) queueEmpty.hidden = visible > 0;
    if (queueHeadingCount) queueHeadingCount.textContent = String(counts.all);
    if (queueTotalStat) queueTotalStat.textContent = String(counts.all);
    if (queueTabs) {
      queueTabs.querySelectorAll('[data-pq-count]').forEach((el) => {
        const key = el.getAttribute('data-pq-count');
        el.textContent = String(counts[key] || 0);
      });
      queueTabs.querySelectorAll('[data-pq-filter]').forEach((tab) => {
        const on = tab.getAttribute('data-pq-filter') === activeQueueFilter;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    }
    if (queueResetBtn) queueResetBtn.hidden = !hasQueueMods();
  }

  // Hydrate saved overrides & custom entries
  queueList.querySelectorAll('.pq-card').forEach((card) => {
    const id = card.dataset.pqId;
    if (queueState.removed.includes(id)) {
      card.remove();
      return;
    }
    const override = queueState.statuses[id];
    if (override) {
      card.dataset.pqStatus = override;
      const sel = card.querySelector('[data-pq-select]');
      if (sel) {
        sel.value = override;
        applySelectTone(sel, override);
      }
    }
  });
  [...queueState.custom].reverse().forEach((item) => {
    const el = createCustomCardEl(item);
    queueList.prepend(el);
  });
  refreshQueueView();

  if (queueTabs) {
    queueTabs.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-pq-filter]');
      if (!tab) return;
      activeQueueFilter = tab.getAttribute('data-pq-filter') || 'all';
      refreshQueueView();
    });
  }

  queueList.addEventListener('change', (e) => {
    const sel = e.target.closest('[data-pq-select]');
    if (!sel) return;
    const card = sel.closest('.pq-card');
    if (!card) return;
    const id = card.dataset.pqId;
    const next = sel.value;
    card.dataset.pqStatus = next;
    applySelectTone(sel, next);
    const customMatch = queueState.custom.find((c) => c.id === id);
    if (customMatch) customMatch.status = next;
    else queueState.statuses[id] = next;
    saveQueueState();
    refreshQueueView();
    podToast('✓ 已更新播客状态');
  });

  queueList.addEventListener('click', (e) => {
    const delBtn = e.target.closest('[data-pq-remove]');
    if (!delBtn) return;
    const id = delBtn.getAttribute('data-pq-remove');
    queueState.custom = queueState.custom.filter((c) => c.id !== id);
    delBtn.closest('.pq-card')?.remove();
    saveQueueState();
    refreshQueueView();
    podToast('已从待听清单移除');
  });

  if (queueAddForm) {
    queueAddForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const rawInput = (document.getElementById('pq-add-url')?.value || '').trim();
      const customTitle = (document.getElementById('pq-add-title')?.value || '').trim();
      const status = document.getElementById('pq-add-status')?.value || 'to-summarize';
      if (!rawInput) return;

      const urlMatch = rawInput.match(/https?:\/\/[^\s，。；、》」)]+/);
      const url = urlMatch ? urlMatch[0] : '';
      let inferredTitle = customTitle;
      if (!inferredTitle) {
        const cleaned = rawInput.replace(/https?:\/\/\S+/g, '').replace(/[《》「」【】]/g, ' ').trim();
        inferredTitle = cleaned ? cleaned.slice(0, 56) : (url ? `小宇宙单集 · ${url.split('/').pop().slice(0, 10)}` : rawInput.slice(0, 56));
      }
      const item = {
        id: 'pq-' + Date.now().toString(36),
        title: inferredTitle,
        showName: url.includes('xiaoyuzhoufm.com') ? '小宇宙 · 新增单集' : '播客 · 本地新增',
        url,
        status,
      };
      queueState.custom.unshift(item);
      queueList.prepend(createCustomCardEl(item));
      saveQueueState();
      refreshQueueView();
      queueAddForm.reset();
      podToast('✦ 已加入播客待听 / 待总结清单');
    });
  }

  if (queueResetBtn) {
    queueResetBtn.addEventListener('click', () => {
      localStorage.removeItem(QUEUE_KEY);
      window.location.reload();
    });
  }
})();


/* =============================================================================
   V18 · EDITORIAL HIGHLIGHTS & READING NOTES (划重点 + 想法批注)
   Works 100% offline/static via localStorage + optional local /api/annotations
   ============================================================================= */
(function () {
  const STORE_KEY = 'orbit-reader-annotations-v1';

  function loadAllStore() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch (e) {
      return {};
    }
  }

  function saveAllStore(map) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(map));
    } catch (e) {}
  }

  function entryTotalCount(entry) {
    if (!entry || typeof entry !== 'object') return 0;
    const hls = Array.isArray(entry.highlights) ? entry.highlights.length : 0;
    const hasMemo = entry.articleNote && String(entry.articleNote).trim().length > 0 ? 1 : 0;
    return hls + hasMemo;
  }

  /* 1. Hydrate subtle saved-notes indicator pills on /curated cards */
  const seenCards = document.querySelectorAll('#seen-list .post-card[data-slug]');
  if (seenCards.length) {
    const allNotes = loadAllStore();
    seenCards.forEach((card) => {
      const slug = card.getAttribute('data-slug');
      const count = entryTotalCount(allNotes[slug]);
      if (!count) return;
      const tagsBox = card.querySelector('.post-tags');
      if (!tagsBox || tagsBox.querySelector('.card-note-pill')) return;
      const badge = document.createElement('span');
      badge.className = 'card-note-pill';
      badge.textContent = `✎ ${count} 条标注`;
      badge.title = '这篇里有你保存的划重点或备注';
      tagsBox.prepend(badge);
    });
  }

  /* 2. Reader Page Highlights & Notes Engine */
  const root = document.getElementById('tri-reader-root');
  const proseEl = document.querySelector('#reader-sheet .reader-prose');
  if (!root || !proseEl) return;

  const slug = root.getAttribute('data-article-slug') || '';
  const articleTitle = root.getAttribute('data-article-title') || document.title;
  const articleSource = root.getAttribute('data-article-source') || '';
  if (!slug) return;

  const hlToolbar = document.getElementById('reader-hl-toolbar');
  const notePop = document.getElementById('reader-note-popover');
  const rnpQuote = document.getElementById('rnp-quote');
  const rnpInput = document.getElementById('rnp-input');
  const rnpTime = document.getElementById('rnp-time');
  const rnpDelete = document.getElementById('rnp-delete');
  const rnpCancel = document.getElementById('rnp-cancel');
  const rnpSave = document.getElementById('rnp-save');
  const notesDrawer = document.getElementById('reader-notes-drawer');
  const notesBackdrop = document.getElementById('reader-notes-backdrop');
  const memoInput = document.getElementById('reader-article-memo');
  const memoStatus = document.getElementById('reader-memo-status');
  const hlListEl = document.getElementById('rnd-hl-list');
  const hlEmptyEl = document.getElementById('rnd-hl-empty');
  const hlTotalEl = document.getElementById('rnd-hl-total');
  const inlineNotesSec = document.getElementById('reader-inline-notes');
  const inlineNotesTitle = document.getElementById('rin-summary-title');
  const inlineNotesContent = document.getElementById('rin-content');
  const copyAllBtn = document.getElementById('rnd-copy-all');
  const exportBtn = document.getElementById('rnd-export-json');
  const importBtn = document.getElementById('rnd-import-json');
  const importFile = document.getElementById('rnd-import-file');

  let allStore = loadAllStore();
  let entry = allStore[slug] && typeof allStore[slug] === 'object'
    ? {
        articleNote: String(allStore[slug].articleNote || ''),
        highlights: Array.isArray(allStore[slug].highlights) ? allStore[slug].highlights : [],
        updatedAt: allStore[slug].updatedAt || '',
      }
    : { articleNote: '', highlights: [], updatedAt: '' };

  let pendingSelection = null;
  let activeHlId = null;
  let notesDrawerOpen = false;
  let memoSaveTimer = null;
  let serverSyncTimer = null;

  function showToast(msg) {
    const t = document.getElementById('orbit-toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    t.style.animation = 'none';
    void t.offsetWidth;
    t.style.animation = '';
    clearTimeout(t._hlTimer);
    t._hlTimer = setTimeout(() => { t.hidden = true; }, 2100);
  }

  function formatTimeShort(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function persist() {
    entry.updatedAt = new Date().toISOString();
    allStore = loadAllStore();
    if (!entry.articleNote.trim() && !entry.highlights.length) {
      delete allStore[slug];
    } else {
      allStore[slug] = entry;
    }
    saveAllStore(allStore);

    if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
      clearTimeout(serverSyncTimer);
      serverSyncTimer = setTimeout(() => {
        fetch((window.__BASE_PATH__ || '') + '/api/annotations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ slug, entry }),
        }).catch(() => {});
      }, 450);
    }
  }

  /* Optional local server hydration on localhost when localStorage has no entry yet */
  if ((location.hostname === 'localhost' || location.hostname === '127.0.0.1') && !entryTotalCount(entry)) {
    fetch((window.__BASE_PATH__ || '') + '/api/annotations')
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res && res.ok && res.data && res.data[slug] && entryTotalCount(res.data[slug]) > 0) {
          entry = {
            articleNote: String(res.data[slug].articleNote || ''),
            highlights: Array.isArray(res.data[slug].highlights) ? res.data[slug].highlights : [],
            updatedAt: res.data[slug].updatedAt || '',
          };
          allStore[slug] = entry;
          saveAllStore(allStore);
          if (memoInput) memoInput.value = entry.articleNote;
          renderEverything();
        }
      })
      .catch(() => {});
  }

  const SKIP_ANCESTOR = 'button, input, textarea, script, style, .dcb-bar, .doc-zoom-pill, .pqc-actions, .pro-gate-wrapper, .interactive-sandbox, .cv-skin-studio, .cv-fx-grid, .cv-springs-box, .cv-flipbook-box';

  function collectTextSegments() {
    const walker = document.createTreeWalker(proseEl, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.length) return NodeFilter.FILTER_REJECT;
        const el = node.parentElement;
        if (!el || el.closest(SKIP_ANCESTOR)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const segments = [];
    let offset = 0;
    let node;
    while ((node = walker.nextNode())) {
      const len = node.nodeValue.length;
      segments.push({ node, start: offset, end: offset + len });
      offset += len;
    }
    return { segments, fullText: segments.map((s) => s.node.nodeValue).join('') };
  }

  function unwrapAllMarks() {
    const marks = proseEl.querySelectorAll('mark.reader-hl');
    if (!marks.length) return;
    marks.forEach((mark) => {
      const parent = mark.parentNode;
      if (!parent) return;
      while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
      parent.removeChild(mark);
    });
    proseEl.normalize();
  }

  function resolveOffsets(hl, fullText) {
    const q = String(hl.quote || '');
    if (!q) return null;
    if (typeof hl.start === 'number' && typeof hl.end === 'number' && fullText.slice(hl.start, hl.end) === q) {
      return { start: hl.start, end: hl.end };
    }
    const ctx = `${hl.prefix || ''}${q}${hl.suffix || ''}`;
    if (ctx.length > q.length) {
      const ctxIdx = fullText.indexOf(ctx);
      if (ctxIdx !== -1) {
        const s = ctxIdx + (hl.prefix || '').length;
        return { start: s, end: s + q.length };
      }
    }
    let bestIdx = -1;
    let bestDist = Infinity;
    let pos = 0;
    const approx = typeof hl.start === 'number' ? hl.start : 0;
    while ((pos = fullText.indexOf(q, pos)) !== -1) {
      const d = Math.abs(pos - approx);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = pos;
      }
      pos += 1;
    }
    return bestIdx !== -1 ? { start: bestIdx, end: bestIdx + q.length } : null;
  }

  function applyAllHighlights() {
    unwrapAllMarks();
    if (!entry.highlights.length) return;

    const { segments, fullText } = collectTextSegments();
    if (!segments.length) return;

    const resolved = entry.highlights
      .map((hl) => {
        const r = resolveOffsets(hl, fullText);
        return r ? { hl, start: r.start, end: r.end } : null;
      })
      .filter(Boolean)
      .sort((a, b) => a.start - b.start);

    // Prevent overlapping ranges from breaking flat DOM marks
    const cleanRanges = [];
    let cursor = 0;
    for (const item of resolved) {
      const s = Math.max(item.start, cursor);
      if (s >= item.end) continue;
      cleanRanges.push({ hl: item.hl, start: s, end: item.end });
      cursor = item.end;
    }

    const slices = [];
    for (const item of cleanRanges) {
      const itemSlices = [];
      for (const seg of segments) {
        if (seg.end <= item.start) continue;
        if (seg.start >= item.end) break;
        const localStart = Math.max(0, item.start - seg.start);
        const localEnd = Math.min(seg.node.nodeValue.length, item.end - seg.start);
        if (localEnd > localStart) {
          itemSlices.push({ node: seg.node, localStart, localEnd, hl: item.hl, isTail: false });
        }
      }
      if (itemSlices.length) {
        itemSlices[itemSlices.length - 1].isTail = true;
        slices.push(...itemSlices);
      }
    }

    // Wrap from end to start so splitText never invalidates earlier text-node offsets
    for (let i = slices.length - 1; i >= 0; i -= 1) {
      const s = slices[i];
      let target = s.node;
      if (s.localEnd < target.nodeValue.length) target.splitText(s.localEnd);
      if (s.localStart > 0) target = target.splitText(s.localStart);
      const mark = document.createElement('mark');
      const color = ['amber', 'blue', 'mint'].includes(s.hl.color) ? s.hl.color : 'amber';
      mark.className = `reader-hl is-${color}${s.hl.note && s.hl.note.trim() ? ' has-note' : ''}`;
      mark.setAttribute('data-hl-id', s.hl.id);
      if (s.isTail) mark.setAttribute('data-hl-tail', 'true');
      if (s.hl.note && s.hl.note.trim()) mark.title = s.hl.note.trim();
      target.parentNode.insertBefore(mark, target);
      mark.appendChild(target);
    }
  }

  function escapeText(str = '') {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function updateCountBadges() {
    const total = entryTotalCount(entry);
    document.querySelectorAll('[data-notes-count]').forEach((el) => {
      el.textContent = String(total);
      el.hidden = total === 0;
    });
    if (hlTotalEl) hlTotalEl.textContent = `${entry.highlights.length} 条`;
  }

  function renderDrawerList() {
    if (!hlListEl || !hlEmptyEl) return;
    const sorted = [...entry.highlights].sort((a, b) => (a.start || 0) - (b.start || 0));
    hlEmptyEl.hidden = sorted.length > 0;
    hlListEl.innerHTML = sorted
      .map((hl) => {
        const color = ['amber', 'blue', 'mint'].includes(hl.color) ? hl.color : 'amber';
        return `<article class="rnd-hl-card is-${color}" data-card-hl-id="${escapeText(hl.id)}">
          <button type="button" class="rnd-hl-quote" data-jump-hl="${escapeText(hl.id)}" title="点击跳回正文位置">${escapeText(hl.quote)}</button>
          ${hl.note && hl.note.trim() ? `<p class="rnd-hl-note">${escapeText(hl.note.trim())}</p>` : ''}
          <div class="rnd-hl-foot">
            <span>${escapeText(formatTimeShort(hl.createdAt))}</span>
            <div class="rnd-hl-ops">
              <button type="button" data-edit-hl="${escapeText(hl.id)}">${hl.note && hl.note.trim() ? '编辑想法' : '加想法'}</button>
              <button type="button" class="is-del" data-del-hl="${escapeText(hl.id)}">删除</button>
            </div>
          </div>
        </article>`;
      })
      .join('');
  }

  function renderInlineSummary() {
    if (!inlineNotesSec || !inlineNotesContent) return;
    const hasMemo = Boolean(entry.articleNote && entry.articleNote.trim());
    const sorted = [...entry.highlights].sort((a, b) => (a.start || 0) - (b.start || 0));
    if (!hasMemo && !sorted.length) {
      inlineNotesSec.hidden = true;
      inlineNotesContent.innerHTML = '';
      return;
    }
    inlineNotesSec.hidden = false;
    if (inlineNotesTitle) {
      const parts = [];
      if (sorted.length) parts.push(`${sorted.length} 条划重点`);
      if (hasMemo) parts.push('1 篇总备注');
      inlineNotesTitle.textContent = `这篇已记录 ${parts.join(' · ')}`;
    }
    const blocks = [];
    if (hasMemo) {
      blocks.push(`<div class="rin-memo-box"><strong>整篇备注</strong>${escapeText(entry.articleNote.trim())}</div>`);
    }
    for (const hl of sorted) {
      const color = ['amber', 'blue', 'mint'].includes(hl.color) ? hl.color : 'amber';
      blocks.push(
        `<div class="rin-item is-${color}" data-jump-hl="${escapeText(hl.id)}">
          <p class="rin-item-quote">「${escapeText(hl.quote)}」</p>
          ${hl.note && hl.note.trim() ? `<p class="rin-item-note">✎ ${escapeText(hl.note.trim())}</p>` : ''}
        </div>`
      );
    }
    inlineNotesContent.innerHTML = blocks.join('');
  }

  function renderEverything() {
    applyAllHighlights();
    updateCountBadges();
    renderDrawerList();
    renderInlineSummary();
  }

  function hideHlToolbar() {
    if (hlToolbar) hlToolbar.hidden = true;
    pendingSelection = null;
  }

  function hideNotePopover() {
    if (notePop) notePop.hidden = true;
    activeHlId = null;
  }

  function setNotesDrawer(open) {
    notesDrawerOpen = Boolean(open);
    root.setAttribute('data-notes-drawer', notesDrawerOpen ? 'open' : 'closed');
    if (notesDrawer) {
      notesDrawer.classList.toggle('is-open', notesDrawerOpen);
      notesDrawer.setAttribute('aria-hidden', notesDrawerOpen ? 'false' : 'true');
    }
    if (notesBackdrop) notesBackdrop.hidden = !notesDrawerOpen;
    if (notesDrawerOpen) {
      hideHlToolbar();
      hideNotePopover();
      document.getElementById('reader-focus-bar')?.classList.remove('is-visible');
    }
    document.querySelectorAll('[data-reader-notes-toggle]').forEach((b) => {
      b.classList.toggle('is-on', notesDrawerOpen);
      b.setAttribute('aria-pressed', notesDrawerOpen ? 'true' : 'false');
    });
  }

  function positionFloating(el, anchorRect, preferAbove = false) {
    const w = el.offsetWidth || 280;
    const h = el.offsetHeight || 42;
    let left = anchorRect.left + anchorRect.width / 2 - w / 2;
    left = Math.max(12, Math.min(window.innerWidth - w - 12, left));
    let top = preferAbove ? anchorRect.top - h - 10 : anchorRect.bottom + 10;
    if (preferAbove && top < 12) top = anchorRect.bottom + 10;
    if (!preferAbove && top + h > window.innerHeight - 12) {
      top = Math.max(12, anchorRect.top - h - 10);
    }
    el.style.left = `${Math.round(left)}px`;
    el.style.top = `${Math.round(top)}px`;
  }

  function captureProseSelection() {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) return null;
    const range = sel.getRangeAt(0);
    if (!proseEl.contains(range.startContainer) || !proseEl.contains(range.endContainer)) return null;
    const startEl = range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentElement;
    const endEl = range.endContainer.nodeType === 1 ? range.endContainer : range.endContainer.parentElement;
    if ((startEl && startEl.closest(SKIP_ANCESTOR)) || (endEl && endEl.closest(SKIP_ANCESTOR))) return null;

    const rawText = range.toString();
    if (rawText.trim().length < 2) return null;

    const { segments, fullText } = collectTextSegments();
    let start = -1;
    let end = -1;
    for (const seg of segments) {
      if (range.intersectsNode(seg.node)) {
        const sLocal = seg.node === range.startContainer ? range.startOffset : 0;
        const eLocal = seg.node === range.endContainer ? range.endOffset : seg.node.nodeValue.length;
        if (eLocal > sLocal) {
          if (start === -1) start = seg.start + sLocal;
          end = seg.start + eLocal;
        }
      }
    }
    if (start === -1 || end <= start) return null;
    const quote = fullText.slice(start, end);
    if (quote.trim().length < 2) return null;

    const rect = range.getBoundingClientRect();
    return {
      start,
      end,
      quote,
      prefix: fullText.slice(Math.max(0, start - 24), start),
      suffix: fullText.slice(end, Math.min(fullText.length, end + 24)),
      rect,
    };
  }

  function openNotePopoverFor(hlId, anchorRect) {
    const hl = entry.highlights.find((item) => item.id === hlId);
    if (!hl || !notePop) return;
    activeHlId = hl.id;
    hideHlToolbar();

    if (rnpQuote) {
      rnpQuote.textContent = hl.quote;
      rnpQuote.className = `rnp-quote is-${hl.color || 'amber'}`;
    }
    if (rnpInput) rnpInput.value = hl.note || '';
    if (rnpTime) rnpTime.textContent = formatTimeShort(hl.createdAt);
    notePop.querySelectorAll('[data-rnp-color]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-rnp-color') === (hl.color || 'amber'));
    });

    notePop.hidden = false;
    const targetRect =
      anchorRect ||
      proseEl.querySelector(`mark.reader-hl[data-hl-id="${CSS.escape(hl.id)}"]`)?.getBoundingClientRect() ||
      { left: window.innerWidth / 2 - 160, top: 120, bottom: 150, width: 320 };
    positionFloating(notePop, targetRect, false);
    if (rnpInput) {
      setTimeout(() => rnpInput.focus(), 20);
    }
  }

  function createHighlightFromSelection(color = 'amber', openNote = false) {
    if (!pendingSelection) return;
    const selData = pendingSelection;
    const hl = {
      id: 'hl-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6),
      color,
      quote: selData.quote,
      prefix: selData.prefix,
      suffix: selData.suffix,
      start: selData.start,
      end: selData.end,
      note: '',
      createdAt: new Date().toISOString(),
    };
    entry.highlights.push(hl);
    persist();
    hideHlToolbar();
    try { window.getSelection()?.removeAllRanges(); } catch (e) {}
    renderEverything();

    if (openNote) {
      const markEl = proseEl.querySelector(`mark.reader-hl[data-hl-id="${CSS.escape(hl.id)}"]`);
      openNotePopoverFor(hl.id, markEl ? markEl.getBoundingClientRect() : selData.rect);
    } else {
      showToast('✦ 已划重点，点击高亮文字可补充想法');
    }
  }

  function jumpToHighlight(hlId, openEditor = false) {
    setNotesDrawer(false);
    const marks = proseEl.querySelectorAll(`mark.reader-hl[data-hl-id="${CSS.escape(hlId)}"]`);
    if (!marks.length) {
      showToast('未在当前正文中定位到该段文字');
      return;
    }
    const first = marks[0];
    first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    marks.forEach((m) => m.classList.add('is-pulse'));
    setTimeout(() => marks.forEach((m) => m.classList.remove('is-pulse')), 1400);
    if (openEditor) {
      setTimeout(() => openNotePopoverFor(hlId, first.getBoundingClientRect()), 380);
    }
  }

  function buildAllNotesMarkdown() {
    const lines = [`《${articleTitle}》 · 我的阅读划线与想法`];
    if (articleSource) lines.push(`原文出处：${articleSource}`);
    lines.push('');
    if (entry.articleNote && entry.articleNote.trim()) {
      lines.push('【整篇备注】');
      lines.push(entry.articleNote.trim());
      lines.push('');
    }
    const sorted = [...entry.highlights].sort((a, b) => (a.start || 0) - (b.start || 0));
    if (sorted.length) {
      lines.push(`【划重点与句间批注（共 ${sorted.length} 条）】`);
      sorted.forEach((hl, i) => {
        lines.push(`${i + 1}. 「${hl.quote.trim()}」`);
        if (hl.note && hl.note.trim()) lines.push(`   想法：${hl.note.trim()}`);
      });
    }
    return lines.join('\n').trim();
  }

  async function copyAllNotes() {
    if (!entryTotalCount(entry)) {
      showToast('这篇还没有划线或备注');
      return;
    }
    const text = buildAllNotesMarkdown();
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (err) {}
      document.body.removeChild(ta);
    }
    showToast('✦ 已复制本文全部划线与想法');
  }

  /* Selection listeners inside article prose */
  function handleSelectionRelease() {
    setTimeout(() => {
      if (notePop && !notePop.hidden) return;
      const captured = captureProseSelection();
      if (!captured || !hlToolbar) {
        hideHlToolbar();
        return;
      }
      pendingSelection = captured;
      hlToolbar.hidden = false;
      positionFloating(hlToolbar, captured.rect, true);
    }, 10);
  }

  proseEl.addEventListener('mouseup', handleSelectionRelease);
  proseEl.addEventListener('touchend', handleSelectionRelease);

  document.addEventListener('mousedown', (e) => {
    if (hlToolbar && !hlToolbar.hidden && !hlToolbar.contains(e.target)) {
      hideHlToolbar();
    }
    if (notePop && !notePop.hidden && !notePop.contains(e.target) && !e.target.closest('mark.reader-hl')) {
      hideNotePopover();
    }
  });

  /* Prevent losing text selection when clicking toolbar buttons */
  if (hlToolbar) {
    hlToolbar.addEventListener('mousedown', (e) => e.preventDefault());
  }

  document.addEventListener('click', (e) => {
    const swatch = e.target.closest('[data-hl-color]');
    if (swatch && hlToolbar && hlToolbar.contains(swatch)) {
      createHighlightFromSelection(swatch.getAttribute('data-hl-color'), false);
      return;
    }

    if (e.target.closest('[data-hl-with-note]')) {
      createHighlightFromSelection('amber', true);
      return;
    }

    const mark = e.target.closest('mark.reader-hl');
    if (mark && proseEl.contains(mark)) {
      const sel = window.getSelection();
      if (sel && !sel.isCollapsed) return;
      e.preventDefault();
      openNotePopoverFor(mark.getAttribute('data-hl-id'), mark.getBoundingClientRect());
      return;
    }

    const rnpColorBtn = e.target.closest('[data-rnp-color]');
    if (rnpColorBtn && activeHlId) {
      const hl = entry.highlights.find((item) => item.id === activeHlId);
      if (hl) {
        hl.color = rnpColorBtn.getAttribute('data-rnp-color');
        persist();
        renderEverything();
        notePop.querySelectorAll('[data-rnp-color]').forEach((b) =>
          b.classList.toggle('is-active', b.getAttribute('data-rnp-color') === hl.color)
        );
        if (rnpQuote) rnpQuote.className = `rnp-quote is-${hl.color}`;
      }
      return;
    }

    if (e.target.closest('[data-reader-notes-toggle]')) {
      setNotesDrawer(!notesDrawerOpen);
      return;
    }
    if (e.target.closest('[data-reader-notes-close]') || e.target === notesBackdrop) {
      setNotesDrawer(false);
      return;
    }

    const jumpBtn = e.target.closest('[data-jump-hl]');
    if (jumpBtn) {
      jumpToHighlight(jumpBtn.getAttribute('data-jump-hl'), false);
      return;
    }

    const editBtn = e.target.closest('[data-edit-hl]');
    if (editBtn) {
      jumpToHighlight(editBtn.getAttribute('data-edit-hl'), true);
      return;
    }

    const delBtn = e.target.closest('[data-del-hl]');
    if (delBtn) {
      const id = delBtn.getAttribute('data-del-hl');
      entry.highlights = entry.highlights.filter((item) => item.id !== id);
      persist();
      renderEverything();
      showToast('已删除该条划线');
      return;
    }

    if (e.target.closest('#rnd-copy-all, [data-copy-all-notes]')) {
      copyAllNotes();
      return;
    }
  });

  if (rnpSave) {
    rnpSave.addEventListener('click', () => {
      if (!activeHlId) return;
      const hl = entry.highlights.find((item) => item.id === activeHlId);
      if (hl && rnpInput) {
        hl.note = rnpInput.value.trim();
        persist();
        renderEverything();
        showToast(hl.note ? '✦ 想法已保存' : '已清除该条想法');
      }
      hideNotePopover();
    });
  }
  if (rnpCancel) rnpCancel.addEventListener('click', hideNotePopover);
  if (rnpDelete) {
    rnpDelete.addEventListener('click', () => {
      if (!activeHlId) return;
      entry.highlights = entry.highlights.filter((item) => item.id !== activeHlId);
      persist();
      hideNotePopover();
      renderEverything();
      showToast('已删除该条划线');
    });
  }
  if (rnpInput) {
    rnpInput.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        rnpSave?.click();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        hideNotePopover();
      }
    });
  }

  /* Article-level memo auto-save */
  if (memoInput) {
    memoInput.value = entry.articleNote || '';
    memoInput.addEventListener('input', () => {
      if (memoStatus) memoStatus.textContent = '输入中…';
      clearTimeout(memoSaveTimer);
      memoSaveTimer = setTimeout(() => {
        entry.articleNote = memoInput.value;
        persist();
        updateCountBadges();
        renderInlineSummary();
        if (memoStatus) memoStatus.textContent = '已自动保存 ✓';
      }, 320);
    });
  }

  /* Export & Import JSON Backup */
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const data = loadAllStore();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `orbit-reading-notes-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('✦ 已导出全部阅读划线与备注备份');
    });
  }
  if (importBtn && importFile) {
    importBtn.addEventListener('click', () => importFile.click());
    importFile.addEventListener('change', async () => {
      const file = importFile.files && importFile.files[0];
      if (!file) return;
      try {
        const imported = JSON.parse(await file.text());
        if (imported && typeof imported === 'object') {
          const merged = { ...loadAllStore(), ...imported };
          saveAllStore(merged);
          if (merged[slug]) {
            entry = {
              articleNote: String(merged[slug].articleNote || ''),
              highlights: Array.isArray(merged[slug].highlights) ? merged[slug].highlights : [],
              updatedAt: merged[slug].updatedAt || '',
            };
            if (memoInput) memoInput.value = entry.articleNote;
            renderEverything();
          }
          showToast('✦ 已导入并恢复阅读标注备份');
        }
      } catch (err) {
        showToast('备份文件格式无法识别');
      }
      importFile.value = '';
    });
  }

  /* Keyboard shortcuts: N toggles Notes Drawer, Esc closes active notes overlay */
  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) || '';
    if (e.key === 'Escape') {
      if (notePop && !notePop.hidden) {
        e.preventDefault();
        hideNotePopover();
        return;
      }
      if (hlToolbar && !hlToolbar.hidden) {
        e.preventDefault();
        hideHlToolbar();
        return;
      }
      if (notesDrawerOpen) {
        e.preventDefault();
        setNotesDrawer(false);
        return;
      }
    }
    if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable)) return;
    if (e.key === 'n' || e.key === 'N') {
      e.preventDefault();
      setNotesDrawer(!notesDrawerOpen);
    }
  });

  renderEverything();
})();

// ============================================================================
// PODCAST END-OF-EPISODE REFLECTION WORKBENCH & CROSS-EPISODE NOTES SYNC
// Harmonized with V18 Editorial Reader Annotations (orbit-reader-annotations-v1)
// ============================================================================
(function initPodcastNotesWorkbench() {
  const POD_KEY = 'orbit-pod-notes-v1';
  const READER_KEY = 'orbit-reader-annotations-v1';
  const TYPE_LABELS = {
    highlight: '划重点',
    idea: '听后想法',
    try: '准备去试',
    question: '待深挖',
  };

  function toast(msg) {
    const t = document.getElementById('orbit-toast');
    if (t) {
      t.textContent = msg;
      t.classList.add('is-show');
      clearTimeout(toast._t);
      toast._t = setTimeout(() => t.classList.remove('is-show'), 2100);
    }
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (err) {}
      document.body.removeChild(ta);
      return true;
    }
  }

  function escHtml(str = '') {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function readJson(key) {
    try {
      const raw = JSON.parse(localStorage.getItem(key) || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch (e) {
      return {};
    }
  }

  function writePodStore(store) {
    try {
      const cleaned = {};
      Object.keys(store).forEach((k) => {
        if (Array.isArray(store[k]) && store[k].length) cleaned[k] = store[k];
      });
      if (Object.keys(cleaned).length) localStorage.setItem(POD_KEY, JSON.stringify(cleaned));
      else localStorage.removeItem(POD_KEY);
    } catch (e) {}
  }

  function formatTs(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    if (Number.isNaN(d.getTime())) return '';
    const now = new Date();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    if (
      d.getFullYear() === now.getFullYear() &&
      d.getMonth() === now.getMonth() &&
      d.getDate() === now.getDate()
    ) {
      return `今天 ${hh}:${mm}`;
    }
    return `${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')} ${hh}:${mm}`;
  }

  function getCombinedEpisodeData(slug) {
    const podStore = readJson(POD_KEY);
    const readerStore = readJson(READER_KEY);
    const podItems = Array.isArray(podStore[slug]) ? podStore[slug] : [];
    const readerEntry = readerStore[slug] && typeof readerStore[slug] === 'object' ? readerStore[slug] : null;
    const readerHls = readerEntry && Array.isArray(readerEntry.highlights) ? readerEntry.highlights : [];
    const readerMemo = readerEntry && typeof readerEntry.articleNote === 'string' ? readerEntry.articleNote.trim() : '';
    return {
      podItems,
      readerHls,
      readerMemo,
      totalCount: podItems.length + readerHls.length + (readerMemo ? 1 : 0),
    };
  }

  function formatEpisodeMarkdown(meta, combined) {
    const lines = [
      `# ${meta.title || '播客听后笔记'}`,
      meta.showName || meta.sourceUrl
        ? `> 节目：${meta.showName || '小宇宙播客'}${meta.sourceUrl ? ` · [小宇宙原声](${meta.sourceUrl})` : ''}`
        : '',
      '',
    ];

    if (combined.readerMemo) {
      lines.push('## 整期备注 / 读后感', '', combined.readerMemo, '');
    }

    if (combined.podItems.length) {
      lines.push('## 听后重点与想法清单', '');
      combined.podItems.forEach((item) => {
        const tag = TYPE_LABELS[item.type] || '笔记';
        const check = item.done ? '[x]' : '[ ]';
        const anchor = item.anchor && item.anchor !== '整期通用' ? `（${item.anchor}）` : '';
        if (item.quote && item.note) {
          lines.push(`- ${check} **[${tag}]**${anchor} ${item.note}`);
          lines.push(`  > 「${item.quote}」`);
        } else if (item.quote) {
          lines.push(`- ${check} **[${tag}]**${anchor} 「${item.quote}」`);
        } else {
          lines.push(`- ${check} **[${tag}]**${anchor} ${item.note}`);
        }
      });
      lines.push('');
    }

    if (combined.readerHls.length) {
      lines.push('## 正文划线与批注', '');
      combined.readerHls.forEach((hl) => {
        lines.push(`- 「${hl.quote || ''}」`);
        if (hl.note && hl.note.trim()) lines.push(`  - 想法：${hl.note.trim()}`);
      });
      lines.push('');
    }

    return lines.join('\n').trim();
  }

  // --------------------------------------------------------------------------
  // A. Cross-Episode Hydration on /podcasts (merges both stores)
  // --------------------------------------------------------------------------
  const podRoom = document.getElementById('pod-room');
  if (podRoom) {
    let episodesIndex = {};
    try {
      episodesIndex = JSON.parse(document.getElementById('podcast-episodes-index')?.textContent || '{}');
    } catch (e) {}

    const allSlugs = Object.keys(episodesIndex);
    const bySlug = {};
    let grandTotal = 0;

    document.querySelectorAll('[data-pod-note-count]').forEach((badge) => {
      const slug = badge.getAttribute('data-pod-note-count');
      const combined = getCombinedEpisodeData(slug);
      bySlug[slug] = combined;
      if (combined.totalCount > 0) {
        badge.textContent = `✎ ${combined.totalCount} 条笔记`;
        badge.hidden = false;
      } else {
        badge.hidden = true;
      }
    });

    const slugsWithNotes = allSlugs.filter((slug) => {
      const combined = bySlug[slug] || getCombinedEpisodeData(slug);
      bySlug[slug] = combined;
      if (combined.totalCount > 0) {
        grandTotal += combined.totalCount;
        return true;
      }
      return false;
    });

    const notesBar = document.getElementById('pod-my-notes-bar');
    const summaryText = document.getElementById('pmn-summary-text');
    const toggleBtn = document.getElementById('pmn-toggle-btn');
    const exportAllBtn = document.getElementById('pmn-export-all-btn');
    const bodyEl = document.getElementById('pmn-body');

    if (notesBar && grandTotal > 0) {
      notesBar.hidden = false;
      if (summaryText) {
        summaryText.textContent = `已保存 ${grandTotal} 条重点与听后备注（分布在 ${slugsWithNotes.length} 期播客）`;
      }
      if (bodyEl) {
        bodyEl.innerHTML = slugsWithNotes
          .map((slug) => {
            const c = bySlug[slug];
            const ep = episodesIndex[slug] || { title: slug, showName: '播客精读' };
            const cardLink = document.querySelector(`[data-pod-card][data-pod-slug="${CSS.escape(slug)}"] a.pod-card-head`);
            const href = cardLink
              ? `${cardLink.getAttribute('href')}#pod-notes-workbench`
              : `/read/${encodeURIComponent(slug)}#pod-notes-workbench`;
            const previewLis = [];
            c.podItems.forEach((it) => {
              const tag = TYPE_LABELS[it.type] || '笔记';
              previewLis.push(`<li>
                ${it.quote ? `<span class="pmn-quote">「${escHtml(it.quote)}」</span>` : ''}
                <span class="pmn-type-tag">[${escHtml(tag)}]</span>${escHtml(it.note || (it.anchor && it.anchor !== '整期通用' ? it.anchor : '已划重点'))}
              </li>`);
            });
            c.readerHls.forEach((hl) => {
              previewLis.push(`<li>
                <span class="pmn-quote">「${escHtml(hl.quote || '')}」</span>
                <span class="pmn-type-tag">[正文划线]</span>${escHtml((hl.note || '').trim() || '正文高亮')}
              </li>`);
            });
            if (c.readerMemo) {
              previewLis.push(`<li><span class="pmn-type-tag">[整期备注]</span>${escHtml(c.readerMemo)}</li>`);
            }
            return `<div class="pmn-ep-group">
              <div class="pmn-ep-head">
                <a href="${escHtml(href)}">${escHtml(ep.title)} →</a>
                <span>${escHtml(ep.showName)} · ${c.totalCount} 条</span>
              </div>
              <ul class="pmn-ep-items">${previewLis.slice(0, 6).join('')}</ul>
            </div>`;
          })
          .join('');
      }

      if (toggleBtn && bodyEl) {
        toggleBtn.addEventListener('click', () => {
          const open = bodyEl.hidden;
          bodyEl.hidden = !open;
          toggleBtn.setAttribute('aria-expanded', String(open));
          toggleBtn.textContent = open ? '收起总览' : '展开查看';
        });
      }

      if (exportAllBtn) {
        exportAllBtn.addEventListener('click', async () => {
          const sections = slugsWithNotes.map((slug) => {
            const ep = episodesIndex[slug] || { title: slug, showName: '播客精读', sourceUrl: '' };
            return formatEpisodeMarkdown(ep, bySlug[slug]);
          });
          await copyText(sections.join('\n\n---\n\n'));
          toast(`✦ 已复制全部 ${grandTotal} 条播客重点与备注（Markdown）`);
        });
      }
    }
  }

  // --------------------------------------------------------------------------
  // B. Single Podcast End-of-Episode Reflection Workbench
  // --------------------------------------------------------------------------
  const workbench = document.getElementById('pod-notes-workbench');
  if (!workbench) return;

  const slug = workbench.dataset.podSlug || '';
  if (!slug) return;

  let meta = { slug, title: document.title, showName: '', sourceUrl: '', tldr: '' };
  try {
    const parsed = JSON.parse(document.getElementById('pod-reader-meta')?.textContent || '{}');
    meta = { ...meta, ...parsed };
  } catch (e) {}

  const formEl = document.getElementById('pnb-form');
  const inputEl = document.getElementById('pnb-input');
  const anchorSel = document.getElementById('pnb-anchor');
  const typeGroup = document.getElementById('pnb-type-group');
  const filtersEl = document.getElementById('pnb-filters');
  const listEl = document.getElementById('pnb-list');
  const emptyEl = document.getElementById('pnb-empty');
  const exportMdBtn = document.getElementById('pnb-export-md');
  const askAiBtn = document.getElementById('pnb-ask-ai');

  let activeType = 'idea';
  let activeFilter = 'all';
  let editingId = null;

  let items = (() => {
    const store = readJson(POD_KEY);
    return Array.isArray(store[slug]) ? store[slug] : [];
  })();

  function saveItems() {
    const store = readJson(POD_KEY);
    store[slug] = items;
    writePodStore(store);
  }

  function syncStarredQuotes() {
    const starredSet = new Set(items.filter((i) => i.quote).map((i) => i.quote.trim()));
    document.querySelectorAll('[data-star-quote]').forEach((btn) => {
      const q = (btn.getAttribute('data-star-quote') || '').trim();
      const on = starredSet.has(q);
      btn.classList.toggle('is-starred', on);
      btn.textContent = on ? '✓ 已划重点' : '划重点';
    });
  }

  function syncCounters() {
    const total = items.length;
    document.querySelectorAll('[data-pod-live-count]').forEach((el) => {
      el.textContent = String(total);
    });
    const counts = { all: total, highlight: 0, idea: 0, try: 0, question: 0 };
    items.forEach((it) => {
      if (counts[it.type] !== undefined) counts[it.type] += 1;
    });
    if (filtersEl) {
      filtersEl.querySelectorAll('[data-pnb-fcount]').forEach((el) => {
        const k = el.getAttribute('data-pnb-fcount');
        el.textContent = String(counts[k] || 0);
      });
      filtersEl.querySelectorAll('[data-pnb-filter]').forEach((btn) => {
        const on = btn.getAttribute('data-pnb-filter') === activeFilter;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    }
  }

  function renderList() {
    syncCounters();
    syncStarredQuotes();
    if (!listEl) return;
    const filtered = activeFilter === 'all' ? items : items.filter((it) => it.type === activeFilter);
    if (!filtered.length) {
      listEl.innerHTML = '';
      if (emptyEl) {
        emptyEl.hidden = false;
        emptyEl.textContent =
          items.length === 0
            ? '还没有补记听后想法。点上方时间轴右侧「+ 记想法」、金句卡「划重点」，或直接在下方输入即可。'
            : '这个分类下暂时还没有记录。';
      }
      return;
    }
    if (emptyEl) emptyEl.hidden = true;

    listEl.innerHTML = filtered
      .map((it) => {
        const kindLabel = TYPE_LABELS[it.type] || '笔记';
        const isEditing = editingId === it.id;
        const noteBlock = isEditing
          ? `<div class="pnb-edit-area">
              <textarea data-pnb-edit-input="${escHtml(it.id)}" placeholder="补充你的想法、联想或落地备注...">${escHtml(it.note || '')}</textarea>
              <div class="pnb-edit-btns">
                <button type="button" class="pnb-ghost-btn" data-pnb-edit-cancel>取消</button>
                <button type="button" class="solid-pill-btn sm" data-pnb-edit-save="${escHtml(it.id)}">保存备注</button>
              </div>
            </div>`
          : it.note
            ? `<p class="pnb-note-text" data-pnb-start-edit="${escHtml(it.id)}" title="点击编辑备注">${escHtml(it.note)}</p>`
            : `<span class="pnb-note-placeholder" data-pnb-start-edit="${escHtml(it.id)}">+ 点击补充你的想法或备注...</span>`;

        return `<li class="pnb-item${it.done ? ' is-done' : ''}" data-pnb-id="${escHtml(it.id)}">
          <div class="pnb-item-meta">
            <span class="pnb-kind-tag is-${escHtml(it.type)}">${escHtml(kindLabel)}</span>
            ${it.anchor && it.anchor !== '整期通用' ? `<span class="pnb-anchor-chip">📍 ${escHtml(it.anchor)}</span>` : ''}
            <span class="pnb-time">${escHtml(formatTs(it.createdAt))}</span>
          </div>
          ${it.quote ? `<blockquote class="pnb-quote">「${escHtml(it.quote)}」</blockquote>` : ''}
          ${noteBlock}
          <footer class="pnb-item-foot">
            <label class="pnb-done-toggle">
              <input type="checkbox" data-pnb-done="${escHtml(it.id)}"${it.done ? ' checked' : ''} />
              <span>已消化 / 已落地</span>
            </label>
            <div class="pnb-item-actions">
              <button type="button" class="pnb-act-btn" data-pnb-start-edit="${escHtml(it.id)}">编辑备注</button>
              <button type="button" class="pnb-act-btn" data-pnb-copy="${escHtml(it.id)}">复制</button>
              <button type="button" class="pnb-act-btn is-del" data-pnb-del="${escHtml(it.id)}">删除</button>
            </div>
          </footer>
        </li>`;
      })
      .join('');

    if (editingId) {
      const ta = listEl.querySelector(`[data-pnb-edit-input="${CSS.escape(editingId)}"]`);
      if (ta) {
        ta.focus();
        ta.setSelectionRange(ta.value.length, ta.value.length);
      }
    }
  }

  function addItem(payload) {
    const entry = {
      id: 'pn-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6),
      type: payload.type || 'idea',
      quote: (payload.quote || '').trim(),
      note: (payload.note || '').trim(),
      anchor: payload.anchor || '整期通用',
      done: false,
      createdAt: Date.now(),
    };
    items.unshift(entry);
    saveItems();
    renderList();
    return entry;
  }

  function setActiveType(nextType) {
    activeType = nextType || 'idea';
    if (!typeGroup) return;
    typeGroup.querySelectorAll('[data-pnb-type]').forEach((btn) => {
      const on = btn.getAttribute('data-pnb-type') === activeType;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  // Quote "划重点" & Timeline "+ 记想法" triggers
  document.addEventListener('click', (e) => {
    const starBtn = e.target.closest('[data-star-quote]');
    if (starBtn) {
      e.preventDefault();
      const q = (starBtn.getAttribute('data-star-quote') || '').trim();
      const anchor = (starBtn.getAttribute('data-star-anchor') || '').trim() || '原声金句';
      if (!q) return;
      const existing = items.find((it) => it.quote && it.quote.trim() === q);
      if (existing) {
        items = items.filter((it) => it.id !== existing.id);
        saveItems();
        renderList();
        toast('已从听后重点清单移除');
      } else {
        addItem({ type: 'highlight', quote: q, note: '', anchor });
        toast('✦ 已将这句金句加入文末重点清单');
      }
      return;
    }

    const tlBtn = e.target.closest('[data-note-anchor]');
    if (tlBtn) {
      e.preventDefault();
      const anchorVal = (tlBtn.getAttribute('data-note-anchor') || '').trim();
      if (anchorSel && anchorVal) {
        const hasOpt = [...anchorSel.options].some((o) => o.value === anchorVal);
        if (!hasOpt) {
          const opt = document.createElement('option');
          opt.value = anchorVal;
          opt.textContent = anchorVal;
          anchorSel.appendChild(opt);
        }
        anchorSel.value = anchorVal;
      }
      setActiveType('idea');
      workbench.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        if (inputEl) inputEl.focus();
      }, 360);
    }
  });

  if (typeGroup) {
    typeGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pnb-type]');
      if (!btn) return;
      setActiveType(btn.getAttribute('data-pnb-type'));
    });
  }

  if (formEl) {
    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = (inputEl?.value || '').trim();
      if (!text) {
        inputEl?.focus();
        return;
      }
      const anchor = anchorSel?.value || '整期通用';
      addItem({ type: activeType, quote: '', note: text, anchor });
      if (inputEl) inputEl.value = '';
      if (activeFilter !== 'all' && activeFilter !== activeType) {
        activeFilter = 'all';
        renderList();
      }
      toast('✦ 已记入听后重点与备注');
    });
  }

  if (inputEl && formEl) {
    inputEl.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        formEl.requestSubmit();
      }
    });
  }

  if (filtersEl) {
    filtersEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pnb-filter]');
      if (!btn) return;
      activeFilter = btn.getAttribute('data-pnb-filter') || 'all';
      renderList();
    });
  }

  if (listEl) {
    listEl.addEventListener('change', (e) => {
      const chk = e.target.closest('[data-pnb-done]');
      if (!chk) return;
      const id = chk.getAttribute('data-pnb-done');
      const target = items.find((i) => i.id === id);
      if (!target) return;
      target.done = chk.checked;
      saveItems();
      renderList();
    });

    listEl.addEventListener('click', async (e) => {
      const editTrigger = e.target.closest('[data-pnb-start-edit]');
      if (editTrigger) {
        editingId = editTrigger.getAttribute('data-pnb-start-edit');
        renderList();
        return;
      }

      if (e.target.closest('[data-pnb-edit-cancel]')) {
        editingId = null;
        renderList();
        return;
      }

      const saveBtn = e.target.closest('[data-pnb-edit-save]');
      if (saveBtn) {
        const id = saveBtn.getAttribute('data-pnb-edit-save');
        const ta = listEl.querySelector(`[data-pnb-edit-input="${CSS.escape(id)}"]`);
        const target = items.find((i) => i.id === id);
        if (target && ta) {
          target.note = ta.value.trim();
          saveItems();
        }
        editingId = null;
        renderList();
        toast('✓ 已更新备注');
        return;
      }

      const copyBtn = e.target.closest('[data-pnb-copy]');
      if (copyBtn) {
        const id = copyBtn.getAttribute('data-pnb-copy');
        const target = items.find((i) => i.id === id);
        if (!target) return;
        const parts = [];
        if (target.quote) parts.push(`「${target.quote}」`);
        if (target.note) parts.push(target.note);
        await copyText(parts.join('\n'));
        toast('✓ 已复制这条记录');
        return;
      }

      const delBtn = e.target.closest('[data-pnb-del]');
      if (delBtn) {
        const id = delBtn.getAttribute('data-pnb-del');
        items = items.filter((i) => i.id !== id);
        if (editingId === id) editingId = null;
        saveItems();
        renderList();
        toast('已删除该条记录');
      }
    });

    listEl.addEventListener('keydown', (e) => {
      const ta = e.target.closest('[data-pnb-edit-input]');
      if (!ta) return;
      if (e.key === 'Escape') {
        editingId = null;
        renderList();
      } else if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        const id = ta.getAttribute('data-pnb-edit-input');
        const target = items.find((i) => i.id === id);
        if (target) {
          target.note = ta.value.trim();
          saveItems();
        }
        editingId = null;
        renderList();
        toast('✓ 已更新备注');
      }
    });
  }

  if (exportMdBtn) {
    exportMdBtn.addEventListener('click', async () => {
      const combined = getCombinedEpisodeData(slug);
      if (!combined.totalCount) {
        toast('还没有可导出的重点或备注，先划几句或写一条吧');
        return;
      }
      await copyText(formatEpisodeMarkdown(meta, combined));
      toast(`✦ 已复制本期 ${combined.totalCount} 条重点与备注（Markdown）`);
    });
  }

  if (askAiBtn) {
    askAiBtn.addEventListener('click', async () => {
      const combined = getCombinedEpisodeData(slug);
      if (!combined.totalCount) {
        toast('先记下 1～2 条想法或划个重点，再带给 AI 讨论效果更好');
        return;
      }
      const mdNotes = formatEpisodeMarkdown(meta, combined);
      const prompt = [
        `我刚听完播客《${meta.title}》（${meta.showName || '小宇宙'}），这是播客核心结论：`,
        meta.tldr || '',
        '下面是我复盘时划出的重点和冒出来的个人想法：',
        mdNotes,
        '请你结合这些重点和我的想法，先用 Grill me 的方式每次问我 1 个最关键的问题（最多 3 个），帮我把这些零散灵感收敛成下周就能落地的 2～3 个具体动作。',
      ]
        .filter(Boolean)
        .join('\n\n');
      await copyText(prompt);
      toast('✦ 已复制「播客要点 + 我的想法」AI 复盘指令');
    });
  }

  renderList();
})();



/* ============================================================================
   COLLECTION SYSTEM · INTERACTIVE VOCABULARY SPECIMENS (/vocabulary)
   ============================================================================ */
(() => {
  const root = document.getElementById('vocab-page-root');
  if (!root) return;

  const listEl = document.getElementById('vocab-term-list');
  const countEl = document.getElementById('vocab-count-label');
  const emptyEl = document.getElementById('vocab-empty');
  const searchEl = document.getElementById('vocab-search');
  const symptomBtns = [...root.querySelectorAll('[data-vocab-symptom]')];
  const termBtns = [...root.querySelectorAll('[data-vocab-select]')];
  const panels = [...root.querySelectorAll('[data-vocab-panel]')];

  let activeSymptom = 'all';
  let activeTermId = termBtns[0]?.dataset.vocabSelect || '';

  async function vocabCopy(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    const toastEl = document.getElementById('orbit-toast');
    if (toastEl) {
      toastEl.textContent = '✦ 已复制修复词，直接贴给 AI 即可';
      toastEl.classList.add('is-on');
      clearTimeout(toastEl.__t);
      toastEl.__t = setTimeout(() => toastEl.classList.remove('is-on'), 2200);
    }
  }

  function replaySpring(panel) {
    const card = panel?.querySelector('[data-sp-card]');
    if (!card) return;
    card.classList.add('is-reset');
    void card.offsetWidth;
    requestAnimationFrame(() => card.classList.remove('is-reset'));
  }

  function replayStagger(panel) {
    const list = panel?.querySelector('[data-st-list]');
    if (!list) return;
    list.classList.remove('is-in');
    void list.offsetWidth;
    requestAnimationFrame(() => list.classList.add('is-in'));
  }

  function selectTerm(id, { syncUrl = true } = {}) {
    if (!id) return;
    const panel = panels.find((p) => p.dataset.vocabPanel === id);
    if (!panel) return;
    activeTermId = id;
    for (const btn of termBtns) {
      const on = btn.dataset.vocabSelect === id;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-current', on ? 'true' : 'false');
    }
    for (const p of panels) {
      const on = p.dataset.vocabPanel === id;
      p.hidden = !on;
      p.classList.toggle('is-active', on);
    }
    if (id === 'spring-physics') replaySpring(panel);
    if (id === 'stagger-list') replayStagger(panel);
    if (syncUrl && window.history?.replaceState) {
      const u = new URL(window.location.href);
      u.searchParams.set('term', id);
      window.history.replaceState(null, '', u.toString());
    }
  }

  function applyFilter({ jumpTerm = '' } = {}) {
    const q = (searchEl?.value || '').trim().toLowerCase();
    let visible = [];
    for (const btn of termBtns) {
      const matchSymptom = activeSymptom === 'all' || btn.dataset.symptom === activeSymptom;
      const matchQuery = !q || (btn.dataset.search || '').includes(q);
      const show = matchSymptom && matchQuery;
      btn.hidden = !show;
      if (show) visible.push(btn);
    }
    if (countEl) countEl.textContent = `${visible.length} 个活体标本`;
    if (emptyEl) emptyEl.hidden = visible.length > 0;
    if (listEl) listEl.scrollTop = 0;

    if (jumpTerm && visible.some((b) => b.dataset.vocabSelect === jumpTerm)) {
      selectTerm(jumpTerm);
    } else if (visible.length && !visible.some((b) => b.dataset.vocabSelect === activeTermId)) {
      selectTerm(visible[0].dataset.vocabSelect);
    }
  }

  // Symptom Jump-To pills
  for (const pill of symptomBtns) {
    pill.addEventListener('click', () => {
      activeSymptom = pill.dataset.vocabSymptom || 'all';
      for (const p of symptomBtns) p.classList.toggle('is-on', p === pill);
      applyFilter({ jumpTerm: pill.dataset.jumpTerm || '' });
    });
  }

  // Term selection
  for (const btn of termBtns) {
    btn.addEventListener('click', () => selectTerm(btn.dataset.vocabSelect));
  }

  // Live search + "/" shortcut + arrow keys
  if (searchEl) {
    searchEl.addEventListener('input', () => applyFilter());
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchEl && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName || '')) {
      e.preventDefault();
      searchEl?.focus();
      return;
    }
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName || '')) {
      const visible = termBtns.filter((b) => !b.hidden);
      if (!visible.length) return;
      const idx = visible.findIndex((b) => b.dataset.vocabSelect === activeTermId);
      const next = e.key === 'ArrowDown' ? (idx + 1) % visible.length : (idx - 1 + visible.length) % visible.length;
      e.preventDefault();
      selectTerm(visible[next].dataset.vocabSelect);
      visible[next].scrollIntoView({ block: 'nearest' });
    }
  });

  // Bad vs Good compare toggle inside each specimen
  root.addEventListener('click', (e) => {
    const modeBtn = e.target.closest('[data-vocab-mode]');
    if (modeBtn) {
      const panel = modeBtn.closest('[data-vocab-panel]');
      const mode = modeBtn.dataset.vocabMode;
      if (!panel) return;
      panel.dataset.state = mode;
      for (const b of panel.querySelectorAll('[data-vocab-mode]')) {
        const on = b === modeBtn;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      }
      if (panel.dataset.vocabPanel === 'spring-physics') replaySpring(panel);
      if (panel.dataset.vocabPanel === 'stagger-list') replayStagger(panel);
      return;
    }

    // Directional Motion mini-app navigation
    const dmBtn = e.target.closest('[data-dm-go]');
    if (dmBtn) {
      const phone = dmBtn.closest('.vsp-dm-phone');
      if (phone) phone.dataset.dmView = dmBtn.dataset.dmGo;
      return;
    }

    // Spring & Stagger replay buttons
    if (e.target.closest('[data-sp-replay]')) {
      replaySpring(e.target.closest('[data-vocab-panel]'));
      return;
    }
    if (e.target.closest('[data-st-replay]')) {
      replayStagger(e.target.closest('[data-vocab-panel]'));
      return;
    }

    // Loading button interactive trigger
    const lbBtn = e.target.closest('[data-lb-trigger]');
    if (lbBtn && !lbBtn.classList.contains('is-loading')) {
      lbBtn.classList.add('is-loading');
      setTimeout(() => lbBtn.classList.remove('is-loading'), 1500);
      return;
    }

    // Copy for AI buttons
    const copyBtn = e.target.closest('[data-copy-text]');
    if (copyBtn) {
      const txt = copyBtn.dataset.copyText || '';
      if (!txt) return;
      vocabCopy(txt);
      const lbl = copyBtn.querySelector('.btn-label');
      if (lbl) {
        const orig = lbl.textContent;
        lbl.textContent = '✓ 已复制给 AI';
        setTimeout(() => { lbl.textContent = orig; }, 1600);
      }
    }
  });

  // Live ticker for Tabular Numbers specimen (makes proportional jitter immediately obvious!)
  const tbNums = [...root.querySelectorAll('[data-tb-num]')];
  if (tbNums.length === 4) {
    const frames = [
      ['$11.11', '$21.18', '$1.11', '$33.40'],
      ['$18.88', '$28.80', '$4.89', '$52.57'],
      ['$12.14', '$24.11', '$1.17', '$37.42'],
      ['$19.86', '$29.98', '$8.84', '$58.68'],
    ];
    let fi = 0;
    setInterval(() => {
      fi = (fi + 1) % frames.length;
      for (let i = 0; i < 4; i++) tbNums[i].textContent = frames[fi][i];
    }, 680);
  }

  // Live step cycler for AI Thinking Presence specimen
  const thStepEl = root.querySelector('[data-th-step]');
  if (thStepEl) {
    const steps = [
      '正在检索 Orbit 百宝箱 · SPEC-01 配色…',
      '正在核对同心圆角与 1px 微边框规范…',
      '正在输出零 AI 塑料感前端组件…',
    ];
    let si = 0;
    setInterval(() => {
      si = (si + 1) % steps.length;
      thStepEl.textContent = steps[si];
    }, 2200);
  }

  // Restore ?term= deep link on load
  const initialTerm = new URLSearchParams(window.location.search).get('term');
  if (initialTerm && panels.some((p) => p.dataset.vocabPanel === initialTerm)) {
    selectTerm(initialTerm, { syncUrl: false });
  }
})();

/* Extra interactive hooks for Vocabulary Specimens #17-#32 */
(() => {
  const root = document.getElementById('vocab-page-root');
  if (!root) return;

  function triggerSkeleton(panel) {
    const box = panel?.querySelector('[data-sk-box]');
    if (!box) return;
    box.dataset.skLoading = 'true';
    clearTimeout(box.__t);
    box.__t = setTimeout(() => {
      box.dataset.skLoading = 'false';
    }, 1100);
  }

  function replayOriginMenu(panel) {
    const menu = panel?.querySelector('[data-og-menu]');
    if (!menu) return;
    menu.classList.remove('is-open');
    void menu.offsetWidth;
    requestAnimationFrame(() => menu.classList.add('is-open'));
  }

  root.addEventListener('click', (e) => {
    const ogBtn = e.target.closest('[data-og-toggle]');
    if (ogBtn) {
      const menu = ogBtn.closest('.vsp-og-anchor')?.querySelector('[data-og-menu]');
      if (menu) menu.classList.toggle('is-open');
      return;
    }

    if (e.target.closest('[data-sk-replay]')) {
      triggerSkeleton(e.target.closest('[data-vocab-panel]'));
      return;
    }

    const dfBtn = e.target.closest('[data-df-act]');
    if (dfBtn) {
      const status = dfBtn.closest('.vsp-df-good')?.querySelector('[data-df-status]');
      if (status) status.textContent = dfBtn.dataset.dfAct;
      return;
    }

    if (e.target.closest('[data-fl-clear]')) {
      const box = e.target.closest('.vsp-fl-box');
      if (box) {
        for (const cb of box.querySelectorAll('[data-fl-cb]')) cb.checked = false;
        syncFloatBar(box);
      }
      return;
    }

    // Re-trigger animations when toggling Bad/Good on new motion/loading specimens
    const modeBtn = e.target.closest('[data-vocab-mode]');
    if (modeBtn) {
      const panel = modeBtn.closest('[data-vocab-panel]');
      if (panel?.dataset.vocabPanel === 'origin-aware-motion') replayOriginMenu(panel);
      if (panel?.dataset.vocabPanel === 'skeleton-shimmer') triggerSkeleton(panel);
    }
  });

  function syncFloatBar(box) {
    const cbs = [...box.querySelectorAll('[data-fl-cb]')];
    const n = cbs.filter((c) => c.checked).length;
    const tray = box.querySelector('[data-fl-tray]');
    const cnt = box.querySelector('[data-fl-cnt]');
    if (cnt) cnt.textContent = `已选 ${n} 项`;
    if (tray) tray.classList.toggle('is-show', n > 0);
  }

  root.addEventListener('change', (e) => {
    const cb = e.target.closest('[data-fl-cb]');
    if (cb) {
      const box = cb.closest('.vsp-fl-box');
      if (box) syncFloatBar(box);
    }
  });

  // Live inline validation input
  const vlInput = root.querySelector('[data-vl-input]');
  const vlMsg = root.querySelector('[data-vl-msg]');
  if (vlInput && vlMsg) {
    const checkUrl = () => {
      const v = vlInput.value.trim();
      const ok = /^https?:\/\/[^\s.]+\.[^\s]+$/i.test(v);
      vlInput.classList.toggle('is-ok', ok);
      vlMsg.classList.toggle('is-ok', ok);
      vlMsg.textContent = ok
        ? '✓ 网址格式有效，可直接收录进百宝箱'
        : '请补充协议头，例如以 https:// 开头';
    };
    vlInput.addEventListener('input', checkUrl);
    checkUrl();
  }

  // Live streaming text demo (smooth token stream in Good mode vs dead freeze -> wall dump in Bad mode)
  const srText = root.querySelector('[data-sr-text]');
  const srPanel = srText?.closest('[data-vocab-panel]');
  if (srText && srPanel) {
    const full = '建议先删掉外层蓝紫发光阴影，保留 1px 微边框与单一主色，同时给动态数字加上 tabular-nums 防止抖动。';
    let pos = 0;
    let waitTicks = 0;
    setInterval(() => {
      if (srPanel.hidden) return;
      if (srPanel.dataset.state === 'bad') {
        waitTicks = (waitTicks + 1) % 28;
        srText.textContent = waitTicks < 18 ? '（等待模型全部生成中…）' : full;
      } else {
        pos = (pos + 2) % (full.length + 14);
        srText.textContent = full.slice(0, Math.min(pos, full.length));
      }
    }, 110);
  }
})();
