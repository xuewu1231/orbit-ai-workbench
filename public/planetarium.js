// Orthographic ray casting. The SVG underneath remains a complete, keyboard-accessible
// map on machines with no GPU. Render just the six bounding quads, only on demand.
(() => {
  const home = document.querySelector('.sky');
  const charts = [...document.querySelectorAll('.trail-chart')];
  if (!home && !charts.length) return;
  const vertex = `#version 300 es
    uniform vec2 center;
    uniform vec2 scale;
    out vec2 xy;
    void main(){
      vec2 p = vec2(float(gl_VertexID & 1),float(gl_VertexID >> 1))*2.-1.;
      xy=p*vec2(2.18,1.57);
      gl_Position=vec4(center+xy*scale,0.,1.);
    }`;
  const fragment = `#version 300 es
    precision highp float;
    in vec2 xy;
    uniform int kind;
    uniform float px;
    uniform vec2 camera;
    uniform float highlight;
    out vec4 frag;

    float hash3(vec3 v){
      vec3 p=fract(v*vec3(.1031,.11369,.13787));
      p+=dot(p,p.yzx+19.19);
      return fract((p.x+p.y)*p.z);
    }
    float field(vec3 v){
      vec3 i=floor(v),t=fract(v);
      t=t*t*(3.-2.*t);
      vec3 e=vec3(1,0,0);
      return mix(
        mix(mix(hash3(i),hash3(i+e),t.x),mix(hash3(i+e.yxy),hash3(i+e.xxy),t.x),t.y),
        mix(mix(hash3(i+e.yyx),hash3(i+e.xyx),t.x),mix(hash3(i+e.yxx),hash3(i+1.),t.x),t.y),t.z);
    }
    float clouds(vec3 p){
      float k=.55,r=0.;
      for(int i=0;i<4;i++){
        r+=k*field(p);
        p=p.yzx*2.07+vec3(1.9,4.8,3.7);
        k*=.48;
      }
      return r;
    }
    vec3 palette(float t){
      vec3 low=vec3(.025,.065,.34),mid=vec3(.065,.31,.94),high=vec3(.51,.85,1.);
      if(kind==1){low=vec3(.015,.21,.31);mid=vec3(.015,.69,.62);high=vec3(.76,1.,.86);}
      if(kind==2){low=vec3(.55,.055,.095);mid=vec3(1.,.39,.12);high=vec3(1.,.91,.57);}
      if(kind==3){low=vec3(.17,.048,.48);mid=vec3(.55,.33,.98);high=vec3(.96,.76,1.);}
      if(kind==4){low=vec3(.77,.24,.018);mid=vec3(1.,.64,.07);high=vec3(1.,.98,.66);}
      if(kind==5){low=vec3(.016,.22,.52);mid=vec3(.045,.61,1.);high=vec3(.68,.99,1.);}
      return mix(mix(low,mid,smoothstep(0.,.55,t)),high,smoothstep(.44,1.,t));
    }
    float edge(float r,float a,float b,float width){
      return smoothstep(a-width,a+width,r)*(1.-smoothstep(b-width,b+width,r));
    }
    // Premultiplied source over; the far half of the disc must disappear behind the body.
    vec4 over(vec3 base,float alpha,vec4 back){return vec4(base*alpha,alpha)+(1.-alpha)*back;}
    void main(){
      float phi=kind==0?.33:kind==1?-.42:kind==2?.16:kind==3?-.37:kind==4?.6:.32;
      phi+=camera.x*.045+highlight*.026;
      float ca=cos(phi),sa=sin(phi);
      mat2 orient=mat2(ca,-sa,sa,ca);
      vec2 p=orient*xy;
      float r=length(p);
      float opening=(kind==0?.255:kind==3?.235:.29)+camera.y*.05;
      vec3 axis=vec3(0.,sqrt(1.-opening*opening),opening);
      vec3 sun=normalize(vec3(orient*vec2(-.64,.77),.52));
      vec3 eye=vec3(0.,0.,1.);
      bool hasRing=kind==0||kind==3||kind==5;
      float limit=kind==0?1.91:1.7;
      vec3 ringPoint=vec3(p,-p.y*axis.y/axis.z);
      float distanceRing=length(ringPoint);
      float width=clamp(.65*fwidth(distanceRing),.002,.055);
      float alpha=0.;
      vec3 ringColor=vec3(0.);
      if(hasRing&&distanceRing<limit+.12&&distanceRing>1.075){
        float a=distanceRing;
        float t=(a-1.14)/(limit-1.14);
        float strands=.5+.5*sin(a*115.)*cos(57.*a);
        float mainBand=edge(t,.08,.63,width);
        float narrow=edge(t,.68,.84,width);
        alpha=clamp((.64+.24*strands)*mainBand+.76*narrow+
          edge(t,.91,.94,width)*.8+.56*edge(t,-.014,.015,width),0.,1.);
        float lit=smoothstep(.9,1.08,length(ringPoint-sun*min(dot(sun,ringPoint),0.)));
        vec3 ice=palette(.74+.15*strands);
        ringColor=mix(palette(.20),mix(ice,vec3(.96,.99,1.),.32+.22*cos(t*18.)),lit);
        ringColor+=.13*smoothstep(.3,1.5,-ringPoint.x)*lit;
        alpha*=.86+.14*smoothstep(-.5,.7,ringPoint.z);
      }
      vec4 scene=vec4(0.);
      if(ringPoint.z<0.)scene=over(ringColor,alpha,scene);
      if(r<1.+px){
        vec3 n=normalize(vec3(p,sqrt(max(0.,1.-r*r))));
        float latitude=dot(n,axis);
        vec3 local=vec3(n.x,latitude,dot(n,vec3(0.,-axis.z,axis.y)));
        vec3 position=local+vec3(camera.x*.15,0.,float(kind)*12.);
        float flow=clouds(position*2.2);
        float bend=clouds(position*4.1+vec3(flow*1.6,flow*.8,0.));
        float m=latitude+(bend-.48)*.20+(flow-.45)*.21;
        float waves=sin(m*18.)*.061+sin(m*39.)*.042+sin(m*76.)*.036;
        float veil=clouds(vec3(m*33.,position.x*2.5,position.z*1.8));
        float marble=.51+waves+(veil-.45)*.46+(flow-.46)*.20;
        marble+=.22*exp(-pow(abs(m-.22)*10.,2.))-.11*exp(-pow(abs(m+.42)*14.,2.));
        if(kind==1||kind==4)marble=mix(marble,.43+(bend-.36)*.99,.68);
        float ndl=dot(n,sun);
        float day=smoothstep(-.39,.94,ndl);
        vec3 paint=palette(clamp(marble+.20*day-.10,0.,1.));
        vec3 color=paint*(.48+.58*day)+palette(.1)*.18;
        // The planet also receives an annular shadow from the ring plane.
        if(hasRing&&latitude<0.){
          vec3 hit=n-sun*latitude/dot(sun,axis);
          float mask=edge(length(hit),1.19,limit-.08,.058);
          color*=1.-mask*.37*smoothstep(-.18,.2,ndl);
        }
        float rim=pow(1.-max(0.,n.z),2.);
        float glint=pow(max(dot(n,normalize(sun+eye)),0.),18.);
        color=mix(color,vec3(.93,.98,1.),.27*glint);
        color+=palette(.83)*(.46*rim+.17*pow(max(-n.y,0.),6.));
        color+=vec3(.42,.52,.61)*pow(max(ndl,0.),8.)*.38;
        scene=over(clamp(color,0.,1.),1.-smoothstep(1.-px,1.+px,r),scene);
      }
      if(ringPoint.z>=0.)scene=over(ringColor,alpha,scene);
      frag=scene;
    }`;

  function programFor(gl) {
    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return null;
    }
    gl.useProgram(program);
    return Object.fromEntries(
      ['center', 'scale', 'kind', 'camera', 'highlight', 'px'].map((key) => [
        key,
        gl.getUniformLocation(program, key),
      ]),
    );
  }

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.className = 'planet-surface';
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    powerPreference: 'low-power',
  });
  if (!gl) return;
  let locations = programFor(gl);
  if (!locations) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const planets = [...document.querySelectorAll('.sky .planet')].map((el) => ({
    el,
    kind: Number(el.querySelector('svg').dataset.world),
    depth: Number(el.dataset.depth),
    x: parseFloat(el.style.getPropertyValue('--x')) * 0.01,
    y: parseFloat(el.style.getPropertyValue('--y')) * 0.01,
    radius: parseFloat(el.style.getPropertyValue('--size')) * 0.005,
    hover: 0,
  }));
  const tracks = [...document.querySelectorAll('[data-plane]')].map((el) => {
    const [a, b, tilt] = el.dataset.plane.split(',').map(Number);
    const rad = (tilt * Math.PI) / 180;
    return { el, c: Math.cos(rad), s: Math.sin(rad), depth: Math.sqrt(a * a - b * b) / b };
  });
  let host,
    chartKind = 0,
    frame = 0,
    last = 0,
    visible = true,
    hovered = null;
  let x = 0,
    y = 0,
    toX = 0,
    toY = 0;
  const drawPlanet = (u, v, r, kind, emphasis) => {
    gl.uniform2f(locations.center, u * 2 - 1, 1 - v * 2);
    gl.uniform2f(locations.scale, 2 * r, (2 * r * canvas.width) / canvas.height);
    gl.uniform1f(locations.highlight, emphasis);
    gl.uniform1f(locations.px, 0.78 / (canvas.width * r));
    gl.uniform1i(locations.kind, kind);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  function draw(now) {
    frame = 0;
    if (!locations || !host || !visible || document.hidden || gl.isContextLost()) return;
    const delta = Math.min(48, Math.max(1, now - last));
    last = now;
    let moving = false;
    const ease = (a, b) => {
      if (still.matches || Math.abs(a - b) < 0.002) return b;
      moving = true;
      return a + (b - a) * (1 - Math.exp(-delta / 91));
    };
    x = ease(x, still.matches ? 0 : toX);
    y = ease(y, still.matches ? 0 : toY);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(locations.camera, x, y);
    if (home) {
      // A tilted circular plane has depth sin(t) * sqrt(a² - b²). Shear
      // the ellipse by the same depth as its satellites, including the beads.
      const yaw = x * 0.049,
        pitch = y * 0.036;
      for (const { el, c, s, depth } of tracks) {
        el.setAttribute('transform', `matrix(${c} ${s} ${-s + depth * yaw} ${c + depth * pitch} 390 246)`);
      }
      for (const p of planets) {
        const u = p.x + (p.depth * yaw) / 780,
          v = p.y + (p.depth * pitch) / 500;
        const on = p.el.getAttribute('aria-pressed') === 'true';
        p.hover = ease(p.hover, hovered === p.el || p.el.matches(':focus-visible') ? 1 : on ? 0.48 : 0);
        p.el.style.left = `${u * 100}%`;
        p.el.style.top = `${v * 100}%`;
        drawPlanet(u, v, p.radius * (1 + p.hover * 0.11), p.kind, p.hover);
      }
    } else drawPlanet(0.5, 0.5, 0.5 / 4.38, chartKind, 0);
    host.classList.add('is-spatial');
    if (moving) request();
  }
  function request() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function resize() {
    if (!host) return;
    const density = Math.min(2, Math.max(1.5, devicePixelRatio));
    const width = Math.round(canvas.clientWidth * density),
      height = Math.round(canvas.clientHeight * density);
    if (width < 1 || height < 1) return;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    request();
  }
  const size = new ResizeObserver(resize);
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    request();
  });
  function mount() {
    const target =
      home || charts.find((chart) => !chart.closest('.study-view').hidden)?.querySelector('.trail-core');
    if (!target || target === host) return;
    host?.classList.remove('is-spatial');
    host = target;
    if (!home) chartKind = Number(host.querySelector('svg').dataset.world);
    host.append(canvas);
    visible = true;
    seen.disconnect();
    size.disconnect();
    seen.observe(host);
    size.observe(host);
    resize();
  }
  const reset = () => {
    toX = toY = 0;
    hovered = null;
    request();
  };
  for (const area of home ? [home] : charts) {
    area.addEventListener(
      'pointermove',
      (e) => {
        if (still.matches || e.pointerType === 'touch') return;
        const b = area.getBoundingClientRect();
        toX = ((e.clientX - b.left) / b.width) * 2 - 1;
        toY = ((e.clientY - b.top) / b.height) * 2 - 1;
        hovered = e.target.closest('.planet');
        request();
      },
      { passive: true },
    );
    area.addEventListener('pointerleave', reset);
    area.addEventListener('pointercancel', reset);
  }
  if (home) {
    const selection = new MutationObserver(request);
    planets.forEach(({ el }) =>
      selection.observe(el, { attributes: true, attributeFilter: ['aria-pressed'] }),
    );
    home.addEventListener('focusin', request);
    home.addEventListener('focusout', request);
  } else {
    const switching = new MutationObserver(mount);
    charts.forEach((c) =>
      switching.observe(c.closest('.study-view'), { attributes: true, attributeFilter: ['hidden'] }),
    );
  }
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    host.classList.remove('is-spatial');
  });
  canvas.addEventListener('webglcontextrestored', () => {
    locations = programFor(gl);
    resize();
  });
  still.addEventListener('change', reset);
  window.addEventListener('pageshow', resize);
  document.addEventListener('visibilitychange', reset);
  mount();
})();
