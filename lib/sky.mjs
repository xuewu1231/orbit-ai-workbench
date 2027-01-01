// A shared projected orbit keeps the dots, tracks and focus targets aligned.
const planes = [
  [354, 175, -13],
  [308, 154, 19],
  [252, 119, -13],
  [211, 96, 19],
];
const positions = [null, [1, 199], [0, 320], [1, 335], [0, 72], [2, 154]];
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
  ];
  const rings = planes
    .map(([a, b, tilt], i) => {
      const marks = beads
        .map(([index, theta], j) => {
          if (i !== index) return '';
          const t = (theta * Math.PI) / 180;
          return `<circle cx="${fix(a * Math.cos(t))}" cy="${fix(b * Math.sin(t))}" r="${j % 3 ? 2.35 : 3.8}" fill="${j === 1 || j === 4 ? '#ff9866' : 'currentColor'}" stroke="var(--bg-canvas)" stroke-width="1.3"/>`;
        })
        .join('');
      return `<g data-plane="${[a, b, tilt].join(',')}" transform="translate(390 246) rotate(${tilt})">
     <ellipse rx="${a}" ry="${b}" stroke="currentColor" opacity="0.3" ${i === 3 ? 'stroke-dasharray="2 5"' : ''}/>
     <path d="M-${a} 0a${a} ${b} 0 0 0 ${2 * a} 0" stroke="currentColor" stroke-width="1.35" opacity=".3"/>
     ${marks}${i === 0 ? '<circle class="orbit-tracer" r="3.5" stroke="var(--bg-canvas)" stroke-width="1.4" fill="currentColor"/>' : ''}
   </g>`;
    })
    .join('');
  return `<svg viewBox="0 0 780 500" class="sky-lines" fill="none" aria-hidden="true">
    <defs><pattern id="stardust" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".72" fill="currentColor" opacity=".2"/></pattern>
      <radialGradient id="sky-glow"><stop stop-color="#609bff" stop-opacity=".26"/><stop offset=".58" stop-color="#619cff" stop-opacity=".08"/><stop offset="1" stop-color="#679dff" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="388" cy="246" rx="388" ry="246" fill="url(#sky-glow)"/>
    <ellipse cx="390" cy="246" rx="352" ry="205" fill="url(#stardust)"/>
    <g class="distant-stars" fill="currentColor">${stars}</g>${rings}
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
  return `<svg viewBox="-51 -51 102 102" data-world="${i}" class="orb" fill="none" aria-hidden="true">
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
        const pos = positions[i];
        const depth = pos
          ? Math.sqrt(planes[pos[0]][0] ** 2 - planes[pos[0]][1] ** 2) * Math.sin((pos[1] * Math.PI) / 180)
          : 0;
        return `<button type="button" class="planet" data-depth="${fix(depth)}" data-planet="${id}" aria-pressed="${i === 0}" aria-controls="panel-${id}" style="--x:${fix(x / 7.8)}%;--y:${fix(y / 5)}%;--size:${[20.6, 9, 9.3, 8.1, 6.6, 6.3][i]}%;--hue:${pigments[i][2]}">
        ${sphere(i)}<span>${name}</span>
      </button>`;
      })
      .join('')}
  </div>`;
}

// These tiny diagrams share the material and lighting direction of the main sky.
export function sketch(type) {
  const key = `sk-${type}`;
  const glass = `url(#${key}-glass)`,
    orb = `url(#${key}-sphere)`,
    rim = `url(#${key}-rim)`;
  const shadow = (x, y, w) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="7" fill="url(#${key}-shade)"/>`;
  const ball = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${orb}"/>`;
  const panels = {
    cut: `${shadow(71, 75, 61)}
      <g transform="translate(20 25) skewY(-12)">${seq(
        4,
        (i) => `
       <g class="frame-layer" style="--shift:${(i - 1.5) * 5}px">
       <g transform="translate(${i * 17} ${i * 6})">
         <rect x="2" y="2" width="49" height="39" rx="6" fill="currentColor" opacity="${0.22 + i * 0.18}"/>
         <rect width="49" height="39" rx="6" fill="${i === 3 ? rim : glass}" stroke="${glass}" stroke-width="1.3"/>
         ${i === 3 ? '<path d="M20 11.5Q18 11 18 14V27Q18 30 20 29L34 21Q36 20 34 19Z" fill="#fff"/>' : ''}
       </g></g>`,
      )}
      </g>`,
    product: `${shadow(70, 77, 61)}
      <g stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M25 46H106"/><path d="M43 46C70 46 58 16 91 16H105M48 46C72 46 61 69 96 69" opacity=".63"/>
      <path d="M43 46C70 46 58 16 91 16H105" pathLength="1" class="fork-flash" stroke="white" opacity=".8"/></g>
      <g class="fork-base"><path d="M14 37L38 21L63 37V51L38 67L14 51Z" fill="${rim}"/>
      <path d="M14 37L38 21L63 37L38 53Z" fill="${glass}" stroke="${glass}"/><path d="M14 37L38 53V67L14 51Z" fill="currentColor" opacity=".65"/>
      <ellipse cx="38" cy="37" rx="7" ry="4.5" fill="currentColor"/></g>
      <g class="fork-tip">${ball(104, 16, 10)}</g>${ball(115, 46, 8)}${ball(96, 69, 7)}`,
    taste: `${shadow(69, 75, 56)}
      <g transform="translate(70 42) rotate(-28)">${seq(
        12,
        (i) => `
        <g class="lens-part" style="--shift:${(i - 5.5) * 1.15}px"><ellipse cx="${(i - 5.5) * 6.5}" rx="17" ry="26" fill="${glass}" fill-opacity=".36" stroke="${rim}" stroke-width="2.7"/>
        <ellipse cx="${(i - 5.5) * 6.5}" cy="-1" rx="16" ry="25" stroke="#fff" stroke-opacity=".8" stroke-width=".85"/></g>`,
      )}
         ${ball(36, 0, 8)}
      </g>`,
    eval: `${shadow(70, 76, 58)}
      <g transform="translate(18 18)">
        <rect x="0" y="6" width="66" height="44" rx="9" fill="${glass}" stroke="${rim}" stroke-width="1.6"/>
        <path d="M14 23H48M14 34H36" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>
        <circle cx="78" cy="28" r="20" fill="${rim}" fill-opacity=".22" stroke="${rim}" stroke-width="2"/>
        <path d="M70 28.5L76 34.5L88 21.5" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        ${ball(98, 14, 7)}
      </g>`,
    metric: `${shadow(70, 76, 58)}
      <g transform="translate(22 14)">
        <rect x="4" y="28" width="18" height="28" rx="5" fill="${glass}" stroke="${rim}" stroke-width="1.4"/>
        <rect x="30" y="14" width="18" height="42" rx="5" fill="${rim}" stroke="#fff" stroke-opacity=".7" stroke-width="1.2"/>
        <rect x="56" y="21" width="18" height="35" rx="5" fill="${glass}" stroke="${rim}" stroke-width="1.4"/>
        <path d="M13 22L39 9L65 16L88 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3 4"/>
        ${ball(88, 8, 8)}
      </g>`,
    blindspot: `${shadow(70, 76, 56)}
      <g transform="translate(70 42)">
        <circle r="27" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 5" opacity=".55"/>
        <circle r="17" fill="${glass}" stroke="${rim}" stroke-width="1.8"/>
        ${ball(-4, -2, 7)}${ball(26, -14, 8)}
      </g>`,
    attention: `${shadow(70, 76, 58)}
      <g transform="translate(18 16)" stroke="currentColor" stroke-linecap="round">
        <path d="M10 12H48L62 27M10 27H62M10 42H48L62 27" stroke-width="2" opacity=".45"/>
        <rect x="58" y="13" width="24" height="28" rx="7" fill="${glass}" stroke="${rim}" stroke-width="1.7"/>
        <path d="M82 27H98" stroke-width="2.6"/>
        ${ball(102, 27, 8)}
      </g>`,
  };
  return `<svg class="q-art" viewBox="0 0 140 86" aria-hidden="true" fill="none">
   <defs>
    <linearGradient id="${key}-glass" x1="0" x2=".56" y1="0" y2="1"><stop stop-color="#fff"/><stop offset=".82" stop-color="currentColor" stop-opacity=".38"/><stop offset="1" stop-color="currentColor" stop-opacity=".72"/></linearGradient>
    <linearGradient id="${key}-rim" x1=".18" x2=".78" y1=".02" y2="1"><stop stop-color="white"/><stop offset=".44" stop-color="currentColor"/><stop offset=".84" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity=".59"/></linearGradient>
    <radialGradient id="${key}-sphere" cx=".3" cy=".17" r=".91"><stop stop-color="#fff"/><stop stop-color="currentColor" offset=".64"/><stop offset="1" stop-color="#0b4866"/></radialGradient>
    <radialGradient id="${key}-shade"><stop stop-color="currentColor" stop-opacity=".18"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient>
   </defs>${panels[type] || panels.cut}</svg>`;
}
