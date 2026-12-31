(() => {
  const byId = id => document.getElementById('ws-' + id);
  const filter = byId('filter');
  if (filter) {
    const entries = [...document.querySelectorAll('.ws-article')];
    const topics = [...document.querySelectorAll('[data-topic]')];
    function update() {
      const desired = new URLSearchParams(location.search).get('topic');
      const current = topics.find(a => a.dataset.topic === desired) || topics[0];
      for (const link of topics) link.setAttribute('aria-current', link === current ? 'page' : 'false');
      const topic = current.dataset.topic;
      document.getElementById('topic-name').textContent = topic ? current.firstChild.textContent : '全部原创';
      const query = filter.value.toLowerCase().trim();
      let count = 0;
      for (const entry of entries) {
        entry.hidden = (topic && !entry.dataset.topics.split(' ').includes(topic)) || !(entry.textContent + ' ' + entry.dataset.tags).toLowerCase().includes(query);
        if (!entry.hidden) count++;
      }
      byId('count').textContent = count + ' 篇';
      byId('empty').hidden = count > 0;
    }
    for (const link of topics) link.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      history.pushState(null, '', link.href);
      update();
    });
    window.addEventListener('popstate', update);
    filter.addEventListener('input', update);
    update();
    return;
  }

  const note = byId('note');
  if (!note) return;
  const tabs = [...document.querySelectorAll('.ws-tabs button')];
  const list = byId('list');
  const status = byId('save');
  const prefix = 'orbit-reflection-v1:';
  let active = null;
  let dirty = false;
  let lastRaw = null;

  function dateLabel(date) {
    return new Date(date).toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' });
  }
  const today = new Date();
  byId('date').textContent = today.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' });
  function message(text, error = false) {
    status.textContent = text;
    status.classList.toggle('is-error', error);
  }
  function read(key) {
    const raw = localStorage.getItem(key);
    const value = JSON.parse(raw);
    if (!value || typeof value.text !== 'string' || !Number.isFinite(value.time)) throw Error('Invalid draft');
    return { ...value, key, raw };
  }
  function drafts() {
    const items = [];
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith(prefix)) continue;
      try { items.push(read(key)); }
      catch { message('有草稿无法读取，已保留原数据', true); }
    }
    return items.sort((a,b) => b.time - a.time);
  }
  function refresh(items = drafts()) {
    list.replaceChildren();
    if (!active.key) list.add(new Option('新草稿', ''));
    for (const d of items) {
      const text = d.text.trim().replace(/\s+/g,' ').slice(0, 26);
      list.add(new Option(`${d.type} · ${text || '空白草稿'}`, d.key));
    }
    list.value = active.key || '';
    list.hidden = !items.length;
    byId('new').hidden = !active.key;
    byId('tools').hidden = !active.key;
  }
  function update() {
    const tab = tabs.find(btn => btn.textContent === active.type) || tabs[0];
    for (const btn of tabs) btn.setAttribute('aria-pressed', String(btn === tab));
    byId('title').textContent = tab.dataset.question;
    note.placeholder = tab.dataset.hint;
    byId('copy').disabled = byId('export').disabled = !note.value.trim();
    byId('manual').hidden = true;
  }
  function load(item) {
    active = item || { type: tabs[0].textContent, text: '', time: Date.now() };
    lastRaw = item?.raw || null;
    dirty = false;
    note.value = active.text;
    update();
    message(item ? '已存本机草稿，未发布' : '仅存当前浏览器，不会发布');
  }
  function save() {
    active.text = note.value;
    active.time = Date.now();
    update();
    if (!active.key && !active.text.trim()) {
      dirty = false;
      return true;
    }
    dirty = true;
    try {
      // A stale tab must never overwrite a draft changed elsewhere.
      const conflict = !!active.key && localStorage.getItem(active.key) !== lastRaw;
      const key = conflict || !active.key ? prefix + crypto.randomUUID() : active.key;
      const raw = JSON.stringify({ type: active.type, text: active.text, time: active.time });
      localStorage.setItem(key, raw);
      lastRaw = raw;
      active.key = key;
      dirty = false;
      message(conflict ? '另一页改过原稿，本次另存为新草稿' : '已存本机草稿，未发布');
      refresh();
      return true;
    } catch {
      message('未能保存，请立即导出 Markdown', true);
      return false;
    }
  }
  function canSwitch() {
    return !dirty || save();
  }
  function startNew() {
    if (!canSwitch()) return false;
    load();
    try { refresh(); } catch { message('本机存储不可用，请导出备份', true); }
    note.focus();
    return true;
  }
  load();
  try {
    const items = drafts();
    if (items.length && location.hash !== '#capture') load(items[0]);
    refresh(items);
  } catch { message('本机存储不可用，请导出备份', true); }
  note.addEventListener('input', save);
  window.addEventListener('beforeunload', event => {
    if (dirty) { event.preventDefault(); event.returnValue = true; }
  });
  for (const btn of tabs) {
    btn.addEventListener('click', () => {
      active.type = btn.textContent;
      save();
      note.focus();
    });
  }
  byId('new').addEventListener('click', startNew);
  list.addEventListener('change', () => {
    const requested = list.value;
    if (!canSwitch()) { list.value = active.key || ''; return; }
    try {
      load(requested ? read(requested) : null);
      refresh();
    } catch { message('无法读取这条草稿，请先备份', true); }
  });
  byId('delete').addEventListener('click', () => {
    if (!active.key || !canSwitch() || !confirm('从当前浏览器删除这条草稿？删除后无法恢复。')) return;
    try {
      if (localStorage.getItem(active.key) !== lastRaw) return message('原稿已变化，请刷新后再操作', true);
      localStorage.removeItem(active.key);
      load(drafts()[0]);
      refresh();
    } catch { message('无法删除草稿', true); }
  });
  function markdown(d) { return `# ${d.type} · ${dateLabel(d.time)}\n\n${d.text.trim()}\n`; }
  function download(text) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' }));
    a.download = `Orbit-原创草稿-${Date.now()}.md`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 15000);
  }
  byId('export').addEventListener('click', () => download(markdown(active)));
  byId('backup').addEventListener('click', () => {
    if (!canSwitch()) return;
    try { download(drafts().map(markdown).join('\n---\n\n')); }
    catch { message('读取失败，请单独导出当前草稿', true); }
  });
  byId('copy').addEventListener('click', async () => {
    const text = '请把下面的原始想法整理为一篇 Orbit 原创草稿。保留我的语气和判断，区分事实和推测，指出一处可能的反例和一次可以尝试的验证。缺少依据的地方请提问，不要替我编经历。只给草稿，不要发布。\n\n' + markdown(active);
    try {
      await navigator.clipboard.writeText(text);
      message(dirty ? '已复制，本机保存失败，请导出' : '已复制草稿和指令，未发送', dirty);
    } catch {
      const manual = byId('manual');
      manual.hidden = false;
      manual.value = text;
      manual.select();
      message('请手动复制下方文字', true);
    }
  });

  if (location.hash === '#capture') note.focus();
  window.addEventListener('hashchange', () => {
    if (location.hash === '#capture') startNew();
  });
})();

