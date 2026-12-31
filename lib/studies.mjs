// The same stage can be read in the lab or opened from an article without losing one's place.
export const features = [
  {
    id: 'cinema',
    title: '双屏放映室',
    question: '一句话换了位置，眼睛要多走多远？',
    hint: '把课堂里的三种回应连起来播放。先看左边，再重播看右边，只有答复的位置不同。',
    article: 'code-video-one-reply',
    reading: '讲清一个判断，有时只需要换一句话',
  },
  {
    id: 'first-shot',
    title: '会变的文章',
    question: '先试前 15 秒，还是先试第 40 秒？',
    hint: '拖动时间标记，改变最难一镜的位置。再把笔画拖到写完，看看只检查成品会漏掉什么。',
    article: 'code-video-which-shot-first',
    reading: '用 AI 做视频，第一镜该试哪一镜？',
  },
];

export function articleStudy(slug) {
  if (slug === 'cv-springs-and-pipeline') return features[1];
  return features.find((f) => f.article === slug);
}

const cues = [
  [0, '提议', '同事说了什么？', '同事建议去问小周。此时，我们还不知道谁会发周报。'],
  [136, '纪要', '纪要先给出了一个答案', '「问问小周」能直接写成「小周负责」吗？接下来只看小周的答复。'],
  [311, '未回复', '还没回复', '没有回应，不能据此把任务交给小周。', '还没回复'],
  [
    498,
    '收到',
    '「收到」能说明什么？',
    '假设团队没有特别约定，我们只知道小周看见了消息。他是否愿意接下这件事，还要再问一句。',
    '收到',
  ],
  [
    665,
    '明确答应',
    '「这次」划出了责任的边界',
    '这一回，小周同意了。下次是否也由他负责，仍然要重新确认。',
    '这次我来发',
  ],
];
function cinema() {
  return `<div class="study-cinema">
   <div class="study-film">
    <div class="study-dual">${['答复换位置', '答复留在原位']
      .map(
        (label, j) => `<figure><figcaption><b>${j ? 'B' : 'A'}</b> ${label}<span>课堂假设</span></figcaption>
       <div class="study-frame" data-take="${j}" data-scene="4"><div class="film-top"><span>会议记录</span><span>01　/　周报谁发？</span></div>
       <div class="film-line film-ask"><small>同事</small>问问小周吧。</div>
       <div class="film-line film-memo"><small>纪要</small><span>小周负责。</span></div>
       <div class="film-speech"><small>小周</small><strong>这次我来发</strong>
       <svg viewBox="0 0 145 8" aria-hidden="true"><path d="M3 6 Q43 0 142 3" stroke="#f47442" stroke-width="4" fill="none" stroke-linecap="round"/></svg></div></div></figure>`,
      )
      .join('')}
    </div>
    <div class="film-tools">
     <button type="button" class="film-play" aria-label="从头播放"><span aria-hidden="true">▶</span><b>播放</b></button>
     <button type="button" class="film-reset" title="回到开头" aria-label="回到开头"><svg width="21" height="21" viewBox="0 0 22 22" stroke="currentColor" stroke-width="1.65" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9a8 8 0 1 1 1 7M3 3v6h6"/></svg></button>
     <div class="film-scrub">
       <input type="range" aria-label="播放进度" min="0" max="960" step="1" value="736" class="film-slider" aria-keyshortcuts="Space ArrowLeft ArrowRight" style="--fill:76.67%"/>
       <span class="film-preview" aria-hidden="true" hidden></span><div class="film-ticks">${cues.map(([at, label, , , reply]) => `<button type="button" data-cue="${at}" data-reply="${reply || ''}" style="--at:${(100 * at) / 960}%" title="${(at / 100).toFixed(2)} 秒">${label}</button>`).join('')}</div>
     </div>
     <span class="film-time" aria-hidden="true">7.36 / 9.60 s</span>
     <button class="film-speed" type="button" aria-label="半速播放" aria-pressed="false" title="切换半速或正常播放">1×</button>
    </div>
   </div>
   <div class="film-summary">${cues.map(([, , title, copy], i) => `<div ${i !== 4 ? 'hidden' : ''}><b>${title}</b><p>${copy}</p></div>`).join('')}</div>
 </div>`;
}

function pen(index) {
  return `<figure><figcaption>${index ? '笔尖和墨迹同步' : '笔尖比墨迹快一步'}</figcaption>
  <svg viewBox="0 -33 300 193" aria-hidden="true">
   <path class="study-ink" d="M27 130C34 90 82 55 114 87S46 138 101 68S186 114 219 81Q239 63 246 35" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor" fill="none"/>
   <g class="study-nib"><g transform="rotate(31)"><rect x="-7" y="-67" width="14" height="54" rx="2" fill="var(--ink-primary)"/><rect x="-7" y="-60" width="14" height="4" fill="#82aaff"/><path d="M-7 -13H7L0 0Z" fill="#c6a57a"/><path d="M-2.6 -5H2.6L0 0Z" fill="var(--ink-primary)"/></g></g>
  </svg></figure>`;
}

function firstShot() {
  return `<div class="study-rule">
   <div class="rule-line"><b>假设短片全长 60 秒，最难的是一笔板书。</b><button class="rule-swap" type="button">挪到第 8 秒 ↔</button></div>
   <div class="rule-track"><div><span>原计划试片　0 – 15 s</span></div>
    <span class="rule-pin" aria-hidden="true"><b>40 s</b></span>
    <input type="range" min="0" max="60" step="1" value="40" class="rule-risk" aria-label="最难一镜在第几秒"/>
    ${Array.from({ length: 13 }, (_, i) => `<small style="left:${(i / 12) * 100}%">${String(i * 5).padStart(2, '0')}</small>`).join('')}
   </div>
   <div class="rule-body">
    <div class="rule-lesson" aria-live="polite">
     <div hidden><small>开头已经包含难点</small><h3>先试开头，就能碰到难点。</h3><p>开头的小样可以顺便检验笔尖和墨迹是否对齐。记得让试片包含整笔动作，别在关键帧上截断。</p></div>
     <div><small>前 15 秒里看不到难点</small><h3>先试第 <span>40</span> 秒附近的那一笔。</h3><p>即使前 15 秒的标题做得再好，也验证不了这一笔。先截取落笔到收笔这一小段，试通了再铺开。</p></div>
     <a href="/read/cv-springs-and-pipeline/">回看原来的试片流程 →</a>
    </div>
    <div class="rule-pen">
     <div class="rule-line"><b>看笔写到一半的那一帧</b><button class="rule-finish" type="button">看写完 →</button></div>
     <div class="rule-art">${pen(0)}${pen(1)}</div>
     <label class="rule-line">笔画进度<input type="range" class="rule-stroke" min="0" max="100" value="62"/><span>62%</span></label>
     <p>左边刻意让墨迹落后。右边用笔尖的位置画到当前帧。</p>
    </div>
   </div>
 </div>`;
}
function stage(f) {
  return `<div class="study-stage" data-study="${f.id}"><div class="study-heading"><h2>${f.question}</h2><p>${f.hint}</p></div>${f.id === 'cinema' ? cinema() : firstShot()}</div>`;
}

export function renderArticleStudy(f) {
  if (!f) return '';
  return `<div class="study-inset">
   <button type="button" class="study-launch" aria-haspopup="dialog" aria-controls="study-pop"><span aria-hidden="true">${f.id === 'cinema' ? '▷' : '↔'}</span><b>${f.title}</b><span>${f.id === 'cinema' ? '对照两种剪法' : '试一试选镜与手写'}</span> ↗</button>
   <dialog id="study-pop" class="study-shell" aria-label="${f.title}">
    <div class="study-popbar"><b>${f.title}</b><button type="button" data-dismiss aria-label="关闭实验，回到文章">回到文章　×</button></div>
    ${stage(f)}
    <div class="study-bottom"><a href="/lab/#${f.id}">去个人实验室 →</a></div>
   </dialog>
 </div>`;
}

export function renderFeatured() {
  return `<div class="study-shell" data-study-tabs>
 <div class="study-bar"><h1>个人实验室</h1><nav class="study-switch" aria-label="切换互动实验">${features.map((f) => `<a href="#${f.id}">${f.title}</a>`).join('')}</nav><a href="#focus">更多小实验 ↓</a></div>
 ${features
   .map(
     (f, i) => `<section id="${f.id}" class="study-view" ${i ? 'hidden' : ''}>${stage(f)}
 <div class="study-bottom"><a href="/read/${f.article}/">读原文 · ${f.reading} →</a><a href="#${features[1 - i].id}">${i ? '← 上一项 · 双屏放映室' : '下一项 · 会变的文章 →'}</a></div></section>`,
   )
   .join('')}
 </div>`;
}
