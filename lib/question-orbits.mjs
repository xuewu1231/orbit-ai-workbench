import { sphere } from './sky.mjs';

// Each entry is an editorial connection to public material. Open questions have no target.
const stories = {
  cut: [
    {
      reason: '我怎么想',
      title: '只换一句话',
      explain: '纪要里写着「小周负责」，提议和人名留在原位，只换小周的答复。观众只需判断一件事，他答应了吗？',
      tip: '把不变的部分留在原地，让变化自己说话。',
      href: '/read/code-video-one-reply/',
      link: '读《讲清一个判断，有时只需要换一句话》',
    },
    {
      reason: '外部做法',
      title: '用代码做短片',
      explain: '一篇用 Antigravity 做财经短片的记录，列出了好几种制作路线。它适合用来比较实现成本。',
      tip: '能把镜头做出来，和观众能不能跟上镜头，是两次不同的检验。',
      href: '/read/antigravity-code-video/',
      link: '看收录的制作记录',
    },
    {
      reason: '借一个原理',
      title: '方向性空间转场',
      explain: '界面往左推入下一层，返回时从相反方向退出来。人可以借运动方向理解两层内容的关系。',
      tip: '如果上下两句只差一个承诺，切换空间会不会暗示话题也换了？',
      href: '/vocabulary/?term=directional-motion',
      link: '看交互词典',
    },
    {
      reason: '还缺实测',
      title: '观众怎么复述',
      explain: '目前有课堂试样。可以让两组没看过的人分别看一版，再问「谁答应了什么，答应了几次？」',
      tip: '这里还没有真实观众的回答。两种剪法同时放给一个人看，适合找区别，不能据此证明哪版效果好。',
    },
    {
      reason: '动手检验',
      title: '同一句，两种剪法',
      explain: '这次只改答复出现的位置。拖动时间轴，比较「收到」换成「这次我来发」时，眼睛有没有多走一段路。',
      tip: '先正常播放，再退回切换前后，看看哪一刻需要重新找字。',
      href: '/lab/#cinema',
      link: '打开双屏放映室',
    },
  ],
  taste: [
    {
      reason: '我怎么想',
      title: '把感觉说清楚',
      explain:
        '把「高级一点」拆开看。眼前有几个主角？标题、说明、按钮分别抢了多少注意力？这是我们能交给 AI 的具体判断。',
      tip: '先说出哪里在抢视线，再决定加什么、删什么。',
      href: '/read/spec-ui-aesthetic/',
      link: '看原创界面与审美规范',
    },
    {
      reason: '外部做法',
      title: '提取视觉语言',
      explain:
        '收藏里的 extract-taste 尝试从网页、图片和视频中提取可复用的审美线索。我们可以拿同一个画面去检验它。',
      tip: '如果把颜色换掉，仍能一眼看出最重要的内容，可能是层级在起作用。',
      href: '/read/extract-taste-ui-skill/',
      link: '看这篇工具拆解',
    },
    {
      reason: '借一个原理',
      title: '单焦点信息层级',
      explain: '对照几种主次安排。每一个元素都很精致时，整页仍可能失去重点。',
      tip: '借到封面上，先问读者第一眼是看到人脸、标题，还是装饰。',
      href: '/vocabulary/?term=visual-hierarchy',
      link: '打开词典对照',
    },
    {
      reason: '还缺实测',
      title: '同一张封面',
      explain: '下次有可以公开的封面，保留同一张照片和标题，做一版只弱化次要文字的对照。',
      tip: '先请人说出第一眼读到什么，再看标题有没有被完整理解。这里没有实际封面测试结果。',
    },
    {
      reason: '动手检验',
      title: '只改一个变量',
      explain: '试试把标题、引文和出处放在一起，观察字号、留白和对比度分别改变了什么。',
      tip: '描述看见的变化，别急着给审美打总分。',
      href: '/lab/#hierarchy',
      link: '试一试层级变化',
    },
  ],
  product: [
    {
      reason: '我怎么想',
      title: '先定义任务',
      explain: '我们给 AI 写任务时，会先讲边界、验收和跑偏时的处理办法。这是一种能被观察的能力。',
      tip: '给同一条模糊需求，看他先追问哪个事实，以及答案会怎样改变方案。',
      href: '/read/spec-coding-definition/',
      link: '读任务定义与协作规范',
    },
    {
      reason: '外部观察',
      title: '企业在招谁',
      explain: '对照一组 AI 产品经理的招聘要求，先分清模型、平台与应用方向。不同岗位看重的东西并不完全相同。',
      tip: '招聘要求描述岗位期待。还要看这个人做过的具体取舍。',
      href: '/read/ai-pm-jobs-2026/',
      link: '看招聘研究原文',
    },
    {
      reason: '借一个原理',
      title: '改动逐行确认',
      explain: '让人看见 AI 究竟改了哪一行，再判断是否接受。它把用户的核对成本放回了产品设计里。',
      tip: '候选人讲「一键自动化」时，可以请他指出一次错改，用户会在哪里发现。',
      href: '/vocabulary/?term=diff-approval',
      link: '对照词典里的改动审批',
    },
    {
      reason: '还缺实测',
      title: '一个反例',
      explain: '可以把「AI 一分钟交付」做成一个拆解选题。保留产生错误、发现错误、纠正错误的完整过程。',
      tip: '目前还缺具体作品和观众反馈。这是一条待检验的选题。',
    },
    {
      reason: '动手检验',
      title: '算上复核时间',
      explain: '手工用 6 分钟，AI 用 2 分钟，再加多少复核时间，两者就一样快？',
      tip: '当复核用了 4 分钟，节省的时间正好用完。这组数是演示假设。',
      href: '/lab/#time',
      link: '打开时间实验',
    },
  ],
};
const satellites = [
  ['沉淀系统', 19, 31],
  ['阅读系统', 53, 15],
  ['收藏系统', 83, 36],
  ['创作系统', 72, 78],
  ['个人实验室', 26, 79],
];
const topics = { cut: ['转场与理解', 0], product: ['产品能力', 1], taste: ['设计与审美', 3] };
export function topicSwitch(questions) {
  return `<nav class="study-switch" aria-label="切换问题">${questions.map((q) => `<a href="#${q.id}">${topics[q.id][0]}</a>`).join('')}</nav>`;
}

export function renderTrail(q) {
  const nodes = stories[q.id],
    [title, color] = topics[q.id],
    prefix = `trail-${q.id}`;
  return `<div class="study-heading"><h2>${q.title}</h2><p>沿着星轨，看看已有的线索和还缺的证据。</p></div>
 <div class="trail" data-trail>
   <div class="trail-chart" role="group" aria-label="五个系统的线索，用方向键切换">
     <div class="trail-key"><i></i>已有材料<i class="is-open"></i>待验证</div>
     <svg class="trail-sky" viewBox="0 0 720 470" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true">
       <g opacity=".26">
        <ellipse cx="360" cy="235" rx="249" ry="160" transform="rotate(-6 360 235)"/>
        <ellipse cx="360" cy="235" rx="318" ry="117" transform="rotate(-21 360 235)" stroke-dasharray="5 6"/>
        <ellipse cx="360" cy="235" rx="280" ry="153" transform="rotate(24 360 235)" stroke-dasharray="2 6"/>
       </g>
       ${satellites.map(([, x, y], i) => `<path class="trail-arc ${i === 0 ? 'chosen' : ''}" pathLength="1" d="M360 225 Q${(x * 7.2 + 360) / 2 + 32} ${(y * 4.7 + 225) / 2 - 37} ${x * 7.2} ${y * 4.7}"/>`).join('')}
     </svg>
     <div class="trail-core">${sphere(color)}<b>${title}</b></div>
     ${nodes
       .map(({ title, href }, i) => {
         const [system, x, y] = satellites[i];
         return `<button type="button" class="trail-point" aria-controls="${prefix}-${i}" aria-pressed="${i === 0}" style="--x:${x}%;--y:${y}%;--i:${i}"><i class="${href ? '' : 'is-open'}"></i><span><small>${system}</small><b>${title}</b></span></button>`;
       })
       .join('')}
   </div>
   <div class="trail-panel">
     <div class="trail-pages" aria-live="polite" aria-atomic="true">
       ${nodes
         .map(
           (
             { title, explain, reason, tip, href, link },
             i,
           ) => `<div class="trail-story" id="${prefix}-${i}" ${i ? 'hidden' : ''}>
       <div class="trail-type">${satellites[i][0]}　/　${reason}<span>0${i + 1} / 05</span></div>
       <h3>${title}</h3><p>${explain}</p><p class="trail-note">${tip}</p>
       ${href ? `<a href="${href}">${link} <span>→</span></a>` : '<small>○　等待真实作品反馈</small>'}</div>`,
         )
         .join('')}
     </div>
     <div class="trail-step"><button type="button" data-next="-1">←　上一条</button>
      <span aria-hidden="true">${nodes.map((_, i) => `<i class="${i === 0 ? 'chosen' : ''}"></i>`).join('')}</span>
      <button type="button" data-next="1">下一条　→</button></div>
   </div>
 </div>`;
}
