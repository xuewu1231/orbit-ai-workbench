import { sphere } from './sky.mjs';

const satellites = [
  ['沉淀系统', 19, 31],
  ['阅读系统', 53, 15],
  ['收藏系统', 83, 36],
  ['创作系统', 72, 78],
  ['个人实验室', 26, 79],
];

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function topicSwitch(questions) {
  return `<nav class="study-switch" aria-label="切换问题">${questions
    .map((q) => `<a href="#${esc(q.id)}">${esc(q.name || q.topic)}</a>`)
    .join('')}</nav>`;
}

function renderRefraction(q) {
  const ref = q.refraction;
  if (!ref || (!ref.askA && !ref.realB)) return '';
  return `<div class="q-refract" aria-label="表层提问与底层真问题对照">
    <div class="q-refract-grid">
      <div class="q-refract-col is-surface">
        <span class="q-refract-tag">我们常问 A · 表层问题</span>
        <p>${esc(ref.askA)}</p>
      </div>
      <div class="q-refract-arrow" aria-hidden="true">→</div>
      <div class="q-refract-col is-real">
        <span class="q-refract-tag">其实是 B · 真正卡住的地方</span>
        <p>${esc(ref.realB)}</p>
      </div>
    </div>
    ${ref.why ? `<p class="q-refract-why"><b>为什么会问偏：</b>${esc(ref.why)}</p>` : ''}
  </div>`;
}

export function renderTrail(q) {
  const nodes = (q.stories || []).slice(0, 5);
  const title = q.name || q.topic || q.id;
  const color = Number.isInteger(q.color) ? q.color : 0;
  const prefix = `trail-${q.id}`;
  return `<div class="study-heading">
    <div class="study-kicker"><span>${esc(q.topic)}</span><i>·</i><span>问题折射与五系统线索</span></div>
    <h2>${esc(q.title)}</h2>
    ${renderRefraction(q)}
  </div>
 <div class="trail" data-trail>
   <div class="trail-chart" role="group" aria-label="五个系统的线索，用方向键切换">
     <div class="trail-key"><i></i>已有材料<i class="is-open"></i>待验证</div>
     <svg class="trail-sky" viewBox="0 0 720 470" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true">
       <g opacity=".26">
        <ellipse cx="360" cy="235" rx="249" ry="160" transform="rotate(-6 360 235)"/>
        <ellipse cx="360" cy="235" rx="318" ry="117" transform="rotate(-21 360 235)" stroke-dasharray="5 6"/>
        <ellipse cx="360" cy="235" rx="280" ry="153" transform="rotate(24 360 235)" stroke-dasharray="2 6"/>
       </g>
       ${satellites
         .slice(0, nodes.length)
         .map(
           ([, x, y], i) =>
             `<path class="trail-arc ${i === 0 ? 'chosen' : ''}" pathLength="1" d="M360 225 Q${(x * 7.2 + 360) / 2 + 32} ${(y * 4.7 + 225) / 2 - 37} ${x * 7.2} ${y * 4.7}"/>`,
         )
         .join('')}
     </svg>
     <div class="trail-core">${sphere(color)}<b>${esc(title)}</b></div>
     ${nodes
       .map(({ title: nodeTitle, href }, i) => {
         const [system, x, y] = satellites[i];
         return `<button type="button" class="trail-point" aria-controls="${prefix}-${i}" aria-pressed="${i === 0}" style="--x:${x}%;--y:${y}%;--i:${i}"><i class="${href ? '' : 'is-open'}"></i><span><small>${esc(system)}</small><b>${esc(nodeTitle)}</b></span></button>`;
       })
       .join('')}
   </div>
   <div class="trail-panel">
     <div class="trail-pages" aria-live="polite" aria-atomic="true">
       ${nodes
         .map(
           ({ title: nodeTitle, explain, reason, tip, href, link }, i) => `<div class="trail-story" id="${prefix}-${i}" ${i ? 'hidden' : ''}>
       <div class="trail-type">${esc(satellites[i][0])}　/　${esc(reason)}<span>0${i + 1} / 0${nodes.length}</span></div>
       <h3>${esc(nodeTitle)}</h3><p>${esc(explain)}</p><p class="trail-note">${esc(tip)}</p>
       ${href ? `<a href="${esc(href)}">${esc(link)} <span>→</span></a>` : '<small>○　等待真实作品反馈</small>'}</div>`,
         )
         .join('')}
     </div>
     <div class="trail-step"><button type="button" data-next="-1">←　上一条</button>
      <span aria-hidden="true">${nodes.map((_, i) => `<i class="${i === 0 ? 'chosen' : ''}"></i>`).join('')}</span>
      <button type="button" data-next="1">下一条　→</button></div>
   </div>
 </div>`;
}
