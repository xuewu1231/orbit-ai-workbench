// A shared projected orbit keeps the dots, tracks and focus targets aligned.
const planes = [
  [354, 175, -13],
  [308, 154, 19],
  [252, 119, -13],
  [211, 96, 19],
];
const positions = [null, [1, 199], [0, 320], [1, 335], [0, 82], [2, 154]];
const pigments = [
  ['#ebfaff', '#9ccfff', '#347bfa', '#1946db', '#071c85'],
  ['#e5fff6', '#8af1d9', '#1cbaa1', '#078d8c', '#02516c'],
  ['#fff4d7', '#ffc785', '#ff894e', '#e64f29', '#ab3025'],
  ['#fff5ff', '#ddc7ff', '#ab85ff', '#7954de', '#41238c'],
  ['#fffcdc', '#ffe794', '#ffbc37', '#fa831b', '#bc550f'],
  ['#e1fbff', '#a4e7ff', '#4cb2fa', '#2672dc', '#223b87'],
];

function project([plane, angle]) {
  const [a, b, tilt] = planes[plane];
  const t = (angle * Math.PI) / 180,
    r = (tilt * Math.PI) / 180;
  const x = a * Math.cos(t),
    y = b * Math.sin(t);
  return [390 + x * Math.cos(r) - y * Math.sin(r), 246 + x * Math.sin(r) + y * Math.cos(r)];
}
const seq = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
const fix = (n) => Number(n.toFixed(2));

function sky() {
  const rings = planes
    .map(
      ([a, b, tilt], i) =>
        `<ellipse rx="${a}" ry="${b}" transform="translate(390 246) rotate(${tilt})" stroke="currentColor" opacity="${i === 3 ? 0.28 : 0.48}" ${i === 3 ? 'stroke-dasharray="2 5"' : ''}/>`,
    )
    .join('');
  const stars = seq(96, (i) => {
    const x = 19 + ((i * 137 + i * i * 33) % 745),
      y = 20 + ((i * 277 + i * i * 19) % 450);
    if (x < 110 && y < 46) return '';
    return i % 9
      ? `<circle cx="${x}" cy="${y}" r="${i % 4 === 0 ? 1.5 : 0.8}" opacity="${0.24 + (i % 5) * 0.1}"/>`
      : `<path d="M0 -6Q.6 0 6 0Q.6 .6 0 6Q-.6 .6 -6 0Q-.6 -.6 0 -6Z" transform="translate(${x} ${y})" opacity=".74"/>`;
  });
  const beads = [
    [0, 13],
    [0, 182],
    [0, 254],
    [0, 115],
    [1, 285],
    [1, 145],
    [1, 74],
    [2, 249],
    [2, 27],
    [2, 127],
    [3, 211],
    [3, 305],
  ]
    .map((coord, i) => {
      const [x, y] = project(coord).map(fix);
      return `<circle cx="${x}" cy="${y}" r="${i % 3 ? 2.6 : 4.5}" fill="${i === 4 || i === 1 ? '#ff9866' : 'currentColor'}" stroke="var(--bg-canvas)" stroke-width="1.4"/>`;
    })
    .join('');
  return `<svg viewBox="0 0 780 500" class="sky-lines" fill="none" aria-hidden="true">
    <defs><pattern id="stardust" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".72" fill="currentColor" opacity=".2"/></pattern>
      <radialGradient id="sky-glow"><stop stop-color="#609bff" stop-opacity=".26"/><stop offset=".58" stop-color="#619cff" stop-opacity=".08"/><stop offset="1" stop-color="#679dff" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="388" cy="246" rx="388" ry="246" fill="url(#sky-glow)"/>
    <ellipse cx="390" cy="246" rx="352" ry="205" fill="url(#stardust)"/>
    <g fill="currentColor">${stars}</g>${rings}${beads}
    <g transform="translate(390 246) rotate(-13)" fill="currentColor">
      <circle class="orbit-tracer" r="3.5" stroke="var(--bg-canvas)" stroke-width="1.4"/>
    </g>
    <g stroke="currentColor" opacity=".3"><ellipse cx="390" cy="246" rx="377" ry="209" transform="rotate(-13 390 246)" stroke-dasharray="2 5"/></g>
  </svg>`;
}

// Latitudes curve around the light source, so the engraved texture follows the sphere.
export function sphere(i) {
  const colors = pigments[i],
    id = `planet-${i}`;
  const ring = i === 0 || i === 3 || i === 5;
  const rows = [68, 26, 18, 22, 26, 15][i];
  const texture = seq(rows, (j) => {
    const y = ((j + 0.5) * 100) / rows - 50;
    const x = Math.sqrt(2500 - y * y);
    const depth = x * (i === 2 ? 0.24 : 0.37);
    return `<path d="M${fix(-x)} ${fix(y)} q${fix(x)} ${fix(depth)} ${fix(x * 2)} 0" stroke="${j % 4 === 0 ? '#fff' : colors[4]}" stroke-opacity="${i === 2 && j % 3 === 0 ? 0.24 : 0.18}" stroke-width="${i === 0 ? 0.4 : i === 2 ? 2.8 : 1.1}"/>`;
  });
  const edge = `<path d="M-86 0a86 14 0 0 0 172 0" stroke="white" stroke-width="1.35"/><path d="M-87 0a87 15 0 0 0 174 0" stroke="${colors[2]}" stroke-width=".72"/>`;
  return `<svg viewBox="-51 -51 102 102" class="orb" fill="none" aria-hidden="true">
    <defs><radialGradient id="${id}" cx=".26" cy=".13" r=".92">${colors.map((c, j) => `<stop stop-color="${c}" offset="${[0, 0.29, 0.61, 0.85, 1][j]}"/>`).join('')}</radialGradient></defs>
    ${ring ? `<g transform="rotate(-18)" stroke="${colors[2]}"><ellipse rx="86" ry="14" stroke-width=".7"/><ellipse rx="97" ry="18" stroke-opacity=".6" stroke-width=".5"/><circle cx="70" cy="-12.4" r="2.8" fill="${colors[2]}"/></g>` : ''}
    <circle r="50" fill="url(#${id})"/>
    <g transform="rotate(${[-18, 29, -21, 15, 49, -9][i]})">${texture}</g>
    ${ring ? `<g transform="rotate(-18)">${edge}<path d="M-97 0a97 18 0 0 0 194 0" stroke="${colors[1]}" stroke-width=".65"/></g>` : ''}
    ${i === 0 ? '<g transform="rotate(-18)"><circle cx="-69" cy="8.5" r="3.2" fill="#ff9850"/><circle cx="51" cy="11.3" r="1.8" fill="#e8f8ff"/></g>' : ''}
  </svg>`;
}

export function renderSky(modules) {
  return `<div class="sky" role="group" aria-label="选择一个系统查看内容">
    ${sky()}
    ${modules
      .map(({ id, name }, i) => {
        const [x, y] = positions[i] ? project(positions[i]) : [390, 246];
        return `<button type="button" class="planet" data-planet="${id}" aria-pressed="${i === 0}" aria-controls="panel-${id}" style="--x:${fix(x / 7.8)}%;--y:${fix(y / 5)}%;--size:${[19, 8.2, 8.7, 7.4, 6.3, 5.6][i]}%;--hue:${pigments[i][2]}">
        ${sphere(i)}<span>${name}</span>
      </button>`;
      })
      .join('')}
  </div>`;
}

// Small, purpose-drawn illustrations for the three public research questions.
export function sketch(type) {
  const panels = {
    cut: `${seq(4, (i) => `<g transform="translate(${16 + i * 18} ${27 - i * 4})"><rect x="0" y="0" width="52" height="38" rx="5" fill="var(--paper)" stroke="currentColor" opacity="${0.24 + i * 0.23}"/><circle cx="${13 + i * 4}" cy="18" r="6" fill="currentColor" opacity=".7"/></g>`)}<path d="M85 25l18 9-18 10z" fill="currentColor"/>`,
    product:
      '<g stroke="currentColor" stroke-width="1.6"><path d="M12 43H44C69 43 68 15 91 15h27M44 43C69 43 68 71 91 71h27" stroke-dasharray="3 3"/><path d="M44 43h72m-6-6 6 6-6 6"/><path d="M43 23l20 20-20 20-20-20Z" fill="var(--paper)"/><circle cx="43" cy="43" r="5" fill="currentColor"/><circle cx="96" cy="15" r="5" fill="var(--paper)"/><circle cx="96" cy="71" r="5" fill="var(--paper)"/></g>',
    taste: `<g transform="translate(71 42) rotate(-32)">${seq(17, (i) => `<ellipse cx="${(i - 8) * 3.9}" rx="18" ry="29" stroke="currentColor" opacity="${0.3 + i * 0.04}"/>`)}</g>`,
  };
  return `<svg class="q-art" viewBox="0 0 140 86" aria-hidden="true" fill="none">${panels[type]}</svg>`;
}
