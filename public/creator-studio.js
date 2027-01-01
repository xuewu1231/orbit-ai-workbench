/* Orbit Creator Studio Live Runtime — Bundled from Eric's video-studio engines (zero external media, zero localStorage writes) */
(function() {

/* ==== UPSTREAM: rough.js ==== */
/* Rough.js 4.6.6 MIT. Fixed fallback for unseeded calls, for repeatable frame renders. */
var rough=function(){"use strict";function t(t,e,s){if(t&&t.length){const[n,o]=e,a=Math.PI/180*s,h=Math.cos(a),r=Math.sin(a);for(const e of t){const[t,s]=e;e[0]=(t-n)*h-(s-o)*r+n,e[1]=(t-n)*r+(s-o)*h+o}}}function e(t,e){return t[0]===e[0]&&t[1]===e[1]}function s(s,n,o,a=1){const h=o,r=Math.max(n,.1),i=s[0]&&s[0][0]&&"number"==typeof s[0][0]?[s]:s,c=[0,0];if(h)for(const e of i)t(e,c,h);const l=function(t,s,n){const o=[];for(const s of t){const t=[...s];e(t[0],t[t.length-1])||t.push([t[0][0],t[0][1]]),t.length>2&&o.push(t)}const a=[];s=Math.max(s,.1);const h=[];for(const t of o)for(let e=0;e<t.length-1;e++){const s=t[e],n=t[e+1];if(s[1]!==n[1]){const t=Math.min(s[1],n[1]);h.push({ymin:t,ymax:Math.max(s[1],n[1]),x:t===s[1]?s[0]:n[0],islope:(n[0]-s[0])/(n[1]-s[1])})}}if(h.sort(((t,e)=>t.ymin<e.ymin?-1:t.ymin>e.ymin?1:t.x<e.x?-1:t.x>e.x?1:t.ymax===e.ymax?0:(t.ymax-e.ymax)/Math.abs(t.ymax-e.ymax))),!h.length)return a;let r=[],i=h[0].ymin,c=0;for(;r.length||h.length;){if(h.length){let t=-1;for(let e=0;e<h.length&&!(h[e].ymin>i);e++)t=e;h.splice(0,t+1).forEach((t=>{r.push({s:i,edge:t})}))}if(r=r.filter((t=>!(t.edge.ymax<=i))),r.sort(((t,e)=>t.edge.x===e.edge.x?0:(t.edge.x-e.edge.x)/Math.abs(t.edge.x-e.edge.x))),(1!==n||c%s==0)&&r.length>1)for(let t=0;t<r.length;t+=2){const e=t+1;if(e>=r.length)break;const s=r[t].edge,n=r[e].edge;a.push([[Math.round(s.x),i],[Math.round(n.x),i]])}i+=n,r.forEach((t=>{t.edge.x=t.edge.x+n*t.edge.islope})),c++}return a}(i,r,a);if(h){for(const e of i)t(e,c,-h);!function(e,s,n){const o=[];e.forEach((t=>o.push(...t))),t(o,s,n)}(l,c,-h)}return l}function n(t,e){var n;const o=e.hachureAngle+90;let a=e.hachureGap;a<0&&(a=4*e.strokeWidth),a=Math.round(Math.max(a,.1));let h=1;return e.roughness>=1&&((null===(n=e.randomizer)||void 0===n?void 0:n.next())||(0.5))>.7&&(h=a),s(t,a,o,h||1)}class o{constructor(t){this.helper=t}fillPolygons(t,e){return this._fillPolygons(t,e)}_fillPolygons(t,e){const s=n(t,e);return{type:"fillSketch",ops:this.renderLines(s,e)}}renderLines(t,e){const s=[];for(const n of t)s.push(...this.helper.doubleLineOps(n[0][0],n[0][1],n[1][0],n[1][1],e));return s}}function a(t){const e=t[0],s=t[1];return Math.sqrt(Math.pow(e[0]-s[0],2)+Math.pow(e[1]-s[1],2))}class h extends o{fillPolygons(t,e){let s=e.hachureGap;s<0&&(s=4*e.strokeWidth),s=Math.max(s,.1);const o=n(t,Object.assign({},e,{hachureGap:s})),h=Math.PI/180*e.hachureAngle,r=[],i=.5*s*Math.cos(h),c=.5*s*Math.sin(h);for(const[t,e]of o)a([t,e])&&r.push([[t[0]-i,t[1]+c],[...e]],[[t[0]+i,t[1]-c],[...e]]);return{type:"fillSketch",ops:this.renderLines(r,e)}}}class r extends o{fillPolygons(t,e){const s=this._fillPolygons(t,e),n=Object.assign({},e,{hachureAngle:e.hachureAngle+90}),o=this._fillPolygons(t,n);return s.ops=s.ops.concat(o.ops),s}}class i{constructor(t){this.helper=t}fillPolygons(t,e){const s=n(t,e=Object.assign({},e,{hachureAngle:0}));return this.dotsOnLines(s,e)}dotsOnLines(t,e){const s=[];let n=e.hachureGap;n<0&&(n=4*e.strokeWidth),n=Math.max(n,.1);let o=e.fillWeight;o<0&&(o=e.strokeWidth/2);const h=n/4;for(const r of t){const t=a(r),i=t/n,c=Math.ceil(i)-1,l=t-c*n,u=(r[0][0]+r[1][0])/2-n/4,p=Math.min(r[0][1],r[1][1]);for(let t=0;t<c;t++){const a=p+l+t*n,r=u-h+2*(0.5)*h,i=a-h+2*(0.5)*h,c=this.helper.ellipse(r,i,o,o,e);s.push(...c.ops)}}return{type:"fillSketch",ops:s}}}class c{constructor(t){this.helper=t}fillPolygons(t,e){const s=n(t,e);return{type:"fillSketch",ops:this.dashedLine(s,e)}}dashedLine(t,e){const s=e.dashOffset<0?e.hachureGap<0?4*e.strokeWidth:e.hachureGap:e.dashOffset,n=e.dashGap<0?e.hachureGap<0?4*e.strokeWidth:e.hachureGap:e.dashGap,o=[];return t.forEach((t=>{const h=a(t),r=Math.floor(h/(s+n)),i=(h+n-r*(s+n))/2;let c=t[0],l=t[1];c[0]>l[0]&&(c=t[1],l=t[0]);const u=Math.atan((l[1]-c[1])/(l[0]-c[0]));for(let t=0;t<r;t++){const a=t*(s+n),h=a+s,r=[c[0]+a*Math.cos(u)+i*Math.cos(u),c[1]+a*Math.sin(u)+i*Math.sin(u)],l=[c[0]+h*Math.cos(u)+i*Math.cos(u),c[1]+h*Math.sin(u)+i*Math.sin(u)];o.push(...this.helper.doubleLineOps(r[0],r[1],l[0],l[1],e))}})),o}}class l{constructor(t){this.helper=t}fillPolygons(t,e){const s=e.hachureGap<0?4*e.strokeWidth:e.hachureGap,o=e.zigzagOffset<0?s:e.zigzagOffset,a=n(t,e=Object.assign({},e,{hachureGap:s+o}));return{type:"fillSketch",ops:this.zigzagLines(a,o,e)}}zigzagLines(t,e,s){const n=[];return t.forEach((t=>{const o=a(t),h=Math.round(o/(2*e));let r=t[0],i=t[1];r[0]>i[0]&&(r=t[1],i=t[0]);const c=Math.atan((i[1]-r[1])/(i[0]-r[0]));for(let t=0;t<h;t++){const o=2*t*e,a=2*(t+1)*e,h=Math.sqrt(2*Math.pow(e,2)),i=[r[0]+o*Math.cos(c),r[1]+o*Math.sin(c)],l=[r[0]+a*Math.cos(c),r[1]+a*Math.sin(c)],u=[i[0]+h*Math.cos(c+Math.PI/4),i[1]+h*Math.sin(c+Math.PI/4)];n.push(...this.helper.doubleLineOps(i[0],i[1],u[0],u[1],s),...this.helper.doubleLineOps(u[0],u[1],l[0],l[1],s))}})),n}}const u={};class p{constructor(t){this.seed=t}next(){return this.seed?(2**31-1&(this.seed=Math.imul(48271,this.seed)))/2**31:(0.5)}}const f=0,d=1,g=2,M={A:7,a:7,C:6,c:6,H:1,h:1,L:2,l:2,M:2,m:2,Q:4,q:4,S:4,s:4,T:2,t:2,V:1,v:1,Z:0,z:0};function k(t,e){return t.type===e}function b(t){const e=[],s=function(t){const e=new Array;for(;""!==t;)if(t.match(/^([ \t\r\n,]+)/))t=t.substr(RegExp.$1.length);else if(t.match(/^([aAcChHlLmMqQsStTvVzZ])/))e[e.length]={type:f,text:RegExp.$1},t=t.substr(RegExp.$1.length);else{if(!t.match(/^(([-+]?[0-9]+(\.[0-9]*)?|[-+]?\.[0-9]+)([eE][-+]?[0-9]+)?)/))return[];e[e.length]={type:d,text:`${parseFloat(RegExp.$1)}`},t=t.substr(RegExp.$1.length)}return e[e.length]={type:g,text:""},e}(t);let n="BOD",o=0,a=s[o];for(;!k(a,g);){let h=0;const r=[];if("BOD"===n){if("M"!==a.text&&"m"!==a.text)return b("M0,0"+t);o++,h=M[a.text],n=a.text}else k(a,d)?h=M[n]:(o++,h=M[a.text],n=a.text);if(!(o+h<s.length))throw new Error("Path data ended short");for(let t=o;t<o+h;t++){const e=s[t];if(!k(e,d))throw new Error("Param not a number: "+n+","+e.text);r[r.length]=+e.text}if("number"!=typeof M[n])throw new Error("Bad segment: "+n);{const t={key:n,data:r};e.push(t),o+=h,a=s[o],"M"===n&&(n="L"),"m"===n&&(n="l")}}return e}function y(t){let e=0,s=0,n=0,o=0;const a=[];for(const{key:h,data:r}of t)switch(h){case"M":a.push({key:"M",data:[...r]}),[e,s]=r,[n,o]=r;break;case"m":e+=r[0],s+=r[1],a.push({key:"M",data:[e,s]}),n=e,o=s;break;case"L":a.push({key:"L",data:[...r]}),[e,s]=r;break;case"l":e+=r[0],s+=r[1],a.push({key:"L",data:[e,s]});break;case"C":a.push({key:"C",data:[...r]}),e=r[4],s=r[5];break;case"c":{const t=r.map(((t,n)=>n%2?t+s:t+e));a.push({key:"C",data:t}),e=t[4],s=t[5];break}case"Q":a.push({key:"Q",data:[...r]}),e=r[2],s=r[3];break;case"q":{const t=r.map(((t,n)=>n%2?t+s:t+e));a.push({key:"Q",data:t}),e=t[2],s=t[3];break}case"A":a.push({key:"A",data:[...r]}),e=r[5],s=r[6];break;case"a":e+=r[5],s+=r[6],a.push({key:"A",data:[r[0],r[1],r[2],r[3],r[4],e,s]});break;case"H":a.push({key:"H",data:[...r]}),e=r[0];break;case"h":e+=r[0],a.push({key:"H",data:[e]});break;case"V":a.push({key:"V",data:[...r]}),s=r[0];break;case"v":s+=r[0],a.push({key:"V",data:[s]});break;case"S":a.push({key:"S",data:[...r]}),e=r[2],s=r[3];break;case"s":{const t=r.map(((t,n)=>n%2?t+s:t+e));a.push({key:"S",data:t}),e=t[2],s=t[3];break}case"T":a.push({key:"T",data:[...r]}),e=r[0],s=r[1];break;case"t":e+=r[0],s+=r[1],a.push({key:"T",data:[e,s]});break;case"Z":case"z":a.push({key:"Z",data:[]}),e=n,s=o}return a}function m(t){const e=[];let s="",n=0,o=0,a=0,h=0,r=0,i=0;for(const{key:c,data:l}of t){switch(c){case"M":e.push({key:"M",data:[...l]}),[n,o]=l,[a,h]=l;break;case"C":e.push({key:"C",data:[...l]}),n=l[4],o=l[5],r=l[2],i=l[3];break;case"L":e.push({key:"L",data:[...l]}),[n,o]=l;break;case"H":n=l[0],e.push({key:"L",data:[n,o]});break;case"V":o=l[0],e.push({key:"L",data:[n,o]});break;case"S":{let t=0,a=0;"C"===s||"S"===s?(t=n+(n-r),a=o+(o-i)):(t=n,a=o),e.push({key:"C",data:[t,a,...l]}),r=l[0],i=l[1],n=l[2],o=l[3];break}case"T":{const[t,a]=l;let h=0,c=0;"Q"===s||"T"===s?(h=n+(n-r),c=o+(o-i)):(h=n,c=o);const u=n+2*(h-n)/3,p=o+2*(c-o)/3,f=t+2*(h-t)/3,d=a+2*(c-a)/3;e.push({key:"C",data:[u,p,f,d,t,a]}),r=h,i=c,n=t,o=a;break}case"Q":{const[t,s,a,h]=l,c=n+2*(t-n)/3,u=o+2*(s-o)/3,p=a+2*(t-a)/3,f=h+2*(s-h)/3;e.push({key:"C",data:[c,u,p,f,a,h]}),r=t,i=s,n=a,o=h;break}case"A":{const t=Math.abs(l[0]),s=Math.abs(l[1]),a=l[2],h=l[3],r=l[4],i=l[5],c=l[6];if(0===t||0===s)e.push({key:"C",data:[n,o,i,c,i,c]}),n=i,o=c;else if(n!==i||o!==c){x(n,o,i,c,t,s,a,h,r).forEach((function(t){e.push({key:"C",data:t})})),n=i,o=c}break}case"Z":e.push({key:"Z",data:[]}),n=a,o=h}s=c}return e}function w(t,e,s){return[t*Math.cos(s)-e*Math.sin(s),t*Math.sin(s)+e*Math.cos(s)]}function x(t,e,s,n,o,a,h,r,i,c){const l=(u=h,Math.PI*u/180);var u;let p=[],f=0,d=0,g=0,M=0;if(c)[f,d,g,M]=c;else{[t,e]=w(t,e,-l),[s,n]=w(s,n,-l);const h=(t-s)/2,c=(e-n)/2;let u=h*h/(o*o)+c*c/(a*a);u>1&&(u=Math.sqrt(u),o*=u,a*=u);const p=o*o,k=a*a,b=p*k-p*c*c-k*h*h,y=p*c*c+k*h*h,m=(r===i?-1:1)*Math.sqrt(Math.abs(b/y));g=m*o*c/a+(t+s)/2,M=m*-a*h/o+(e+n)/2,f=Math.asin(parseFloat(((e-M)/a).toFixed(9))),d=Math.asin(parseFloat(((n-M)/a).toFixed(9))),t<g&&(f=Math.PI-f),s<g&&(d=Math.PI-d),f<0&&(f=2*Math.PI+f),d<0&&(d=2*Math.PI+d),i&&f>d&&(f-=2*Math.PI),!i&&d>f&&(d-=2*Math.PI)}let k=d-f;if(Math.abs(k)>120*Math.PI/180){const t=d,e=s,r=n;d=i&&d>f?f+120*Math.PI/180*1:f+120*Math.PI/180*-1,p=x(s=g+o*Math.cos(d),n=M+a*Math.sin(d),e,r,o,a,h,0,i,[d,t,g,M])}k=d-f;const b=Math.cos(f),y=Math.sin(f),m=Math.cos(d),P=Math.sin(d),v=Math.tan(k/4),S=4/3*o*v,O=4/3*a*v,L=[t,e],T=[t+S*y,e-O*b],D=[s+S*P,n-O*m],A=[s,n];if(T[0]=2*L[0]-T[0],T[1]=2*L[1]-T[1],c)return[T,D,A].concat(p);{p=[T,D,A].concat(p);const t=[];for(let e=0;e<p.length;e+=3){const s=w(p[e][0],p[e][1],l),n=w(p[e+1][0],p[e+1][1],l),o=w(p[e+2][0],p[e+2][1],l);t.push([s[0],s[1],n[0],n[1],o[0],o[1]])}return t}}const P={randOffset:function(t,e){return G(t,e)},randOffsetWithRange:function(t,e,s){return E(t,e,s)},ellipse:function(t,e,s,n,o){const a=T(s,n,o);return D(t,e,o,a).opset},doubleLineOps:function(t,e,s,n,o){return $(t,e,s,n,o,!0)}};function v(t,e,s,n,o){return{type:"path",ops:$(t,e,s,n,o)}}function S(t,e,s){const n=(t||[]).length;if(n>2){const o=[];for(let e=0;e<n-1;e++)o.push(...$(t[e][0],t[e][1],t[e+1][0],t[e+1][1],s));return e&&o.push(...$(t[n-1][0],t[n-1][1],t[0][0],t[0][1],s)),{type:"path",ops:o}}return 2===n?v(t[0][0],t[0][1],t[1][0],t[1][1],s):{type:"path",ops:[]}}function O(t,e,s,n,o){return function(t,e){return S(t,!0,e)}([[t,e],[t+s,e],[t+s,e+n],[t,e+n]],o)}function L(t,e){if(t.length){const s="number"==typeof t[0][0]?[t]:t,n=j(s[0],1*(1+.2*e.roughness),e),o=e.disableMultiStroke?[]:j(s[0],1.5*(1+.22*e.roughness),z(e));for(let t=1;t<s.length;t++){const a=s[t];if(a.length){const t=j(a,1*(1+.2*e.roughness),e),s=e.disableMultiStroke?[]:j(a,1.5*(1+.22*e.roughness),z(e));for(const e of t)"move"!==e.op&&n.push(e);for(const t of s)"move"!==t.op&&o.push(t)}}return{type:"path",ops:n.concat(o)}}return{type:"path",ops:[]}}function T(t,e,s){const n=Math.sqrt(2*Math.PI*Math.sqrt((Math.pow(t/2,2)+Math.pow(e/2,2))/2)),o=Math.ceil(Math.max(s.curveStepCount,s.curveStepCount/Math.sqrt(200)*n)),a=2*Math.PI/o;let h=Math.abs(t/2),r=Math.abs(e/2);const i=1-s.curveFitting;return h+=G(h*i,s),r+=G(r*i,s),{increment:a,rx:h,ry:r}}function D(t,e,s,n){const[o,a]=F(n.increment,t,e,n.rx,n.ry,1,n.increment*E(.1,E(.4,1,s),s),s);let h=q(o,null,s);if(!s.disableMultiStroke&&0!==s.roughness){const[o]=F(n.increment,t,e,n.rx,n.ry,1.5,0,s),a=q(o,null,s);h=h.concat(a)}return{estimatedPoints:a,opset:{type:"path",ops:h}}}function A(t,e,s,n,o,a,h,r,i){const c=t,l=e;let u=Math.abs(s/2),p=Math.abs(n/2);u+=G(.01*u,i),p+=G(.01*p,i);let f=o,d=a;for(;f<0;)f+=2*Math.PI,d+=2*Math.PI;d-f>2*Math.PI&&(f=0,d=2*Math.PI);const g=2*Math.PI/i.curveStepCount,M=Math.min(g/2,(d-f)/2),k=V(M,c,l,u,p,f,d,1,i);if(!i.disableMultiStroke){const t=V(M,c,l,u,p,f,d,1.5,i);k.push(...t)}return h&&(r?k.push(...$(c,l,c+u*Math.cos(f),l+p*Math.sin(f),i),...$(c,l,c+u*Math.cos(d),l+p*Math.sin(d),i)):k.push({op:"lineTo",data:[c,l]},{op:"lineTo",data:[c+u*Math.cos(f),l+p*Math.sin(f)]})),{type:"path",ops:k}}function _(t,e){const s=m(y(b(t))),n=[];let o=[0,0],a=[0,0];for(const{key:t,data:h}of s)switch(t){case"M":a=[h[0],h[1]],o=[h[0],h[1]];break;case"L":n.push(...$(a[0],a[1],h[0],h[1],e)),a=[h[0],h[1]];break;case"C":{const[t,s,o,r,i,c]=h;n.push(...Z(t,s,o,r,i,c,a,e)),a=[i,c];break}case"Z":n.push(...$(a[0],a[1],o[0],o[1],e)),a=[o[0],o[1]]}return{type:"path",ops:n}}function I(t,e){const s=[];for(const n of t)if(n.length){const t=e.maxRandomnessOffset||0,o=n.length;if(o>2){s.push({op:"move",data:[n[0][0]+G(t,e),n[0][1]+G(t,e)]});for(let a=1;a<o;a++)s.push({op:"lineTo",data:[n[a][0]+G(t,e),n[a][1]+G(t,e)]})}}return{type:"fillPath",ops:s}}function C(t,e){return function(t,e){let s=t.fillStyle||"hachure";if(!u[s])switch(s){case"zigzag":u[s]||(u[s]=new h(e));break;case"cross-hatch":u[s]||(u[s]=new r(e));break;case"dots":u[s]||(u[s]=new i(e));break;case"dashed":u[s]||(u[s]=new c(e));break;case"zigzag-line":u[s]||(u[s]=new l(e));break;default:s="hachure",u[s]||(u[s]=new o(e))}return u[s]}(e,P).fillPolygons(t,e)}function z(t){const e=Object.assign({},t);return e.randomizer=void 0,t.seed&&(e.seed=t.seed+1),e}function W(t){return t.randomizer||(t.randomizer=new p(t.seed||0)),t.randomizer.next()}function E(t,e,s,n=1){return s.roughness*n*(W(s)*(e-t)+t)}function G(t,e,s=1){return E(-t,t,e,s)}function $(t,e,s,n,o,a=!1){const h=a?o.disableMultiStrokeFill:o.disableMultiStroke,r=R(t,e,s,n,o,!0,!1);if(h)return r;const i=R(t,e,s,n,o,!0,!0);return r.concat(i)}function R(t,e,s,n,o,a,h){const r=Math.pow(t-s,2)+Math.pow(e-n,2),i=Math.sqrt(r);let c=1;c=i<200?1:i>500?.4:-.0016668*i+1.233334;let l=o.maxRandomnessOffset||0;l*l*100>r&&(l=i/10);const u=l/2,p=.2+.2*W(o);let f=o.bowing*o.maxRandomnessOffset*(n-e)/200,d=o.bowing*o.maxRandomnessOffset*(t-s)/200;f=G(f,o,c),d=G(d,o,c);const g=[],M=()=>G(u,o,c),k=()=>G(l,o,c),b=o.preserveVertices;return a&&(h?g.push({op:"move",data:[t+(b?0:M()),e+(b?0:M())]}):g.push({op:"move",data:[t+(b?0:G(l,o,c)),e+(b?0:G(l,o,c))]})),h?g.push({op:"bcurveTo",data:[f+t+(s-t)*p+M(),d+e+(n-e)*p+M(),f+t+2*(s-t)*p+M(),d+e+2*(n-e)*p+M(),s+(b?0:M()),n+(b?0:M())]}):g.push({op:"bcurveTo",data:[f+t+(s-t)*p+k(),d+e+(n-e)*p+k(),f+t+2*(s-t)*p+k(),d+e+2*(n-e)*p+k(),s+(b?0:k()),n+(b?0:k())]}),g}function j(t,e,s){if(!t.length)return[];const n=[];n.push([t[0][0]+G(e,s),t[0][1]+G(e,s)]),n.push([t[0][0]+G(e,s),t[0][1]+G(e,s)]);for(let o=1;o<t.length;o++)n.push([t[o][0]+G(e,s),t[o][1]+G(e,s)]),o===t.length-1&&n.push([t[o][0]+G(e,s),t[o][1]+G(e,s)]);return q(n,null,s)}function q(t,e,s){const n=t.length,o=[];if(n>3){const a=[],h=1-s.curveTightness;o.push({op:"move",data:[t[1][0],t[1][1]]});for(let e=1;e+2<n;e++){const s=t[e];a[0]=[s[0],s[1]],a[1]=[s[0]+(h*t[e+1][0]-h*t[e-1][0])/6,s[1]+(h*t[e+1][1]-h*t[e-1][1])/6],a[2]=[t[e+1][0]+(h*t[e][0]-h*t[e+2][0])/6,t[e+1][1]+(h*t[e][1]-h*t[e+2][1])/6],a[3]=[t[e+1][0],t[e+1][1]],o.push({op:"bcurveTo",data:[a[1][0],a[1][1],a[2][0],a[2][1],a[3][0],a[3][1]]})}if(e&&2===e.length){const t=s.maxRandomnessOffset;o.push({op:"lineTo",data:[e[0]+G(t,s),e[1]+G(t,s)]})}}else 3===n?(o.push({op:"move",data:[t[1][0],t[1][1]]}),o.push({op:"bcurveTo",data:[t[1][0],t[1][1],t[2][0],t[2][1],t[2][0],t[2][1]]})):2===n&&o.push(...R(t[0][0],t[0][1],t[1][0],t[1][1],s,!0,!0));return o}function F(t,e,s,n,o,a,h,r){const i=[],c=[];if(0===r.roughness){t/=4,c.push([e+n*Math.cos(-t),s+o*Math.sin(-t)]);for(let a=0;a<=2*Math.PI;a+=t){const t=[e+n*Math.cos(a),s+o*Math.sin(a)];i.push(t),c.push(t)}c.push([e+n*Math.cos(0),s+o*Math.sin(0)]),c.push([e+n*Math.cos(t),s+o*Math.sin(t)])}else{const l=G(.5,r)-Math.PI/2;c.push([G(a,r)+e+.9*n*Math.cos(l-t),G(a,r)+s+.9*o*Math.sin(l-t)]);const u=2*Math.PI+l-.01;for(let h=l;h<u;h+=t){const t=[G(a,r)+e+n*Math.cos(h),G(a,r)+s+o*Math.sin(h)];i.push(t),c.push(t)}c.push([G(a,r)+e+n*Math.cos(l+2*Math.PI+.5*h),G(a,r)+s+o*Math.sin(l+2*Math.PI+.5*h)]),c.push([G(a,r)+e+.98*n*Math.cos(l+h),G(a,r)+s+.98*o*Math.sin(l+h)]),c.push([G(a,r)+e+.9*n*Math.cos(l+.5*h),G(a,r)+s+.9*o*Math.sin(l+.5*h)])}return[c,i]}function V(t,e,s,n,o,a,h,r,i){const c=a+G(.1,i),l=[];l.push([G(r,i)+e+.9*n*Math.cos(c-t),G(r,i)+s+.9*o*Math.sin(c-t)]);for(let a=c;a<=h;a+=t)l.push([G(r,i)+e+n*Math.cos(a),G(r,i)+s+o*Math.sin(a)]);return l.push([e+n*Math.cos(h),s+o*Math.sin(h)]),l.push([e+n*Math.cos(h),s+o*Math.sin(h)]),q(l,null,i)}function Z(t,e,s,n,o,a,h,r){const i=[],c=[r.maxRandomnessOffset||1,(r.maxRandomnessOffset||1)+.3];let l=[0,0];const u=r.disableMultiStroke?1:2,p=r.preserveVertices;for(let f=0;f<u;f++)0===f?i.push({op:"move",data:[h[0],h[1]]}):i.push({op:"move",data:[h[0]+(p?0:G(c[0],r)),h[1]+(p?0:G(c[0],r))]}),l=p?[o,a]:[o+G(c[f],r),a+G(c[f],r)],i.push({op:"bcurveTo",data:[t+G(c[f],r),e+G(c[f],r),s+G(c[f],r),n+G(c[f],r),l[0],l[1]]});return i}function Q(t){return[...t]}function H(t,e=0){const s=t.length;if(s<3)throw new Error("A curve must have at least three points.");const n=[];if(3===s)n.push(Q(t[0]),Q(t[1]),Q(t[2]),Q(t[2]));else{const s=[];s.push(t[0],t[0]);for(let e=1;e<t.length;e++)s.push(t[e]),e===t.length-1&&s.push(t[e]);const o=[],a=1-e;n.push(Q(s[0]));for(let t=1;t+2<s.length;t++){const e=s[t];o[0]=[e[0],e[1]],o[1]=[e[0]+(a*s[t+1][0]-a*s[t-1][0])/6,e[1]+(a*s[t+1][1]-a*s[t-1][1])/6],o[2]=[s[t+1][0]+(a*s[t][0]-a*s[t+2][0])/6,s[t+1][1]+(a*s[t][1]-a*s[t+2][1])/6],o[3]=[s[t+1][0],s[t+1][1]],n.push(o[1],o[2],o[3])}}return n}function N(t,e){return Math.pow(t[0]-e[0],2)+Math.pow(t[1]-e[1],2)}function B(t,e,s){const n=N(e,s);if(0===n)return N(t,e);let o=((t[0]-e[0])*(s[0]-e[0])+(t[1]-e[1])*(s[1]-e[1]))/n;return o=Math.max(0,Math.min(1,o)),N(t,J(e,s,o))}function J(t,e,s){return[t[0]+(e[0]-t[0])*s,t[1]+(e[1]-t[1])*s]}function K(t,e,s,n){const o=n||[];if(function(t,e){const s=t[e+0],n=t[e+1],o=t[e+2],a=t[e+3];let h=3*n[0]-2*s[0]-a[0];h*=h;let r=3*n[1]-2*s[1]-a[1];r*=r;let i=3*o[0]-2*a[0]-s[0];i*=i;let c=3*o[1]-2*a[1]-s[1];return c*=c,h<i&&(h=i),r<c&&(r=c),h+r}(t,e)<s){const s=t[e+0];if(o.length){(a=o[o.length-1],h=s,Math.sqrt(N(a,h)))>1&&o.push(s)}else o.push(s);o.push(t[e+3])}else{const n=.5,a=t[e+0],h=t[e+1],r=t[e+2],i=t[e+3],c=J(a,h,n),l=J(h,r,n),u=J(r,i,n),p=J(c,l,n),f=J(l,u,n),d=J(p,f,n);K([a,c,p,d],0,s,o),K([d,f,u,i],0,s,o)}var a,h;return o}function U(t,e){return X(t,0,t.length,e)}function X(t,e,s,n,o){const a=o||[],h=t[e],r=t[s-1];let i=0,c=1;for(let n=e+1;n<s-1;++n){const e=B(t[n],h,r);e>i&&(i=e,c=n)}return Math.sqrt(i)>n?(X(t,e,c+1,n,a),X(t,c,s,n,a)):(a.length||a.push(h),a.push(r)),a}function Y(t,e=.15,s){const n=[],o=(t.length-1)/3;for(let s=0;s<o;s++){K(t,3*s,e,n)}return s&&s>0?X(n,0,n.length,s):n}const tt="none";class et{constructor(t){this.defaultOptions={maxRandomnessOffset:2,roughness:1,bowing:1,stroke:"#000",strokeWidth:1,curveTightness:0,curveFitting:.95,curveStepCount:9,fillStyle:"hachure",fillWeight:-1,hachureAngle:-41,hachureGap:-1,dashOffset:-1,dashGap:-1,zigzagOffset:-1,seed:0,disableMultiStroke:!1,disableMultiStrokeFill:!1,preserveVertices:!1,fillShapeRoughnessGain:.8},this.config=t||{},this.config.options&&(this.defaultOptions=this._o(this.config.options))}static newSeed(){return Math.floor((0.5)*2**31)}_o(t){return t?Object.assign({},this.defaultOptions,t):this.defaultOptions}_d(t,e,s){return{shape:t,sets:e||[],options:s||this.defaultOptions}}line(t,e,s,n,o){const a=this._o(o);return this._d("line",[v(t,e,s,n,a)],a)}rectangle(t,e,s,n,o){const a=this._o(o),h=[],r=O(t,e,s,n,a);if(a.fill){const o=[[t,e],[t+s,e],[t+s,e+n],[t,e+n]];"solid"===a.fillStyle?h.push(I([o],a)):h.push(C([o],a))}return a.stroke!==tt&&h.push(r),this._d("rectangle",h,a)}ellipse(t,e,s,n,o){const a=this._o(o),h=[],r=T(s,n,a),i=D(t,e,a,r);if(a.fill)if("solid"===a.fillStyle){const s=D(t,e,a,r).opset;s.type="fillPath",h.push(s)}else h.push(C([i.estimatedPoints],a));return a.stroke!==tt&&h.push(i.opset),this._d("ellipse",h,a)}circle(t,e,s,n){const o=this.ellipse(t,e,s,s,n);return o.shape="circle",o}linearPath(t,e){const s=this._o(e);return this._d("linearPath",[S(t,!1,s)],s)}arc(t,e,s,n,o,a,h=!1,r){const i=this._o(r),c=[],l=A(t,e,s,n,o,a,h,!0,i);if(h&&i.fill)if("solid"===i.fillStyle){const h=Object.assign({},i);h.disableMultiStroke=!0;const r=A(t,e,s,n,o,a,!0,!1,h);r.type="fillPath",c.push(r)}else c.push(function(t,e,s,n,o,a,h){const r=t,i=e;let c=Math.abs(s/2),l=Math.abs(n/2);c+=G(.01*c,h),l+=G(.01*l,h);let u=o,p=a;for(;u<0;)u+=2*Math.PI,p+=2*Math.PI;p-u>2*Math.PI&&(u=0,p=2*Math.PI);const f=(p-u)/h.curveStepCount,d=[];for(let t=u;t<=p;t+=f)d.push([r+c*Math.cos(t),i+l*Math.sin(t)]);return d.push([r+c*Math.cos(p),i+l*Math.sin(p)]),d.push([r,i]),C([d],h)}(t,e,s,n,o,a,i));return i.stroke!==tt&&c.push(l),this._d("arc",c,i)}curve(t,e){const s=this._o(e),n=[],o=L(t,s);if(s.fill&&s.fill!==tt)if("solid"===s.fillStyle){const e=L(t,Object.assign(Object.assign({},s),{disableMultiStroke:!0,roughness:s.roughness?s.roughness+s.fillShapeRoughnessGain:0}));n.push({type:"fillPath",ops:this._mergedShape(e.ops)})}else{const e=[],o=t;if(o.length){const t="number"==typeof o[0][0]?[o]:o;for(const n of t)n.length<3?e.push(...n):3===n.length?e.push(...Y(H([n[0],n[0],n[1],n[2]]),10,(1+s.roughness)/2)):e.push(...Y(H(n),10,(1+s.roughness)/2))}e.length&&n.push(C([e],s))}return s.stroke!==tt&&n.push(o),this._d("curve",n,s)}polygon(t,e){const s=this._o(e),n=[],o=S(t,!0,s);return s.fill&&("solid"===s.fillStyle?n.push(I([t],s)):n.push(C([t],s))),s.stroke!==tt&&n.push(o),this._d("polygon",n,s)}path(t,e){const s=this._o(e),n=[];if(!t)return this._d("path",n,s);t=(t||"").replace(/\n/g," ").replace(/(-\s)/g,"-").replace("/(ss)/g"," ");const o=s.fill&&"transparent"!==s.fill&&s.fill!==tt,a=s.stroke!==tt,h=!!(s.simplification&&s.simplification<1),r=function(t,e,s){const n=m(y(b(t))),o=[];let a=[],h=[0,0],r=[];const i=()=>{r.length>=4&&a.push(...Y(r,e)),r=[]},c=()=>{i(),a.length&&(o.push(a),a=[])};for(const{key:t,data:e}of n)switch(t){case"M":c(),h=[e[0],e[1]],a.push(h);break;case"L":i(),a.push([e[0],e[1]]);break;case"C":if(!r.length){const t=a.length?a[a.length-1]:h;r.push([t[0],t[1]])}r.push([e[0],e[1]]),r.push([e[2],e[3]]),r.push([e[4],e[5]]);break;case"Z":i(),a.push([h[0],h[1]])}if(c(),!s)return o;const l=[];for(const t of o){const e=U(t,s);e.length&&l.push(e)}return l}(t,1,h?4-4*(s.simplification||1):(1+s.roughness)/2),i=_(t,s);if(o)if("solid"===s.fillStyle)if(1===r.length){const e=_(t,Object.assign(Object.assign({},s),{disableMultiStroke:!0,roughness:s.roughness?s.roughness+s.fillShapeRoughnessGain:0}));n.push({type:"fillPath",ops:this._mergedShape(e.ops)})}else n.push(I(r,s));else n.push(C(r,s));return a&&(h?r.forEach((t=>{n.push(S(t,!1,s))})):n.push(i)),this._d("path",n,s)}opsToPath(t,e){let s="";for(const n of t.ops){const t="number"==typeof e&&e>=0?n.data.map((t=>+t.toFixed(e))):n.data;switch(n.op){case"move":s+=`M${t[0]} ${t[1]} `;break;case"bcurveTo":s+=`C${t[0]} ${t[1]}, ${t[2]} ${t[3]}, ${t[4]} ${t[5]} `;break;case"lineTo":s+=`L${t[0]} ${t[1]} `}}return s.trim()}toPaths(t){const e=t.sets||[],s=t.options||this.defaultOptions,n=[];for(const t of e){let e=null;switch(t.type){case"path":e={d:this.opsToPath(t),stroke:s.stroke,strokeWidth:s.strokeWidth,fill:tt};break;case"fillPath":e={d:this.opsToPath(t),stroke:tt,strokeWidth:0,fill:s.fill||tt};break;case"fillSketch":e=this.fillSketch(t,s)}e&&n.push(e)}return n}fillSketch(t,e){let s=e.fillWeight;return s<0&&(s=e.strokeWidth/2),{d:this.opsToPath(t),stroke:e.fill||tt,strokeWidth:s,fill:tt}}_mergedShape(t){return t.filter(((t,e)=>0===e||"move"!==t.op))}}class st{constructor(t,e){this.canvas=t,this.ctx=this.canvas.getContext("2d"),this.gen=new et(e)}draw(t){const e=t.sets||[],s=t.options||this.getDefaultOptions(),n=this.ctx,o=t.options.fixedDecimalPlaceDigits;for(const a of e)switch(a.type){case"path":n.save(),n.strokeStyle="none"===s.stroke?"transparent":s.stroke,n.lineWidth=s.strokeWidth,s.strokeLineDash&&n.setLineDash(s.strokeLineDash),s.strokeLineDashOffset&&(n.lineDashOffset=s.strokeLineDashOffset),this._drawToContext(n,a,o),n.restore();break;case"fillPath":{n.save(),n.fillStyle=s.fill||"";const e="curve"===t.shape||"polygon"===t.shape||"path"===t.shape?"evenodd":"nonzero";this._drawToContext(n,a,o,e),n.restore();break}case"fillSketch":this.fillSketch(n,a,s)}}fillSketch(t,e,s){let n=s.fillWeight;n<0&&(n=s.strokeWidth/2),t.save(),s.fillLineDash&&t.setLineDash(s.fillLineDash),s.fillLineDashOffset&&(t.lineDashOffset=s.fillLineDashOffset),t.strokeStyle=s.fill||"",t.lineWidth=n,this._drawToContext(t,e,s.fixedDecimalPlaceDigits),t.restore()}_drawToContext(t,e,s,n="nonzero"){t.beginPath();for(const n of e.ops){const e="number"==typeof s&&s>=0?n.data.map((t=>+t.toFixed(s))):n.data;switch(n.op){case"move":t.moveTo(e[0],e[1]);break;case"bcurveTo":t.bezierCurveTo(e[0],e[1],e[2],e[3],e[4],e[5]);break;case"lineTo":t.lineTo(e[0],e[1])}}"fillPath"===e.type?t.fill(n):t.stroke()}get generator(){return this.gen}getDefaultOptions(){return this.gen.defaultOptions}line(t,e,s,n,o){const a=this.gen.line(t,e,s,n,o);return this.draw(a),a}rectangle(t,e,s,n,o){const a=this.gen.rectangle(t,e,s,n,o);return this.draw(a),a}ellipse(t,e,s,n,o){const a=this.gen.ellipse(t,e,s,n,o);return this.draw(a),a}circle(t,e,s,n){const o=this.gen.circle(t,e,s,n);return this.draw(o),o}linearPath(t,e){const s=this.gen.linearPath(t,e);return this.draw(s),s}polygon(t,e){const s=this.gen.polygon(t,e);return this.draw(s),s}arc(t,e,s,n,o,a,h=!1,r){const i=this.gen.arc(t,e,s,n,o,a,h,r);return this.draw(i),i}curve(t,e){const s=this.gen.curve(t,e);return this.draw(s),s}path(t,e){const s=this.gen.path(t,e);return this.draw(s),s}}const nt="http://www.w3.org/2000/svg";class ot{constructor(t,e){this.svg=t,this.gen=new et(e)}draw(t){const e=t.sets||[],s=t.options||this.getDefaultOptions(),n=this.svg.ownerDocument||window.document,o=n.createElementNS(nt,"g"),a=t.options.fixedDecimalPlaceDigits;for(const h of e){let e=null;switch(h.type){case"path":e=n.createElementNS(nt,"path"),e.setAttribute("d",this.opsToPath(h,a)),e.setAttribute("stroke",s.stroke),e.setAttribute("stroke-width",s.strokeWidth+""),e.setAttribute("fill","none"),s.strokeLineDash&&e.setAttribute("stroke-dasharray",s.strokeLineDash.join(" ").trim()),s.strokeLineDashOffset&&e.setAttribute("stroke-dashoffset",`${s.strokeLineDashOffset}`);break;case"fillPath":e=n.createElementNS(nt,"path"),e.setAttribute("d",this.opsToPath(h,a)),e.setAttribute("stroke","none"),e.setAttribute("stroke-width","0"),e.setAttribute("fill",s.fill||""),"curve"!==t.shape&&"polygon"!==t.shape||e.setAttribute("fill-rule","evenodd");break;case"fillSketch":e=this.fillSketch(n,h,s)}e&&o.appendChild(e)}return o}fillSketch(t,e,s){let n=s.fillWeight;n<0&&(n=s.strokeWidth/2);const o=t.createElementNS(nt,"path");return o.setAttribute("d",this.opsToPath(e,s.fixedDecimalPlaceDigits)),o.setAttribute("stroke",s.fill||""),o.setAttribute("stroke-width",n+""),o.setAttribute("fill","none"),s.fillLineDash&&o.setAttribute("stroke-dasharray",s.fillLineDash.join(" ").trim()),s.fillLineDashOffset&&o.setAttribute("stroke-dashoffset",`${s.fillLineDashOffset}`),o}get generator(){return this.gen}getDefaultOptions(){return this.gen.defaultOptions}opsToPath(t,e){return this.gen.opsToPath(t,e)}line(t,e,s,n,o){const a=this.gen.line(t,e,s,n,o);return this.draw(a)}rectangle(t,e,s,n,o){const a=this.gen.rectangle(t,e,s,n,o);return this.draw(a)}ellipse(t,e,s,n,o){const a=this.gen.ellipse(t,e,s,n,o);return this.draw(a)}circle(t,e,s,n){const o=this.gen.circle(t,e,s,n);return this.draw(o)}linearPath(t,e){const s=this.gen.linearPath(t,e);return this.draw(s)}polygon(t,e){const s=this.gen.polygon(t,e);return this.draw(s)}arc(t,e,s,n,o,a,h=!1,r){const i=this.gen.arc(t,e,s,n,o,a,h,r);return this.draw(i)}curve(t,e){const s=this.gen.curve(t,e);return this.draw(s)}path(t,e){const s=this.gen.path(t,e);return this.draw(s)}}return{canvas:(t,e)=>new st(t,e),svg:(t,e)=>new ot(t,e),generator:t=>new et(t),newSeed:()=>et.newSeed()}}();
;


/* ==== UPSTREAM: sketch.js ==== */
// Small original pen studies in a 200-unit square. Stored as ink layers, not clip art.
function studioSketch(){
 const cache=new Map(),navy='#203754',blue='#21507e',orange='#ce552b',light='#9cc4df',gold='#f7c469',pale='#e2eff7',coral='#f49a6c',white='#fffdf6'
 function make(key){
  const v=document.createElement('canvas');v.width=v.height=520;const c=v.getContext('2d');c.scale(2,2);c.translate(30,30)
  c.lineJoin=c.lineCap='round'
  const rc=rough.canvas(v);let seed=790
  const opts=(col,w,f,style='solid')=>({seed:++seed,stroke:col||'none',roughness:.77,strokeWidth:w,bowing:1.12,fill:f,fillStyle:style,fillWeight:2.7,hachureGap:5.1,hachureAngle:-37,disableMultiStroke:true})
  const path=(d,col=navy,w=3.7,f,style)=>rc.path(d,opts(col,w,f,style))
  const hatch=(d,f=light)=>path(d,null,0,f,'hachure')
  const el=(x,y,rx,ry,fc,stroke=navy,w=3.5)=>rc.ellipse(x,y,rx*2,ry*2,opts(stroke,w,fc))
  const ln=(x,y,a,b,col=navy,w=3.5)=>rc.line(x,y,a,b,opts(col,w))
  const ticks=(x,y,col=orange)=>{ln(x,y,x+9,y-19,col,4);ln(x+13,y+9,x+32,y-5,col,4);ln(x+17,y+22,x+34,y+21,col,4)}
  if(key==='ask'){
    path('M15 103 Q-7 87 9 49 Q24 13 98 19 C211 19 208 118 146 133 Q109 142 79 139 Q56 164 23 170 L42 129 Q24 120 15 103Z',navy,4.2,white)
    hatch('M24 115 Q69 147 150 115 Q174 108 184 87 Q184 127 142 132 L72 136 Q43 163 29 165 L43 128Z')
    path('M62 65 C66 30 129 31 127 61 Q127 72 106 82 Q95 87 95 95',blue,8)
    el(95,111,4,4,blue,blue)
    el(154,150,37,34,'#fff1cf')
    ln(154,127,154,150,navy,4);ln(155,150,174,157,navy,4)
    ticks(163,20)
  }
  if(key==='draft'){
    path('M31 29 L142 22 L158 171 L43 183Z',navy,3.4,pale)
    path('M45 13 L130 13 L163 45 L165 171 L44 172Z',navy,3.9,white)
    path('M130 12 L129 47 L162 44',navy,3.3,'#ffd995')
    ln(64,54,105,53,blue,4.2);ln(64,76,139,75,blue,4.2);ln(64,100,129,99,blue,4)
    ln(64,125,95,124,blue,3.6)
    path('M99 158 L108 126 L177 57 Q185 51 199 67 Q200 73 197 77 L126 147Z',navy,3.7,'#ffe3a3')
    hatch('M112 122 L168 67 L190 86 L128 147Z',coral)
    path('M171 65 L191 84 M109 126 L127 146 M118 135 L179 74',navy,3)
    path('M99 158 L104 142 L114 152Z',navy,3,navy)
  }
  if(key==='folder'){
    path('M11 58 L11 35 L78 31 L91 50 L178 46 L166 165 L17 168 Z',navy,4,'#fff0bd')
    path('M33 92 L40 5 L153 16 L145 112 Z',navy,3.8,white);ln(64,33,127,41,blue);ln(63,55,109,61,blue)
    path('M16 168 L32 77 L190 69 L168 164 Z',navy,4,'#ffe8a7')
    hatch('M16 168 L32 80 L185 73 L168 163Z',gold)
    path('M136 119 Q122 89 84 108 L71 119 M73 100 L71 120 L92 120 M134 118 Q139 152 89 144',navy,5)
  }
  if(key==='plane'){
    path('M4 83 L191 19 Q173 92 161 168 L93 127 L64 161 L61 108Z',navy,4.5,white)
    path('M61 108 L191 19 L81 120 L65 161Z',navy,3.7,'#ffcfae')
    hatch('M82 121 L190 20 L162 167Z',coral)
    path('M82 120 L160 167 M82 120 L92 127',navy,3.5)
    ln(6,132,35,116,orange);ln(12,157,44,136,orange);ln(28,174,51,155,orange)
  }
  if(key==='calendar'){
    path('M15 41 L180 35 L188 179 L21 183Z',navy,4,white)
    path('M16 39 L178 34 L182 72 L16 76Z',navy,3.5,pale)
    hatch('M15 39 L180 35 L180 71 L16 76Z')
    for(let j=0;j<3;j++)path('M'+(46+j*48)+' 48 q-10 -48 8 -42 q10 4 8 36',navy,5)
    for(let j=0;j<2;j++)for(let k=0;k<4;k++)ln(42+k*34,101+j*40,55+k*34,101+j*40,blue,5)
    el(151,141,21,22,undefined,orange,4.8)
    ticks(179,20)
  }
  if(key==='glass'){
    el(87,83,65,63,white);el(87,83,53,51,pale)
    path('M50 74 Q58 47 80 45',white,8)
    path('M64 87 L80 102 L113 67',blue,7)
    path('M122 138 L137 123 L190 167 Q198 178 181 191 Q174 199 166 192 Z',navy,4.2,'#ffe1a0')
    ln(134,149,149,136);ln(141,156,157,141)
  }
  if(key==='stamp'){
    path('M37 127 C31 102 73 107 75 88 Q82 76 63 41 C44 -15 148 -11 136 37 Q107 95 145 102 Q164 103 165 125Z',navy,4,white)
    hatch('M98 11 Q157 8 119 78 L132 103 L159 115 L92 120 Q111 88 103 37Z',light)
    path('M18 126 L181 124 L185 158 L15 157Z',navy,4.5,'#ffda91')
    ln(28,167,174,170,navy,5);ln(9,184,189,186,orange,5)
    ticks(162,74)
  }
  if(key==='receipt'){
    path('M38 12 L168 12 L164 185 L145 172 L125 187 L105 172 L86 186 L67 173 L45 186 Z',navy,4.4,white)
    ln(62,40,139,39);ln(65,62,128,63,blue);ln(62,83,99,82,blue)
    el(132,132,43,42,'#ffe8a5');path('M112 111 L131 130 L149 110 M112 133 L150 132 M113 144 L148 143 M131 129 L131 156',navy,4.5)
  }
  if(key==='bank'){
    path('M8 68 L98 11 L193 64 L192 73 L9 76 Z',navy,4,pale)
    hatch('M8 68 L98 11 L193 64 L192 73 L9 76Z')
    el(99,49,11,11,'#ffe296')
    for(let j=0;j<4;j++){let x=30+j*40;path('M'+x+' 80 l20 0 l0 71 l-21 0 Z',navy,3.8,white)}
    path('M22 155 L178 155 L180 167 L193 167 L194 182 L9 184 L8 168 L21 168 Z',navy,4,pale)
  }
  if(key==='wallet'){
    path('M35 87 L52 18 L174 53 L163 142Z',navy,3.6,'#fff1c9')
    path('M63 113 L100 15 L186 51 L148 138Z',navy,3.6,pale)
    path('M14 73 L179 76 L175 176 L24 182 Q12 182 14 166Z',navy,4,'#ffe5a8')
    hatch('M17 81 L172 78 L174 174 L14 181Z',gold)
    path('M195 107 L139 111 Q109 122 139 143 L194 142 Z',navy,4,white);el(145,128,4,4,navy)
    ticks(48,17)
  }
  if(key==='gate'){
    path('M50 178 L56 99 L81 99 L84 178Z',navy,4.3,white)
    path('M40 106 L40 80 L191 79 L191 106 L77 106Z',navy,4,white)
    for(let k=0;k<4;k++)ln(85+k*27,83,99+k*27,102,orange,7)
    ln(113,30,113,56,orange,5);ln(85,42,96,59,orange,5);ln(142,43,129,59,orange,5)
    el(66,94,20,20,'#ffdf94');el(66,94,4,4,navy);ln(12,180,152,180)
  }
  if(key==='camera'){
    path('M16 57 L56 53 L70 29 L125 26 L140 50 L185 54 Q194 55 193 68 L190 161 Q189 169 175 169 L21 172 Q9 170 10 154 L8 71 Q6 58 16 57Z',navy,4,white)
    hatch('M10 109 L190 104 L190 164 L10 169 Z')
    el(98,110,49,48,white);el(98,110,37,37,pale);el(85,98,11,10,white,blue)
    el(165,71,8,7,orange,orange);ln(77,40,117,38,blue,5)
  }
  if(key==='shirt'){
    path('M64 21 Q101 50 136 20 L193 60 L170 95 L151 83 L153 179 Q103 185 46 179 L49 87 L30 96 L7 62 Z',navy,4,'#fff0cd')
    hatch('M65 23 Q103 50 136 22 L187 60 L169 94 L150 80 L149 176 L49 179 L65 155Z',gold)
    path('M67 24 Q95 82 136 22',navy,4);ln(50,160,150,159,orange,5)
    path('M106 73 L136 71 L133 102 L120 108 L108 100Z',navy,3,white)
  }
  return v
 }
 return (c,key,x,y,size,rot=0)=>{if(!cache.has(key))cache.set(key,make(key));c.save();c.translate(x,y);c.rotate(rot);c.drawImage(cache.get(key),-.65*size,-.65*size,1.3*size,1.3*size);c.restore()}
}
;


/* ==== UPSTREAM: pen.js ==== */
// Canvas, seconds. The projected ink and the contact point share a sampled centre line.
(function(host){
const pi=Math.PI,sat=x=>Math.min(1,Math.max(0,x)),ease=x=>sat(x)**2*(3-2*sat(x)),lerp=(a,b,t)=>a+(b-a)*t
function trace(d,x=0,y=0,w=1,h=w){
 if(!/^M[^MmZz<>]+$/.test(d))throw Error('One open SVG path per stroke')
 const line=document.createElementNS('http://www.w3.org/2000/svg','path')
 line.setAttribute('d',d)
 const length=line.getTotalLength()
 if(!(length>0&&length<1e5&&w>0&&h>0))throw Error('Check stroke geometry')
 const n=Math.ceil(Math.max(16,Math.min(2048,length*Math.max(w,h)/1.45)))
 const pts=[];let distance=0
 for(let i=0;i<=n;i++){
  const p=line.getPointAtLength(length*i/n)
  const a=x+p.x*w,b=y+p.y*h
  if(i)distance+=Math.hypot(pts[i-1].x-a,pts[i-1].y-b)
  pts.push({x:a,y:b,distance})
 }
 return {pts,distance}
}
function at(stroke,u){
 const {pts,distance}=stroke
 const d=sat(u)*distance
 let i=0,j=pts.length-1
 while(i+1<j){const m=(i+j)>>1;if(pts[m].distance<d)i=m;else j=m}
 const a=pts[i],b=pts[j],q=sat((d-a.distance)/(b.distance-a.distance||1))
 return {x:lerp(a.x,b.x,q),y:lerp(a.y,b.y,q),index:i}
}
function pen(c,x,y,k,angle,z,opacity){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(k,k);c.globalAlpha*=opacity
 const grad=(r,colors)=>{const g=c.createLinearGradient(0,-r,0,r);colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a));return g}
 const p=(d,fill)=>{c.fillStyle=fill;c.fill(new Path2D(d))}
 const box=(x,r,w,b,f)=>{c.beginPath();c.roundRect(x,-r,w,r*2,b);c.fillStyle=f;c.fill()}
 // A compact warm lacquer fibre pen. The shadow separates from the nib on a lift.
 c.save();c.translate(-3+z*5,6+z*6);c.globalAlpha*=.26-z*.1
 c.shadowColor='#211502';c.shadowBlur=9+z*7;c.fillStyle='#1e151260'
 c.beginPath();c.ellipse(99,6,95,10,0,0,2*pi);c.fill();c.restore()
 const metal=grad(15,['#60452c','#dbb774','#fff5cd','#e8c27f','#a87644','#604329','#2e221e'])
 const dark=grad(17,['#151411','#343437','#716860','#353132','#25221f','#141210','#383430'])
 const enamel=grad(17,['#81321b','#f76632','#ffbd80','#ff843d','#ee551d','#ad3c1d','#7e2d19'])
 p('M0 0 Q0 -3 7 -4 L20 -5 L20 5 L7 4 Q0 3 0 0','#25201b')
 p('M9 -4 Q16 -6 23 -10 L44 -15 L46 15 L22 10 Q16 6 9 4Z',metal)
 box(38,15,46,6,dark)
 for(const a of [45,50,55,60,65])box(a,14.5,1.7,.8,'#05050869')
 box(71,16.5,8,2,metal);box(79,16,113,7,enamel);box(184,16,6,2,metal)
 box(190,16,25,9,dark);box(201,14,12,6,dark)
 p('M90 -8 Q140 -11 180 -8 Q140 -7 90 -6Z','#ffe1ac87')
 p('M112 -15 Q99 -20 112 -21 L187 -21 Q200 -21 198 -13 L192 -12 Q192 -17 182 -17 L116 -17Z','#785437')
 p('M110 -18 Q104 -20 114 -21 L184 -21 Q193 -20 194 -18Z','#fff2c2')
 c.restore()
}
function build(paths,{start=0,duration=1,color='#27231f',weight=8,scale=1,showPen=true,slant=-.92}={}){
 if(!paths.length||![start,duration,weight,scale,slant].every(Number.isFinite)||start<0||duration<=0||weight<=0||scale<=0)throw Error('Invalid pen timing or dimensions')
 let span=0
 for(const [i,p] of paths.entries()){
  const a=paths[i-1]?.pts.at(-1),b=p.pts[0]
  const gap=a?Math.hypot(a.x-b.x,a.y-b.y):0
  span+=i?(0.019+Math.min(.047,gap*.00025)+(p.newLetter?.035:0)):0
  p.a=span;span+=.030+Math.pow(p.distance,.74)*.00192;p.b=span
 }
 const events=paths.map((p,i)=>{
  p.a=start+p.a*duration/span;p.b=start+p.b*duration/span
  return {i,at_sec:p.a,duration_sec:p.b-p.a,length:p.distance,x:p.pts[0].x,endX:p.pts.at(-1).x,letter:p.letter||'',weight}
 })
 function pose(t){
  const first=paths[0].pts[0],last=paths.at(-1).pts.at(-1)
  if(t<start){const q=1-ease((t-start+.19)/.19);return{x:first.x+47*q,y:first.y-80*q,z:q,alpha:1-q,down:false}}
  for(const [i,p] of paths.entries()){
   if(t<p.a){
    const a=paths[i-1],s=a.pts.at(-1),e=p.pts[0],u=(t-a.b)/(p.a-a.b)
    const z=Math.sin(pi*u)
    return{x:lerp(s.x,e.x,ease(u))+z*3,y:lerp(s.y,e.y,ease(u))-z*(p.newLetter?16:6),z,alpha:1,down:false}
   }
   if(t<=p.b){
    const f=sat((t-p.a)/(p.b-p.a)),u=.47*f+.53*ease(f)
    return {...at(p,u),stroke:i,u,z:0,alpha:1,down:true}
   }
  }
  const q=ease((t-start-duration)/.255)
  return{x:last.x+78*q,y:last.y-54*q,z:q,alpha:1-ease((q-.18)/.82),down:false}
 }
 function draw(c,t){
  const tip=pose(t)
  c.save();c.lineCap=c.lineJoin='round';c.strokeStyle=color
  for(const [i,p] of paths.entries()){
   if(t<p.a)break
   const partial=t<=p.b,N=partial?tip.index+1:p.pts.length-1
   // Variable pressure, tapered lifts and a little tooth along the paper.
   for(let j=1;j<=N;j++){
    const a=p.pts[j-1],b=j===N&&partial?tip:p.pts[j],u=j/(p.pts.length-1)
    const pressure=.80+.19*Math.sin(pi*u)+.043*Math.sin(5.7*u+i*4)-.43*ease((u-.76)/.24)
    c.lineWidth=weight*pressure*(1+.037*Math.cos(i*37+j*.52))
    c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()
   }
  }
  if(showPen&&tip.alpha>0)pen(c,tip.x,tip.y,scale,slant+.045*Math.sin((t-start)*6)+.035*tip.z,tip.z,tip.alpha)
  c.restore()
  return tip
 }
 return {events,pose,draw}
}
function write({text,x=0,y=0,size=132,gap=8,letters=host.EricStrokes, ...options}){
 const paths=[]
 for(const [i,letter]of [...text].entries()){
  const strokes=letters?.[letter]
  if(!Array.isArray(strokes)||!strokes.length)throw Error('Missing stroke data '+letter)
  for(const [j,d]of strokes.entries())paths.push({...trace(d,x+i*(size+gap),y+size*.015*Math.sin(4*i),size/100),letter,newLetter:j===0})
 }
 return build(paths,{weight:size*.065,...options})
}
const shapes={
 line:['M1 8 C21 6 48 2 73 4 Q90 5 99 5'],
 arrow:['M1 18 Q43 -9 97 13','M83 1 Q90 9 98 13 Q90 13 84 19'],
 circle:['M43 2 C81 -3 110 6 96 14 C86 22 6 23 2 12 Q-2 3 60 1']
}
function mark({kind='line',lines=shapes[kind],x=0,y=0,width=300,height=30,...options}){
 if(!lines)throw Error('Unsupported mark')
 return build(lines.map(d=>trace(d,x,y,width/100,height/(kind==='line'?10:20))),{color:'#ed622f',...options})
}
host.EricPen={write,mark}
})(globalThis)
;


/* ==== UPSTREAM: lesson.js ==== */
// Eric 产品板书试样。画面只取决于传入的秒数及条件，可逐帧离线合成。
(() => {
const ink='#202b36', blue='#1f466f', rust='#ba471c', grey='#536374', ivory='#fbf9f1', line='#c6ced1'
const clamp=n=>Math.max(0,Math.min(1,n))
const smooth=n=>{n=clamp(n);return n*n*(3-2*n)}
const words={
 核:['M7 32L38 29','M25 7Q24 47 22 93','M22 33Q15 54 3 66','M27 42L38 54','M59 5L67 15','M40 25L93 20','M63 26Q56 36 44 47L66 45','M78 32Q61 62 36 69','M87 49Q70 81 36 93','M69 70L92 90'],
 对:['M5 27L39 23Q32 64 5 82','M10 40L43 72','M45 37L96 32','M78 7L78 86Q77 98 62 86','M49 47Q58 52 61 65']
}
const symbols={
 flow:['M3 12 Q44 8 96 10','M84 2 L97 10 L85 18'],
 pending:['M3 12L16 11','M26 10L40 10','M50 10L64 9','M75 9L96 10','M84 2L97 10L85 18'],
 undo:['M83 6 C110 6 95 17 78 17 L25 17 Q5 18 9 8 Q11 3 44 4','M35 1 L47 4 L36 8'],
 stop:['M2 11 Q27 9 61 10','M50 3L62 10L51 17','M71 1L70 19','M79 1L78 19'],
 focus:['M46 2 C88 -2 112 8 89 15 C64 22 6 20 4 12 Q-1 3 54 1'],
 mark:['M3 14 Q48 7 97 9']
}
const sketch=studioSketch()
function drawIcon(c,key,x,y,z,angle=0){sketch(c,key,x,y,z,angle)}
function drawMark(c,key,x,y,w,h,options={}){
  if(!symbols[key]) throw Error('没有这条图例 '+key)
  const settings={lines:symbols[key],x,y,width:w,height:h,weight:5,color:['mark','focus','stop'].includes(key)?rust:blue,scale:.8,...options}
  const track=EricPen.mark({kind:'arrow',...settings})
  return track.draw(c,options.time??99)
}
function part(canvas,id,mark=false){
 const c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height)
 if(mark){ c.save();c.scale(canvas.width/520,canvas.height/220);drawMark(c,id,35,id==='mark'?30:38,432,id==='mark'?160:145,{weight:9,showPen:false});c.restore() }
 else drawIcon(c,id,canvas.width/2,canvas.height/2,canvas.width*.75)
}
function create(canvas,library,logo){
 const c=canvas.getContext('2d'),cache=new Map()
 const sheet=document.createElement('canvas');sheet.width=1920;sheet.height=1080
 const bg=sheet.getContext('2d')
 bg.fillStyle=ivory;bg.fillRect(0,0,1920,1080)
 for(let i=9;i<1920;i+=46){bg.fillStyle='#3f6d9010';bg.fillRect(i,0,1.5,1080);bg.fillRect(0,i,1920,1.5)}
 let seed=59
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let n=0;n<54000;n++){bg.fillStyle=n%2?'#62442108':'#76452705';bg.fillRect(random()*1920,random()*1080,random()*3,1)}
 function txt(s,x,y,z=44,col=ink,weight=710,align='left',limit=0){
   c.save();c.fillStyle=col;c.font=(weight===0?'400 '+z+'px EricKai':weight+' '+z+'px EricSans')+', "PingFang SC",sans-serif'
   c.textAlign=align;c.textBaseline='alphabetic'
   if(limit && c.measureText(s).width>limit)throw Error('文字超宽 '+s)
   c.fillText(s,x,y)
   if(!weight){c.lineWidth=z*.022;c.strokeStyle=col;c.lineJoin='round';c.strokeText(s,x,y)}
   c.restore()
 }
 function ln(x,y,X,Y,col=line,w=2){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
 function banner(x,y,w,h,col='#ffe5a4'){c.fillStyle=col;c.fill(new Path2D('M'+x+' '+y+' q'+w/2+' -5 '+w+' -4 l-7 '+h+' q-'+w/2+' 4 -'+(w-1)+' 5 Z'))}
 function header(topic,title,tag='课堂假设'){
   c.drawImage(sheet,0,0);txt('AI 产品经理实战',100,85,42,ink,825);ln(443,48,443,91)
   txt(topic,489,84,40,blue,660);ln(100,121,1820,121)
   if(logo)c.drawImage(logo,1671,31,142,64)
   txt(title,98,245,78,ink,865,'left',1320);txt(tag,1810,232,37,grey,470,'right')
 }
 const appear=(time,start,fn,d=.38)=>{let p=smooth((time-start)/d);if(!p)return;c.save();c.globalAlpha*=p;c.translate(0,(1-p)*14);fn(p);c.restore()}
 function mark(key,x,y,w,h,start,now,options={}){
  if(now<start)return
  const k=[key,x,y,w,h,start,JSON.stringify(options)].join('/')
  if(!cache.has(k))cache.set(k,EricPen.mark({kind:'arrow',lines:symbols[key],x,y,width:w,height:h,start,duration:.52,weight:5,scale:.74,color:['focus','mark','stop'].includes(key)?rust:blue,...options}))
  cache.get(k).draw(c,now)
 }
 function takeaway(time,start,term,rule){
  ln(100,836,1820,836)
  appear(time,start,()=>{txt(term,109,961,68,rust,0,'left',720);txt(rule,1807,954,49,ink,680,'right',963)})
  mark('mark',100,969,term.length*69+24,54,start+.31,time,{weight:7,duration:.57})
 }
 function cost(item,t,b){
  const {manual,ai,review}=item.minutes,total=ai+review[b]
  if(review.length!==2||[manual,ai,...review].some(v=>!Number.isSafeInteger(v)||v<=0))throw Error('请设定两次核对用时，单位为整分钟')
  const left=575, step=1010/Math.max(manual,ai+Math.max(...review)),w=ai*step
  function bar(x,y,z,col,start){const p=smooth((t-start)/.72);if(!p)return;c.save();c.beginPath();c.rect(x-5,y-6,(z+12)*p,120);c.clip()
    c.fillStyle=col;c.fillRect(x,y,z,94)
    for(let i=0;i<z-40;i+=18)ln(x+i,y+89,x+i+37,y+5,'#ffffff54',3.4)
    ln(x,y+94,x+z,y+93,ink,3);ln(x,y+1,x+z,y,ink,3);ln(x,y+1,x,y+93,ink,3);ln(x+z,y,x+z,y+94,ink,3);c.restore()}
  appear(t,0,()=>{drawIcon(c,'draft',192,436,151,-.05);txt(item.labels[0],317,456,53,ink,710,'left',247);txt('分钟',1797,350,34,grey,500,'right')})
  bar(left,393,manual*step,'#a6bfd1',.4)
  appear(t,.98,()=>txt(manual+' 分',left+manual*step+36,458,51,blue))
  appear(t,1.32,()=>{drawIcon(c,'glass',194,673,152);txt(item.labels[1],317,690,53,ink,710,'left',247)})
  bar(left,626,w,'#a6bfd1',1.62)
  appear(t,2.12,()=>txt('处理 '+ai+' 分',left+w/2,593,41,blue,0,'center'))
  bar(left+w,626,step*review[b],'#f7be80',2.43)
  const mid=left+w+step*review[b]/2
  if(t>=3.08){
   const k='review'+mid
   if(!cache.has(k))cache.set(k,EricPen.write({letters:words,text:'核对',x:mid-100,y:549,size:53,gap:4,weight:4.7,start:3.08,duration:1.54,color:rust,scale:.72}))
   cache.get(k).draw(c,t)
  }
  appear(t,4.48,()=>txt(review[b]+' 分',mid+26,593,45,rust,0))
  appear(t,4.75,()=>txt(total+' 分',left+total*step+36,689,51,rust))
  const diff=manual-total
  takeaway(t,5.42,diff>0?'省下 '+diff+' 分钟':diff===0?'用时一样':'多花 '+(-diff)+' 分钟',item.rule)
 }
 function access(item,t,b){
  const items=item.cases[b]
  items.forEach(([id,label,note],i)=>{
    const x=343+i*610,start=i*1.48
    appear(t,start,()=>{drawIcon(c,id,x,466,220,i===0?-.08:0);txt(label,x,664,57,ink,760,'center',568)})
    appear(t,start+.41,()=>txt(note,x,741,46,i===1?rust:blue,0,'center',562))
    if(i<2)mark(i===0||b?'flow':'stop',x+173,432,259,78,start+.78,t)
  })
  takeaway(t,4.61,...item.conclusions[b])
 }
 function errors(item,t,b){
  const targets=item.targets
  targets.forEach(([v,kind,phrase,icon],row)=>{
    const y=431+row*213
    appear(t,row*.49,()=>txt(v,113,y+20,52))
    for(let i=0;i<10;i++){
      const x=382+i*77
      appear(t,row*.49+i*.054+.2,()=>{c.beginPath();c.arc(x,y,25,0,2*Math.PI);c.fillStyle=i===9?'#ffdfbd':'#d8eaf5';c.fill()
        if(i!==9){ln(x-12,y,x-3,y+10,blue,5);ln(x-3,y+10,x+14,y-11,blue,5)}
        else {ln(x-9,y-10,x+10,y+10,rust,5);ln(x+10,y-10,x-9,y+10,rust,5)}
      },.26)
    }
    appear(t,1.69+row*1.05,()=>{drawIcon(c,icon,1234,y-16,98);txt(kind,1324,y+1,55,blue,0);txt(phrase,1190,y+80,42,ink,560,'left',635)})
  })
  appear(t,1.14,()=>txt(item.summary,731,347,42,grey,0,'center'))
  mark('focus',1284,359+b*213,191,105,3.95,t,{duration:.8})
  takeaway(t,5.11,...item.conclusions[b])
 }
 function gate(item,t,b){
  const cards=item.cases[b]
  cards.forEach(([id,label,note],i)=>{
   const x=349+612*i
   appear(t,i*1.36,()=>{drawIcon(c,id,x,462,197);txt(label,x,644,55,ink,755,'center',568)})
   appear(t,i*1.36+.34,()=>txt(note,x,729,46,i===2?rust:blue,0,'center',562))
  })
  mark('flow',508,426,281,80,.76,t)
  mark(b?'stop':'flow',1110,426,286,80,2.06,t)
  if(!b)mark('undo',1695,532,111,59,3.61,t,{weight:4})
  takeaway(t,4.56,...item.conclusions[b])
 }
 const scenes={cost,access,errors,gate}
 function draw(id,sec,state=0,overrides={}){
   const src=library.events.find(e=>e.id===id)
   if(!src || ![0,1].includes(state) || !Number.isFinite(sec))throw Error('请核对板书编号、时间或条件')
   const item={...src,...overrides}
   if (!Number.isFinite(item.seconds)||item.seconds<=0)throw Error('时长须为正数')
   c.save();c.scale(canvas.width/1920,canvas.height/1080);c.lineCap=c.lineJoin='round'
   try{header(item.topic,item.title);scenes[id](item,sec*src.seconds/item.seconds,state)}finally{c.restore()}
 }
 function atlas(){
   c.save();c.scale(canvas.width/1920,canvas.height/1080)
   header('图标与图例','一张图，带着观众做判断','手绘组件试样')
   library.icons.forEach(([id,name],i)=>{
     const n=i<7?7:6,x=100+1720/n*((i%7)+.5),y=i<7?389:640
     drawIcon(c,id,x,y,150);txt(name,x,y+135,41,blue,0,'center')
   })
   ln(100,822,1820,822)
   library.marks.forEach(([id,,meaning],i)=>{const x=243+i*287
     drawMark(c,id,x-77,866,154,59,{weight:5,showPen:false});txt(meaning,x,1001,37,ink,660,'center')})
   c.restore()
 }
 return {draw,atlas}
}
window.EricLesson={create,part,drawIcon,drawMark}
})()
;


/* ==== UPSTREAM: proof.js ==== */
// 原话核验。所有位置、角度、颜料和笔迹由条件与时间计算，允许任意跳帧。
(() => {
  'use strict';
  const W=1920,H=1080,length=9.6,stops=[1.36,3.11,4.98,length];
  const ink='#202b36',blue='#1f466f',rust='#b64016',grey='#536374';
  const clamp=p=>Math.min(1,Math.max(0,p));
  const ease=(t,start,d=.45)=>1-Math.pow(1-clamp((t-start)/d),4);
  const easeInOut=(t,start,d)=>.5-.5*Math.cos(Math.PI*clamp((t-start)/d));
  const make=(tag,cls='',text='')=>{
    const el=document.createElement(tag); el.className=cls; el.textContent=text; return el;
  };
  function canvas(){
    const c=make('canvas'); c.width=W;c.height=H;return c;
  }

  // 每个字按真实书写次序给出开放的中线。先提笔，再起下一笔。
  const strokes={
    待:['M31 7Q25 18 7 29','M33 29Q20 46 5 54','M22 45L20 93',
        'M44 24Q60 21 84 18','M63 5L61 40','M33 45Q62 40 94 37',
        'M36 64Q62 59 93 56','M75 44L74 84Q73 96 58 86','M44 70Q48 72 52 80'],
    已:['M15 15Q45 12 77 11Q82 10 81 15L78 48','M19 51Q55 47 79 47',
        'M19 35Q17 52 17 78Q17 92 60 88Q87 87 87 81L89 68'],
    确:['M5 24Q20 21 38 20','M24 23Q17 46 4 61','M13 51L13 83','M14 51L33 47L31 76','M13 79L32 76',
        'M59 5Q51 22 37 35','M53 18L78 14L64 36','M45 38Q47 76 35 93',
        'M44 38L89 33L89 86Q88 96 77 88','M45 54L86 50','M44 69L87 65','M66 36L64 89'],
    认:['M18 9Q25 12 30 21','M6 42L25 38L23 79L40 65',
        'M64 9Q63 71 33 91','M62 36Q71 74 95 86']
  };
  function validate(d){
    if(!d || !Array.isArray(d.cases) || d.cases.length<2 || d.cases.length>3 ||
        d.cases.some(v=>typeof v?.confirmed!=='boolean'||(v.missing&&v.confirmed)) ||
        !d.cases.some(v=>v.confirmed===false)|| !d.cases.some(v=>v.confirmed===true) ||
        !Array.isArray(d.steps) || d.steps.length!==4 ||
        !Number.isFinite(d.seconds)||d.seconds<=0) throw Error('核验图解需要两到三种含有相反结论的回应、四个步骤和正数时长。');
    if(!d.proposal?.includes(d.emphasis) || !d.emphasis)throw Error('请从原话中选出一个关键短语。');
  }
  function create(target,d,logo){
    validate(d);
    const c=target.getContext('2d'), layers=new Map();
    const canvasText=(g,s,x,y,z,colour=ink,weight=650,align='left',maxWidth=Infinity)=>{
      g.save();
      const family=weight===0?'"EricKai","Kaiti SC","STKaiti",KaiTi,"PingFang SC",serif':'"NotoShelf","PingFang SC","EricSans","Microsoft YaHei",sans-serif';
      g.font=(weight||400)+' '+z+'px '+family;
      g.textAlign=align;g.textBaseline='alphabetic';
      const w=g.measureText(s).width;
      if(w>maxWidth)throw Error('请缩短板书文字「'+s+'」');
      g.fillStyle=colour;g.fillText(s,x,y);
      if(!weight){g.lineWidth=z*.019;g.strokeStyle=colour;g.strokeText(s,x,y)}
      g.restore();return w;
    };
    const text=(...args)=>canvasText(c,...args);
    function shape(g,path,fill,stroke=null,width=3){
      const p=new Path2D(path);
      if(fill){g.fillStyle=fill;g.fill(p)}
      if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke(p)}
    }
    const path=(s,col,width)=>shape(c,s,null,col,width);
    function group(fn){
      c.save();try{fn()}finally{c.restore()}
    }
    function show(p,fn,dy=14){
      if(p<=0)return;
      group(()=>{c.globalAlpha*=p;c.translate(0,(1-p)*dy);fn()});
    }
    function paper(){
      const page=canvas(),g=page.getContext('2d');
      g.fillStyle='#fbf9f1';g.fillRect(0,0,W,H);
      for(let i=9;i<W;i+=46){g.fillStyle='#3f6d9010';g.fillRect(i,0,1.5,H);g.fillRect(0,i,W,1.5)}
      let seed=59;
      const random=()=>((seed=seed*16807%2147483647)/2147483647);
      for(let i=0;i<51000;i++){g.fillStyle=i%2?'#62442108':'#76452705';g.fillRect(random()*W,random()*H,random()*3,1)}
      canvasText(g,d.series,100,85,42,ink,825,'left',335);
      canvasText(g,d.name,489,84,40,blue,660,'left',1010);
      shape(g,'M444 48L444 91M100 121H1820M100 836H1820',null,'#c6ced1',2);
      canvasText(g,d.title,98,245,78,ink,865,'left',1320);
      canvasText(g,d.label,1810,232,37,grey,470,'right',365);
      return page;
    }
    const backing=paper();
    // 两个发言者位置固定。缺少回复时保留空位，换条件也能一眼看到差异。
    function portrait(x,y,person){
      group(()=>{
        c.translate(x,y);
        const tone=person?'#b9d8eb':'#ffd891',line='#243e55',face='#fff7e6',hair='#22394f';
        shape(c,'M-65 6C-72 -72 48 -87 65 -15Q81 47 18 66Q-55 74 -65 6Z',person?'#e1edf2':'#f9eac4');
        shape(c,'M-54 56Q-43 23 -14 24L14 22Q42 24 55 53Q21 65 -54 56Z',tone,line,4);
        shape(c,'M-14 14L-14 30 Q-3 44 15 28L14 14Z',face,line,3);
        shape(c,'M-34 -24C-33 -58 31 -56 34 -25L35 -12C49 -13 43 5 35 5Q25 26 9 25Q-17 26 -23 8C-42 10 -44 -9 -32 -9Z',face,line,3.8);
        shape(c,person?'M-30 -8Q-51 -18 -34 -40Q-45 -54 -23 -48C-5 -70 38 -57 36 -24Q25 -20 13 -33Q7 -18 -20 -17L-22 -4Z':'M-32 -7Q-44 -14 -40 -33C-46 -47 -29 -52 -24 -49C-14 -70 12 -52 20 -53Q45 -55 36 -30Q15 -15 -7 -28L-23 -13L-24 -4Z',hair,line,3.1);
        if(!person)path('M-26 -36Q-12 -46 8 -41','#e1edf2',2);
        path('M-6 -10L-6 -6M22 -11L22 -7',ink,4.6);
        path('M10 -6L13 -1L8 0M5 9Q12 14 19 7',line,2.8);
        if(person)path('M-17 -14C-24 6 2 6 3 -9L2 -15Z M14 -15C11 4 35 5 33 -10L32 -16Z M3 -10L14 -11',line,2.5);
        path('M-39 53L-26 37M-27 53L-17 39M-14 54L-8 46',line,2.8);
      });
    }
    function quote(y,name,words,bottom,empty){
      const w=words.length;
      portrait(181,y-13,bottom);
      text(name,181,y+101,39,blue,660,'center',170);
      const x=307;
      group(()=>{
        c.translate(x,y-84);
        const line='M22 8 Q218 2 472 4Q498 5 499 25L499 136Q498 163 470 161L27 166Q2 165 4 140L4 94L-20 73L4 65L6 31Q6 9 22 8Z';
        if(empty)c.setLineDash([13,13]);
        shape(c,line,empty?'#fbf9f1':bottom?'#e4f0f9':'#fffefa',empty?'#8397a4':blue,3.2);
        c.setLineDash([]);
      });
      const size=Math.min(66,Math.floor(446/w));
      text(words,x+253,y+22,size,empty?grey:ink,empty?520:730,'center',458);
      return {x:x+253-w*size/2,z:size};
    }
    function memo(){
      const shadow='M-293 -204Q-34 -212 288 -207L290 143L227 204Q44 208 -294 200Z';
      group(()=>{
        c.shadowColor='#5b411737';c.shadowBlur=22;c.shadowOffsetY=10;c.shadowOffsetX=3;
        shape(c,shadow,'#feefbd');
      });
      const gradient=c.createLinearGradient(-220,-200,250,198);
      gradient.addColorStop(0,'#fff5cf');gradient.addColorStop(.74,'#ffeeb0');gradient.addColorStop(1,'#fae196');
      shape(c,shadow,gradient,'#d4aa5b77',2);
      shape(c,'M227 204L229 154Q229 144 241 144L290 143Z','#efc76d','#cca54b77',2);
      for(let y=-72;y<=160;y+=116)path('M-252 '+y+'h500','#a4783f55',2);
      group(()=>{
        c.translate(0,-206);c.rotate(-.046);
        shape(c,'M-131 -25L135 -23L129 -14L134 -7L127 2L132 14L130 23L-129 25L-124 14L-133 4L-126 -2L-133 -11L-125 -17Z','#d09a5a9c');
        for(let i=0;i<30;i++)path('M'+(-120+8*i)+' -19l-3 38','#fffdf323',2);
      });
      EricLesson.drawIcon(c,'draft',-199,-130,79);
      text('AI 纪要草稿',-128,-112,46,'#5e4822',660,'left',355);
      text(d.claim,0,20,79,ink,820,'center',497);
    }
    function draw(seconds,variant=0){
      if(!Number.isFinite(seconds)||!Number.isInteger(variant)||!d.cases[variant])throw Error('核对时间和条件');
      const state=d.cases[variant],ok=state.confirmed;
      const t=clamp(seconds/d.seconds)*length;
      function pen(key,params){
        if(t<params.start-.2)return;
        if(!layers.has(key))layers.set(key,params.text?EricPen.write(params):EricPen.mark(params));
        layers.get(key).draw(c,t);
      }
      c.reset?.();
      group(()=>{
        c.scale(target.width/W,target.height/H);c.lineCap=c.lineJoin='round';
        c.drawImage(backing,0,0);
        if(logo?.naturalWidth)c.drawImage(logo,1671,31,142,64);
        let source;
        show(ease(t,.04),()=>{source=quote(422,d.speaker,d.proposal,false,false)});
        if(source){
          const i=d.proposal.indexOf(d.emphasis);
          pen('source',{x:source.x+i*source.z-11,y:363,width:source.z*d.emphasis.length+22,height:111,
            kind:'circle',start:.52,duration:.56,scale:.74,weight:6,color:rust});
        }
        const card=ease(t,1.77,.87);
        const a=easeInOut(t,1.42,.77);
        show(a,()=>{
          c.setLineDash([358,500]);c.lineDashOffset=358*(1-a);
          path('M835 430Q975 358 1110 425',blue,5);
          c.setLineDash([]);if(a>.83)path('M1086 389L1114 426L1067 431',blue,5);
        },0);
        show(card,()=>{
          c.translate(1475+(1-card)*77,565);c.rotate(.025-(1-card)*.16);memo();
        },-52);
        const response=ease(t,3.16,.56);
        show(response,()=>quote(674,d.person,state.reply,true,state.missing===true));
        const active=easeInOut(t,2.73,1.42);
        show(ease(t,2.64,.55),()=>{
          const x=1047-active*98,y=486+active*99-28*Math.sin(Math.PI*active);
          EricLesson.drawIcon(c,'glass',x,y,112+active*32,-.16+.4*active);
          show(ease(t,3.64),()=>text('核对',953,735,48,blue,0,'center'));
        });
        const z=Math.min(66,Math.floor(446/state.reply.length));
        const gap=z*state.reply.length;
        pen('response'+variant,{kind:'line',x:560-gap/2,y:704,width:gap,height:24,
          start:4.08,duration:.57,scale:.72,weight:6,color:ok?blue:rust});
        group(()=>{
          if(card!==1)return;
          c.translate(1475,565);c.rotate(.025);
          const claimWidth=Math.min(491,d.claim.length*79+17);
          pen('verdict'+variant,{kind:'arrow',
            lines:ok?['M1 9Q16 13 32 18Q66 6 96 1']:['M1 17 Q41 11 98 4','M93 9Q45 14 5 19'],
            start:5.08,duration:.54,x:ok?176:-claimWidth/2,y:ok?-40:-45,
            width:ok?72:claimWidth,height:ok?65:44,color:ok?blue:rust,weight:ok?8:7,scale:.76});
          pen('written'+variant,{text:ok?'已确认':'待确认',x:-129,y:66,size:84,gap:6,letters:strokes,
            start:5.99,duration:2.01,weight:6.2,color:ok?blue:rust,scale:.75});
        });
        show(ease(t,8.11,.6),()=>{
          text(state.decision,109,954,69,rust,0,'left',650);
          text(state.reason,1807,950,53,ink,680,'right',1034);
        });
        pen('rule'+variant,{kind:'line',x:102,y:960,width:state.decision.length*69+15,height:35,start:8.57,duration:.62,weight:7,color:rust,scale:.75});
      });
    }
    return {draw,duration:d.seconds};
  }
  window.EricProof={create,validate,stops,canvas};
})();
;


/* ==== UPSTREAM: proof_ui.js ==== */
// 仅资产库使用这里的播放器。合成画面只引用 proof.js。
(() => {
  'use strict';
  const {create,validate,stops,canvas}=window.EricProof
  const length=stops[stops.length-1]
  const clamp=t=>Math.max(0,Math.min(1,t))
  const make=(tag,cls='',text='')=>{
    const el=document.createElement(tag); el.className=cls; el.textContent=text; return el;
  };
  function mount(container,d){
    validate(d);
    const root=make('div','epf');
    const stage=canvas(),picture=make('div'),tools=make('div','epf-bar'),side=make('aside','epf-side');
    stage.className='epf-stage';stage.setAttribute('role','img');
    const button=(label,fn)=>{
      const b=make('button','',label);b.type='button';b.onclick=fn;return b;
    };
    let time=d.seconds,frame=0,variant=0,disposed=false;
    const slider=make('input'),counter=make('output'),choices=make('div','epf-switch'),steps=make('div','epf-steps');
    slider.type='range';slider.min=0;slider.max=d.seconds;slider.step='.01';slider.setAttribute('aria-label','推演时间');
    const ask=make('div','epf-question'),check=make('p');
    check.setAttribute('aria-live','polite');
    const lead=make('strong');
    ask.append(lead,check);
    const play=button('播放推演',toggle),save=button('下载复习图',download);
    tools.append(play,slider,counter,save);
    picture.append(stage,tools);
    side.append(make('h2','','只换一句话'),make('p','',d.prompt),choices,steps,ask);
    root.append(picture,side);
    const logo=new Image();
    let lesson=create(stage,d,logo);
    const times=stops.map(t=>t/length*d.seconds);
    const select=(row,idx)=>[...row.children].forEach((btn,i)=>{
      const pressed=String(i===idx);
      if(btn.getAttribute('aria-pressed')!==pressed)btn.setAttribute('aria-pressed',pressed);
    });
    function paint(t){
      time=clamp(t/d.seconds)*d.seconds;
      lesson.draw(time,variant);
      slider.value=String(time);
      counter.textContent=time.toFixed(1)+' / '+d.seconds.toFixed(1)+' s';
      select(steps,times.findIndex(stop=>stop>=time));
      const s=d.cases[variant],revealed=time>=times[3]-.5;
      const prompt=revealed?s.check:(d.question||d.prompt);
      if(check.textContent!==prompt){
        lead.textContent=revealed?'再想一步':'先猜一猜';
        check.textContent=prompt;
      }
      const label=[d.title,d.speaker+'说'+d.proposal];
      if(time>=times[1])label.push('AI 草稿写'+d.claim);
      if(time>=times[2])label.push(d.person+' '+s.reply);
      if(revealed)label.push(s.decision);
      if(stage.getAttribute('aria-label')!==label.join('。'))stage.setAttribute('aria-label',label.join('。'));
    }
    function pause(){
      cancelAnimationFrame(frame);frame=0;
      play.textContent=time>0 && time<d.seconds?'继续推演':'播放推演';
    }
    function seek(t){paint(t);pause()}
    function switchCase(i){
      variant=i;
      // 已进入第三步时，切换回应仍让观众先自己判断。
      select(choices,i);seek(time<=times[2]+.01?times[2]:d.seconds);
    }
    function toggle(){
      if(frame)return pause();
      if(time>=d.seconds)paint(0);
      play.textContent='暂停';
      const started=performance.now()-time*1000;
      function tick(now){
        if(disposed||document.hidden||!root.isConnected||!root.getClientRects().length)return pause();
        paint((now-started)/1000);
        if(time<d.seconds)frame=requestAnimationFrame(tick);
        else pause();
      }
      frame=requestAnimationFrame(tick);
    }
    function download(){
      const out=canvas();create(out,d,logo).draw(d.seconds,variant);
      const label='01_'+d.name+'_'+d.cases[variant].name+'.png';
      out.toBlob(blob=>{
        if(!blob)return;
        const a=make('a'),url=URL.createObjectURL(blob);
        a.download=label;a.href=url;a.click();
        setTimeout(()=>URL.revokeObjectURL(url),15000);
      });
    }
    d.cases.forEach((s,i)=>choices.append(button(s.name,()=>switchCase(i))));
    d.steps.forEach((label,i)=>{
      const b=button(label,()=>seek(times[i]));
      b.prepend(make('span','',String(i+1).padStart(2,'0')));steps.append(b);
    });
    slider.oninput=()=>seek(Number(slider.value));
    const hidden=()=>{if(document.hidden)pause()};
    document.addEventListener('visibilitychange',hidden);
    container.replaceChildren(root);
    switchCase(0);
    const refresh=()=>{if(!disposed){lesson=create(stage,d,logo);paint(time)}};
    logo.onload=refresh;
    if(window.__ERIC_BOARD_LOGO_URI__)logo.src=window.__ERIC_BOARD_LOGO_URI__;
    document.fonts.ready.then(refresh);
    return {destroy(){
      disposed=true;pause();logo.onload=null;
      document.removeEventListener('visibilitychange',hidden);root.remove();
    }};
  }
  window.EricProof.mount=mount;
})();
;


/* ==== UPSTREAM: reason.js ==== */
// 一件事，同一交付标准。时间按同一刻度，只有橙色复核段改变。
// 环境见 06_用反例找分界点.md。所有状态均由参数和时间决定，支持跳帧、倒放。
(() => {
'use strict'
const W=1920,H=1080,ink='#202b36',blue='#1f466f',rust='#b64016',steel='#536374'
const clip=x=>Math.max(0,Math.min(1,x))
const glide=(t,start,span)=>.5-.5*Math.cos(Math.PI*clip((t-start)/span))
const settle=(t,start,span=.48)=>1-(1-clip((t-start)/span))**4
const letters={
  核:['M7 32L38 29','M25 7Q24 47 22 93','M22 33Q15 54 3 66','M27 42L38 54','M59 5L67 15','M40 25L93 20','M63 26Q56 36 44 47L66 45','M78 32Q61 62 36 69','M87 49Q70 81 36 93','M69 70L92 90'],
  对:['M5 27L39 23Q32 64 5 82','M10 40L43 72','M45 37L96 32','M78 7L78 86Q77 98 62 86','M49 47Q58 52 61 65']
}
function model(data){
  const index=data?.sceneIndex??0
  const scene=data?.scenes?.[index]
  if(!scene||!Number.isInteger(index))throw Error('请在 scenes 里指定一个任务')
  const {manual:m,ai:a}=scene,r=data.review??scene.review
  if(![m,a,r].every(Number.isSafeInteger)||m<3||m>30||a<1||a>m-2||r<0||r>m+2)
    throw Error('请用整分钟，手动需在 3 到 30 之间，AI 至少用 1 分钟、比手动快 2 分钟以上，复核在 0 到手动加 2 分钟之间')
  if(!Number.isFinite(data.seconds)||data.seconds<=0)throw Error('单期时长应为正数')
  if(data.chartMax!=null && (!Number.isFinite(data.chartMax)||data.chartMax<0))throw Error('刻度上限需为非负数')
  const threshold=m-a
  const results=[1,threshold,r].map(review=>({review,total:a+review,saved:m-a-review}))
  return {scene,manual:m,ai:a,threshold,results,stops:[2.6,6,9.6,16].map(v=>v*data.seconds/16)}
}
const canvas=(w,h)=>{const v=document.createElement('canvas');v.width=w;v.height=h;return v}
function grainLayer(seed){
  const v=canvas(256,256),c=v.getContext('2d')
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let k=0;k<2100;k++){c.fillStyle=k%2?'#9864320b':'#251d1607';c.fillRect(256*random(),256*random(),.6+2*random(),.8+random())}
  return v
}
function create(target,data,logo){
  const {scene,manual:m,ai:a,threshold,results,stops}=model(data),r=results[2].review
  const duration=data.seconds
  target.width=W;target.height=H
  const c=target.getContext('2d')
  const paper=canvas(W,H),p=paper.getContext('2d')
  const fillPaper=()=>{ // 复用产品板书的纸面、题头和墨色字标
    const item={id:'cost',topic:data.name,title:scene.title,seconds:1,minutes:{manual:m,ai:a,review:[1,threshold]}}
    const board=EricLesson.create(paper,{events:[item]},logo?.naturalWidth?logo:null)
    board.draw('cost',0)
    p.fillStyle='#c6ced1';p.fillRect(100,836,1720,2)
  }
  fillPaper()
  const grain=[1,2,3].map(k=>c.createPattern(grainLayer(345*k),'repeat'))
  const group=fn=>{c.save();try{fn()}finally{c.restore()}}
  function show(alpha,fn,dy=0){
    if(alpha<=0)return
    group(()=>{c.globalAlpha*=alpha;c.translate(0,(1-alpha)*dy);fn()})
  }
  function label(s,x,y,z,colour=ink,weight=690,align='left',width=Infinity){
    group(()=>{
      c.font=(weight?weight+' '+z+'px EricSans, NotoShelf':'400 '+z+'px EricKai, "Kaiti SC"')+', "PingFang SC", sans-serif'
      c.textAlign=align;c.textBaseline='alphabetic'
      const w=c.measureText(s).width
      if(w>width*1.25)throw Error('请缩短板书文字「'+s+'」')
      c.fillStyle=colour;c.fillText(s,x,y,Math.min(w+2,width))
      if(!weight){c.lineWidth=z*.022;c.strokeStyle=colour;c.strokeText(s,x,y,Math.min(w+2,width))}
    })
  }
  const path=(d,col,width=3,fill=null)=>{
    const p=new Path2D(d)
    if(fill){c.fillStyle=fill;c.fill(p)}
    if(col){c.strokeStyle=col;c.lineWidth=width;c.stroke(p)}
  }
  const cache=new Map()
  const pen=(key,t,spec)=>{
    if(t<spec.start-.2)return
    if(!cache.has(key))cache.set(key,EricPen[spec.text?'write':'mark']({weight:6,scale:.72,color:rust,...spec}))
    cache.get(key).draw(c,t)
  }
  // 保留蓝色时间带上的整分钟小刻痕。改变复核时长，不移动对比基线。
  const x0=474, pitch=960/Math.max(m+1,a+r,data.chartMax||0),x1=x0+pitch*a,x2=x0+pitch*m
  const segment=(x,y,count,pct,type,val)=>{
    if(pct<=0||count===0)return
    const length=count*pitch,colour=type===2?'#f7c086':type===1?'#a4c8e2':'#c3d7e6'
    const edge=type===2?'#8f431e':'#274359',h=76
    group(()=>{
      c.translate(x,y-h/2)
      c.beginPath();c.rect(-6,-8,pct*(length+12),h+16);c.clip()
      const a=length
      const shape='M1 1 Q'+a*.48+' -1 '+a+' 1 L'+(a-.6)+' '+(h+1)+' Q'+a*.32+' '+(h-1)+' 0 '+h+'Z'
      path(shape,null,0,colour)
      group(()=>{
        c.clip(new Path2D(shape))
        const tone=type===2?'#f7945126':'#4c86b725'
        for(let k=4;k<length+72;k+=12){
          path('M'+(k-42)+' 84 q18 -40 43 -90',tone,7)
          path('M'+(k-39)+' 81 q21 -43 42 -88','#ffffff50',2.5)
        }
        for(let j=1;j<count;j++){
          const x=pitch*j
          path('M'+x+' 1 l-1 10 M'+x+' 74 l1 -9',edge,2.8)
        }
        path('M0 6 Q'+(a*.47)+' 2 '+a+' 6','#ffffff61',4)
      })
      path(shape,edge,3.5)
      if(val&&length>32){
        const full=type===2&&length>62?'+ '+val:val
        label(full,a/2,h/2+16,46,type===2?'#69280d':ink,750,'center',a-8)
      }
    })
  }
  const verdict=diff=>diff===0?'持平':(diff>0?'省 ':'多 ')+Math.abs(diff)+' 分'
  const hero=diff=>diff===0?'刚好持平':(diff>0?'省下 ':'多花 ')+Math.abs(diff)+' 分钟'
  function draw(seconds){
    if(!Number.isFinite(seconds))throw Error('时间须为有限秒数')
    const t=clip(seconds/duration)*16
    const intro=glide(t,2.62,.9),gather=glide(t,6.03,.8)
    const y0=390-33*intro-10*gather,y1=635-109*intro-52*gather
    const y2=603,y3=735,hover=settle(t,1.99,.48)*(1-glide(t,2.65,.43))
    const lead=results[0],last=results[2]
    const take=(alpha,large,rule)=>{
      show(alpha,()=>{
        label(large,109,960,68,rust,0,'left',825)
        label(rule,1808,954,49,ink,670,'right',870)
      },14)
    }
    const value=(n,y,col=ink)=>label(n+' 分',1593,y+18,52,col,760,'right')
    const small=(diff,y,accent=false)=>label(verdict(diff),1817,y+18,49,accent?rust:blue,0,'right',196)
    group(()=>{
      c.lineCap=c.lineJoin='round'
      const zoom=1+.011*glide(t,0,5.96)+.007*glide(t,6.15,2.6)-.018*glide(t,12.5,2.72)
      c.translate(955,535);c.scale(zoom,zoom);c.translate(-955,-535)
      c.drawImage(paper,0,0)
      label('同等质量  ·',1625,232,37,steel,470,'right')
      c.fillStyle=grain[Math.floor(t*8)%3];c.fillRect(0,0,W,H)
      // 手工交付是基准，AI 刚输出初稿时还没有核对。
      EricLesson.drawIcon(c,'draft',161,y0,102,-.05)
      label('手动',257,y0+19,57)
      segment(x0,y0,m,settle(t,.01,.98),0,'')
      show(settle(t,.68),()=>{value(m,y0);label('基准',1817,y0+18,46,steel,0,'right')},10)
      show(settle(t,.91),()=>{
        EricLesson.drawIcon(c,'glass',161,y1,103,-.1)
        label('AI',257,y1+19,57)
      },14)
      segment(x0,y1,a,settle(t,1.12,.9),1,String(a))
      show(settle(t,1.7)*(1-glide(t,2.67,.45)),()=>value(a,y1),8)
      // 可见时间缺口。虚线表示还不能把它算作节省。
      show(hover,()=>{
        group(()=>{
          c.setLineDash([10,14])
          path('M'+x1+' '+(y1-65)+' Q'+(x1+x2)*.5+' '+(y1-71)+' '+x2+' '+(y1-66),steel,4)
        })
        path('M'+x1+' '+(y1-84)+'v34 M'+x2+' '+(y1-84)+'v34',steel,4)
        label('?',(x1+x2)/2,y1-86,65,rust,0,'center')
      })
      take(hover,'省了 '+threshold+' 分钟？','先别急，谁来核对？')
      // 让橙色段和核对动作同时出现。首行当作对照，后两行只换一个变量。
      show(settle(t,2.91),()=>label('+',314,y1+16,43,blue))
      group(()=>{
        c.translate(347,y1-24)
        pen('check',t,{text:'核对',letters,x:0,y:0,size:46,gap:3,start:3.55,duration:1.28,weight:4.1})
      })
      segment(x1,y1,1,settle(t,3.01,.82),2,'1')
      show(settle(t,4.81),()=>{value(lead.total,y1);small(lead.saved,y1)},12)
      take(settle(t,5.01)*(1-glide(t,6.01,.23)),hero(lead.saved),'核对花了 1 分钟。')
      show(settle(t,6.07),()=>{
        const end=y1+(y2-y1)*glide(t,6.13,.7)+(y3-y2)*glide(t,9.68,.62)
        if(end-y1>1){
          path('M440 '+(y1+35)+' Q435 '+end+' 439 '+end+' Q444 '+end+' 453 '+end,blue,4.7)
          if(end>y2+8)path('M438 '+y2+' q7 -1 16 0',blue,4.7)
        }
      })
      segment(x0,y2,a,settle(t,6.35,.74),1,String(a))
      segment(x1,y2,threshold,glide(t,6.85,1.18),2,String(threshold))
      // 手动和 AI+复核的终点对齐。延长同一条参照线，下一行看谁跨过它。
      const benchmark=()=>show(settle(t,7.08),()=>{
        const end=(y0+40)+(y2-y0+30)*glide(t,7.12,.9)+(y3-y2)*glide(t,9.64,.84)
        group(()=>{
          // 复核很长时，参照线可能经过最下一项数字。留出白口，避免遮字。
          if(Math.abs(x2-(x1+r*pitch/2))<65){
            c.beginPath();c.rect(0,0,W,y3-25);c.rect(0,y3+25,W,H-y3-25);c.clip()
          }
          c.setLineDash([8,10]);path('M'+x2+' '+(y0+42)+' Q'+(x2+2)+' '+((y0+end)/2)+' '+x2+' '+end,rust,4)
        })
      })
      show(settle(t,8.05),()=>{value(m,y2);small(0,y2)},11)
      show(settle(t,8.14),()=>{
        pen('equal',t,{kind:'circle',x:1687,y:561,width:154,height:82,start:8.44,duration:.67,weight:5})
      })
      take(settle(t,6.25)*(1-glide(t,7.72,.33)),'核对多久会持平？','先看两行在哪里对齐。')
      take(settle(t,8.06)*(1-glide(t,9.68,.27)),'刚好持平',m+' 分钟 − '+a+' 分钟 ＝ '+threshold+' 分钟')
      segment(x0,y3,a,settle(t,9.76,.72),1,String(a))
      segment(x1,y3,r,glide(t,10.25,1.32),2,String(r))
      if(r===0)show(settle(t,10.47),()=>{
        const gap=x2-x1
        if(gap>94)label('+ 0',x1+13,y3+16,46,rust,640)
        else label('+ 0',x2+14,y3+16,46,rust,640)
      },10)
      benchmark()
      take(settle(t,9.98)*(1-glide(t,11.51,.34)),'核对 '+r+' 分钟呢？','手动和 AI 处理时间不变。')
      show(settle(t,11.56),()=>{value(last.total,y3,rust);small(last.saved,y3,true)},13)
      take(settle(t,11.88)*(1-glide(t,13.36,.36)),hero(last.saved),'AI 处理 '+a+' 分钟，核对 '+r+' 分钟。')
      const answer='核对少于 '+threshold+' 分钟才省时'
      take(settle(t,13.74,.72),answer,'别只算 AI 处理的时间。')
      pen('rule',t,{x:241,y:972,width:threshold>=10?371:338,height:30,start:14.22,duration:.89,weight:7.6})
    })
    return {seconds:clip(seconds/duration)*duration,threshold,results}
  }
  return {duration,stops,draw,threshold,results}
}
window.EricReason={create,model}
})()
;


/* ==== UPSTREAM: 07_合集角标.js ==== */
// 延用视觉试验室 08 的 A 版比例。画布大小与封面原件一致，默认只画左上标记。
(() => {
  function render(canvas,{series,number,portrait=false,light=false,unit='集',font='NotoShelf',safe=false,legacy=false}){
    const label=String(series??'').trim(),issue=String(number??'').trim();
    if(!label || !/^(?:0?[1-9]|[1-9][0-9]{1,2})(?:-(?:0?[1-9]|[1-9][0-9]?))?$/.test(issue)||!['期','集'].includes(unit))
      throw Error('请填写合集名和期号，例如 01 或 2-1。');
    canvas.width=portrait?1080:1440;canvas.height=portrait?1440:1080;
    const c=canvas.getContext('2d'),scale=portrait?1:legacy?1.15:1.06;
    // 胶囊与数字共用基线。裁切保护只影响会失去上下各 90 px 的竖版。
    const x=legacy?(portrait?68:78):portrait?50:54;
    const y=legacy?(portrait?183:112):(portrait?(safe?116:44):40)+(portrait?39:44)*scale;
    const h=(portrait?78:88)*scale,pad=31*scale,gap=23*scale;
    const cap=light?'#171C20':'#FFF3D9',deep=light?'#FFF6E6':'#15171A';
    const suffix='第 '+issue+' '+unit;
    function measure(s,size,weight){
      c.font=weight+' '+size+'px '+font+', "PingFang SC",sans-serif';
      return c.measureText(s);
    }
    const trailing=measure(suffix,47*scale,765);
    let size=(portrait?51:53)*scale,first;
    const room=canvas.width-2*x;
    do{
      first=measure(label,size,820);
      if(first.width+2*pad+gap+trailing.width<=room)break;
      size-=.5;
    }while(size>=46*scale);
    if(size<46*scale)throw Error('合集名放不下，试试更短的名字。');
    const w=Math.ceil(first.width+2*pad),baseline=m=>y+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;
    c.fillStyle=cap;c.beginPath();c.roundRect(x,y-h/2,w,h,h/2);c.fill();
    c.fillStyle=deep;c.fillText(label,x+pad,baseline(first));
    measure(suffix,47*scale,765);c.fillStyle=cap;c.fillText(suffix,x+w+gap,baseline(trailing));
    return {x,y:y-h/2,width:w+gap+trailing.width,height:h};
  }
  window.EricCollectionBadge={render};
})();
;


/* ==== UPSTREAM: blackboard.js ==== */
// StudioBlackboard • one warm graphite field, one clock, both aspect ratios.
// Feed the composition time in seconds. Keep it independent of the foreground cut.
function drawStudioBoard(ctx, width, height, elapsed){
 const portrait=height>width, w=portrait?1080:1920, h=portrait?1920:1080
 const t=Number.isFinite(elapsed)?elapsed:0, key=portrait?'portrait':'wide'
 const fonts=typeof document!=='undefined'?document.fonts:null
 const family=fonts&&Array.from(fonts).some(face=>face.family==='Oppo')?'Oppo':'"OPPO Sans","PingFang SC"'
 const ready=fonts?fonts.status:'loaded'
 const bank=drawStudioBoard.cache??={}
 if(!bank[key]||bank[key].ready!==ready){
  function layer(a,b){const canvas=document.createElement('canvas');canvas.width=a;canvas.height=b;return canvas}
  const stock=layer(w,h),b=stock.getContext('2d')
  const g=b.createRadialGradient(w*.45,h*.16,1,w*.48,h*.36,Math.max(w,h)*.7)
  g.addColorStop(0,'#202126');g.addColorStop(.56,'#15161a');g.addColorStop(1,'#0d0e11')
  b.fillStyle=g;b.fillRect(0,0,w,h)
  b.fillStyle='#fff6ec06'
  for(let i=0;i<w;i+=72)b.fillRect(i,0,1,h)
  for(let j=0;j<h;j+=72)b.fillRect(0,j,w,1)
  let seed=4401
  for(let j=0;j<52500;j++){seed=(seed*16807)%2147483647;b.fillStyle=j%2?'#ffffff09':'#00000019';b.fillRect(seed%w,Math.floor(seed/w)%h,1.5,1.5)}
  const strips=[0,1].map(outline=>{
   const sheet=layer(3800,204),s=sheet.getContext('2d')
   s.font=(outline?'italic 900 114px':'900 120px')+' '+family+',sans-serif'
   s.textBaseline='middle';s.lineWidth=2.9;s.fillStyle='#fffcf8e6';s.strokeStyle='#fffcf8';s.filter='blur(3.4px)'
   const text=outline?'ORIGINAL':'Eric的AI进化论',pitch=Math.ceil(s.measureText(text).width)+175
   for(let j=0;j*pitch<sheet.width;j++)s[outline?'strokeText':'fillText'](text,26+j*pitch,96)
   return {sheet,pitch}
  })
  bank[key]={stock,strips,ready}
 }
 const {stock,strips}=bank[key]
 ctx.save();ctx.scale(width/w,height/h);ctx.drawImage(stock,0,0)
 ctx.save();ctx.translate(w/2,h/2);ctx.rotate(-11*Math.PI/180);ctx.globalAlpha=.068
 if(portrait)ctx.scale(.79,.79)
 for(let j=-7;j<=7;j++){
  const parity=Math.abs(j)%2,{sheet,pitch}=strips[parity]
  const offset=((t*26*(parity?1:-1))%pitch+pitch)%pitch
  ctx.drawImage(sheet,-1180-pitch+offset,j*218-100)
 }
 ctx.restore()
 const halo=ctx.createRadialGradient(w*(.42+.12*Math.sin(t*.22)),h*.04,0,w*.5,h*.14,h*.92)
 halo.addColorStop(0,'#fff4e813');halo.addColorStop(.55,'#ffecda04');halo.addColorStop(1,'#ffe0d000')
 ctx.fillStyle=halo;ctx.fillRect(0,0,w,h)
 const edge=ctx.createRadialGradient(w/2,h*.47,180,w/2,h*.5,1150)
 edge.addColorStop(0,'#0c0d1125');edge.addColorStop(.64,'#13141909');edge.addColorStop(1,'#0404069e')
 ctx.fillStyle=edge;ctx.fillRect(0,0,w,h);ctx.restore()
}
;


/* ==== UPSTREAM: vibe_catalog.js ==== */
// 可复用动画库目录（Vibe Motion 参考、输入与操作、口播挂件、转场）
// 与「MG 动画讲解（水印黑板）」彻底分开：默认保留每个组件最地道的透明通道 / 原生界面风格，
// 可自由切换底板（透明 / 浅底 / 深底 / 黑板），支持改字改图、在线改源码、直出透明 WebM 视频与独立 HTML。

const VIBE_CATALOG = [
  // ==================== 第一组：Vibe-Motion 全家桶（17 / 17 参考重绘） ====================
  {
    id: 'vm_claude_typer',
    code: 'VM-01',
    name: 'Claude CLI 提示词打字机',
    source: 'vibe-motion',
    skillDir: 'claude-typer',
    sourceLabel: 'Vibe-Motion · claude-typer',
    license: '透明底挂件 · 参考重绘',
    duration: 6,
    poster: 4.1,
    bgDefault: 'transparent',
    summary: '终端轻推，标点处短停。长指令自动折行，内容过长时跟随光标滚动。',
    sceneUse: '口播或录屏展示“我是怎么给 AI 写提示词的”，直接叠在画面上方，极高复用率。',
    tags: '提示词 打字机 cli claude code 透明 终端 prompt typer',
    defaults: {
      appTitle: 'Claude Code',
      modelName: 'Eric 的 AI 进化论 · Agent',
      prompt: '把这份 30 分钟会议录音拆成 3 条带原话出处的待办，没说日期的直接留空。',
      iconStyle: 'eric',
      accent: '#E07A52'
    },
    fields: [
      { key: 'appTitle', label: '终端标题', type: 'text' },
      { key: 'modelName', label: '副标 / 模型名', type: 'text' },
      { key: 'prompt', label: '提示词 · 可换行', type: 'area', limit: 180 },
      { key: 'iconStyle', label: '左上图标', choices: ['eric','clawd'] },
      { key: 'accent', label: '图标主色', type: 'color' }
    ]
  },
  {
    id: 'vm_wechat_2d',
    code: 'VM-02',
    name: '微信 2D 聊天与视频消息气泡',
    source: 'vibe-motion',
    skillDir: 'wechat-2d-render',
    sourceLabel: 'Vibe-Motion · wechat-2d-render',
    license: '透明底手机壳 · 浅灰参考重绘',
    duration: 6,
    poster: 4.65,
    bgDefault: 'transparent',
    supportsImage: true,
    imageHint: '上传图片替换微信视频气泡里的封面画面',
    summary: '参考浅灰微信 2D 界面（#EDEDED）：顶栏昵称、时间条、左侧文字气泡 + 右侧任意比例视频消息气泡（9:16、3:4 带播放键与时长）+ 底部语音输入框，透明底直接叠画面。',
    sceneUse: '展示微信真实对话、发送竖屏/3:4 视频案例、职场沟通痛点或粉丝问答。',
    tags: '微信 聊天 气泡 视频消息 9:16 3:4 透明 wechat 2d',
    defaults: {
      chatTitle: 'Eric 的 AI 实战群',
      timeStr: '14:30',
      leftMsg: '任何比例的视频消息都可以发送，直接就能预览效果',
      video1Ratio: '9:16',
      video1Dur: '0:09',
      video2Ratio: '3:4',
      video2Dur: '0:08',
      accent: '#07C160'
    },
    fields: [
      { key: 'chatTitle', label: '顶栏对方/群聊名', type: 'text' },
      { key: 'timeStr', label: '顶部时间', type: 'text' },
      { key: 'leftMsg', label: '左侧文字消息气泡', type: 'text' },
      { key: 'video1Ratio', label: '视频气泡 1 比例（9:16 / 16:9）', type: 'text' },
      { key: 'video1Dur', label: '视频气泡 1 时长', type: 'text' },
      { key: 'video2Ratio', label: '视频气泡 2 比例（3:4 / 1:1）', type: 'text' },
      { key: 'video2Dur', label: '视频气泡 2 时长', type: 'text' },
      { key: 'accent', label: '点缀主色', type: 'color' }
    ]
  },
  {
    id: 'vm_ruler_progress',
    code: 'VM-03',
    name: '实体手绘尺子进度条',
    source: 'vibe-motion',
    skillDir: 'ruler-progress-render',
    sourceLabel: 'Vibe-Motion · ruler-progress-render',
    license: '透明底挂件 · 参考重绘',
    duration: 6,
    poster: 3.35,
    bgDefault: 'transparent',
    summary: '参考粗黑描边手绘尺子：上方粗黑主标文字 + 跟随游标滑行的彩色大号百分比 + 实体圆角尺身与底部 20%~100% 刻度，透明底直接叠在口播或任何教程上。',
    sceneUse: '展示任务进度、效率提升百分比、模型准确率对比或视频章节进度条。',
    tags: '尺子 进度条 百分比 手绘 透明 ruler progress',
    defaults: {
      label: 'Eric-AI-Studio',
      targetPct: '76',
      barColor: '#B8646C',
      accent: '#D4575E'
    },
    fields: [
      { key: 'label', label: '尺面上方大字（中英文皆可）', type: 'text' },
      { key: 'targetPct', label: '目标进度 (10-100)', type: 'text' },
      { key: 'barColor', label: '尺身填充色', type: 'color' },
      { key: 'accent', label: '百分比大字色', type: 'color' }
    ]
  },
  {
    id: 'vm_fisheye',
    code: 'VM-04',
    name: '屏摄鱼眼聚焦与黄色标注',
    source: 'vibe-motion',
    skillDir: 'fisheye-motion',
    sourceLabel: 'Vibe-Motion · fisheye-motion',
    license: '支持拖图 · 屏摄鱼眼还原',
    duration: 6,
    poster: 3.55,
    bgDefault: 'dark',
    supportsImage: true,
    imageHint: '拖入任意电脑截图，立刻变屏摄鱼眼推镜聚焦！',
    summary: '1:1 还原手机贴屏拍摄质感：桶形鱼眼畸变 + 细扫描线/摩尔纹干涉 + 四周暗角 + 推镜聚焦到核心行 + 亮黄/暖橙标注块从左滑入，支持直接拖入你的真实截图！',
    sceneUse: '放大软件某个隐藏开关、某一行报错或核心配置，比普通红框真实高级。',
    tags: '鱼眼 屏摄 摩尔纹 聚焦 推镜 黄色标注 拖图 fisheye',
    defaults: {
      windowTitle: 'Eric 工作台 · settings.json',
      line1: '  "model": "claude-opus-4",',
      line2: '  "autoMemory": true,',
      focusLine: '  "antiAiSlop": "strict-v2",',
      line4: '  "exportFps": 60',
      callout: '打开这个开关，画面立刻告别塑料感',
      accent: '#FACC15'
    },
    fields: [
      { key: 'windowTitle', label: '默认窗口标题（未上传图时生效）', type: 'text' },
      { key: 'focusLine', label: '高亮聚焦行', type: 'text' },
      { key: 'callout', label: '左侧滑入标注条文字', type: 'text' },
      { key: 'accent', label: '标注高亮色（原版亮黄/暖橙）', type: 'color' }
    ]
  },
  {
    id: 'vm_colorize',
    code: 'VM-05',
    name: '黑白旋焦上色转场',
    source: 'vibe-motion',
    skillDir: 'colorize',
    sourceLabel: 'Vibe-Motion · colorize',
    license: '支持拖图 · 黑白转彩还原',
    duration: 6,
    poster: 2.95,
    bgDefault: 'dark',
    supportsImage: true,
    imageHint: '拖入任意实拍照片或封面，实时预览黑白转彩旋焦',
    summary: '画面先呈高反差黑白并带中心旋转模糊，彩色从左向右柔和扫入，同时丁达尔旋焦向中心回正并留下柔和暖光，支持直接上传你自己的照片测试。',
    sceneUse: '讲“方法用对前后天壤之别”、“顿悟瞬间”或实拍空镜情绪转场。',
    tags: '黑白 彩色 上色 丁达尔 旋焦 转场 拖图 colorize',
    defaults: {
      beforeTag: '之前 · 死板模板',
      afterTag: '之后 · 复用动态资产',
      headline: '同一句话，换种画面就活了',
      accent: '#FF7442'
    },
    fields: [
      { key: 'headline', label: '画面主标题（留空则纯图无字）', type: 'text' },
      { key: 'beforeTag', label: '黑白阶段角标', type: 'text' },
      { key: 'afterTag', label: '上色阶段角标', type: 'text' },
      { key: 'accent', label: '暖光主色', type: 'color' }
    ]
  },
  {
    id: 'vm_spotlight',
    code: 'VM-06',
    name: '摆动聚光灯扫字揭示',
    source: 'vibe-motion',
    skillDir: 'light-spotlight-render',
    sourceLabel: 'Vibe-Motion · light-spotlight-render',
    license: '原版 SVG 逻辑 1:1 还原',
    duration: 6,
    poster: 2.9,
    bgDefault: 'dark',
    summary: '按原版 light_spotlight_template.html 还原：纯黑极简底 + 超大粗等宽字 + 悬吊摆动圆角三角光锥蒙版，扫过处触发纵向辉光点亮文字。',
    sceneUse: '章节转场大字揭示、品牌词/关键词冷峻开场、暗场氛围过场。',
    tags: '聚光灯 扫字 揭示 辉光 极简 spotlight',
    defaults: {
      headline: 'Eric AI',
      sub: '把复杂工具讲成人话',
      accent: '#FFFFFF'
    },
    fields: [
      { key: 'headline', label: '光束扫出的核心大字', type: 'text' },
      { key: 'sub', label: '底部补充短句（可留空）', type: 'text' },
      { key: 'accent', label: '聚光点亮色', type: 'color' }
    ]
  },
  {
    id: 'vm_vinyl',
    code: 'VM-07',
    name: '黑胶唱片播控挂件',
    source: 'vibe-motion',
    skillDir: 'remotion-vinyl-player',
    sourceLabel: 'Vibe-Motion · remotion-vinyl-player',
    license: '透明底挂件 · 原版 TSX 还原',
    duration: 6,
    poster: 2.8,
    bgDefault: 'transparent',
    supportsImage: true,
    imageHint: '上传任意封面图放到黑胶唱片中心盘面',
    summary: '按原版 VinylPlayer.tsx 还原：透明底悬浮播控组件，真实同心纹旋转黑胶盘（中心可换封面图）+ 无缝跑马灯滚动标题 + 进度条圆点 + Spotify 风格五键播控。',
    sceneUse: '播客片段包装、推荐歌单/BGM 标注、深度口播角落伴听小组件。',
    tags: '黑胶 唱片 播放器 播客 音乐 透明 挂件 vinyl',
    defaults: {
      songTitle: 'EP18 · 别再手 K 关键帧了，用可复用动效挂件做口播',
      artistName: 'Eric 的 AI 进化论 · 创作播客',
      accent: '#1DB954'
    },
    fields: [
      { key: 'songTitle', label: '无缝滚动标题', type: 'text' },
      { key: 'artistName', label: '副标题 / 频道名', type: 'text' },
      { key: 'accent', label: '播放高亮色', type: 'color' }
    ]
  },
  {
    id: 'vm_ticker3d',
    code: 'VM-08',
    name: '3D 无限垂直滚动墙',
    source: 'vibe-motion',
    skillDir: 'remotion-3d-ticker',
    sourceLabel: 'Vibe-Motion · remotion-3d-ticker',
    license: '原版 VerticalTicker 还原',
    duration: 6,
    poster: 2.6,
    bgDefault: 'dark',
    summary: '按原版 VerticalTicker.tsx 还原：4 列 3D 仰角透视卡片墙正反交错无限无缝滚动 + 上下渐变遮罩，可轻松铺满工具库、封面墙或案例库。',
    sceneUse: '展示“实测 30 款工具 / 100 个案例 / 往期合集”的震撼视觉背书。',
    tags: '3d 滚动墙 瀑布流 照片墙 案例墙 ticker',
    defaults: {
      headline: 'Eric 可复用动效库',
      sub: '25 套开箱即用 · 改字即导出',
      items: 'CLI打字机,微信气泡,手绘尺子,屏摄鱼眼,黑白转彩,黑胶唱片,快捷键帽,灵动岛弹窗',
      accent: '#FF7442'
    },
    fields: [
      { key: 'headline', label: '中央大标题（留空则纯墙面）', type: 'text' },
      { key: 'sub', label: '中央副标题', type: 'text' },
      { key: 'items', label: '滚动卡片名（逗号分隔）', type: 'text' },
      { key: 'accent', label: '高亮卡片色', type: 'color' }
    ]
  },
  {
    id: 'vm_curtain',
    code: 'VM-09',
    name: '动态线帘织图幕布',
    source: 'vibe-motion',
    skillDir: 'printed-curtain-render',
    sourceLabel: 'Vibe-Motion · printed-curtain-render',
    license: '支持拖图 · 线帘物理摆动',
    duration: 6,
    poster: 2.75,
    bgDefault: 'dark',
    supportsImage: true,
    imageHint: '拖入任意海报或照片，实时织进摆动线帘',
    summary: '把自定义图片与大字编织进近百根独立垂挂丝线，阵风吹过时层叠摇曳分缝透光再回稳，极有真实织物触感。',
    sceneUse: '新系列揭幕、海报转动态开场、高质感视觉过渡空镜。',
    tags: '线帘 幕布 织物 揭幕 拖图 curtain',
    defaults: {
      title: 'Eric 的 AI 进化论',
      sub: '把好用的动画全部沉淀下来',
      accent: '#FF7442'
    },
    fields: [
      { key: 'title', label: '织入幕布的大标题', type: 'text' },
      { key: 'sub', label: '副标题', type: 'text' },
      { key: 'accent', label: '主色', type: 'color' }
    ]
  },
  {
    id: 'vm_perspective',
    code: 'VM-10',
    name: '日式长焦透视 3D 街景',
    source: 'vibe-motion',
    skillDir: 'perspective-illusion',
    sourceLabel: 'Vibe-Motion · perspective-illusion',
    license: '暖纸独立画风 · Dolly Zoom',
    duration: 6,
    poster: 3.3,
    bgDefault: 'paper',
    summary: '日式手绘暖纸画风：超长焦先把整条街压成扁平 2D 插画，随后推拉变焦（Dolly Zoom）展开真实 3D 立体纵深与招牌错落。',
    sceneUse: '高辨识度视觉奇观开场，或讲“打破平面思维、换个维度看问题”。',
    tags: '透视 日式 3d 长焦 dolly zoom 插画 暖纸 perspective',
    defaults: {
      sign1: 'AI 进化论',
      sign2: '动效工坊',
      sign3: '开源资产',
      caption: '换一个视角，平面里藏着立体空间',
      accent: '#FF7442'
    },
    fields: [
      { key: 'sign1', label: '主招牌', type: 'text' },
      { key: 'sign2', label: '左侧招牌', type: 'text' },
      { key: 'sign3', label: '右侧招牌', type: 'text' },
      { key: 'caption', label: '底部注释', type: 'text' },
      { key: 'accent', label: '主招牌色', type: 'color' }
    ]
  },
  {
    id: 'vm_kline',
    code: 'VM-11',
    name: '金融终端 K 线动画',
    source: 'vibe-motion',
    skillDir: 'remotion-candlestick',
    sourceLabel: 'Vibe-Motion · remotion-candlestick',
    license: '独立终端风格 · 可切透明底',
    duration: 6,
    poster: 4.15,
    bgDefault: 'dark',
    summary: '深色交易终端风格：24 根 OHLC 蜡烛图逐根弹出 + 平滑均线描画 + 高点十字准星锁定并弹出数据标签。',
    sceneUse: '讲算力成本曲线、流量增长复盘、模型迭代节奏或财经数据解读。',
    tags: 'k线 蜡烛图 数据 趋势 终端 财经 candlestick',
    defaults: {
      title: '单期视频制作效率指数（示意）',
      ticker: 'ERIC · INDEX',
      peakLabel: '复用组件后 +168%',
      accent: '#22C55E'
    },
    fields: [
      { key: 'title', label: '图表标题', type: 'text' },
      { key: 'ticker', label: '右上代码标', type: 'text' },
      { key: 'peakLabel', label: '高点标注语', type: 'text' },
      { key: 'accent', label: '涨势阳线色', type: 'color' }
    ]
  },
  {
    id: 'vm_earth',
    code: 'VM-12',
    name: '3D 地球航天飞行',
    source: 'vibe-motion',
    skillDir: 'threejs-earth-render',
    sourceLabel: 'Vibe-Motion · threejs-earth-render',
    license: 'GPU 卫星地球 · 26 城任意直飞',
    duration: 6,
    poster: 3.15,
    bgDefault: 'dark',
    summary: '真实 NASA 蓝星高清卫星贴图 + WebGL 3D 球面大气散射光晕 + 镜头随高空飞线从起点城市升空巡航俯冲降落至终点城市（内置 26 个中外城市精准经纬度，也可切透明底当独立旋转地球）。',
    sceneUse: '讲全球 AI 热点、中美/欧亚对比、跨境出海、开源生态或纪录片质感过场转场。',
    tags: '地球 3d 航线 航天 飞行 飞线 卫星 地图 杭州 巴黎 北京 硅谷 earth',
    defaults: {
      fromCity: '杭州',
      toCity: '巴黎',
      flightNote: '欧亚跨洲航线 · 9,420 km',
      accent: '#FFFFFF'
    },
    fields: [
      { key: 'fromCity', label: '起点城市（如 杭州/北京/上海/深圳/东京）', type: 'text' },
      { key: 'toCity', label: '终点城市（如 巴黎/硅谷/伦敦/纽约/新加坡）', type: 'text' },
      { key: 'flightNote', label: '左下航线注脚（留空则纯纪录片无字）', type: 'text' },
      { key: 'accent', label: '航线光轨颜色', type: 'color' }
    ]
  },
  {
    id: 'vm_chladni',
    code: 'VM-13',
    name: '3D 克拉尼声沙粒子',
    source: 'vibe-motion',
    skillDir: '3d-chladni-render',
    sourceLabel: 'Vibe-Motion · 3d-chladni-render',
    license: '透明底粒子层 · 可叠暗色视频',
    duration: 6,
    poster: 3.4,
    bgDefault: 'transparent',
    summary: '真实驻波方程驱动千颗 3D 发光粒子在 (3,5) 与 (4,7) 几何模态间丝滑重构，默认透明底，直接叠在暗场口播或音频讲解上当高定粒子特效。',
    sceneUse: '讲声音共振、从混乱到秩序、底层规律可视化或高级科技转场叠层。',
    tags: '粒子 克拉尼 3d 声沙 透明 共振 chladni',
    defaults: {
      modeTag: 'MODAL (3,5) → (4,7)',
      accent: '#FF7442'
    },
    fields: [
      { key: 'modeTag', label: '角标参数（留空则纯粒子）', type: 'text' },
      { key: 'accent', label: '主辉光色', type: 'color' }
    ]
  },
  {
    id: 'vm_fish',
    code: 'VM-14',
    name: '程序化仿生游鱼',
    source: 'vibe-motion',
    skillDir: 'procedural-fish-render',
    sourceLabel: 'Vibe-Motion · procedural-fish-render',
    license: '透明底游动 · 原版思路还原',
    duration: 6,
    poster: 2.9,
    bgDefault: 'transparent',
    summary: '反向动力学脊椎链算法驱动 3 条仿生游鱼在透明画布上自由摆尾巡游并泛起细涟漪，可直接透明叠加在任意背景上。',
    sceneUse: '讲“简单规则产生生命感 / Agent 自主演化”或治愈系视觉空镜。',
    tags: '游鱼 仿生 透明 算法 群体 fish boids',
    defaults: {
      accent: '#FF7442'
    },
    fields: [
      { key: 'accent', label: '主角锦鲤色', type: 'color' }
    ]
  },
  {
    id: 'vm_pixel2motion',
    code: 'VM-15',
    name: 'Logo 矢量描边揭示',
    source: 'vibe-motion',
    skillDir: 'pixel2motion',
    sourceLabel: 'Vibe-Motion · pixel2motion',
    license: '透明底片头标 · 矢量生长',
    duration: 6,
    poster: 3.35,
    bgDefault: 'transparent',
    summary: '把品牌标拆成极简几何路径，先画辅助基准线再逐笔描边并实体发光，最后滑出品牌名与副标语，支持透明底直接叠在实拍片头上！',
    sceneUse: '频道片头、章节定版、把静态标志变成有设计感的动态出场。',
    tags: 'logo 矢量 描边 揭示 透明 片头 pixel2motion',
    defaults: {
      brand: 'Eric 的 AI 进化论',
      sub: '把复杂的 AI 讲成人话',
      accent: '#FF7442'
    },
    fields: [
      { key: 'brand', label: '品牌主名', type: 'text' },
      { key: 'sub', label: '副标语', type: 'text' },
      { key: 'accent', label: '红点主色', type: 'color' }
    ]
  },
  {
    id: 'vm_launch',
    code: 'VM-16',
    name: '品牌快剪高燃开场',
    source: 'vibe-motion',
    skillDir: 'brand-launch-video-star',
    sourceLabel: 'Vibe-Motion · brand-launch-video-star',
    license: '全屏高对比快剪',
    duration: 6,
    poster: 2.1,
    bgDefault: 'dark',
    summary: '15 秒产品发布片浓缩版：标志亮出 → 满屏强对比反问冲击 → 三大卖点错峰高速切入 → 品牌收尾定版。',
    sceneUse: '前 5 秒高燃冷开场、新系列预告或工具合集片头。',
    tags: '开场 快剪 品牌 宣传片 launch hook',
    defaults: {
      brand: 'Eric 的 AI 进化论',
      hook: '别再把 AI 当聊天框',
      tag1: '开箱即用',
      tag2: '透明直出',
      tag3: '源码随便改',
      cta: '本期 3 个提效神器直接拿走',
      accent: '#FF7442'
    },
    fields: [
      { key: 'brand', label: '品牌名', type: 'text' },
      { key: 'hook', label: '反色冲击主句', type: 'text' },
      { key: 'tag1', label: '卖点 1', type: 'text' },
      { key: 'tag2', label: '卖点 2', type: 'text' },
      { key: 'tag3', label: '卖点 3', type: 'text' },
      { key: 'cta', label: '结尾收束句', type: 'text' },
      { key: 'accent', label: '主题色', type: 'color' }
    ]
  },
  {
    id: 'vm_disney12',
    code: 'VM-17',
    name: '迪士尼 12 原则物理对照',
    source: 'vibe-motion',
    skillDir: 'disney-animation-rule-skill',
    sourceLabel: 'Vibe-Motion · disney-animation-rule-skill',
    license: '透明底可用 · 物理曲线库',
    duration: 6,
    poster: 2.15,
    bgDefault: 'transparent',
    summary: '左右同框直观看懂“普通匀速”与“预备下蹲 + 挤压拉伸 + 过冲回弹 + 次级滞后”的区别，源码里自带 6 条校准曲线直接拷走。',
    sceneUse: '讲“怎么去掉 AI 动画的僵硬感”，或随时拷源码里的弹性缓动函数。',
    tags: '迪士尼 12原则 物理 缓动 弹性 透明 disney',
    defaults: {
      leftLabel: '机械匀速（像 PPT）',
      rightLabel: '预备 + 挤压 + 滞后回弹',
      accent: '#FF7442'
    },
    fields: [
      { key: 'leftLabel', label: '左侧标签', type: 'text' },
      { key: 'rightLabel', label: '右侧标签', type: 'text' },
      { key: 'accent', label: '弹性主角色', type: 'color' }
    ]
  },

  // ==================== 第二组：CLI / 提示词 / AI 实操高频可改字挂件（8 款 · 全部透明底） ====================
  {
    id: 'cli_bash_run',
    code: 'CLI-01',
    name: '终端命令执行 + 日志滚出',
    source: 'cli',
    sourceLabel: 'Snapcn / VHS 终端演示风',
    license: '透明底挂件 · 本地绘制',
    duration: 6,
    poster: 4.3,
    bgDefault: 'transparent',
    summary: '与 Claude CLI 同家族的 3D 微倾透明终端窗：逐字敲入任意安装/运行命令 → 回车执行 → 彩色动态进度条 → 3 行状态日志与绿色成功标逐行滚出。',
    sceneUse: '演示安装工具、运行脚本、一键部署或命令行操作，改完命令和日志直接叠在口播上。',
    tags: 'cli 终端 命令 打字 日志 进度条 bash terminal 透明 提示词',
    defaults: {
      title: 'zsh — eric-studio',
      cmd: 'npx skills add vibe-motion/skills',
      log1: '✔ 已解析 17 套开源动效组件与源码',
      log2: '✔ 自动完成中文视觉与透明通道适配',
      log3: '🚀 全部同步就绪，可直接导出透明视频！',
      accent: '#22C55E'
    },
    fields: [
      { key: 'title', label: '终端标题栏', type: 'text' },
      { key: 'cmd', label: '逐字敲入的命令', type: 'text' },
      { key: 'log1', label: '执行日志 1', type: 'text' },
      { key: 'log2', label: '执行日志 2', type: 'text' },
      { key: 'log3', label: '最终成功行', type: 'text' },
      { key: 'accent', label: '成功高亮色', type: 'color' }
    ]
  },
  {
    id: 'cli_agent_tools',
    code: 'CLI-02',
    name: 'AI Agent 思考链 + 工具调用流',
    source: 'cli',
    sourceLabel: 'Claude Code / Antigravity Agent 轨',
    license: '透明底挂件 · 本地绘制',
    duration: 6,
    poster: 4.4,
    bgDefault: 'transparent',
    summary: '透明悬浮暗灰卡片：真实还原 AI Agent 后台干活全过程——「思考规划」展开 → 3 个工具调用步骤依次从运行旋转变成绿色 ✓ 完成并报耗时 → 底部吐出结果。',
    sceneUse: '讲“AI Agent 和普通聊天机器人差在哪”、拆解自动化工作流步骤每期必用。',
    tags: 'agent 思考链 工具调用 cli claude antigravity 工作流 透明 提示词',
    defaults: {
      taskTitle: 'Agent 任务：整理会议纪要并生成分镜',
      thought: '先读原话时间轴，再剔除废话，最后按承诺日期建表',
      tool1: 'read_transcript("周会录音.mp3")',
      tool2: 'extract_action_items(strict=true)',
      tool3: 'export_storyboard("EP18_分镜.json")',
      finalMsg: '已输出 3 条可核对待办（耗时 2.5s）',
      accent: '#FF7442'
    },
    fields: [
      { key: 'taskTitle', label: '顶部任务名', type: 'text' },
      { key: 'thought', label: '思考链摘要', type: 'text' },
      { key: 'tool1', label: '工具调用 1', type: 'text' },
      { key: 'tool2', label: '工具调用 2', type: 'text' },
      { key: 'tool3', label: '工具调用 3', type: 'text' },
      { key: 'finalMsg', label: '底部交付结论', type: 'text' },
      { key: 'accent', label: '主强调色', type: 'color' }
    ]
  },
  {
    id: 'cli_ai_chat',
    code: 'CLI-03',
    name: 'AI 对话框提问 + 流式回答',
    source: 'cli',
    sourceLabel: 'ChatGPT / Claude 网页对话框风',
    license: '透明底挂件 · 本地绘制',
    duration: 6,
    poster: 4.5,
    bgDefault: 'transparent',
    summary: '透明底悬浮现代 AI 对话卡片：顶部模型徽章 + 右侧用户提问气泡弹入 → 3 颗脉冲点思考 → AI 回答逐字流式吐出并带结尾脉冲光标与复制工具栏。',
    sceneUse: '展示“我怎么问 AI、AI 怎么回我”，比直接截丑网页聊天记录干净十倍。',
    tags: '对话 聊天 ai 提示词 流式回答 chatgpt claude deepseek 透明',
    defaults: {
      model: 'Claude Opus 4 · 深度模式',
      question: '怎么改掉 AI 写稿一眼假的“套话味”？',
      answer: '别让它从零重写！先丢给它你的 3 句真实口语底稿，只允许它删重复、补例子，严禁出现“赋能、抓手、闭环”这类空词。',
      accent: '#FF7442'
    },
    fields: [
      { key: 'model', label: '顶部模型名', type: 'text' },
      { key: 'question', label: '用户提问气泡', type: 'text' },
      { key: 'answer', label: 'AI 逐字流式回答', type: 'text' },
      { key: 'accent', label: '高亮色', type: 'color' }
    ]
  },
  {
    id: 'cli_cursor_cmdk',
    code: 'CLI-04',
    name: 'Cursor ⌘K 行内改写浮窗',
    source: 'cli',
    sourceLabel: 'Cursor / IDE Inline Edit 爆款演示',
    license: '透明底挂件 · 本地绘制',
    duration: 6,
    poster: 4.2,
    bgDefault: 'transparent',
    summary: '3D 悬浮代码/文档编辑器选中高亮行 → 弹出 ⌘K 发光指令栏逐字输入修改要求 → 下方实时展开红删绿增改写对比 → 右下角 Accept ⌘⏎ 按钮发光按下！',
    sceneUse: '演示用 AI 精准局部改稿、改 Prompt 规则或改代码，极具科技爽感。',
    tags: 'cursor cmdk 快捷键 改写 代码 提示词 ide diff 透明',
    defaults: {
      fileName: 'SKILL.md · 口播去 AI 味规则',
      instruction: '把客套废话删掉，改成 1 句大白话直接给结论',
      beforeLine: '综上所述，本项目深度赋能创作者实现全链路效率跃迁。',
      afterLine: '说人话：以后写完口播稿，直接挑现成动画改字就能出片。',
      accent: '#A855F7'
    },
    fields: [
      { key: 'fileName', label: '文件名抬头', type: 'text' },
      { key: 'instruction', label: '⌘K 框里敲入的指令', type: 'text' },
      { key: 'beforeLine', label: '选中待改的旧句（红删）', type: 'text' },
      { key: 'afterLine', label: 'AI 生成的新句（绿增）', type: 'text' },
      { key: 'accent', label: '指令框发光色', type: 'color' }
    ]
  },
  {
    id: 'cli_ray_code',
    code: 'CLI-05',
    name: 'Ray.so 高颜值 Prompt / 规则卡',
    source: 'cli',
    sourceLabel: 'Ray.so / Carbon 高收藏卡片风',
    license: '透明底挂件 · 本地绘制',
    duration: 6,
    poster: 3.4,
    bgDefault: 'transparent',
    summary: '全网高收藏率 Ray.so 风格：柔和光晕磨砂卡片 + 真实语法配色 + 镜头聚光高亮你指定的那一行重点（其余行柔和压暗），让观众一眼记住你的核心 Prompt！',
    sceneUse: '口播展示结构化提示词模板、系统规则文件或核心代码片段，自带高级质感。',
    tags: 'ray.so 代码卡 提示词 模板 规则 聚光 语法高亮 透明',
    defaults: {
      title: 'prompt_template.md',
      line1: '# 角色：毒舌但务实的内容主编',
      line2: '输入：我的口播初稿 + 3 个真实案例',
      line3: '规则：禁用空洞黑话，每句不超过 18 个字',
      line4: '输出：保留原观点，只标出最容易劝退的 3 处',
      focusRow: '3',
      accent: '#FF7442'
    },
    fields: [
      { key: 'title', label: '卡片顶栏文件名', type: 'text' },
      { key: 'line1', label: '第 1 行', type: 'text' },
      { key: 'line2', label: '第 2 行', type: 'text' },
      { key: 'line3', label: '第 3 行', type: 'text' },
      { key: 'line4', label: '第 4 行', type: 'text' },
      { key: 'focusRow', label: '聚光高亮第几行 (1-4)', type: 'text' },
      { key: 'accent', label: '外框与聚光色', type: 'color' }
    ]
  },
  {
    id: 'cli_raycast',
    code: 'CLI-06',
    name: 'Raycast 全局指令启动面板',
    source: 'cli',
    sourceLabel: 'Raycast / macOS Spotlight 效率风',
    license: '透明底挂件 · 本地绘制',
    duration: 5.5,
    poster: 3.3,
    bgDefault: 'transparent',
    summary: '透明底暗玻璃全局指令面板：逐字输入搜索词 → 3 条快捷技能瞬间过滤弹出 → 高光选中条弹性滑到目标项并亮起右侧「↵ 回车执行」键。',
    sceneUse: '展示“一个快捷键唤起我的 AI 技能库 / 工作流命令”，演示极客效率感。',
    tags: 'raycast spotlight 启动器 指令 效率 快捷键 透明',
    defaults: {
      search: '导出透明动效',
      item1: '生成 Claude CLI 提示词打字机',
      item2: '渲染微信 2D 视频消息气泡',
      item3: '打包全平台封面与极简文案',
      shortcut: '↵ 运行',
      accent: '#FF6363'
    },
    fields: [
      { key: 'search', label: '顶部逐字输入的搜索词', type: 'text' },
      { key: 'item1', label: '候选命令 1（默认命中）', type: 'text' },
      { key: 'item2', label: '候选命令 2', type: 'text' },
      { key: 'item3', label: '候选命令 3', type: 'text' },
      { key: 'accent', label: '选中高亮色', type: 'color' }
    ]
  },
  {
    id: 'cli_voice_prompt',
    code: 'CLI-07',
    name: '语音输入 → 实时转文字提示词',
    source: 'cli',
    sourceLabel: 'fn 语音听写 / Wispr Flow 效率风',
    license: '透明底挂件 · 本地绘制',
    duration: 6,
    poster: 3.9,
    bgDefault: 'transparent',
    summary: '顶部悬浮暗色语音胶囊（呼吸红点 + 28 根实时律动声波）→ 下方卡片把你的口语实时转写成干净标点的中文提示词并打上「已自动去口癖 ✓」标签。',
    sceneUse: '讲“别再一个字一个字敲 Prompt 了，直接用语音说给 AI 听”的招牌演示镜头。',
    tags: '语音 输入 听写 声波 提示词 fn 效率 透明 voice',
    defaults: {
      status: '按住 fn 说话 · 实时转文字',
      transcript: '帮我把今天这段口播的开头 5 秒，改成更抓人的反问句，顺便配一个透明底的打字机动画。',
      badge: '已自动去口癖 · 0.6 秒上屏 ✓',
      accent: '#FF7442'
    },
    fields: [
      { key: 'status', label: '顶部语音胶囊状态', type: 'text' },
      { key: 'transcript', label: '实时转写出来的提示词', type: 'text' },
      { key: 'badge', label: '底部完成角标', type: 'text' },
      { key: 'accent', label: '声波与呼吸灯色', type: 'color' }
    ]
  },
  {
    id: 'cli_github_card',
    code: 'CLI-08',
    name: 'GitHub 开源高星项目名片',
    source: 'cli',
    sourceLabel: 'GitHub Open-Source Repo Card',
    license: '透明底挂件 · 本地绘制',
    duration: 5.5,
    poster: 3.2,
    bgDefault: 'transparent',
    summary: '透明底高还原深色 GitHub 开源仓库名片：仓库图标 + owner/repo 粗体名 + 中文一句话卖点 + 金色 Star 星标数字滚动跳涨 + 语言与开源协议徽章。',
    sceneUse: '口播推荐任意 GitHub 爆火开源项目时直接叠在画面下方，清晰体面。',
    tags: 'github 开源 star 项目 名片 卡片 透明 repo',
    defaults: {
      repo: 'vibe-motion / skills',
      desc: '用代码和 Agent Skill 生成可改字、可导出透明通道的 MG 动效挂件库',
      stars: '2910',
      lang: 'TypeScript · MIT',
      accent: '#F5B841'
    },
    fields: [
      { key: 'repo', label: '仓库名（owner / repo）', type: 'text' },
      { key: 'desc', label: '一句话中文介绍', type: 'text' },
      { key: 'stars', label: 'Star 星标数', type: 'text' },
      { key: 'lang', label: '语言与协议标签', type: 'text' },
      { key: 'accent', label: '星标金色', type: 'color' }
    ]
  },

  // ==================== 第三组：口播高频实用透明挂件（8 款 · 全部默认透明底） ====================
  {
    id: 'wg_keycap',
    code: 'WG-01',
    name: 'Mac 快捷键物理按下挂件',
    source: 'widget',
    sourceLabel: '高频透明挂件 · Snapcn / 苹果键帽风',
    license: '透明底挂件 · 本地绘制',
    duration: 4,
    poster: 1.9,
    bgDefault: 'transparent',
    summary: '实体磨砂立体 Mac 键帽组合，带真实按压下沉、底影压缩与高光微亮，并在下方弹出快捷键功能说明——教任何软件操作每期必叠！',
    sceneUse: '录屏演示按下 ⌘+K、fn 语音输入、⌘+Shift+P 等操作时直接叠在画面下方。',
    tags: '键盘 键帽 快捷键 苹果 mac 透明 挂件 keycap',
    defaults: {
      key1: '⌘',
      key2: 'K',
      actionText: '呼出 AI 快捷指令栏',
      accent: '#FF7442'
    },
    fields: [
      { key: 'key1', label: '按键 1（如 ⌘ / fn / ⇧）', type: 'text' },
      { key: 'key2', label: '按键 2（留空则为单键）', type: 'text' },
      { key: 'actionText', label: '下方触发动作说明', type: 'text' },
      { key: 'accent', label: '按下亮灯色', type: 'color' }
    ]
  },
  {
    id: 'wg_toast',
    code: 'WG-02',
    name: '灵动岛 / macOS 通知弹窗',
    source: 'widget',
    sourceLabel: '高频透明挂件 · Apple Dynamic Island 风',
    license: '透明底挂件 · 本地绘制',
    duration: 5,
    poster: 2.35,
    bgDefault: 'transparent',
    summary: '从一颗极简暗黑灵动岛小胶囊弹性展开成完整系统通知条，亮起状态圆标与标题/说明，最后优雅收回，完美贴在任何口播顶部！',
    sceneUse: '模拟“AI 任务已完成 / 收到一条重要提醒 / 工具自动触发”的真实系统反馈。',
    tags: '灵动岛 通知 弹窗 提示 苹果 透明 挂件 toast',
    defaults: {
      app: 'AI 自动化工作流',
      title: '30 分钟会议纪要已整理完成',
      sub: '已提取 3 条带原话出处的行动待办',
      badge: '刚刚',
      accent: '#34D399'
    },
    fields: [
      { key: 'app', label: '来源应用名', type: 'text' },
      { key: 'title', label: '通知主标题', type: 'text' },
      { key: 'sub', label: '通知副说明', type: 'text' },
      { key: 'badge', label: '右侧时间标', type: 'text' },
      { key: 'accent', label: '状态图标色', type: 'color' }
    ]
  },
  {
    id: 'wg_cursor',
    code: 'WG-03',
    name: '拟人光标移动 + 点击波纹',
    source: 'widget',
    sourceLabel: '高频透明挂件 · Product Launch Cursor 风',
    license: '透明底挂件 · 本地绘制',
    duration: 4.5,
    poster: 2.25,
    bgDefault: 'transparent',
    summary: '透明底上的真实拟人鼠标轨迹：带轻微弧线缓动滑向目标胶囊按钮 → 按钮微亮 → 光标按下微缩并炸开双层点击涟漪 → 按钮切换为「已完成」态。',
    sceneUse: '演示点一下按钮就能跑通流程，叠在任意画面或引导观众视线。',
    tags: '鼠标 光标 点击 按钮 波纹 透明 挂件 cursor',
    defaults: {
      beforeBtn: '一键生成动画',
      afterBtn: '已导出透明视频 ✓',
      accent: '#FF7442'
    },
    fields: [
      { key: 'beforeBtn', label: '点击前按钮文字', type: 'text' },
      { key: 'afterBtn', label: '点击后按钮文字', type: 'text' },
      { key: 'accent', label: '高亮与波纹色', type: 'color' }
    ]
  },
  {
    id: 'wg_social_card',
    code: 'WG-04',
    name: '社媒热评 / 推特卡片挂件',
    source: 'widget',
    sourceLabel: '高频透明挂件 · X / 小红书高赞卡片',
    license: '透明底挂件 · 本地绘制',
    duration: 5.5,
    poster: 3.1,
    bgDefault: 'transparent',
    summary: '高还原纯白磨砂评论/帖子卡片：弹性入场 → 荧光笔划亮最扎心的一句 → 底部点赞与收藏数快速滚动跳涨，透明底直接叠在口播一侧！',
    sceneUse: '开场引用真实高赞评论、推特爆帖观点或粉丝留言痛点。',
    tags: '评论 推特 小红书 帖子 卡片 弹幕 透明 挂件 social',
    defaults: {
      author: '产品经理阿凯',
      handle: '@akai_ai · 2小时前',
      body: '以前做口播背景全是干巴巴的黑板加字，换成可复用动效挂件后，完播率直接涨了一倍！',
      likes: '2840',
      saves: '1920',
      accent: '#FF7442'
    },
    fields: [
      { key: 'author', label: '作者昵称', type: 'text' },
      { key: 'handle', label: '账号与时间', type: 'text' },
      { key: 'body', label: '评论 / 帖子正文', type: 'text' },
      { key: 'likes', label: '点赞数', type: 'text' },
      { key: 'saves', label: '收藏数', type: 'text' },
      { key: 'accent', label: '强调色', type: 'color' }
    ]
  },
  {
    id: 'wg_code_diff',
    code: 'WG-05',
    name: '提示词 / 配置红删绿增 Diff',
    source: 'widget',
    sourceLabel: '高频透明挂件 · IDE Diff 对比窗',
    license: '透明底挂件 · 本地绘制',
    duration: 5.5,
    poster: 3.4,
    bgDefault: 'transparent',
    summary: '暗黑悬浮 Diff 对照卡片：先亮出平庸的旧写法（红底 `-` 删除线划掉），紧接着在下方丝滑展开精准的新写法（绿底 `+` 高亮）。',
    sceneUse: '讲“Prompt 怎么改才好用”、“简历怎么把空话改具体”、“配置文件改哪一行”。',
    tags: 'diff 对比 红绿 修改 提示词 简历 代码 透明 挂件',
    defaults: {
      fileTitle: 'Prompt 改写前后对比',
      oldLine: '帮我润色一下这段会议纪要，显得专业一点。',
      newLine: '保留我原本的口语和事实，只删重复废话，并列出 3 条带原话出处的待办。',
      tip: '别让 AI 自由发挥，只给它具体可检查的动作',
      accent: '#22C55E'
    },
    fields: [
      { key: 'fileTitle', label: '窗口顶标', type: 'text' },
      { key: 'oldLine', label: '红底旧写法（-）', type: 'text' },
      { key: 'newLine', label: '绿底新写法（+）', type: 'text' },
      { key: 'tip', label: '底部总结语', type: 'text' },
      { key: 'accent', label: '新增高亮色', type: 'color' }
    ]
  },
  {
    id: 'wg_searchbar',
    code: 'WG-06',
    name: '浏览器搜索栏输入 + 加载',
    source: 'widget',
    sourceLabel: '高频透明挂件 · Browser Search Bar',
    license: '透明底挂件 · 本地绘制',
    duration: 5,
    poster: 3.0,
    bgDefault: 'transparent',
    summary: '网址或关键词输入完再加载，最后给出两条建议。',
    sceneUse: '讲“去哪找这个开源项目 / 怎么搜高赞素材 / 打开官网第一步”。',
    tags: '搜索 浏览器 网址 输入栏 透明 挂件 search',
    defaults: {
      query: 'github.com/vibe-motion/skills',
      hit1: 'vibe-motion/skills · 视频动效工具',
      hit2: 'claude-typer · 提示词打字机',
      accent: '#52A8FF'
    },
    fields: [
      { key: 'query', label: '逐字输入的网址或关键词', type: 'text' },
      { key: 'hit1', label: '下拉命中 1', type: 'text' },
      { key: 'hit2', label: '下拉命中 2', type: 'text' },
      { key: 'accent', label: '加载与高亮色', type: 'color' }
    ]
  },
  {
    id: 'wg_timer',
    code: 'WG-07',
    name: '机械翻牌计时 / 倒计时',
    source: 'widget',
    sourceLabel: '高频透明挂件 · Flip Clock / Stopwatch',
    license: '透明底挂件 · 本地绘制',
    duration: 5,
    poster: 2.8,
    bgDefault: 'transparent',
    summary: '透明底立体暗灰翻牌数字表：中缝折痕 + 实时跳秒读数 + 底部橙色进度环/说明胶囊，给实测演示或限时挑战拉满紧迫感。',
    sceneUse: '讲“实测只花了 5 秒”、“前 3 秒黄金钩子倒计时”、“耗时实录”。',
    tags: '计时器 倒计时 秒表 翻牌 数字 透明 挂件 timer',
    defaults: {
      label: '实测渲染耗时',
      fromSec: '0',
      toSec: '5',
      unit: '秒出片',
      accent: '#FF7442'
    },
    fields: [
      { key: 'label', label: '上方小标', type: 'text' },
      { key: 'fromSec', label: '起始秒数（如 0 或 5）', type: 'text' },
      { key: 'toSec', label: '结束秒数（如 5 或 0）', type: 'text' },
      { key: 'unit', label: '右侧单位胶囊', type: 'text' },
      { key: 'accent', label: '高亮色', type: 'color' }
    ]
  },
  {
    id: 'wg_stamp',
    code: 'WG-08',
    name: '实体盖章砸屏挂件',
    source: 'widget',
    sourceLabel: '高频透明挂件 · 柱子哥 / Samuel 盖章风',
    license: '透明底挂件 · 本地绘制',
    duration: 3.5,
    poster: 1.5,
    bgDefault: 'transparent',
    summary: '透明底高冲击实体双框斜印章：高速放大砸落 → 撞击瞬间微幅物理震动 + 印泥飞溅点 + 斑驳质感纹理，给结论或避坑一锤定音！',
    sceneUse: '测评结尾盖「实测真香 / 彻底避坑 / 100% 免费 / 已验证」直接砸在画面上。',
    tags: '印章 盖章 砸屏 避坑 结论 透明 挂件 stamp',
    defaults: {
      text: '实测好用',
      sub: 'ERIC VERIFIED · 2026',
      accent: '#E5484D'
    },
    fields: [
      { key: 'text', label: '印章大字（2-4字最稳）', type: 'text' },
      { key: 'sub', label: '印章底部小字', type: 'text' },
      { key: 'accent', label: '印泥颜色（红/橙/绿）', type: 'color' }
    ]
  },
  // 片中可独立叠放的通用组件。目录顺序也是 Finder 编号，勿移动既有项。
  {
    id:'ep_prompt',code:'UI-01',name:'提示词打字机',source:'studio',sourceLabel:'输入与发送',
    summary:'先交代任务，再让观众看清最后一条约束。逗号稍停，句号多停一拍。',
    sceneUse:'把指令放在录屏或口播上，输入完再切成果。',duration:5,poster:3.74,
    tags:'输入 对话 发送 prompt 输入框 光标 提示词 打字机 AI UI',bgDefault:'transparent',
    defaults:{prompt:'把这段录音整理成待办。\n没说日期的，留空。',focus:'留空',placement:'居中',accent:'#ff703e'},
    fields:[{key:'prompt',type:'area',label:'提示词 · 可换行',limit:120},{key:'focus',label:'强调原文中的词',limit:16},{key:'placement',label:'叠放位置',choices:['居中','下方','上方']},{key:'accent',type:'color',label:'光标与发送键'}]
  },
  {
    id:'ep_rewrite',code:'UI-02',name:'提示词局部改写',source:'studio',sourceLabel:'选中与替换',
    summary:'保留前半句，框选模糊要求，换成可执行的条件。',sceneUse:'演示只改几个字，为什么结果就不同。',
    duration:4.5,poster:3.55,tags:'对比 输入 改稿 删除 回删 修改 prompt 提示词 改写 光标',bgDefault:'transparent',
    defaults:{lead:'每条结论，',before:'尽量准确。',after:'附上原文和页码。',accent:'#ff7545'},
    fields:[{key:'lead',label:'保留的部分',limit:18},{key:'before',label:'选中并删去',limit:22},{key:'after',label:'替换为',limit:22},{key:'accent',label:'选区与光标',type:'color'}]
  },
  ...[
    ['ep_seam','竖线开屏','一根竖线从中心长出来，分开时带走前一镜。','适合从口播切到成品。把剪切点放在全屏被遮住的瞬间。',1.2,'#ff703e',0.39],
    ['ep_blinds','错峰竖帘','竖条按顺序落下，遮满后沿原方向退出。','适合换章节或换软件。条数少更利落，条数多更有节奏。',1.4,'#3b72ee',0.43],
    ['ep_sweep','折光扫线','窄光边带出一整片遮罩，再从另一侧揭开画面。','适合两段录屏之间顺着鼠标方向切换。',1,'#bdc9e9',0.31]
  ].map(([id,name,summary,sceneUse,duration,accent,poster],i)=>({
    id,code:'TR-0'+(i+1),name,source:'transition',sourceLabel:'透明转场',summary,sceneUse,duration,poster,
    tags:'转场 遮罩 竖线 直线 线条 垂直 丝带 百叶窗 转场 光栅 擦除 闭合 wipe curtain transition',bgDefault:'transparent',
    defaults:{accent,ink:i===0?'#27121a':i===1?'#101d47':'#121a31',side:i===1?'向下':'向右',ribs:i===1?'12':'8'},
    fields:[...(i===0?[]:[{key:'side',label:'运动方向',choices:i===1?['向下','向上']:['向右','向左']}]),
      {key:'ribs',label:i===1?'竖条数量':'光线密度',choices:['4','8','12','16','24']},
      {key:'accent',label:'亮部',type:'color'},{key:'ink',label:'暗部',type:'color'}]
  }))
]

// 以口播动作为入口。既有编号与成片路径保持稳定。
VIBE_CATALOG.push(
  {
    id:'ep_flow',code:'UI-03',name:'从附件到待办',source:'studio',sourceLabel:'AI 操作示意',
    summary:'拖入文件，留意落点。指令分两拍输入，发送之后原地等候，结果向下展开。',
    sceneUse:'概述操作顺序。说明真实产品能力时，换成本机录屏。',duration:8.8,poster:7.6,
    tags:'AI 交互 拖拽 上传 文件 附件 拖动 对话框 提示词 输入 等待 生成 结果 展开',bgDefault:'transparent',
    defaults:{file:'周会记录.txt',prompt:'提取待办。没说日期的，标成待确认。',task:'发送修改稿',value:'待确认',accent:'#ff7442'},
    fields:[{key:'file',label:'附件名',limit:18},{key:'prompt',label:'提示词',limit:44},{key:'task',label:'待办',limit:16},{key:'value',label:'日期栏',limit:8},{key:'accent',type:'color',label:'操作色'}]
  },
  {
    id:'ep_proof',code:'IN-01',name:'原文定位与批注',source:'widget',sourceLabel:'信息包装',
    summary:'纸页落定后从原句中精确找词，跟着读音划亮，再露出判断。原句里没有的词不会被划亮。',
    sceneUse:'把一句判断和对应出处同屏呈现。默认文案为示例。',duration:4.6,poster:3.5,
    tags:'原文 证据 批注 限定词 出处 页码 观点 资料 引用',bgDefault:'transparent',
    defaults:{ref:'周会记录   /   第 2 页',quote:'修改稿，我尽快发。',focus:'尽快',note:'没有约定具体日期',sourceType:'示例',accent:'#ff7442'},
    fields:[{key:'ref',label:'文件与页码',limit:30},{key:'quote',label:'核对过的原话',limit:24},{key:'focus',label:'原句中的字词',limit:12},{key:'note',label:'我的判断',limit:18},{key:'sourceType',label:'来源标记',choices:['示例','原文']},{key:'accent',type:'color',label:'笔色'}]
  },
  {
    id:'ep_parts',code:'IN-02',name:'耗时对照与归因',source:'widget',sourceLabel:'数据叠加',
    summary:'两根时间条共用零点与刻度。把相同的环节固定在左边，差额和方向随输入计算。',
    sceneUse:'比较同一任务的两次用时。先核实记录和不变项，再将示例切为记录。',duration:5.6,poster:4.5,
    tags:'图表 数据 归因 前后 时间 数字 理论 堆积条 对比 计算',bgDefault:'transparent',
    defaults:{fixedName:'收集和核对',step:'整理',fixed:'4',old:'8',now:'3',unit:'分钟',sourceType:'示例',accent:'#ff7442'},
    fields:[{key:'fixedName',label:'相同环节',limit:8},{key:'step',label:'变化环节',limit:6},{key:'fixed',label:'相同用时',limit:5},{key:'old',label:'变化环节 · 原来',limit:5},{key:'now',label:'变化环节 · 现在',limit:5},{key:'unit',label:'单位',limit:4},{key:'sourceType',label:'来源标记',choices:['示例','记录']},{key:'accent',type:'color',label:'变化环节颜色'}]
  },
  {
    id:'ep_sign',code:'IP-01',name:'频道落款与关注引导',source:'widget',sourceLabel:'个人 IP',
    summary:'三道笔画先后接上，红点落下，最后留给观众一句关注理由。',
    sceneUse:'用于片尾留白处。可只留署名，将口播最后一句完整说完。',duration:4,poster:2.4,
    tags:'个人 IP 关注 频道 片尾 结尾 收尾 署名 标识 CTA',bgDefault:'transparent',
    defaults:{action:'关注我，',benefit:'一起把 AI 用在真实工作里。',placement:'左侧',style:'深色',accent:'#ff5038'},
    fields:[{key:'action',label:'引导语 · 可留空',limit:8},{key:'benefit',label:'关注的理由 · 留空仅署名',limit:21},{key:'placement',label:'落款位置',choices:['左侧','居中']},{key:'style',label:'明暗',choices:['深色','浅色']},{key:'accent',type:'color',label:'标识圆点'}]
  }
)
VIBE_CATALOG.push({
 id:'ep_spot',code:'UI-04',name:'录屏聚光与点按',source:'studio',sourceLabel:'实操指引',
 summary:'鼠标先找位置，再压暗周围。选区保留原始像素。载入自己的底图，按 1920 × 1080 填入位置。',
 sceneUse:'在真实录屏上指一个按钮。若录屏已有鼠标，关闭模拟点按。底图仅作预览。',duration:3.2,poster:1.85,
 tags:'演示 指针 鼠标 按钮 点击 录屏 高亮 聚光 操作',bgDefault:'transparent',
 defaults:{x:'1270',y:'637',width:'328',height:'124',cursor:'显示点按',accent:'#ff7442'},
 fields:[{key:'x',label:'中心 X',limit:4},{key:'y',label:'中心 Y',limit:4},{key:'width',label:'窗口宽',limit:4},{key:'height',label:'窗口高',limit:4},{key:'cursor',label:'鼠标',choices:['显示点按','只聚光']},{key:'accent',label:'点按颜色',type:'color'}]
})
;


/* ==== UPSTREAM: vibe_scenes.js ==== */
// 可复用动画库渲染源码（含提示词、终端、转场、口播挂件及 Vibe Motion 参考实现）
// 约定签名：render(ctx, t, cfg, api)
//   ctx : 2D CanvasRenderingContext2D（标准坐标系 1920 x 1080）
//   t   : 当前时间（秒）
//   cfg : 当前可编辑参数（用户在右侧表单修改会实时传入）
//   api : 绘图、物理曲线、透明底切换与用户上传图片工具包（createVibeApi）

// ==================== GPU WebGL 真实 NASA 蓝星 3D 卫星地球渲染引擎 ====================
function renderEarthGL(camPos, fwd, right, up, fovY, time, transparentBg) {
  const st = renderEarthGL._st || (renderEarthGL._st = {})
  if (!st.canvas) {
    const cv = document.createElement('canvas')
    cv.width = 1280; cv.height = 720
    const gl = cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false, preserveDrawingBuffer: true })
    if (!gl) return null
    const vs = `attribute vec2 a;varying vec2 v;void main(){v=a*0.5+0.5;gl_Position=vec4(a,0.0,1.0);}`
    const fs = `
      precision highp float;
      varying vec2 v;
      uniform sampler2D uTex;
      uniform float uHasTex, uTime, uAspect, uTanHalf, uTrans;
      uniform vec3 uCam, uFwd, uRight, uUp;

      float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float noise(vec2 p){
        vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x), mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x), f.y);
      }
      float fbm(vec2 p){
        float s=0.0, a=0.5;
        for(int i=0;i<4;i++){ s+=a*noise(p); p=p*2.05+vec2(3.1,1.7); a*=0.5; }
        return s;
      }

      void main(){
        vec2 ndc = v * 2.0 - 1.0;
        vec3 rd = normalize(uFwd + uRight * (ndc.x * uTanHalf * uAspect) + uUp * (ndc.y * uTanHalf));
        float b = dot(uCam, rd);
        float c = dot(uCam, uCam) - 1.0;
        float h = b * b - c;

        // 太阳光略偏相机左上，保证所见大陆永远明亮通透且有立体明暗
        vec3 sun = normalize(uCam * 0.72 - uRight * 0.36 + uUp * 0.34);

        if (h >= 0.0) {
          float tHit = -b - sqrt(h);
          vec3 p = uCam + rd * tHit;
          vec3 n = normalize(p);
          float lon = atan(n.x, n.z);
          float lat = asin(clamp(n.y, -1.0, 1.0));
          vec2 uv = vec2(fract(lon / 6.2831853 + 0.5), clamp(0.5 - lat / 3.14159265, 0.002, 0.998));

          vec3 baseCol = vec3(0.08, 0.22, 0.44);
          if (uHasTex > 0.5) {
            baseCol = texture2D(uTex, uv).rgb;
            // 提亮真实 NASA 卫星地貌的青绿平原、青藏高原与深蓝大洋层次
            baseCol = pow(baseCol, vec3(0.76)) * 1.28;
            float luma = dot(baseCol, vec3(0.299, 0.587, 0.114));
            baseCol = mix(vec3(luma), baseCol, 1.32);
          }
          // 海洋高光判断（蓝通道显著高于红通道视为洋面）
          float isOcean = smoothstep(0.03, 0.14, baseCol.b - baseCol.r);
          // 柔和漂移高空云系
          float cloud = smoothstep(0.58, 0.84, fbm(vec2(uv.x * 11.0 + uTime * 0.012, uv.y * 5.5)));
          baseCol = mix(baseCol, vec3(0.96, 0.98, 1.0), cloud * 0.28);

          float diff = max(dot(n, sun), 0.0);
          float shade = 0.42 + 0.72 * pow(diff, 0.72);
          vec3 halfV = normalize(sun - rd);
          float spec = pow(max(dot(n, halfV), 0.0), 32.0) * isOcean * (1.0 - cloud * 0.8) * 0.42;
          float fres = pow(1.0 - clamp(dot(n, -rd), 0.0, 1.0), 3.1);

          vec3 col = baseCol * shade + vec3(0.75, 0.88, 1.0) * spec + vec3(0.26, 0.58, 1.0) * fres * 0.68;
          // 球体边缘 1.5px 柔化抗锯齿
          float edgeAA = smoothstep(0.0, 0.008, h);
          gl_FragColor = vec4(col, edgeAA);
        } else {
          // 球体外部蓝色瑞利大气层光晕 + 深空微星
          float dClosest = sqrt(max(0.0, dot(uCam, uCam) - b * b));
          float halo = exp(-max(0.0, dClosest - 1.0) * 14.0) * 0.78;
          vec3 haloCol = vec3(0.24, 0.56, 1.0) * halo;
          if (uTrans > 0.5) {
            gl_FragColor = vec4(haloCol, clamp(halo * 1.15, 0.0, 0.92));
          } else {
            // 细密深空繁星（稳定无闪烁）
            vec2 sg = floor(v * vec2(420.0, 236.0));
            float r1 = hash(sg);
            float star = step(0.9968, r1) * (0.35 + 0.65 * fract(r1 * 97.3));
            vec3 space = vec3(0.015, 0.02, 0.035) + vec3(0.85, 0.91, 1.0) * star * 0.75 + haloCol;
            gl_FragColor = vec4(space, 1.0);
          }
        }
      }
    `
    function compile(type, src) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s
    }
    const prog = gl.createProgram()
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs))
    gl.linkProgram(prog); gl.useProgram(prog)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'a')
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([20, 56, 112, 255]))

    st.canvas = cv; st.gl = gl; st.prog = prog; st.tex = tex; st.ready = false
    st.u = Object.fromEntries(['uHasTex', 'uTime', 'uAspect', 'uTanHalf', 'uTrans', 'uCam', 'uFwd', 'uRight', 'uUp'].map(k => [k, gl.getUniformLocation(prog, k)]))

    const texSrc = (typeof ST !== 'undefined' && ST && ST.earthTex) || (typeof window !== 'undefined' && window.ST && window.ST.earthTex)
    if (texSrc) {
      const im = new Image()
      im.onload = () => {
        gl.bindTexture(gl.TEXTURE_2D, tex)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im)
        st.ready = true
        if (typeof renderEarthGL.onReady === 'function') renderEarthGL.onReady()
      }
      im.src = texSrc
    }
  }
  const { gl, u } = st
  gl.viewport(0, 0, st.canvas.width, st.canvas.height)
  gl.clearColor(0, 0, 0, 0)
  gl.clear(gl.COLOR_BUFFER_BIT)
  gl.uniform1f(u.uHasTex, st.ready ? 1.0 : 0.0)
  gl.uniform1f(u.uTime, time)
  gl.uniform1f(u.uAspect, 16 / 9)
  gl.uniform1f(u.uTanHalf, Math.tan(fovY / 2))
  gl.uniform1f(u.uTrans, transparentBg ? 1.0 : 0.0)
  gl.uniform3fv(u.uCam, camPos)
  gl.uniform3fv(u.uFwd, fwd)
  gl.uniform3fv(u.uRight, right)
  gl.uniform3fv(u.uUp, up)
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  return st.canvas
}

function createVibeApi(ctx, W, H, bgMode, clock, userImg) {
  const PI = Math.PI, TAU = PI * 2
  const FONT = '"NotoShelf","Oppo","Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif'
  const MONO = '"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,monospace'

  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
  const mix = (a, b, u) => a + (b - a) * u
  // 校准物理缓动曲线（迪士尼 12 原则 + Motion Craft）
  const easeOut = (t, s, d = 0.55) => 1 - Math.pow(1 - clamp((t - s) / d), 4)
  const snap = (t, s, d = 0.3) => 1 - Math.pow(1 - clamp((t - s) / d), 3)
  const glide = (t, s, d = 0.85) => {
    const u = clamp((t - s) / d)
    return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2
  }
  const pop = (t, s, d = 0.45, ov = 1.45) => {
    const u = clamp((t - s) / d)
    const c3 = ov + 1
    return 1 + c3 * Math.pow(u - 1, 3) + ov * Math.pow(u - 1, 2)
  }
  const spring = (t, s, k = 210, c = 17) => {
    const dt = t - s
    if (dt <= 0) return 0
    const w = Math.sqrt(k), z = c / (2 * w)
    if (z >= 1) return 1 - Math.exp(-w * dt) * (1 + w * dt)
    const wd = w * Math.sqrt(1 - z * z)
    return 1 - Math.exp(-z * w * dt) * (Math.cos(wd * dt) + (z * w / wd) * Math.sin(wd * dt))
  }
  const seedRand = (seed) => {
    let a = seed >>> 0
    return () => {
      a |= 0; a = (a + 0x6D2B79F5) | 0
      let r = Math.imul(a ^ (a >>> 15), 1 | a)
      r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296
    }
  }
  const hexRgba = (hex, a) => {
    const h = (hex || '#FF7442').replace('#', '')
    const full = h.length === 3 ? h.split('').map(x => x + x).join('') : h
    const n = parseInt(full, 16) || 0xff7442
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`
  }
  const isLight = () => bgMode === 'light' || bgMode === 'paper'
  const isTransparent = () => bgMode === 'transparent'

  function bg(forceMode) {
    const m = forceMode || bgMode
    if (m === 'transparent') {
      ctx.clearRect(0, 0, W, H)
      // 导出真透明视频（WebM Alpha）时不绘制棋盘格，仅在网页预览时画亮灰经典透明格
      if (!api.exportTransparent && api.previewArt) return backdrop(api.shot||0)
      if (!api.exportTransparent) {
        const sz = 44
        for (let y = 0; y < H; y += sz) {
          for (let x = 0; x < W; x += sz) {
            ctx.fillStyle = ((x / sz + y / sz) % 2 === 0) ? '#EFEFEF' : '#DCDCDC'
            ctx.fillRect(x, y, sz, sz)
          }
        }
      }
      return
    }
    if (m === 'light') {
      ctx.fillStyle = '#F6F6F8'; ctx.fillRect(0, 0, W, H); return
    }
    if (m === 'paper') {
      const g = ctx.createLinearGradient(0, 0, 0, H)
      g.addColorStop(0, '#F7F3EA'); g.addColorStop(1, '#EDE6D8')
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
      ctx.fillStyle = 'rgba(30,28,24,0.032)'
      for (let x = 0; x < W; x += 64) ctx.fillRect(x, 0, 1, H)
      for (let y = 0; y < H; y += 64) ctx.fillRect(0, y, W, 1)
      return
    }
    if (m === 'dark') {
      const g = ctx.createRadialGradient(W * 0.5, H * 0.35, 30, W * 0.5, H * 0.5, W * 0.72)
      g.addColorStop(0, '#16181F'); g.addColorStop(1, '#090A0D')
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); return
    }
    if (typeof drawStudioBoard === 'function') {
      drawStudioBoard(ctx, W, H, clock)
    } else {
      ctx.fillStyle = '#15161A'; ctx.fillRect(0, 0, W, H)
    }
  }

  function alpha(a, fn) {
    if (a <= 0.001) return
    ctx.save(); ctx.globalAlpha *= clamp(a); fn(); ctx.restore()
  }
  function rect(x, y, w, h, fill, r = 0, stroke = '', lw = 2) {
    ctx.beginPath()
    if (r > 0) ctx.roundRect(x, y, w, h, r)
    else ctx.rect(x, y, w, h)
    if (fill) { ctx.fillStyle = fill; ctx.fill() }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke() }
  }
  function dot(x, y, r, fill, stroke = '', lw = 2) {
    if (r <= 0) return
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU)
    if (fill) { ctx.fillStyle = fill; ctx.fill() }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke() }
  }
  function line(x1, y1, x2, y2, col, lw = 3, dash = null) {
    ctx.save(); if (dash) ctx.setLineDash(dash)
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2)
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.stroke()
    ctx.restore()
  }
  function glow(x, y, r, col, a = 0.35) {
    const g = ctx.createRadialGradient(x, y, 2, x, y, r)
    g.addColorStop(0, hexRgba(col, a)); g.addColorStop(1, hexRgba(col, 0))
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  function text(str, x, y, size = 56, col = '#FAF7F0', align = 'center', weight = 700, maxW = 1760) {
    ctx.font = `${weight} ${size}px ${FONT}`
    ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'
    ctx.fillText(String(str ?? ''), x, y, maxW)
  }
  function mono(str, x, y, size = 34, col = '#FAF7F0', align = 'left', weight = 600, maxW = 1680) {
    ctx.font = `${weight} ${size}px ${MONO}`
    ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'
    ctx.fillText(String(str ?? ''), x, y, maxW)
  }
  function pill(str, x, y, bgCol, txtCol, size = 30, padX = 26, padY = 12) {
    ctx.font = `700 ${size}px ${FONT}`
    const w = ctx.measureText(str).width + padX * 2, h = size + padY * 2
    rect(x - w / 2, y - h / 2, w, h, bgCol, h / 2)
    text(str, x, y + 1, size, txtCol, 'center', 700, w - 16)
    return { w, h }
  }
  function wrapText(str, x, y, maxW, lineH, size = 38, col = '#FAF7F0', align = 'left', weight = 600, fontStr = FONT) {
    ctx.font = `${weight} ${size}px ${fontStr}`
    ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'
    const chars = Array.from(String(str ?? ''))
    const lines = []; let cur = ''
    for (const ch of chars) {
      if (ch === '\n') { lines.push(cur); cur = ''; continue }
      if (ctx.measureText(cur + ch).width > maxW && cur) { lines.push(cur); cur = ch }
      else cur += ch
    }
    if (cur) lines.push(cur)
    lines.forEach((ln, i) => ctx.fillText(ln, x, y + i * lineH))
    return lines
  }
  // 居中裁切绘制任意图片（cover 模式）
  function drawCover(img, x, y, w, h) {
    const ir = img.width / img.height, br = w / h
    let sx = 0, sy = 0, sw = img.width, sh = img.height
    if (ir > br) { sw = img.height * br; sx = (img.width - sw) / 2 }
    else { sh = img.width / br; sy = (img.height - sh) / 2 }
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h)
  }
  // Eric 官方「三横红点 E」标
  function brandMark(cx, cy, s = 1, accent = '#FF7442', ink = '#FAF7F0') {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s)
    rect(-56, -46, 112, 18, ink, 9)
    rect(-56, -9, 76, 18, ink, 9)
    rect(-56, 28, 112, 18, ink, 9)
    dot(45, 0, 12, accent)
    ctx.restore()
  }
  // 经典 Claude Code 像素小怪兽（Clawd）矢量绘制
  function clawdMascot(cx, cy, unit = 12, col = '#E07A52') {
    ctx.save(); ctx.translate(cx, cy)
    ctx.fillStyle = col
    // 主躯干
    ctx.fillRect(-5 * unit, -3.5 * unit, 10 * unit, 5.5 * unit)
    // 左右小手
    ctx.fillRect(-6.5 * unit, -1.2 * unit, 1.6 * unit, 2 * unit)
    ctx.fillRect(4.9 * unit, -1.2 * unit, 1.6 * unit, 2 * unit)
    // 底部 4 只像素小脚
    ;[-4.2, -2.2, 1.0, 3.0].forEach(lx => ctx.fillRect(lx * unit, 2 * unit, 1.2 * unit, 1.8 * unit))
    // 黑色像素双眼
    ctx.fillStyle = '#0A0B0D'
    ctx.fillRect(-3 * unit, -1.5 * unit, 1.1 * unit, 1.6 * unit)
    ctx.fillRect(1.9 * unit, -1.5 * unit, 1.1 * unit, 1.6 * unit)
    ctx.restore()
  }
  // 默认示范风景图（当用户尚未拖入本地图片时兜底）
  function sceneCard(w = 1600, h = 760) {
    const key = `sc_${w}_${h}`
    const cache = createVibeApi.cache || (createVibeApi.cache = {})
    if (cache[key]) return cache[key]
    const off = document.createElement('canvas'); off.width = w; off.height = h
    const g = off.getContext('2d')
    const sky = g.createLinearGradient(0, 0, 0, h)
    sky.addColorStop(0, '#182438'); sky.addColorStop(0.45, '#523446'); sky.addColorStop(0.76, '#FF7442'); sky.addColorStop(1, '#F5B841')
    g.fillStyle = sky; g.fillRect(0, 0, w, h)
    const sun = g.createRadialGradient(w * 0.66, h * 0.42, 10, w * 0.66, h * 0.42, 240)
    sun.addColorStop(0, '#FFF5D6'); sun.addColorStop(0.45, 'rgba(255,190,115,0.65)'); sun.addColorStop(1, 'rgba(255,116,66,0)')
    g.fillStyle = sun; g.fillRect(0, 0, w, h)
    const cols = ['#4B3B52', '#352B42', '#232031', '#15161D']
    for (let k = 0; k < 4; k++) {
      g.beginPath(); g.moveTo(0, h)
      for (let x = 0; x <= w; x += 8) {
        const yy = h * (0.50 + k * 0.11) - Math.sin(x * 0.0045 + k * 1.9) * (64 - k * 10) - Math.cos(x * 0.011 + k) * 26
        g.lineTo(x, yy)
      }
      g.lineTo(w, h); g.closePath(); g.fillStyle = cols[k]; g.fill()
    }
    cache[key] = off
    return off
  }


  // Editable video uses the same clock for preview, frame stepping, alpha and HTML.
  // Break by grapheme, so an accented letter or an emoji stays on one key stroke.
  function typeRun(value, progress) {
    const str=String(value??'')
    const segment=globalThis.Intl?.Segmenter
    const glyphs=segment?Array.from(new Intl.Segmenter('zh',{granularity:'grapheme'}).segment(str),v=>v.segment):Array.from(str)
    const beats=glyphs.map((ch,j)=>/[，,。！？；、\n]/.test(ch)?2.55:/[ A-Za-z0-9]/.test(ch)?.58:1+.16*Math.sin(12.73*j))
    const length=beats.reduce((a,b)=>a+b,0)
    let used=0,n=0
    for(const step of beats){
      if(used+Math.min(1,step)*.74>clamp(progress)*length)break
      n++;used+=step
    }
    return {glyphs,n,done:n===glyphs.length,value:glyphs.slice(0,n).join('')}
  }
  function drawTyping(value,p,options) {
    const {x,y,w,rows,accent,ink,focus='',font=FONT,block=false}=options
    const {glyphs,n,done}=typeRun(value,p)
    let size=options.size,layout
    // Layout the completed sentence first, preventing jumps as new words arrive.
    for(;size>=24;size-=2){
      ctx.font='650 '+size+'px '+font
      layout=[{start:0,txt:''}]
      for(let i=0;i<glyphs.length;i++){
        const ch=glyphs[i],b=layout[layout.length-1]
        if(ch==='\n'){layout.push({start:i+1,txt:''});continue}
        const next=/[。？！，、：；]/.test(glyphs[i+1]||'')?glyphs[i+1]:''
        if(b.txt&&ctx.measureText(b.txt+ch+next).width>w-size*.8)layout.push({start:i,txt:ch})
        else b.txt+=ch
      }
      if(layout.length<=rows)break
    }
    size=Math.max(size,24)
    const maxLine=layout.findLastIndex(a=>a.start<=n),lh=size*1.38
    const start=Math.max(0,maxLine-rows+1)
    const pivot=focus?String(value).lastIndexOf(focus):-1
    let cursorX=x,cursorY=y
    ctx.save()
    ctx.textAlign='left';ctx.textBaseline='middle'
    for(let j=start;j<=maxLine;j++){
      const a=layout[j],pos=glyphs.slice(0,a.start).join('').length
      const part=glyphs.slice(a.start,n).join('').slice(0,a.txt.length)
      const yy=y+(j-start)*lh
      ctx.fillStyle=ink;ctx.fillText(part,x,yy)
      const left=Math.max(pivot-pos,0),right=Math.min(pivot+focus.length-pos,part.length)
      if(pivot>=0&&left<right){
        const l=x+ctx.measureText(part.slice(0,left)).width,r=x+ctx.measureText(part.slice(0,right)).width
        line(l,yy+size*.58,r,yy+size*.58,accent,size*.075)
      }
      cursorX=x+ctx.measureText(part).width+6;cursorY=yy
    }
    if(!done||p<1.03||Math.floor((p-1)*8)%2===0)
      rect(cursorX,cursorY-size*.49,block?size*.47:5,size*1.02,accent,2)
    ctx.restore()
  }
  function ramp(x,y,X,Y,stops){
    const g=ctx.createLinearGradient(x,y,X,Y)
    stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s))
    return g
  }
  // Studio lighting for the preview only. Never baked into a transparent render.
  function backdrop(which=0){
    const img=api.plates?.[which]
    if(img){drawCover(img,0,0,W,H);return}
    const cache=createVibeApi.previewArt??={}
    if(!cache[which]){
      const stock=document.createElement('canvas'); stock.width=W;stock.height=H
      const c=stock.getContext('2d'),bg=c.createLinearGradient(0,0,W,H)
      const palette=which?['#431922','#bc4935','#ff935a','#ffe2ae']:['#090f2a','#20347d','#476cdc','#8aceed']
      palette.forEach((v,i)=>bg.addColorStop(i/3,v));c.fillStyle=bg;c.fillRect(0,0,W,H)
      if(which){c.translate(W,0);c.scale(-1,1)}
      const slices=which?
        [['#ffdabe','#ff8960','#b33542'],['#ffaba0','#c3282e','#520c24'],['#e87456','#811429','#2e0c25']]:
        [['#c6edff','#7692fa','#2335aa'],['#92d7ff','#2951cb','#131e6e'],['#81a7ff','#353d99','#0e153d']]
      for(let j=0;j<3;j++){
        c.save();c.translate(0,j*155)
        c.beginPath();c.moveTo(-60,740+90*j)
        c.bezierCurveTo(630,1040,950,30-j*190,1320,73-j*140)
        c.bezierCurveTo(1630,94-j*130,1690,490-j*145,2080,308-j*130)
        c.lineTo(2100,1400);c.lineTo(-60,1400);c.closePath()
        const g=c.createLinearGradient(601,495,1114,995)
        slices[j].forEach((v,k)=>g.addColorStop([0,.36,1][k],v))
        c.shadowColor=which?'#6b181db8':'#0c1d72aa';c.shadowBlur=92;c.shadowOffsetY=-14
        c.fillStyle=g;c.fill();c.shadowColor='transparent';c.strokeStyle='#ffffff80';c.lineWidth=2;c.stroke()
        c.clip()
        const glow=c.createRadialGradient(1450,281-j*104,50,1450,281-j*104,870)
        glow.addColorStop(0,'#ffffff99');glow.addColorStop(.28,which?'#ffc1766e':'#67e4ff62');glow.addColorStop(1,'#ffffff00')
        c.fillStyle=glow;c.fillRect(0,-400,W,H*2)
        c.restore()
      }
      cache[which]=stock
    }
    ctx.drawImage(cache[which],0,0)
  }
  function wipe(style,t,settings){
    const u=clamp(t),{accent:a,ink:b,side}=settings
    const count=Number(settings.ribs)||8
    api.shot=u>=.5?1:0
    bg()
    if(u<=0||u>=1)return
    ctx.save()
    if(style==='seam'){
      // Build the full field before clipping. At 50% the underlying hard cut is invisible.
      const width=(W+32)*(u<.5?glide(u,.135,.324):1-glide(u,.54,.425))
      const height=(H+20)*easeOut(u,0,.2)
      const x=(W-width)/2
      const flash=clamp(u*15)*(1-glide(u,.88,.12))
      ctx.save();ctx.beginPath();ctx.rect(x,(H-height)/2,width,height);ctx.clip()
      rect(0,0,W,H,b)
      const extent=Math.max(12,width*.5)
      const focus=glide(u,.23,.3)
      rect(0,0,W,H,ramp(960-extent,0,960+extent,0,[a,b,b,b,a]))
      glow(960,950-800*focus,860,a,.67)
      for(const sign of [-1,1]){
        ctx.save();ctx.translate(W/2,0);ctx.scale(sign,1)
        for(let j=1;j<=count;j++){
          const p=j/count,offset=(.39+.61*p**.36)*extent
          rect(offset,0,1+p*2,H,ramp(0,0,0,H,['#ffffff00',hexRgba(a,.22*p),'#ffffff00']))
        }
        ctx.restore()
      }
      glow(960,540,320,a,.28)
      rect(957,0,6,H,ramp(0,0,0,H,[a,'#fff6d4',a]))
      const bright=.5-.5*Math.cos(2*PI*clamp((u-.32)/.39))
      alpha(bright,()=>{
        ctx.translate(960,540)
        ctx.rotate(PI/4)
        rect(-42,-42,84,84,b,14,'#fff4dd',4)
        rect(-17,-17,34,34,'#fff4dd',5)
      })
      ctx.restore()
      for(const edge of [x,W-x])alpha(flash,()=>{
        glow(edge,H/2,250,a,.32)
        line(edge,(H-height)/2,edge,(H+height)/2,a,14)
        line(edge,(H-height)/2,edge,(H+height)/2,'#fff9e9',4)
      })
    }else if(style==='blinds'){
      if(side==='向上'){ctx.translate(0,H);ctx.scale(1,-1)}
      for(let i=0;i<count;i++){
        const stride=W/count,x=stride*i,s=i/(count-1)
        const lag=.194*(.5-.5*Math.cos(PI*s))
        const end=-22+(H+48)*glide(u,lag,.26),start=-24+(H+48)*glide(u,.54+lag,.26)
        if(end<0||start>=H)continue
        const coat=ramp(x,0,x+stride,0,[b,a,hexRgba(a,.86)])
        rect(x, start,stride+1,end-start,b)
        rect(x, start,stride+1,end-start,coat)
        rect(x,start,stride+1,end-start,ramp(0,-H+u*H*2,0,u*H*2,['#fff0','#fff3','#0004']))
        rect(x,end-9,stride,9,'#fbfcffbe')
        rect(x,start,stride,5,'#fff9')
      }
    }else{
      if(side==='向左'){ctx.translate(W,0);ctx.scale(-1,1)}
      const left=-260+(W+520)*glide(u,.517,.483)
      const right=-260+(W+520)*glide(u,0,.483)
      const span=right-left
      if(span>0){
        rect(left,0,span,H,ramp(left,0,right,H,[a,b,b,a]))
        for(let j=0;j<count;j++){
          const d=(1-j/count)**1.55,w=span/count
          const xx=left+span*d
          rect(xx-w,0,w,H,ramp(xx-w,0,xx,0,['#ffffff00','#ffffff16','#ffffff65']))
        }
        for(let x of [left,right]){
          rect(x-100,0,200,H,ramp(x-100,0,x+100,0,[hexRgba(a,0),hexRgba(a,.6),hexRgba(a,0)]))
          line(x,0,x,H,'#f6fcff',7)
        }
      }
    }
    ctx.restore()
  }

  const api = {
    W, H, PI, TAU, FONT, MONO, userImg: userImg || null,
    clamp, mix, easeOut, snap, glide, pop, spring, seedRand, hexRgba, isLight, isTransparent,
    bg, alpha, rect, dot, line, glow, text, mono, pill, wrapText, drawCover, brandMark, clawdMascot, sceneCard,
    typeRun, drawTyping, ramp, backdrop, wipe, exportTransparent: false
  }
  return api
}

const VIBE_SCENES = {
  // ==================== VM-01 · Claude CLI 提示词打字机（1:1 还原透明 3D 倾斜终端窗） ====================
  vm_claude_typer(ctx, t, cfg, api) {
    const accent = cfg.accent || '#E07A52'
    api.bg()

    // 弹性入场 + 持续极轻微 3D 悬浮呼吸感
    const enter = api.pop(t, 0.04, 0.52, 1.35)
    const floatY = Math.sin(t * 1.6) * 5
    const w = 1360, h = 760

    ctx.save()
    ctx.translate(960, 545 + floatY)
    ctx.scale(api.mix(0.88, 1, enter), api.mix(0.88, 1, enter))
    // 经典 3D 轻微透视斜角（还原原版立体浮窗质感）
    const push = 1 + .048 * api.glide(t,.5,3.6) - .048 * api.glide(t,4.4,1.32)
    ctx.scale(push,push)
    ctx.transform(1, -.018 * (1-api.glide(t,2.3,2.4)), -.022 * (1-api.glide(t,2.3,2.4)), .99, 0, 0)

    // 立体深投影
    ctx.shadowColor = 'rgba(0,0,0,0.42)'; ctx.shadowBlur = 54; ctx.shadowOffsetY = 26
    api.rect(-w / 2, -h / 2, w, h, '#08090B', 32, '#2B2D34', 3)
    ctx.shadowColor = 'transparent'

    // 顶部 macOS 窗口栏 + 红黄绿三点
    ctx.save()
    ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 32); ctx.clip()
    api.rect(-w / 2, -h / 2, w, 106, '#1D1E22')
    ;['#FF5F56', '#FFBD2E', '#27C93F'].forEach((c, i) => {
      api.dot(-w / 2 + 78 + i * 68, -h / 2 + 54, 21, c)
    })

    // 品牌抬头区：左侧橙色像素 Clawd 小怪兽（支持切 Eric 三横红点标）+ 右侧标题与模型名
    const headY = -h / 2 + 235
    if (String(cfg.iconStyle || '').toLowerCase() === 'eric') {
      api.brandMark(-w / 2 + 170, headY, 1.05, accent, '#FFFFFF')
    } else {
      api.clawdMascot(-w / 2 + 172, headY, 17, accent)
    }
    api.mono(cfg.appTitle, -w / 2 + 325, headY - 30, 68, '#FFFFFF', 'left', 800, 960)
    api.mono(cfg.modelName, -w / 2 + 328, headY + 46, 40, '#787C86', 'left', 600, 960)

    // 经典细白水平分隔线
    api.line(-w / 2 + 56, -h / 2 + 365, w / 2 - 56, -h / 2 + 365, 'rgba(255,255,255,0.68)', 3)

    // 提示词逐字打字区：亮绿 > + 中文逐字敲入 + 实心白色方块闪烁光标
    const promptY = -h / 2 + 455
    api.mono('>', -w / 2 + 64, promptY + 4, 62, '#22C55E', 'left', 900)
    api.drawTyping(cfg.prompt,(t-.42)/4.18,{x:-w/2+132,y:promptY,w:w-193,rows:4,size:51,ink:'#f5f6f8',accent:'#fcfcff',block:true,font:api.MONO+','+api.FONT})
    ctx.restore()
    ctx.restore()
  },

  // ==================== VM-02 · 微信 2D 聊天与视频消息气泡（1:1 还原浅灰原版 + 9:16 & 3:4 视频气泡） ====================
  vm_wechat_2d(ctx, t, cfg, api) {
    const accent = cfg.accent || '#07C160'
    api.bg()

    // 居中手机竖屏聊天框（透明底上自带柔和外阴影，方便整条叠放在口播旁！）
    const pw = 510, ph = 976
    const x0 = (1920 - pw) / 2, y0 = (1080 - ph) / 2
    const popPhone = api.pop(t, 0.04, 0.48, 1.2)

    ctx.save()
    ctx.translate(960, 540); ctx.scale(api.mix(0.92, 1, popPhone), api.mix(0.92, 1, popPhone)); ctx.translate(-960, -540)
    ctx.shadowColor = 'rgba(0,0,0,0.28)'; ctx.shadowBlur = 46; ctx.shadowOffsetY = 20
    api.rect(x0, y0, pw, ph, '#EDEDED', 24, '#D5D5D5', 2)
    ctx.shadowColor = 'transparent'

    ctx.save()
    ctx.beginPath(); ctx.roundRect(x0, y0, pw, ph, 24); ctx.clip()

    // 1. 顶部经典浅灰微信栏
    api.rect(x0, y0, pw, 78, '#EDEDED')
    api.line(x0, y0 + 78, x0 + pw, y0 + 78, '#DCDCDC', 1.5)
    // 返回箭头 <
    ctx.beginPath()
    ctx.moveTo(x0 + 36, y0 + 28); ctx.lineTo(x0 + 24, y0 + 40); ctx.lineTo(x0 + 36, y0 + 52)
    ctx.strokeStyle = '#191919'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke()
    api.text(cfg.chatTitle, x0 + pw / 2, y0 + 40, 24, '#191919', 'center', 600, 340)
    api.text('•••', x0 + pw - 36, y0 + 40, 20, '#191919', 'center', 700)

    // 2. 顶部居中时间戳
    api.text(cfg.timeStr || '14:30', x0 + pw / 2, y0 + 114, 17, '#999999', 'center', 500)

    // 左侧头像绘制（简洁友好橙红机器人头像）
    function leftAvatar(ax, ay) {
      api.rect(ax, ay, 50, 50, '#FFFFFF', 8, '#E3E3E3', 1)
      api.dot(ax + 25, ay + 27, 15, '#E5484D')
      api.dot(ax + 20, ay + 24, 2.5, '#FFF'); api.dot(ax + 30, ay + 24, 2.5, '#FFF')
      api.line(ax + 15, ay + 14, ax + 19, ay + 18, '#E5484D', 2.5)
      api.line(ax + 35, ay + 14, ax + 31, ay + 18, '#E5484D', 2.5)
    }
    // 右侧头像绘制（Eric 频道标头像）
    function rightAvatar(ax, ay) {
      api.rect(ax, ay, 50, 50, '#1D1F28', 8)
      api.brandMark(ax + 25, ay + 25, 0.25, '#FF7442', '#FFFFFF')
    }

    // 3. 第 1 条消息：左侧白色文字气泡
    const m1 = api.spring(t, 0.28, 220, 18)
    if (m1 > 0.01) {
      const y1 = y0 + 145
      ctx.save()
      ctx.translate(x0 + 24, y1 + 26); ctx.scale(api.clamp(m1, 0, 1.05), api.clamp(m1, 0, 1.05)); ctx.translate(-(x0 + 24), -(y1 + 26))
      leftAvatar(x0 + 22, y1)
      // 气泡小尖角
      ctx.beginPath(); ctx.moveTo(x0 + 82, y1 + 25); ctx.lineTo(x0 + 91, y1 + 18); ctx.lineTo(x0 + 91, y1 + 32); ctx.closePath()
      ctx.fillStyle = '#FFFFFF'; ctx.fill()
      // 自动测算文本行数高度
      ctx.font = `500 20px ${api.FONT}`
      const chars = Array.from(String(cfg.leftMsg || ''))
      let lineCnt = 1, cur = ''
      for (const ch of chars) {
        if (ctx.measureText(cur + ch).width > 304) { lineCnt++; cur = ch } else cur += ch
      }
      const bh = Math.max(52, lineCnt * 30 + 24)
      api.rect(x0 + 90, y1, 336, bh, '#FFFFFF', 10)
      api.wrapText(cfg.leftMsg, x0 + 106, y1 + 26, 304, 30, 20, '#191919', 'left', 500)
      ctx.restore()
    }

    // 视频消息气泡通用绘制器（支持 9:16 / 3:4 / 16:9 / 1:1 真实比例 + 播放键 + 时长 + 用户上传封面！）
    function videoBubble(ratioStr, durStr, topY, startT) {
      const p = api.spring(t, startT, 220, 18)
      if (p <= 0.01) return
      const parts = String(ratioStr || '9:16').split(/[:：/]/).map(Number)
      const rw = parts[0] || 9, rh = parts[1] || 16
      let bw = 152, bh = 270
      if (rw / rh > 1.2) { bw = 248; bh = 148 }
      else if (rw / rh > 0.85) { bw = 186; bh = 186 }
      else if (rw / rh > 0.65) { bw = 198; bh = 264 }
      else { bw = 152; bh = 270 }

      const bx = x0 + pw - 86 - bw
      ctx.save()
      ctx.translate(x0 + pw - 26, topY + 28); ctx.scale(api.clamp(p, 0, 1.05), api.clamp(p, 0, 1.05)); ctx.translate(-(x0 + pw - 26), -(topY + 28))
      rightAvatar(x0 + pw - 72, topY)
      ctx.save()
      ctx.beginPath(); ctx.roundRect(bx, topY, bw, bh, 10); ctx.clip()
      if (api.userImg) {
        api.drawCover(api.userImg, bx, topY, bw, bh)
        api.rect(bx, topY, bw, bh, 'rgba(0,0,0,0.22)')
      } else {
        api.rect(bx, topY, bw, bh, '#0A0B0E')
        // 还原原版醒目比例大字（9:16 / 3:4）
        api.text(ratioStr, bx + bw / 2, topY + bh / 2, bw > 180 ? 58 : 48, '#FFFFFF', 'center', 900, bw - 16)
      }
      // 经典居中透明圆形播放按钮
      api.dot(bx + bw / 2, topY + bh / 2, 24, 'rgba(0,0,0,0.34)', 'rgba(255,255,255,0.88)', 2.4)
      ctx.beginPath()
      ctx.moveTo(bx + bw / 2 - 7, topY + bh / 2 - 10)
      ctx.lineTo(bx + bw / 2 + 12, topY + bh / 2)
      ctx.lineTo(bx + bw / 2 - 7, topY + bh / 2 + 10)
      ctx.closePath(); ctx.fillStyle = '#FFFFFF'; ctx.fill()
      // 右下角时长小标
      api.mono(durStr || '0:09', bx + bw - 12, topY + bh - 18, 15, 'rgba(255,255,255,0.92)', 'right', 600)
      ctx.restore()
      ctx.restore()
    }

    // 第 2 条消息：右侧 9:16 竖屏视频气泡
    videoBubble(cfg.video1Ratio || '9:16', cfg.video1Dur || '0:09', y0 + 258, 1.25)
    // 第 3 条消息：右侧 3:4 视频气泡
    videoBubble(cfg.video2Ratio || '3:4', cfg.video2Dur || '0:08', y0 + 566, 2.75)

    // 4. 底部经典浅灰微信输入栏（语音 + 白输入条 + 表情 + 加号）
    const footY = y0 + ph - 74
    api.rect(x0, footY, pw, 74, '#F7F7F7')
    api.line(x0, footY, x0 + pw, footY, '#DCDCDC', 1.5)
    api.dot(x0 + 36, footY + 37, 16, '', '#222', 2.2)
    api.text(')))', x0 + 36, footY + 37, 12, '#222', 'center', 700)
    api.rect(x0 + 66, footY + 15, pw - 166, 44, '#FFFFFF', 8)
    api.dot(x0 + pw - 74, footY + 37, 16, '', '#222', 2.2)
    api.dot(x0 + pw - 79, footY + 33, 2, '#222'); api.dot(x0 + pw - 69, footY + 33, 2, '#222')
    ctx.beginPath(); ctx.arc(x0 + pw - 74, footY + 38, 7, 0.15 * api.PI, 0.85 * api.PI); ctx.strokeStyle = '#222'; ctx.lineWidth = 2; ctx.stroke()
    api.dot(x0 + pw - 32, footY + 37, 16, '', '#222', 2.2)
    api.line(x0 + pw - 40, footY + 37, x0 + pw - 24, footY + 37, '#222', 2.2)
    api.line(x0 + pw - 32, footY + 29, x0 + pw - 32, footY + 45, '#222', 2.2)

    ctx.restore()
    ctx.restore()
  },

  // ==================== VM-03 · 实体手绘尺子进度条（1:1 还原透明底粗黑描边手绘尺） ====================
  vm_ruler_progress(ctx, t, cfg, api) {
    const barCol = cfg.barColor || '#B8646C'
    const accent = cfg.accent || '#D4575E'
    const ink = api.isLight() || api.isTransparent() ? '#0F1013' : '#FAF7F0'
    const strokeInk = '#111216'
    api.bg()

    const target = api.clamp(parseFloat(cfg.targetPct) || 76, 5, 100)
    // 平滑推进 + 轻微物理过冲刹车
    const progress = api.glide(t, 0.35, 3.1)
    const curPct = target * progress
    const barX = 160, barW = 1600, barY = 515, barH = 148
    const thumbX = barX + (curPct / 100) * barW

    // 1. 尺面上方紧贴的粗黑大字（随游标推进逐步显露，还原原版视觉层次）
    ctx.save()
    ctx.font = `900 116px ${api.FONT}`
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'
    // 透明底/暗底自适应描边护字
    if (api.isTransparent()) {
      ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineJoin = 'round'
      ctx.strokeText(cfg.label, barX + 120, barY + 6)
    }
    ctx.fillStyle = ink
    ctx.fillText(cfg.label, barX + 120, barY + 6, 1180)
    ctx.restore()

    // 2. 实体手绘粗描边尺身（圆角右侧 + 柔和底影）
    ctx.save()
    ctx.shadowColor = 'rgba(0,0,0,0.18)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8
    api.rect(barX, barY, barW, barH, barCol, 28, strokeInk, 7)
    ctx.shadowColor = 'transparent'
    // 尺身顶部微亮高光条增加手绘立体感
    api.rect(barX + 12, barY + 10, barW - 24, 18, 'rgba(255,255,255,0.16)', 9)

    // 3. 尺身底部精密刻度线（每 2% 一格，每 10% 加长）
    for (let i = 2; i < 100; i += 2) {
      const tx = barX + (i / 100) * barW
      const isMajor = i % 10 === 0
      const len = isMajor ? 54 : 30
      api.line(tx, barY + barH - 4, tx, barY + barH - 4 - len, strokeInk, isMajor ? 4.5 : 3)
    }

    // 4. 下方 20% 40% 60% 80% 100% 等宽数字标尺
    ;[20, 40, 60, 80, 100].forEach(p => {
      const tx = barX + (p / 100) * barW
      api.mono(p + '%', tx, barY + barH + 56, 36, ink, 'center', 700)
    })

    // 5. 竖向圆角游标滑块（上下略微探出尺身，还原原版触感）
    const tw = 52, th = barH + 34
    ctx.shadowColor = 'rgba(0,0,0,0.22)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6
    api.rect(thumbX - tw / 2, barY - 17, tw, th, barCol, 20, strokeInk, 7)
    ctx.shadowColor = 'transparent'
    api.line(thumbX, barY + 12, thumbX, barY + barH - 12, 'rgba(255,255,255,0.32)', 4)

    // 6. 紧跟游标上方的大号彩色百分比（如 51%）
    const pctStr = Math.round(curPct) + '%'
    ctx.font = `900 132px ${api.FONT}`
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'
    ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(255,255,255,0.82)'; ctx.lineJoin = 'round'
    ctx.strokeText(pctStr, Math.min(barX + barW - 90, Math.max(barX + 110, thumbX + 18)), barY - 16)
    ctx.fillStyle = accent
    ctx.fillText(pctStr, Math.min(barX + barW - 90, Math.max(barX + 110, thumbX + 18)), barY - 16)
    ctx.restore()
  },

  // ==================== VM-04 · 屏摄鱼眼聚焦与黄色标注（支持拖入真实截图！） ====================
  vm_fisheye(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FACC15'
    api.bg()

    const srcW = 1440, srcH = 860
    const off = document.createElement('canvas'); off.width = srcW; off.height = srcH
    const g = off.getContext('2d')
    const hiP = api.easeOut(t, 1.85, 0.65)

    if (api.userImg) {
      // 用户上传的真实截图直接作为被拍屏幕！
      const ir = api.userImg.width / api.userImg.height, br = srcW / srcH
      let sx = 0, sy = 0, sw = api.userImg.width, sh = api.userImg.height
      if (ir > br) { sw = api.userImg.height * br; sx = (api.userImg.width - sw) / 2 }
      else { sh = api.userImg.width / br; sy = (api.userImg.height - sh) / 2 }
      g.drawImage(api.userImg, sx, sy, sw, sh, 0, 0, srcW, srcH)
      // 在聚焦区域叠加原版半透亮黄滑入高亮带
      g.fillStyle = api.hexRgba(accent, 0.34 * hiP)
      g.fillRect(180, srcH * 0.50, (srcW - 360) * hiP, 118)
    } else {
      g.fillStyle = '#181B22'; g.fillRect(0, 0, srcW, srcH)
      g.fillStyle = '#222631'; g.fillRect(0, 0, srcW, 88)
      ;['#FF5F56', '#FFBD2E', '#27C93F'].forEach((c, i) => {
        g.fillStyle = c; g.beginPath(); g.arc(54 + i * 36, 44, 11, 0, api.TAU); g.fill()
      })
      g.font = `700 32px ${api.FONT}`; g.fillStyle = '#D5D8E2'; g.textBaseline = 'middle'
      g.fillText(cfg.windowTitle, 178, 46)
      const rows = [
        { n: '01', txt: cfg.line1, hi: false },
        { n: '02', txt: cfg.line2, hi: false },
        { n: '03', txt: cfg.focusLine, hi: true },
        { n: '04', txt: cfg.line4, hi: false }
      ]
      rows.forEach((r, i) => {
        const y = 215 + i * 145
        if (r.hi) {
          g.fillStyle = api.hexRgba(accent, 0.28 * hiP)
          g.beginPath(); g.roundRect(120, y - 54, (srcW - 220) * hiP, 108, 16); g.fill()
          g.fillStyle = accent; g.fillRect(120, y - 54, 10, 108 * hiP)
        }
        g.font = `600 32px ${api.MONO}`; g.fillStyle = r.hi ? accent : '#5E6474'
        g.fillText(r.n, 58, y)
        g.font = `${r.hi ? 700 : 500} ${r.hi ? 48 : 42}px ${api.MONO}`
        g.fillStyle = r.hi ? '#FFFDF5' : '#A9B0C0'
        g.fillText(r.txt, 155, y)
      })
    }

    // 细密 56x32 桶形鱼眼畸变 + 推镜聚焦
    const zoomP = api.glide(t, 0.55, 1.75)
    const zoom = api.mix(1.02, 1.32, zoomP)
    const strength = api.mix(0.11, 0.22, zoomP)
    const focusY = 0.57
    const cols = 56, rowsN = 32
    const vx = 140, vy = 80, vw = 1640, vh = 920

    ctx.save()
    ctx.beginPath(); ctx.roundRect(vx, vy, vw, vh, 28); ctx.clip()
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'
    for (let r = 0; r < rowsN; r++) {
      for (let c = 0; c < cols; c++) {
        const u0 = c / cols, v0 = r / rowsN, uc = u0 + 0.5 / cols, vc = v0 + 0.5 / rowsN
        const dx = (uc - 0.48) * 1.65, dy = vc - focusY
        const barrel = (1 + strength * (dx * dx + dy * dy)) / zoom
        const sx = api.clamp(0.48 + (uc - 0.48) * barrel) * srcW
        const sy = api.clamp(focusY + (vc - focusY) * barrel) * srcH
        const sw = Math.max(4, (srcW / cols) * barrel), sh = Math.max(4, (srcH / rowsN) * barrel)
        ctx.drawImage(off, api.clamp(sx - sw / 2, 0, srcW - sw), api.clamp(sy - sh / 2, 0, srcH - sh), sw, sh,
          vx + u0 * vw, vy + v0 * vh, vw / cols + 1.5, vh / rowsN + 1.5)
      }
    }
    // 屏摄扫描线 + 弯曲摩尔纹干涉 + 四周暗角
    ctx.fillStyle = 'rgba(0,0,0,0.16)'
    for (let y = vy; y < vy + vh; y += 6) ctx.fillRect(vx, y, vw, 2)
    ctx.strokeStyle = 'rgba(130,190,255,0.065)'; ctx.lineWidth = 2
    for (let i = -14; i <= 14; i++) {
      ctx.beginPath(); ctx.arc(vx + vw * 0.48, vy + vh * focusY, 150 + Math.abs(i) * 58, 0, api.TAU); ctx.stroke()
    }
    const vig = ctx.createRadialGradient(vx + vw * 0.48, vy + vh * focusY, 260, vx + vw * 0.5, vy + vh * 0.5, vw * 0.68)
    vig.addColorStop(0, 'rgba(0,0,0,0)'); vig.addColorStop(1, 'rgba(4,5,8,0.72)')
    ctx.fillStyle = vig; ctx.fillRect(vx, vy, vw, vh)
    ctx.restore()
    api.rect(vx, vy, vw, vh, '', 28, 'rgba(255,255,255,0.16)', 2)

    // 左侧滑入式经典亮黄/暖橙标注块
    const callP = api.pop(t, 2.35, 0.52)
    if (callP > 0.01 && cfg.callout) {
      const cx = api.mix(90, 230, callP), cy = 835
      api.rect(cx, cy - 50, 960, 100, accent, 16)
      api.text('▶  ' + cfg.callout, cx + 38, cy + 2, 42, '#141518', 'left', 900, 880)
    }
  },

  // ==================== VM-05 · 黑白旋焦上色转场（支持拖入任意照片！） ====================
  vm_colorize(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FF7442'
    api.bg()

    const plate = api.userImg || api.sceneCard(1600, 760)
    const x0 = 140, y0 = 150, w = 1640, h = 780
    const sweep = api.glide(t, 1.25, 2.35)
    const spin = (1 - api.easeOut(t, 0.4, 3.0)) * 0.22
    const edgeX = x0 + w * sweep

    ctx.save()
    ctx.beginPath(); ctx.roundRect(x0, y0, w, h, 28); ctx.clip()

    // 黑白 + 旋焦拖影底
    ctx.save()
    ctx.filter = 'grayscale(1) contrast(1.16) brightness(0.88)'
    const rings = spin > 0.01 ? 6 : 1
    for (let i = 0; i < rings; i++) {
      const a = (i - (rings - 1) / 2) * spin * 0.28
      ctx.save()
      ctx.globalAlpha = i === 0 ? 1 : 0.22
      ctx.translate(x0 + w / 2, y0 + h / 2); ctx.rotate(a); ctx.scale(1 + Math.abs(a) * 0.35, 1 + Math.abs(a) * 0.35)
      api.drawCover(plate, -w / 2, -h / 2, w, h)
      ctx.restore()
    }
    ctx.restore()

    // 从左向右彩色柔边扫入
    if (sweep > 0.005) {
      ctx.save()
      ctx.beginPath()
      ctx.moveTo(x0, y0); ctx.lineTo(edgeX + 46, y0); ctx.lineTo(edgeX - 46, y0 + h); ctx.lineTo(x0, y0 + h)
      ctx.closePath(); ctx.clip()
      ctx.save()
      ctx.translate(x0 + w / 2, y0 + h / 2); ctx.rotate(spin * 0.16)
      api.drawCover(plate, -w / 2, -h / 2, w, h)
      ctx.restore()
      api.glow(x0 + w * 0.62, y0 + h * 0.42, 460 * sweep, '#F5B841', 0.24 * sweep)
      ctx.restore()

      if (sweep < 0.99) {
        const lg = ctx.createLinearGradient(edgeX - 110, 0, edgeX + 70, 0)
        lg.addColorStop(0, 'rgba(255,116,66,0)'); lg.addColorStop(0.55, api.hexRgba(accent, 0.52))
        lg.addColorStop(0.84, 'rgba(255,248,236,0.82)'); lg.addColorStop(1, 'rgba(255,248,236,0)')
        ctx.fillStyle = lg; ctx.fillRect(edgeX - 110, y0, 180, h)
      }
    }

    if (cfg.headline) {
      const gradBot = ctx.createLinearGradient(0, y0 + h * 0.58, 0, y0 + h)
      gradBot.addColorStop(0, 'rgba(13,14,18,0)'); gradBot.addColorStop(1, 'rgba(13,14,18,0.84)')
      ctx.fillStyle = gradBot; ctx.fillRect(x0, y0 + h * 0.58, w, h * 0.42)
      api.text(cfg.headline, x0 + 64, y0 + h - 82, 74, '#FAF7F0', 'left', 900, 1480)
    }
    ctx.restore()
    api.rect(x0, y0, w, h, '', 28, 'rgba(255,255,255,0.14)', 2)

    const isAfter = sweep > 0.52
    api.pill(isAfter ? cfg.afterTag : cfg.beforeTag, 960, 84, isAfter ? accent : '#2C2E36', isAfter ? '#141518' : '#E5E3DC', 30, 30, 12)
  },

  // ==================== VM-06 · 摆动聚光灯扫字（1:1 还原 light_spotlight_template.html） ====================
  vm_spotlight(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FFFFFF'
    api.bg()

    // 单摆周期：与原版 GSAP ±35° 往复摆动完全一致
    const angle = Math.sin(t * 2.1 - 0.8) * (35 * api.PI / 180)
    const pivotX = 960, pivotY = 180
    const textY = 580

    // 暗部等宽大字（平时隐约可见）
    api.mono(cfg.headline, 960, textY, 210, 'rgba(255,255,255,0.11)', 'center', 800, 1740)
    if (cfg.sub) api.text(cfg.sub, 960, textY + 185, 42, 'rgba(255,255,255,0.12)', 'center', 500)

    // 悬吊圆角三角光锥蒙版（对应原版 #lampGroup）
    ctx.save()
    ctx.translate(pivotX, pivotY); ctx.rotate(angle)
    ctx.beginPath()
    ctx.moveTo(-42, 0); ctx.lineTo(42, 0); ctx.lineTo(395, 760); ctx.lineTo(-395, 760); ctx.closePath()
    ctx.clip()

    const cone = ctx.createLinearGradient(0, 0, 0, 760)
    cone.addColorStop(0, api.hexRgba(accent, 0.34))
    cone.addColorStop(0.65, api.hexRgba(accent, 0.08))
    cone.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = cone; ctx.fillRect(-450, 0, 900, 780)
    ctx.restore()

    // 只在光锥内点亮文字并叠加纵向发光（对应原版 feGaussianBlur stdDeviation="0 19"）
    ctx.save()
    ctx.translate(pivotX, pivotY); ctx.rotate(angle)
    ctx.beginPath()
    ctx.moveTo(-42, 0); ctx.lineTo(42, 0); ctx.lineTo(395, 760); ctx.lineTo(-395, 760); ctx.closePath()
    ctx.clip()
    ctx.setTransform(ctx.getTransform()) // keep clip
    ctx.rotate(-angle); ctx.translate(-pivotX, -pivotY)
    ctx.shadowColor = api.hexRgba(accent, 0.85); ctx.shadowBlur = 42
    api.mono(cfg.headline, 960, textY, 210, accent, 'center', 800, 1740)
    ctx.shadowBlur = 0
    if (cfg.sub) api.text(cfg.sub, 960, textY + 185, 42, '#EAEAEA', 'center', 600)
    ctx.restore()

    // 顶部极简灯罩几何轮廓
    ctx.save()
    ctx.translate(pivotX, pivotY); ctx.rotate(angle)
    api.line(0, -190, 0, 0, 'rgba(255,255,255,0.28)', 3)
    ctx.beginPath()
    ctx.moveTo(-26, -12); ctx.lineTo(26, -12); ctx.lineTo(54, 24); ctx.lineTo(-54, 24); ctx.closePath()
    ctx.fillStyle = '#25272F'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 2; ctx.stroke()
    api.rect(-46, 20, 92, 8, accent, 4)
    ctx.restore()
  },

  // ==================== VM-07 · 黑胶唱片播控挂件（1:1 还原 VinylPlayer.tsx · 默认透明底！） ====================
  vm_vinyl(ctx, t, cfg, api) {
    const accent = cfg.accent || '#1DB954'
    api.bg()

    // 居中精致暗色卡片挂件（透明底可直接贴在视频任意角落！）
    const cw = 620, ch = 880, cx = 960, cy = 540
    const popIn = api.pop(t, 0.05, 0.45, 1.25)

    ctx.save()
    ctx.translate(cx, cy); ctx.scale(api.mix(0.92, 1, popIn), api.mix(0.92, 1, popIn))
    ctx.shadowColor = 'rgba(0,0,0,0.38)'; ctx.shadowBlur = 48; ctx.shadowOffsetY = 20
    api.rect(-cw / 2, -ch / 2, cw, ch, '#121418', 34, 'rgba(255,255,255,0.12)', 2)
    ctx.shadowColor = 'transparent'

    // 旋转黑胶唱片（严格遵循原版 VinylPlayer 旋转速度与同心沟槽）
    const dy = -125, R = 225
    const angle = (t / 2.2) * api.TAU
    api.dot(0, dy, R + 6, 'rgba(0,0,0,0.65)')
    api.dot(0, dy, R, '#0E0F12', 'rgba(255,255,255,0.15)', 2.5)
    for (let r = 98; r < R - 10; r += 7) {
      api.dot(0, dy, r, '', r % 21 === 0 ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.035)', 1.2)
    }
    ctx.save()
    ctx.translate(0, dy); ctx.rotate(angle)
    for (let k = 0; k < 2; k++) {
      ctx.rotate(api.PI)
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R - 3, -0.26, 0.26); ctx.closePath()
      ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill()
    }
    // 中心圆封面（支持用户上传专辑图！）
    ctx.save()
    ctx.beginPath(); ctx.arc(0, 0, 88, 0, api.TAU); ctx.clip()
    if (api.userImg) {
      api.drawCover(api.userImg, -88, -88, 176, 176)
    } else {
      const cg = ctx.createLinearGradient(-88, -88, 88, 88)
      cg.addColorStop(0, '#FF7442'); cg.addColorStop(1, '#F5B841')
      ctx.fillStyle = cg; ctx.fillRect(-88, -88, 176, 176)
      api.brandMark(0, 0, 0.42, '#141518', '#141518')
    }
    ctx.restore()
    api.dot(0, 0, 88, '', 'rgba(255,255,255,0.35)', 2.5)
    api.dot(0, 0, 14, '#121418', 'rgba(255,255,255,0.45)', 2.5)
    ctx.restore()

    // 跑马灯歌名（无缝双份循环）
    const textW = cw - 96
    ctx.save()
    ctx.beginPath(); ctx.rect(-textW / 2, 138, textW, 64); ctx.clip()
    const str = String(cfg.songTitle || '') + '      ·      '
    ctx.font = `800 36px ${api.FONT}`
    const tw = Math.max(textW, ctx.measureText(str).width)
    const mx = -((t * 85) % tw)
    api.text(str, -textW / 2 + mx, 170, 36, '#FFFFFF', 'left', 800, 3000)
    api.text(str, -textW / 2 + mx + tw, 170, 36, '#FFFFFF', 'left', 800, 3000)
    ctx.restore()
    api.text(cfg.artistName, 0, 224, 24, '#9B9DA8', 'center', 500, textW)

    // 进度条 + 拖动圆点
    const prog = api.clamp(t / 6)
    api.rect(-textW / 2, 278, textW, 8, 'rgba(255,255,255,0.16)', 4)
    api.rect(-textW / 2, 278, textW * prog, 8, accent, 4)
    api.dot(-textW / 2 + textW * prog, 282, 10, '#FFFFFF')

    // 原版五键 Spotify 风格播控栏
    const btnY = 360
    api.text('⇄', -170, btnY, 28, accent, 'center', 700)
    api.text('⏮', -88, btnY, 30, '#D4D6DE', 'center', 700)
    api.dot(0, btnY, 34, '#FFFFFF')
    api.rect(-10, btnY - 12, 7, 24, '#121418', 2); api.rect(3, btnY - 12, 7, 24, '#121418', 2)
    api.text('⏭', 88, btnY, 30, '#D4D6DE', 'center', 700)
    api.text('↻', 170, btnY, 28, '#9B9DA8', 'center', 700)
    ctx.restore()
  },

  // ==================== VM-08 · 3D 无限垂直滚动墙（1:1 还原 VerticalTicker.tsx） ====================
  vm_ticker3d(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FF7442'
    api.bg()

    const list = String(cfg.items || '').split(/[,，、]/).map(s => s.trim()).filter(Boolean)
    const pool = list.length ? list : ['CLI打字机', '微信气泡', '手绘尺子', '屏摄鱼眼', '黑白转彩', '黑胶唱片']
    const cols = 4, cardW = 390, cardH = 225, gapX = 34, gapY = 30
    const stepY = cardH + gapY

    ctx.save()
    ctx.translate(960, 560)
    ctx.transform(1.08, -0.05, -0.14, 0.88, 0, 0)
    const startX = -(cols * cardW + (cols - 1) * gapX) / 2
    for (let c = 0; c < cols; c++) {
      const dir = c % 2 === 0 ? -1 : 1
      const offset = ((t * (120 + (c % 3) * 28) * dir) % (stepY * pool.length) + stepY * pool.length) % (stepY * pool.length)
      const cx = startX + c * (cardW + gapX)
      for (let r = -2; r < pool.length + 3; r++) {
        const idx = ((r % pool.length) + pool.length) % pool.length
        const cy = r * stepY + offset - stepY * 3
        if (cy < -950 || cy > 950) continue
        const isHot = (idx + c) % 5 === 0
        api.rect(cx, cy, cardW, cardH, isHot ? api.hexRgba(accent, 0.24) : 'rgba(28,31,40,0.94)', 22, isHot ? accent : 'rgba(255,255,255,0.14)', isHot ? 2.5 : 1.5)
        api.mono('#' + String(idx + 1).padStart(2, '0'), cx + 28, cy + 44, 24, isHot ? accent : '#7D8190', 'left')
        api.text(pool[idx], cx + 28, cy + 124, 42, '#FAF7F0', 'left', 800, cardW - 56)
        api.rect(cx + 28, cy + 174, 96, 8, isHot ? accent : '#52A8FF', 4)
      }
    }
    ctx.restore()

    if (!api.isTransparent()) {
      const bgHex = api.isLight() ? '#F6F6F8' : '#090A0D'
      const mt = ctx.createLinearGradient(0, 0, 0, 260); mt.addColorStop(0, bgHex); mt.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = mt; ctx.fillRect(0, 0, 1920, 260)
      const mb = ctx.createLinearGradient(0, 820, 0, 1080); mb.addColorStop(0, 'rgba(0,0,0,0)'); mb.addColorStop(1, bgHex)
      ctx.fillStyle = mb; ctx.fillRect(0, 820, 1920, 260)
    }

    if (cfg.headline) {
      api.rect(440, 425, 1040, 230, 'rgba(14,15,20,0.9)', 28, api.hexRgba(accent, 0.6), 2.5)
      api.text(cfg.headline, 960, 505, 82, '#FAF7F0', 'center', 900, 960)
      if (cfg.sub) api.text(cfg.sub, 960, 594, 36, accent, 'center', 700, 920)
    }
  },

  // ==================== VM-09 · 动态线帘织图（支持拖入任意海报图片！） ====================
  vm_curtain(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FF7442'
    api.bg()

    const pw = 1480, ph = 820
    const off = document.createElement('canvas'); off.width = pw; off.height = ph
    const g = off.getContext('2d')
    if (api.userImg) {
      const ir = api.userImg.width / api.userImg.height, br = pw / ph
      let sx = 0, sy = 0, sw = api.userImg.width, sh = api.userImg.height
      if (ir > br) { sw = api.userImg.height * br; sx = (api.userImg.width - sw) / 2 }
      else { sh = api.userImg.width / br; sy = (api.userImg.height - sh) / 2 }
      g.drawImage(api.userImg, sx, sy, sw, sh, 0, 0, pw, ph)
      g.fillStyle = 'rgba(12,13,18,0.34)'; g.fillRect(0, 0, pw, ph)
    } else {
      const bgG = g.createLinearGradient(0, 0, pw, ph)
      bgG.addColorStop(0, '#242733'); bgG.addColorStop(0.55, '#191B23'); bgG.addColorStop(1, '#2D201D')
      g.fillStyle = bgG; g.fillRect(0, 0, pw, ph)
      const rad = g.createRadialGradient(pw * 0.5, ph * 0.45, 20, pw * 0.5, ph * 0.45, 440)
      rad.addColorStop(0, api.hexRgba(accent, 0.36)); rad.addColorStop(1, 'rgba(0,0,0,0)')
      g.fillStyle = rad; g.fillRect(0, 0, pw, ph)
      g.strokeStyle = api.hexRgba(accent, 0.4); g.lineWidth = 3
      g.beginPath(); g.arc(pw / 2, ph / 2, 300, 0, api.TAU); g.stroke()
    }
    if (cfg.title) {
      g.font = `900 104px ${api.FONT}`; g.fillStyle = '#FAF7F0'; g.textAlign = 'center'; g.textBaseline = 'middle'
      g.fillText(cfg.title, pw / 2, 375, 1340)
    }
    if (cfg.sub) {
      g.font = `600 44px ${api.FONT}`; g.fillStyle = '#E0DCD3'; g.textAlign = 'center'; g.textBaseline = 'middle'
      g.fillText(cfg.sub, pw / 2, 505, 1280)
    }

    const strands = 88, x0 = 220, y0 = 135, sw = pw / strands
    api.rect(x0 - 26, y0 - 20, pw + 52, 16, '#3B3E4A', 8)
    const windAmp = Math.sin(api.clamp((t - 0.3) / 4.2) * api.PI)

    for (let i = 0; i < strands; i++) {
      const u = i / strands
      const wave = Math.sin(t * 3.1 - u * 7.5) * 34 * windAmp + Math.cos(t * 1.8 + u * 4.0) * 14 * windAmp
      const slices = 18, sh = ph / slices
      for (let s = 0; s < slices; s++) {
        const v = s / slices
        const bend = Math.pow(v, 1.55) * wave
        const gap = Math.abs(Math.sin(t * 2.4 - u * 6.5)) * 2.4 * windAmp
        const dx = x0 + i * sw + bend, dy = y0 + s * sh
        ctx.drawImage(off, i * sw, s * sh, sw, sh, dx, dy, Math.max(4, sw - gap), sh + 1)
      }
    }
  },

  // ==================== VM-10 · 日式长焦透视 3D 街景（perspective-illusion） ====================
  vm_perspective(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FF7442'
    api.bg()

    const open = api.glide(t, 1.0, 2.3) - api.glide(t, 4.4, 1.35) * 0.35
    const yaw = Math.sin(api.glide(t, 2.1, 2.5) * api.PI) * 0.28
    const fov = api.mix(7, 56, open) * api.PI / 180
    const f = 540 / Math.tan(fov / 2)
    const camZ = 4.6 / Math.tan(fov / 2)

    function proj(x, y, z) {
      const rx = x * Math.cos(yaw) - z * Math.sin(yaw)
      const rz = x * Math.sin(yaw) + z * Math.cos(yaw)
      const dz = Math.max(1.2, camZ + rz)
      return [960 + (rx / dz) * f, 580 - (y / dz) * f]
    }
    function poly(pts3d, fill, stroke = '#1B1C20', lw = 3) {
      const p2 = pts3d.map(p => proj(...p))
      ctx.beginPath()
      p2.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))
      ctx.closePath()
      if (fill) { ctx.fillStyle = fill; ctx.fill() }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke() }
      return p2
    }
    function box3d(x, y, z, w, h, d, cf, cs, ct) {
      if (x < 0) poly([[x + w, y, z], [x + w, y + h, z], [x + w, y + h, z + d], [x + w, y, z + d]], cs)
      else poly([[x, y, z], [x, y + h, z], [x, y + h, z + d], [x, y, z + d]], cs)
      poly([[x, y + h, z], [x + w, y + h, z], [x + w, y + h, z + d], [x, y + h, z + d]], ct)
      poly([[x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z]], cf)
    }

    const sky = ctx.createLinearGradient(0, 0, 0, 560)
    sky.addColorStop(0, '#F5E7D6'); sky.addColorStop(1, '#F5F1E8')
    ctx.fillStyle = sky; ctx.fillRect(0, 0, 1920, 580)
    poly([[-9, -2.2, -3], [9, -2.2, -3], [9, -2.2, 22], [-9, -2.2, 22]], '#E5DEC9', '#1B1C20', 2)
    for (let i = 0; i < 6; i++) {
      const zz = -1 + i * 2.2
      poly([[-1.6, -2.18, zz], [1.6, -2.18, zz], [1.6, -2.18, zz + 0.9], [-1.6, -2.18, zz + 0.9]], '#FAF7F0', '#1B1C20', 2)
    }

    ;[
      [-6.8, -2.2, 11.5, 3.6, 6.2, 3.5, '#D8D0C1', '#B8B0A1', '#EFEAE0'],
      [3.2, -2.2, 11.5, 3.6, 5.6, 3.5, '#D8D0C1', '#B8B0A1', '#EFEAE0'],
      [-6.5, -2.2, 5.2, 3.3, 5.2, 3.2, '#E9E2D4', '#C9C1B2', '#FAF7F0'],
      [3.2, -2.2, 5.2, 3.3, 5.8, 3.2, '#E9E2D4', '#C9C1B2', '#FAF7F0'],
      [-6.2, -2.2, -0.8, 3.1, 4.6, 3.0, '#F7F3EA', '#D5CDC0', '#FFFFFF'],
      [3.1, -2.2, -0.8, 3.1, 4.9, 3.0, '#F7F3EA', '#D5CDC0', '#FFFFFF']
    ].forEach(b => box3d(...b))

    ;[5.2, -0.8].forEach(wz => {
      for (let r = 0; r < 3; r++) {
        poly([[-5.4, 0.1 + r * 1.15, wz - 0.02], [-4.1, 0.1 + r * 1.15, wz - 0.02], [-4.1, 0.8 + r * 1.15, wz - 0.02], [-5.4, 0.8 + r * 1.15, wz - 0.02]], '#D8D1C2', '#1B1C20', 2)
        poly([[4.1, 0.1 + r * 1.15, wz - 0.02], [5.4, 0.1 + r * 1.15, wz - 0.02], [5.4, 0.8 + r * 1.15, wz - 0.02], [4.1, 0.8 + r * 1.15, wz - 0.02]], '#D8D1C2', '#1B1C20', 2)
      }
    })
    for (let k = 0; k < 2; k++) {
      const a = proj(-6.2, 3.6 + k * 0.4, 1.5), b = proj(6.2, 3.3 + k * 0.4, 4.5)
      api.line(a[0], a[1], b[0], b[1], 'rgba(27,28,32,0.35)', 2)
    }

    ;[
      { x: -4.25, y: 2.05, z: 4.8, w: 2.55, h: 1.0, bg: '#1A1C22', fg: '#FAF7F0', txt: cfg.sign2 },
      { x: 1.75, y: 2.15, z: 4.6, w: 2.45, h: 1.0, bg: '#52A8FF', fg: '#141518', txt: cfg.sign3 },
      { x: -1.85, y: 0.15, z: 0.0, w: 3.7, h: 1.35, bg: accent, fg: '#141518', txt: cfg.sign1 }
    ].forEach((s) => {
      const p = poly([[s.x, s.y, s.z], [s.x + s.w, s.y, s.z], [s.x + s.w, s.y + s.h, s.z], [s.x, s.y + s.h, s.z]], s.bg, '#1B1C20', 3.5)
      const cx = (p[0][0] + p[2][0]) / 2, cy = (p[0][1] + p[2][1]) / 2
      const boxW = Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1])
      api.text(s.txt, cx, cy + 2, Math.max(26, boxW * 0.2), s.fg, 'center', 900, boxW * 0.88)
    })

    api.pill(open < 0.25 ? '超长焦 · 扁平错觉' : 'Dolly Zoom · 纵深展开', 260, 92, '#1A1C22', '#FAF7F0', 28, 24, 10)
    api.text(cfg.caption, 960, 985, 42, '#1B1C20', 'center', 700)
  },

  // ==================== VM-11 · 金融终端 K 线动画（remotion-candlestick） ====================
  vm_kline(ctx, t, cfg, api) {
    const accent = cfg.accent || '#22C55E'
    api.bg()

    const x0 = 160, y0 = 175, w = 1600, h = 720
    api.rect(x0, y0, w, h, '#101218', 26, 'rgba(255,255,255,0.12)', 2)
    api.text(cfg.title, x0 + 42, y0 + 58, 44, '#FAF7F0', 'left', 800, 1140)
    api.pill(cfg.ticker, x0 + w - 140, y0 + 58, 'rgba(255,255,255,0.08)', '#D2D5DF', 24, 22, 9)
    api.line(x0, y0 + 106, x0 + w, y0 + 106, 'rgba(255,255,255,0.08)', 1.5)

    for (let i = 1; i < 5; i++) {
      const gy = y0 + 115 + ((h - 150) / 5) * i
      api.line(x0 + 30, gy, x0 + w - 30, gy, 'rgba(255,255,255,0.05)', 1.5, [6, 8])
      api.mono(String(260 - i * 40), x0 + w - 42, gy - 14, 20, '#6E717F', 'right')
    }

    const rand = api.seedRand(202612)
    const candles = []
    let prev = 72
    for (let i = 0; i < 24; i++) {
      const drift = i < 11 ? (rand() - 0.45) * 14 : (rand() - 0.22) * 24 + 5.5
      const open = prev, close = api.clamp(open + drift, 38, 232)
      candles.push({ open, close, high: Math.min(242, Math.max(open, close) + 6 + rand() * 14), low: Math.max(25, Math.min(open, close) - 6 - rand() * 12) })
      prev = close
    }
    const mapY = (v) => y0 + h - 46 - ((v - 20) / 230) * (h - 190)
    const stepX = (w - 150) / candles.length
    const progress = api.clamp((t - 0.2) / 3.35) * candles.length
    const maPts = []

    candles.forEach((c, i) => {
      const p = api.clamp(progress - i)
      if (p <= 0) return
      const sp = api.pop(p, 0, 1, 1.1)
      const cx = x0 + 76 + i * stepX
      const col = c.close >= c.open ? accent : '#EF4444'
      const yO = mapY(c.open), yC = mapY(c.close), yH = mapY(c.high), yL = mapY(c.low), mid = (yO + yC) / 2
      api.line(cx, api.mix(mid, yH, sp), cx, api.mix(mid, yL, sp), col, 3)
      const bh = Math.max(8, Math.abs(yC - yO) * sp)
      api.rect(cx - stepX * 0.3, Math.min(yO, yC) + (Math.abs(yC - yO) - bh) / 2, stepX * 0.6, bh, col, 4)
      maPts.push([cx, mapY((c.open + c.close) / 2)])
    })

    if (maPts.length > 2) {
      ctx.beginPath()
      maPts.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))
      ctx.strokeStyle = '#F5B841'; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke()
    }

    const peakP = api.pop(t, 3.65, 0.52)
    if (peakP > 0.01) {
      const last = candles[candles.length - 1]
      const px = x0 + 76 + (candles.length - 1) * stepX, py = mapY(last.close)
      api.alpha(peakP, () => {
        api.line(px, y0 + 116, px, y0 + h - 24, api.hexRgba(accent, 0.5), 2, [8, 8])
        api.line(x0 + 28, py, x0 + w - 28, py, api.hexRgba(accent, 0.5), 2, [8, 8])
        api.dot(px, py, 10, '#FFFFFF', accent, 5)
        api.rect(px - 430, py - 92, 400, 74, accent, 14)
        api.text(cfg.peakLabel, px - 230, py - 54, 32, '#101218', 'center', 900, 380)
      })
    }
  },

  // ==================== VM-12 · 3D 地球航天飞行（NASA 蓝星高清卫星贴图 + 3D 轨道镜头巡航） ====================
  vm_earth(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FFFFFF'
    const isTrans = api.isTransparent()
    api.bg()

    // 内置 26 个中外主流城市精准经纬度（支持中文名直接检索，未命中时走默认航线）
    const CITIES = {
      '杭州': [30.27, 120.15], '北京': [39.90, 116.40], '上海': [31.23, 121.47],
      '深圳': [22.54, 114.06], '广州': [23.13, 113.26], '成都': [30.57, 104.07],
      '香港': [22.32, 114.17], '台北': [25.03, 121.56], '东京': [35.68, 139.65],
      '首尔': [37.57, 126.98], '新加坡': [1.35, 103.82], '曼谷': [13.75, 100.50],
      '悉尼': [-33.87, 151.21], '迪拜': [25.20, 55.27], '莫斯科': [55.75, 37.62],
      '巴黎': [48.86, 2.35], '伦敦': [51.51, -0.13], '柏林': [52.52, 13.40],
      '苏黎世': [47.37, 8.54], '阿姆斯特丹': [52.37, 4.90], '纽约': [40.71, -74.01],
      '硅谷': [37.39, -122.08], '旧金山': [37.77, -122.42], '洛杉矶': [34.05, -118.24],
      '西雅图': [47.61, -122.33], '多伦多': [43.65, -79.38]
    }
    const fromName = String(cfg.fromCity || '杭州').trim()
    const toName = String(cfg.toCity || '巴黎').trim()
    const A = CITIES[fromName] || CITIES['杭州']
    const B = CITIES[toName] || CITIES['巴黎']

    // 球面向量数学辅助（与 WebGL Shader 100% 同一坐标系）
    const toVec = (latD, lonD, r = 1) => {
      const la = latD * api.PI / 180, lo = lonD * api.PI / 180
      return [Math.cos(la) * Math.sin(lo) * r, Math.sin(la) * r, Math.cos(la) * Math.cos(lo) * r]
    }
    const norm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
    const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
    const slerp = (u, v, s) => {
      const d = api.clamp(dot3(u, v), -1, 1)
      const th = Math.acos(d)
      if (th < 0.001) return u
      const s0 = Math.sin((1 - s) * th) / Math.sin(th), s1 = Math.sin(s * th) / Math.sin(th)
      return [u[0] * s0 + v[0] * s1, u[1] * s0 + v[1] * s1, u[2] * s0 + v[2] * s1]
    }

    const vA = toVec(A[0], A[1], 1)
    const vB = toVec(B[0], B[1], 1)
    const arcAngle = Math.acos(api.clamp(dot3(vA, vB), -1, 1))

    // 镜头三段式轨道飞行：0~0.9s 聚焦起飞城 -> 0.9~4.6s 升空跟飞欧亚/跨洋航线 -> 4.6~6.0s 俯冲特写降落城
    const flyP = api.glide(t, 0.85, 3.85)
    const camTrack = slerp(vA, vB, flyP)
    const zoomDive = api.glide(t, 3.85, 1.85)
    const camDist = 2.02 + Math.sin(flyP * api.PI) * 0.44 - zoomDive * 0.48
    const camPos = [camTrack[0] * camDist, camTrack[1] * camDist, camTrack[2] * camDist]
    // 视线略偏地面航点，保留地球弧形天际线与蓝色大气边
    const lookPt = [camTrack[0] * 0.22, camTrack[1] * 0.22, camTrack[2] * 0.22]
    const fwd = norm([lookPt[0] - camPos[0], lookPt[1] - camPos[1], lookPt[2] - camPos[2]])
    const right = norm(cross(fwd, [0, 1, 0]))
    const up = cross(right, fwd)
    const fovY = 44 * api.PI / 180
    const tanH = Math.tan(fovY / 2)

    // 1. GPU WebGL 真实蓝星卫星球体 + 大气散射 + 深空星场
    const glCv = renderEarthGL(camPos, fwd, right, up, fovY, t, isTrans)
    if (glCv) ctx.drawImage(glCv, 0, 0, 1920, 1080)

    // 2. 精确 3D -> 2D 屏幕投影（与 Shader 0.0px 偏差对齐）
    function proj(pt) {
      const d = [pt[0] - camPos[0], pt[1] - camPos[1], pt[2] - camPos[2]]
      const cz = dot3(d, fwd)
      if (cz <= 0.05) return null
      const cx = dot3(d, right), cy = dot3(d, up)
      return {
        x: (cx / (cz * tanH * (16 / 9)) * 0.5 + 0.5) * 1920,
        y: (0.5 - cy / (cz * tanH) * 0.5) * 1080,
        vis: dot3(norm(pt), norm(camPos)) > 0.08
      }
    }

    // 3. 高空大圆航线（地面软影 + 立体高空亮白/自定义光轨 + 飞行器箭头）
    const steps = 72
    const maxPeak = 0.065 + Math.min(0.14, arcAngle * 0.075)
    const curSteps = Math.max(1, Math.floor(flyP * steps))
    const groundPts = [], airPts = []
    for (let i = 0; i <= curSteps; i++) {
      const u = i / steps
      const dir = slerp(vA, vB, u)
      const alt = 1 + Math.sin(u * api.PI) * maxPeak
      const pg = proj([dir[0] * 1.003, dir[1] * 1.003, dir[2] * 1.003])
      const pa = proj([dir[0] * alt, dir[1] * alt, dir[2] * alt])
      if (pg && pg.vis) groundPts.push(pg)
      if (pa && pa.vis) airPts.push(pa)
    }

    if (groundPts.length > 1) {
      ctx.beginPath()
      groundPts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))
      ctx.strokeStyle = 'rgba(0,0,0,0.42)'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.stroke()
    }
    if (airPts.length > 1) {
      // 外发光柔光束
      ctx.save()
      ctx.shadowColor = api.hexRgba(accent, 0.85); ctx.shadowBlur = 18
      ctx.beginPath()
      airPts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))
      ctx.strokeStyle = accent; ctx.lineWidth = 8.5; ctx.lineCap = 'round'; ctx.stroke()
      ctx.restore()

      // 航线前端飞行箭头 / 脉冲光头
      if (flyP > 0.02 && flyP < 0.99) {
        const head = airPts[airPts.length - 1], prev = airPts[airPts.length - 2]
        const ang = Math.atan2(head.y - prev.y, head.x - prev.x)
        api.glow(head.x, head.y, 44, accent, 0.65)
        ctx.save(); ctx.translate(head.x, head.y); ctx.rotate(ang)
        ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(-14, -12); ctx.lineTo(-6, 0); ctx.lineTo(-14, 12); ctx.closePath()
        ctx.fillStyle = '#FFFFFF'; ctx.fill()
        ctx.restore()
      }
    }

    // 4. 纪录片质感城市圆环坐标与中文标注（对标原版 杭州 → 巴黎 极简高清风）
    function pinCity(vec, name, appearT, sideRight = true) {
      const p = proj([vec[0] * 1.005, vec[1] * 1.005, vec[2] * 1.005])
      if (!p || !p.vis) return
      const a = api.easeOut(t, appearT, 0.45)
      if (a <= 0.01) return
      api.alpha(a, () => {
        const pulse = (t * 0.9) % 1
        api.alpha(1 - pulse, () => api.dot(p.x, p.y, 12 + pulse * 32, '', accent, 3))
        ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 12
        api.dot(p.x, p.y, 11, 'rgba(12,16,24,0.65)', '#FFFFFF', 4)
        api.text(name, p.x + (sideRight ? 28 : -28), p.y + 2, 54, '#FFFFFF', sideRight ? 'left' : 'right', 800)
        ctx.restore()
      })
    }
    pinCity(vA, fromName, 0.05, true)
    pinCity(vB, toName, 3.8, true)

    // 左下可选航线注脚（极克制半透磨砂胶囊）
    if (cfg.flightNote) {
      api.alpha(api.easeOut(t, 0.5, 0.6), () => {
        api.rect(68, 956, 560, 62, 'rgba(10,14,22,0.72)', 31, 'rgba(255,255,255,0.2)', 1.5)
        api.text(`✈  ${fromName} → ${toName}   ·   ${cfg.flightNote}`, 98, 988, 26, '#F2F5FA', 'left', 650, 500)
      })
    }
  },

  // ==================== VM-13 · 3D 克拉尼声沙粒子（透明底粒子特效层） ====================
  vm_chladni(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FF7442'
    api.bg()

    const morph = api.glide(t, 2.75, 1.65)
    const rotY = t * 0.36, tiltX = 0.56
    const rand = api.seedRand(31415), gather = api.easeOut(t, 0.12, 1.8)
    const darkBg = !api.isLight() && !api.isTransparent()

    ctx.save()
    if (darkBg) ctx.globalCompositeOperation = 'lighter'
    for (let i = 0; i < 860; i++) {
      let x = rand() * 2 - 1, y = rand() * 2 - 1
      for (let k = 0; k < 3; k++) {
        const f1 = Math.cos(3 * api.PI * x) * Math.cos(5 * api.PI * y) - Math.cos(5 * api.PI * x) * Math.cos(3 * api.PI * y)
        const f2 = Math.cos(4 * api.PI * x) * Math.cos(7 * api.PI * y) - Math.cos(7 * api.PI * x) * Math.cos(4 * api.PI * y)
        const f = api.mix(f1, f2, morph)
        const dx = -3 * Math.sin(3 * api.PI * x) * Math.cos(5 * api.PI * y) + 5 * Math.sin(5 * api.PI * x) * Math.cos(3 * api.PI * y)
        const dy = -5 * Math.cos(3 * api.PI * x) * Math.sin(5 * api.PI * y) + 3 * Math.cos(5 * api.PI * x) * Math.sin(3 * api.PI * y)
        x -= f * dx * 0.018 * gather; y -= f * dy * 0.018 * gather
      }
      const z = Math.sin(x * 3 + y * 3 + t * 2) * 0.14 * (1 - gather * 0.4)
      const rx = x * Math.cos(rotY) - y * Math.sin(rotY), ry = x * Math.sin(rotY) + y * Math.cos(rotY)
      const py3 = ry * Math.cos(tiltX) - z * Math.sin(tiltX), pz3 = ry * Math.sin(tiltX) + z * Math.cos(tiltX)
      const persp = 520 / (2.55 + pz3 * 0.55)
      const col = i % 3 === 0 ? accent : i % 3 === 1 ? '#3B82F6' : '#EAB308'
      api.dot(960 + rx * persp * 1.45, 540 + py3 * persp * 1.35, 2.5 + (1 - pz3 * 0.35) * 2.4, api.hexRgba(col, darkBg ? 0.78 : 0.92))
    }
    ctx.restore()
    if (cfg.modeTag) api.pill(cfg.modeTag, 960, 965, 'rgba(18,20,26,0.82)', '#FAF7F0', 26, 22, 9)
  },

  // ==================== VM-14 · 程序化仿生游鱼（透明底直接叠画面） ====================
  vm_fish(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FF7442'
    api.bg()

    for (let r = 0; r < 4; r++) {
      const u = ((t * 0.32 + r * 0.25) % 1)
      api.alpha((1 - u) * 0.35, () => api.dot(960 + (r - 1.5) * 280, 520 + (r % 2 ? -95 : 95), 30 + u * 230, '', '#52A8FF', 2.6))
    }
    function drawFish(phase, scale, col, finCol) {
      const segs = 13, step = 19 * scale, pts = []
      for (let i = 0; i < segs; i++) {
        const tt = t - i * 0.055 + phase
        pts.push([960 + Math.sin(tt * 0.85) * 580 + Math.cos(tt * 1.7) * 90, 540 + Math.sin(tt * 1.7) * 255])
      }
      for (let i = 1; i < segs; i++) {
        const ang = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]) + Math.sin(t * 7.5 - i * 0.55 + phase) * 0.08
        pts[i] = [pts[i - 1][0] + Math.cos(ang) * step, pts[i - 1][1] + Math.sin(ang) * step]
      }
      const radii = [20, 26, 28, 25, 22, 19, 16, 13, 10, 8, 6, 4, 2].map(r => r * scale)
      const left = [], right = []
      for (let i = 0; i < segs; i++) {
        const a = i < segs - 1 ? Math.atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0]) : Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0])
        left.push([pts[i][0] + Math.cos(a + api.PI / 2) * radii[i], pts[i][1] + Math.sin(a + api.PI / 2) * radii[i]])
        right.push([pts[i][0] + Math.cos(a - api.PI / 2) * radii[i], pts[i][1] + Math.sin(a - api.PI / 2) * radii[i]])
      }
      const headAng = Math.atan2(pts[0][1] - pts[2][1], pts[0][0] - pts[2][0])
      ;[-1, 1].forEach((side) => {
        ctx.save(); ctx.translate(pts[2][0], pts[2][1]); ctx.rotate(headAng + side * (1.1 + Math.sin(t * 6 + phase) * 0.18))
        ctx.beginPath(); ctx.ellipse(26 * scale, 0, 34 * scale, 12 * scale, 0, 0, api.TAU)
        ctx.fillStyle = api.hexRgba(finCol, 0.6); ctx.fill(); ctx.restore()
      })
      const tailAng = Math.atan2(pts[segs - 1][1] - pts[segs - 3][1], pts[segs - 1][0] - pts[segs - 3][0])
      ctx.save(); ctx.translate(pts[segs - 1][0], pts[segs - 1][1]); ctx.rotate(tailAng)
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(26 * scale, -34 * scale, 58 * scale, -22 * scale)
      ctx.quadraticCurveTo(32 * scale, 0, 58 * scale, 22 * scale); ctx.quadraticCurveTo(26 * scale, 34 * scale, 0, 0)
      ctx.fillStyle = api.hexRgba(finCol, 0.72); ctx.fill(); ctx.restore()

      ctx.beginPath()
      ctx.moveTo(pts[0][0] + Math.cos(headAng) * 16 * scale, pts[0][1] + Math.sin(headAng) * 16 * scale)
      left.forEach(p => ctx.lineTo(p[0], p[1]))
      for (let i = segs - 1; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1])
      ctx.closePath(); ctx.fillStyle = col; ctx.fill()
      ;[-1, 1].forEach(s => api.dot(pts[0][0] + Math.cos(headAng + s * 1.1) * 11 * scale, pts[0][1] + Math.sin(headAng + s * 1.1) * 11 * scale, 3.2 * scale, '#141518'))
    }
    drawFish(2.1, 0.9, '#3B82F6', '#93C5FD')
    drawFish(4.2, 0.82, '#22242C', '#F5B841')
    drawFish(0.0, 1.25, accent, '#FFAB85')
  },

  // ==================== VM-15 · Logo 矢量描边揭示（透明底片头标） ====================
  vm_pixel2motion(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FF7442'
    const ink = api.isLight() || api.isTransparent() ? '#141518' : '#FAF7F0'
    api.bg()

    const gridA = api.easeOut(t, 0.05, 0.5) * (1 - api.glide(t, 2.7, 0.7) * 0.75)
    const drawP = api.glide(t, 0.35, 1.55), fillP = api.easeOut(t, 1.85, 0.75), shift = api.glide(t, 2.25, 0.85)
    const cx = api.mix(960, 480, shift), cy = 540

    api.alpha(gridA, () => {
      const gc = api.isLight() || api.isTransparent() ? 'rgba(20,21,24,0.14)' : 'rgba(255,255,255,0.1)'
      for (let i = -3; i <= 3; i++) {
        api.line(cx + i * 74, cy - 220, cx + i * 74, cy + 220, gc, 1.5, [6, 8])
        api.line(cx - 250, cy + i * 74, cx + 250, cy + i * 74, gc, 1.5, [6, 8])
      }
      api.dot(cx, cy, 190, '', gc, 1.5)
    })

    ;[{ x: -115, y: -96, w: 230, h: 36, s: 0 }, { x: -115, y: -18, w: 155, h: 36, s: 0.26 }, { x: -115, y: 60, w: 230, h: 36, s: 0.48 }].forEach((b) => {
      const bp = api.clamp((drawP - b.s) / 0.48)
      if (bp <= 0) return
      ctx.save(); ctx.beginPath(); ctx.roundRect(cx + b.x, cy + b.y, Math.max(18, b.w * bp), b.h, 18)
      ctx.strokeStyle = ink; ctx.lineWidth = 4; ctx.stroke()
      if (fillP > 0.01) { ctx.fillStyle = api.hexRgba(ink, fillP); ctx.fill() }
      ctx.restore()
      if (bp > 0.02 && bp < 0.98) api.dot(cx + b.x + b.w * bp, cy + b.y + b.h / 2, 9, accent)
    })
    const dp = api.pop(t, 1.45, 0.55)
    if (dp > 0) api.dot(cx + 94, cy, 24 * dp, accent)

    const txtP = api.easeOut(t, 2.55, 0.72)
    if (txtP > 0.01) {
      ctx.save(); ctx.beginPath(); ctx.rect(690, 260, 1140 * txtP, 560); ctx.clip()
      api.text(cfg.brand, 710, 505, 96, ink, 'left', 900, 1080)
      api.text(cfg.sub, 714, 612, 44, api.isLight() || api.isTransparent() ? '#5C5F6B' : '#A6A7B2', 'left', 500, 1060)
      ctx.restore()
    }
  },

  // ==================== VM-16 · 品牌快剪高燃开场（brand-launch-video-star） ====================
  vm_launch(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FF7442'
    const ink = api.isLight() ? '#141518' : '#FAF7F0'
    api.bg()

    if (t < 1.35) {
      const p = api.pop(t, 0.06, 0.55), out = api.glide(t, 1.05, 0.28)
      api.alpha(1 - out, () => {
        api.brandMark(960, 470, 1.6 * p * (1 + out * 0.35), accent, ink)
        api.alpha(api.easeOut(t, 0.36, 0.4), () => api.text(cfg.brand, 960, 650, 72, ink, 'center', 800))
      })
      return
    }
    if (t < 2.75) {
      const u = api.snap(t, 1.35, 0.26)
      api.rect(0, 0, 1920, 1080, accent)
      ctx.save(); ctx.translate(960, 540); const s = api.mix(1.16, 1, u); ctx.scale(s, s)
      api.text(cfg.hook, 0, 0, 118, '#141518', 'center', 900, 1680)
      api.rect(-240 * u, 105, 480 * u, 10, '#141518', 5)
      ctx.restore()
      return
    }
    if (t < 4.45) {
      const tags = [cfg.tag1, cfg.tag2, cfg.tag3], cols = [accent, '#52A8FF', '#F5B841']
      const out = api.glide(t, 4.18, 0.26)
      api.alpha(1 - out, () => {
        tags.forEach((label, i) => {
          const p = api.pop(t, 2.82 + i * 0.22, 0.48), x = 960 + (i % 2 === 0 ? -1 : 1) * (1 - p) * 520, y = 340 + i * 195
          api.rect(x - 440, y - 68, 880, 136, 'rgba(255,255,255,0.07)', 24, 'rgba(255,255,255,0.16)', 2)
          api.rect(x - 420, y - 48, 16, 96, cols[i], 8)
          api.mono('0' + (i + 1), x - 370, y, 42, cols[i], 'left')
          api.text(label, x - 270, y, 64, ink, 'left', 800, 680)
        })
      })
      return
    }
    const p = api.pop(t, 4.48, 0.52)
    api.brandMark(960, 355, 1.15 * p, accent, ink)
    api.text(cfg.cta, 960, 545, 92, ink, 'center', 900, 1680)
    api.alpha(api.easeOut(t, 4.82, 0.45), () => api.pill(cfg.brand, 960, 705, accent, '#141518', 36, 40, 16))
  },

  // ==================== VM-17 · 迪士尼 12 原则物理对照（透明底可用） ====================
  vm_disney12(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FF7442'
    api.bg()

    ;[{ x: 150, label: cfg.leftLabel, hi: false }, { x: 990, label: cfg.rightLabel, hi: true }].forEach((b) => {
      api.rect(b.x, 190, 780, 700, 'rgba(20,22,28,0.92)', 28, b.hi ? accent : 'rgba(255,255,255,0.16)', b.hi ? 3 : 2)
      api.text(b.label, b.x + 390, 268, 40, b.hi ? '#FAF7F0' : '#9B9CA8', 'center', 700, 700)
      api.line(b.x + 90, 735, b.x + 690, 735, 'rgba(255,255,255,0.18)', 3)
    })

    const cyc = (t % 2.2) / 2.2, floorY = 735, baseR = 62
    const linY = cyc < 0.5 ? cyc * 2 : (1 - cyc) * 2
    api.dot(540, floorY - baseR - linY * 255, baseR, '#7C808E')
    api.text('匀速', 540, floorY - baseR - linY * 255, 32, '#141518', 'center', 800)

    let ry = floorY - baseR, sx = 1, sy = 1, phase = '蓄力预备'
    if (cyc < 0.14) {
      const s = Math.sin((cyc / 0.14) * api.PI); sx = 1 + 0.24 * s; sy = 1 - 0.24 * s; ry = floorY - baseR * sy; phase = '01 预备下蹲'
    } else if (cyc < 0.68) {
      const u = (cyc - 0.14) / 0.54, arc = 4 * u * (1 - u), vel = Math.abs(1 - 2 * u)
      sx = 1 - vel * 0.16; sy = 1 + vel * 0.22; ry = floorY - baseR - arc * 285
      phase = u < 0.42 ? '02 加速拉伸' : u < 0.65 ? '03 顶峰滞空' : '04 俯冲加速'
    } else if (cyc < 0.86) {
      const sq = Math.sin(((cyc - 0.68) / 0.18) * api.PI); sx = 1 + sq * 0.32; sy = 1 - sq * 0.28; ry = floorY - baseR * sy; phase = '05 撞击挤压'
    } else {
      const ov = Math.sin(((cyc - 0.86) / 0.14) * api.PI) * 0.08; sx = 1 - ov; sy = 1 + ov; ry = floorY - baseR * sy; phase = '06 回正定格'
    }
    ctx.save(); ctx.translate(1380, ry); ctx.scale(sx, sy)
    api.dot(0, 0, baseR, accent); api.text('弹性', 0, 0, 32, '#141518', 'center', 800)
    ctx.restore()
    api.pill(phase, 1380, 812, api.hexRgba(accent, 0.22), accent, 28, 24, 9)
  },

  // ==================== CLI-01 · 终端命令执行 + 日志滚出（默认透明底） ====================
  cli_bash_run(ctx, t, cfg, api) {
    const accent = cfg.accent || '#22C55E'
    api.bg()

    const w = 1380, h = 760
    const enter = api.pop(t, 0.04, 0.48, 1.3)
    const floatY = Math.sin(t * 1.5) * 4

    ctx.save()
    ctx.translate(960, 540 + floatY)
    ctx.scale(api.mix(0.9, 1, enter), api.mix(0.9, 1, enter))
    ctx.transform(1, -0.015, -0.018, 0.992, 0, 0)

    ctx.shadowColor = 'rgba(0,0,0,0.44)'; ctx.shadowBlur = 54; ctx.shadowOffsetY = 26
    api.rect(-w / 2, -h / 2, w, h, '#0B0D12', 30, '#2A2D37', 3)
    ctx.shadowColor = 'transparent'

    ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 30); ctx.clip()
    api.rect(-w / 2, -h / 2, w, 92, '#1A1C23')
    ;['#FF5F56', '#FFBD2E', '#27C93F'].forEach((c, i) => api.dot(-w / 2 + 64 + i * 54, -h / 2 + 46, 16, c))
    api.mono(cfg.title, 0, -h / 2 + 48, 28, '#9094A2', 'center', 600, 900)

    // 逐字输入命令
    const cmdChars = Array.from(String(cfg.cmd || ''))
    const typed = Math.min(cmdChars.length, Math.floor(Math.max(0, t - 0.32) * 20))
    const shownCmd = cmdChars.slice(0, typed).join('')
    const cmdDone = typed >= cmdChars.length
    const curY = -h / 2 + 185
    api.mono('~ $', -w / 2 + 56, curY, 44, '#52A8FF', 'left', 800)
    api.mono(shownCmd + (!cmdDone || (t < 2.2 && Math.floor(t * 3) % 2 === 0) ? ' ▋' : ''), -w / 2 + 168, curY, 44, '#FAF7F0', 'left', 700, w - 220)

    // 彩色加载进度条（1.95s ~ 3.15s）
    const prog = api.glide(t, 1.95, 1.15)
    if (prog > 0.01) {
      const py = -h / 2 + 286
      const barW = w - 280
      api.rect(-w / 2 + 56, py, barW, 24, 'rgba(255,255,255,0.09)', 12)
      const bg = ctx.createLinearGradient(-w / 2 + 56, 0, -w / 2 + 56 + barW, 0)
      bg.addColorStop(0, '#52A8FF'); bg.addColorStop(1, accent)
      api.rect(-w / 2 + 56, py, barW * prog, 24, bg, 12)
      api.mono(Math.round(prog * 100) + '%', -w / 2 + 80 + barW, py + 13, 32, accent, 'left', 800)
    }

    // 3 行状态日志逐行弹入
    const logs = [
      { txt: cfg.log1, at: 3.15, col: '#D8DBE4' },
      { txt: cfg.log2, at: 3.72, col: '#D8DBE4' },
      { txt: cfg.log3, at: 4.3, col: accent, bold: true }
    ]
    logs.forEach((L, i) => {
      const p = api.easeOut(t, L.at, 0.38)
      if (p <= 0.01) return
      const ly = -h / 2 + 402 + i * 100 + (1 - p) * 18
      api.alpha(p, () => {
        if (L.bold) {
          api.rect(-w / 2 + 52, ly - 40, w - 104, 82, api.hexRgba(accent, 0.14), 16, api.hexRgba(accent, 0.55), 2)
        }
        api.text(L.txt, -w / 2 + 76, ly, L.bold ? 42 : 38, L.col, 'left', L.bold ? 800 : 600, w - 160)
      })
    })
    ctx.restore()
    ctx.restore()
  },

  // ==================== CLI-02 · AI Agent 思考链 + 工具调用流（默认透明底） ====================
  cli_agent_tools(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FF7442'
    api.bg()

    const w = 1280, h = 810, x = (1920 - w) / 2, y = (1080 - h) / 2
    const pop = api.pop(t, 0.04, 0.48, 1.25)

    ctx.save()
    ctx.translate(960, 540); ctx.scale(api.mix(0.92, 1, pop), api.mix(0.92, 1, pop)); ctx.translate(-960, -540)
    ctx.shadowColor = 'rgba(0,0,0,0.42)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 22
    api.rect(x, y, w, h, '#12141B', 30, 'rgba(255,255,255,0.14)', 2.5)
    ctx.shadowColor = 'transparent'

    // 顶部任务标题栏
    api.rect(x, y, w, 92, '#1A1D26', 30); api.rect(x, y + 60, w, 32, '#1A1D26')
    api.brandMark(x + 62, y + 46, 0.34, accent, '#FAF7F0')
    api.text(cfg.taskTitle, x + 112, y + 47, 34, '#FAF7F0', 'left', 800, 960)
    api.pill(t > 4.65 ? '已完成' : 'Agent 运行中', x + w - 125, y + 46, t > 4.65 ? 'rgba(34,197,94,0.2)' : api.hexRgba(accent, 0.2), t > 4.65 ? '#4ADE80' : accent, 24, 22, 8)

    // 思考链折叠条
    const thP = api.easeOut(t, 0.28, 0.45)
    api.alpha(thP, () => {
      api.rect(x + 48, y + 124, w - 96, 108, 'rgba(255,255,255,0.045)', 18, 'rgba(255,255,255,0.1)', 1.5)
      api.text('💭  思考规划', x + 78, y + 158, 26, accent, 'left', 700)
      api.text(cfg.thought, x + 78, y + 198, 32, '#CFD2DD', 'left', 500, w - 160)
    })

    // 3 条工具调用步骤卡片（依次旋转执行 -> 变绿打勾）
    const steps = [
      { txt: cfg.tool1, s: 1.05, doneAt: 2.05, cost: '0.4s' },
      { txt: cfg.tool2, s: 2.1, doneAt: 3.2, cost: '0.9s' },
      { txt: cfg.tool3, s: 3.25, doneAt: 4.35, cost: '1.2s' }
    ]
    steps.forEach((st, i) => {
      const p = api.pop(t, st.s, 0.4, 1.1)
      if (p <= 0.01) return
      const sy = y + 266 + i * 124
      const done = t >= st.doneAt
      api.alpha(p, () => {
        api.rect(x + 48, sy, w - 96, 98, done ? 'rgba(34,197,94,0.09)' : 'rgba(255,255,255,0.055)', 18, done ? 'rgba(74,222,128,0.45)' : api.hexRgba(accent, 0.5), 2)
        if (done) {
          api.dot(x + 96, sy + 49, 20, '#22C55E')
          api.text('✓', x + 96, sy + 50, 26, '#0B120E', 'center', 900)
        } else {
          ctx.save(); ctx.translate(x + 96, sy + 49); ctx.rotate(t * 7)
          ctx.beginPath(); ctx.arc(0, 0, 18, 0, api.PI * 1.45)
          ctx.strokeStyle = accent; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.stroke()
          ctx.restore()
        }
        api.mono(st.txt, x + 138, sy + 50, 32, '#FAF7F0', 'left', 600, w - 340)
        api.mono(done ? st.cost : '执行中…', x + w - 82, sy + 50, 24, done ? '#4ADE80' : accent, 'right', 700)
      })
    })

    // 底部交付结论条
    const fin = api.pop(t, 4.55, 0.48, 1.2)
    if (fin > 0.01) {
      api.alpha(fin, () => {
        api.rect(x + 48, y + h - 128, w - 96, 86, api.hexRgba(accent, 0.16), 18, accent, 2.5)
        api.text('✦  ' + cfg.finalMsg, x + 82, y + h - 84, 36, '#FAF7F0', 'left', 800, w - 160)
      })
    }
    ctx.restore()
  },

  // ==================== CLI-03 · AI 对话框提问 + 流式回答（默认透明底） ====================
  cli_ai_chat(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FF7442'
    api.bg()

    const w = 1280, h = 740, x = (1920 - w) / 2, y = (1080 - h) / 2
    const pop = api.pop(t, 0.04, 0.45, 1.2)

    ctx.save()
    ctx.translate(960, 540); ctx.scale(api.mix(0.93, 1, pop), api.mix(0.93, 1, pop)); ctx.translate(-960, -540)
    ctx.shadowColor = 'rgba(0,0,0,0.38)'; ctx.shadowBlur = 48; ctx.shadowOffsetY = 22
    api.rect(x, y, w, h, '#15171E', 30, 'rgba(255,255,255,0.14)', 2)
    ctx.shadowColor = 'transparent'

    // 顶栏模型标识
    api.rect(x, y, w, 82, '#1C1F28', 30); api.rect(x, y + 50, w, 32, '#1C1F28')
    api.dot(x + 48, y + 41, 8, '#22C55E')
    api.text(cfg.model, x + 74, y + 42, 30, '#E4E6EE', 'left', 700)

    // 右侧用户提问气泡
    const qP = api.spring(t, 0.25, 220, 18)
    if (qP > 0.01) {
      ctx.save()
      ctx.translate(x + w - 48, y + 170); ctx.scale(api.clamp(qP, 0, 1.04), api.clamp(qP, 0, 1.04)); ctx.translate(-(x + w - 48), -(y + 170))
      api.rect(x + 260, y + 116, w - 310, 114, '#272A36', 24, 'rgba(255,255,255,0.12)', 1.5)
      api.wrapText(cfg.question, x + 296, y + 156, w - 380, 48, 36, '#FAF7F0', 'left', 700)
      ctx.restore()
    }

    // AI 头像 + 思考三点 / 逐字流式吐字
    const aY = y + 286
    if (t > 0.95) {
      api.dot(x + 76, aY + 26, 28, accent)
      api.text('AI', x + 76, aY + 28, 24, '#141518', 'center', 900)
      if (t < 1.55) {
        for (let i = 0; i < 3; i++) api.dot(x + 144 + i * 24, aY + 26 + Math.sin(t * 11 - i) * 7, 7, accent)
      } else {
        const chars = Array.from(String(cfg.answer || ''))
        const n = Math.min(chars.length, Math.floor((t - 1.55) * 26))
        const shown = chars.slice(0, n).join('')
        const lines = api.wrapText(shown, x + 132, aY + 12, w - 190, 66, 40, '#FAF7F0', 'left', 600)
        if (n < chars.length) {
          const lastLn = lines[lines.length - 1] || ''
          ctx.font = `600 40px ${api.FONT}`
          api.dot(x + 132 + ctx.measureText(lastLn).width + 16, aY + 12 + (Math.max(1, lines.length) - 1) * 66, 10, accent)
        }
      }
    }

    // 底部操作栏（复制 / 重新生成）
    api.alpha(api.easeOut(t, 4.2, 0.45), () => {
      api.line(x + 132, y + h - 98, x + w - 52, y + h - 98, 'rgba(255,255,255,0.09)', 1.5)
      api.pill('复制回答', x + 206, y + h - 52, 'rgba(255,255,255,0.08)', '#D2D5E0', 24, 20, 8)
      api.pill('导出卡片', x + 360, y + h - 52, api.hexRgba(accent, 0.2), accent, 24, 20, 8)
    })
    ctx.restore()
  },

  // ==================== CLI-04 · Cursor ⌘K 行内改写浮窗（默认透明底） ====================
  cli_cursor_cmdk(ctx, t, cfg, api) {
    const accent = cfg.accent || '#A855F7'
    api.bg()

    const w = 1360, h = 760, x = (1920 - w) / 2, y = (1080 - h) / 2
    const pop = api.pop(t, 0.04, 0.45, 1.2)
    const cmdOpen = api.pop(t, 0.35, 0.42, 1.2)
    const diffP = api.easeOut(t, 2.75, 0.55)
    const acceptGlow = api.easeOut(t, 4.15, 0.35)

    ctx.save()
    ctx.translate(960, 540); ctx.scale(api.mix(0.93, 1, pop), api.mix(0.93, 1, pop)); ctx.translate(-960, -540)
    ctx.shadowColor = 'rgba(0,0,0,0.44)'; ctx.shadowBlur = 52; ctx.shadowOffsetY = 24
    api.rect(x, y, w, h, '#11131A', 28, 'rgba(255,255,255,0.14)', 2.5)
    ctx.shadowColor = 'transparent'

    // 编辑器顶栏
    api.rect(x, y, w, 78, '#191C26', 28); api.rect(x, y + 48, w, 30, '#191C26')
    ;['#FF5F56', '#FFBD2E', '#27C93F'].forEach((c, i) => api.dot(x + 48 + i * 34, y + 39, 10, c))
    api.mono(cfg.fileName, x + 170, y + 40, 26, '#C8CBD8', 'left', 600)

    // 悬浮 ⌘K 指令框
    api.alpha(cmdOpen, () => {
      api.glow(960, y + 185, 340, accent, 0.16)
      api.rect(x + 56, y + 114, w - 112, 146, '#1B1E2B', 20, accent, 3)
      api.pill('⌘ K  行内改写', x + 178, y + 154, api.hexRgba(accent, 0.24), '#E9D5FF', 24, 18, 7)
      const chars = Array.from(String(cfg.instruction || ''))
      const n = Math.min(chars.length, Math.floor(Math.max(0, t - 0.65) * 16))
      const shown = chars.slice(0, n).join('')
      api.text(shown + (n < chars.length ? ' ▋' : ''), x + 88, y + 218, 36, '#FFFFFF', 'left', 700, w - 200)
    })

    // 下方实时红删绿增改写区
    const dy = y + 306
    api.rect(x + 56, dy, w - 112, 134, 'rgba(239,68,68,0.15)', 16, 'rgba(239,68,68,0.4)', 1.5)
    api.mono('−', x + 92, dy + 67, 44, '#F87171', 'center', 900)
    api.wrapText(cfg.beforeLine, x + 132, dy + 48, w - 230, 48, 34, diffP > 0.4 ? '#A8898E' : '#FCA5A5', 'left', 600)

    if (diffP > 0.01) {
      api.alpha(diffP, () => {
        api.rect(x + 56, dy + 154, w - 112, 152, 'rgba(34,197,94,0.16)', 16, '#22C55E', 2)
        api.mono('+', x + 92, dy + 230, 44, '#4ADE80', 'center', 900)
        api.wrapText(cfg.afterLine, x + 132, dy + 206, w - 230, 52, 38, '#F0FFF4', 'left', 750)
      })
    }

    // 右下 Accept ⌘⏎ 按钮发光按下
    api.alpha(api.easeOut(t, 3.25, 0.4), () => {
      const bx = x + w - 220, by = y + h - 68
      if (acceptGlow > 0.2) api.glow(bx, by, 140, '#22C55E', 0.35 * acceptGlow)
      api.pill(acceptGlow > 0.5 ? '已采纳 ✓' : 'Accept  ⌘⏎', bx, by, acceptGlow > 0.5 ? '#22C55E' : accent, acceptGlow > 0.5 ? '#0B120E' : '#FFFFFF', 28, 28, 12)
    })
    ctx.restore()
  },

  // ==================== CLI-05 · Ray.so 高颜值 Prompt / 规则卡（默认透明底） ====================
  cli_ray_code(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FF7442'
    api.bg()

    const padX = 240, padY = 125, fw = 1440, fh = 830
    const pop = api.pop(t, 0.04, 0.48, 1.2)
    const focusIdx = api.clamp((parseInt(cfg.focusRow) || 3) - 1, 0, 3)
    const spotP = api.easeOut(t, 1.45, 0.72)

    ctx.save()
    ctx.translate(960, 540); ctx.scale(api.mix(0.93, 1, pop), api.mix(0.93, 1, pop)); ctx.translate(-960, -540)
    // Ray.so 标志性柔和渐变玻璃外框
    ctx.shadowColor = 'rgba(0,0,0,0.34)'; ctx.shadowBlur = 52; ctx.shadowOffsetY = 24
    const grad = ctx.createLinearGradient(padX, padY, padX + fw, padY + fh)
    grad.addColorStop(0, api.hexRgba(accent, 0.85))
    grad.addColorStop(0.55, '#2A2338')
    grad.addColorStop(1, '#1C2E4A')
    api.rect(padX, padY, fw, fh, grad, 34)
    ctx.shadowColor = 'transparent'

    // 内部暗炭代码卡
    const cx = padX + 54, cy = padY + 54, cw = fw - 108, ch = fh - 108
    api.rect(cx, cy, cw, ch, 'rgba(15,17,23,0.92)', 24, 'rgba(255,255,255,0.16)', 2)
    ;['#FF5F56', '#FFBD2E', '#27C93F'].forEach((c, i) => api.dot(cx + 46 + i * 32, cy + 44, 10, c))
    api.mono(cfg.title, cx + cw / 2, cy + 45, 26, '#9FA3B2', 'center', 600)
    api.line(cx, cy + 88, cx + cw, cy + 88, 'rgba(255,255,255,0.08)', 1.5)

    // 4 行规则/Prompt 逐行入场 + 聚光聚焦指定行
    const rows = [cfg.line1, cfg.line2, cfg.line3, cfg.line4]
    rows.forEach((raw, i) => {
      const ry = cy + 195 + i * 134
      const enter = api.easeOut(t, 0.25 + i * 0.16, 0.42)
      const isFocus = i === focusIdx
      const dim = isFocus ? 1 : 1 - 0.56 * spotP

      if (isFocus && spotP > 0.01) {
        api.rect(cx + 34, ry - 52, (cw - 68) * spotP, 104, api.hexRgba(accent, 0.2), 16, api.hexRgba(accent, 0.65), 2)
        api.rect(cx + 34, ry - 52, 10, 104 * spotP, accent, 5)
      }
      api.alpha(enter * dim, () => {
        api.mono('0' + (i + 1), cx + 68, ry, 28, isFocus ? accent : '#5B5F6E', 'left', 700)
        // 简单语义着色：# 开头作注释色，含冒号的前半段作关键字高亮色
        const str = String(raw || '')
        if (str.trim().startsWith('#')) {
          api.text(str, cx + 134, ry, isFocus ? 42 : 38, '#7DD3FC', 'left', 700, cw - 175)
        } else if (str.includes('：') || str.includes(':')) {
          const sp = str.includes('：') ? '：' : ':'
          const [k, ...rest] = str.split(sp)
          const keyTxt = k + sp
          ctx.font = `800 ${isFocus ? 42 : 38}px ${api.FONT}`
          const kw = ctx.measureText(keyTxt).width
          api.text(keyTxt, cx + 134, ry, isFocus ? 42 : 38, isFocus ? accent : '#F5B841', 'left', 800, 420)
          api.text(rest.join(sp), cx + 134 + kw + 4, ry, isFocus ? 42 : 38, '#FAF7F0', 'left', isFocus ? 800 : 600, cw - 180 - kw)
        } else {
          api.text(str, cx + 134, ry, isFocus ? 42 : 38, '#FAF7F0', 'left', isFocus ? 800 : 600, cw - 175)
        }
      })
    })
    ctx.restore()
  },

  // ==================== CLI-06 · Raycast 全局指令启动面板（默认透明底） ====================
  cli_raycast(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FF6363'
    api.bg()

    const w = 1140, h = 580, x = (1920 - w) / 2, y = (1080 - h) / 2
    const pop = api.pop(t, 0.04, 0.44, 1.25)
    const chars = Array.from(String(cfg.search || ''))
    const n = Math.min(chars.length, Math.floor(Math.max(0, t - 0.25) * 14))
    const shown = chars.slice(0, n).join('')
    const selectIdx = t < 2.2 ? 0 : t < 3.1 ? 1 : 0 // 模拟上下方向键扫过再锁回第 1 项

    ctx.save()
    ctx.translate(960, 540); ctx.scale(api.mix(0.92, 1, pop), api.mix(0.92, 1, pop)); ctx.translate(-960, -540)
    ctx.shadowColor = 'rgba(0,0,0,0.44)'; ctx.shadowBlur = 52; ctx.shadowOffsetY = 24
    api.rect(x, y, w, h, 'rgba(20,22,28,0.96)', 28, 'rgba(255,255,255,0.16)', 2)
    ctx.shadowColor = 'transparent'

    // 顶部全局搜索框
    api.dot(x + 62, y + 66, 18, '', accent, 4)
    api.line(x + 76, y + 80, x + 88, y + 92, accent, 4.5)
    api.text(shown + (Math.floor(t * 2.8) % 2 === 0 ? ' |' : ''), x + 116, y + 68, 44, '#FFFFFF', 'left', 700, w - 260)
    api.pill('⌘ Space', x + w - 96, y + 66, 'rgba(255,255,255,0.08)', '#A0A4B2', 22, 16, 7)
    api.line(x, y + 132, x + w, y + 132, 'rgba(255,255,255,0.1)', 1.5)

    // 3 条快捷指令
    const items = [cfg.item1, cfg.item2, cfg.item3]
    items.forEach((label, i) => {
      const iy = y + 162 + i * 114
      const active = i === selectIdx
      const p = api.easeOut(t, 0.35 + i * 0.12, 0.38)
      api.alpha(p, () => {
        if (active) {
          api.rect(x + 26, iy, w - 52, 94, api.hexRgba(accent, 0.22), 18, api.hexRgba(accent, 0.65), 2)
        }
        api.rect(x + 54, iy + 22, 50, 50, active ? accent : 'rgba(255,255,255,0.08)', 12)
        api.mono('0' + (i + 1), x + 79, iy + 48, 22, active ? '#141518' : '#9B9DA8', 'center', 800)
        api.text(label, x + 128, iy + 48, 36, active ? '#FFFFFF' : '#B8BBC6', 'left', active ? 800 : 600, w - 340)
        if (active) api.pill(cfg.shortcut || '↵ 运行', x + w - 108, iy + 47, accent, '#141518', 24, 18, 8)
      })
    })

    // 底部提示条
    api.line(x, y + h - 66, x + w, y + h - 66, 'rgba(255,255,255,0.08)', 1.5)
    api.text('Eric 的 AI 进化论 · 快捷技能面板', x + 42, y + h - 32, 22, '#7D818E', 'left', 500)
    api.mono('↑↓ 选择   ↵ 执行   ESC 关闭', x + w - 42, y + h - 32, 20, '#7D818E', 'right')
    ctx.restore()
  },

  // ==================== CLI-07 · 语音输入 → 实时转文字提示词（默认透明底） ====================
  cli_voice_prompt(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FF7442'
    api.bg()

    const enter = api.pop(t, 0.04, 0.45, 1.25)
    const talking = t < 4.2

    ctx.save()
    ctx.translate(960, 540); ctx.scale(api.mix(0.92, 1, enter), api.mix(0.92, 1, enter)); ctx.translate(-960, -540)

    // 顶部悬浮暗色录音胶囊 + 28 根灵动跳动声波
    const pillW = 860, pillH = 124, px = (1920 - pillW) / 2, py = 215
    ctx.shadowColor = 'rgba(0,0,0,0.36)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16
    api.rect(px, py, pillW, pillH, '#14161D', 62, talking ? accent : '#22C55E', 3)
    ctx.shadowColor = 'transparent'

    const pulse = 0.55 + 0.45 * Math.sin(t * 7)
    api.dot(px + 68, py + 62, 16, talking ? api.hexRgba(accent, pulse) : '#22C55E')
    api.text(cfg.status, px + 112, py + 63, 30, '#FAF7F0', 'left', 700, 340)

    for (let i = 0; i < 24; i++) {
      const amp = talking ? 14 + Math.abs(Math.sin(t * 9.5 + i * 0.55) * Math.cos(t * 4.2 - i * 0.3)) * 56 : 10
      api.rect(px + 478 + i * 14, py + 62 - amp / 2, 7, amp, talking ? accent : '#22C55E', 3.5)
    }

    // 下方实时转写提示词卡片
    const cw = 1220, ch = 430, cx = (1920 - cw) / 2, cy = 405
    ctx.shadowColor = 'rgba(0,0,0,0.32)'; ctx.shadowBlur = 44; ctx.shadowOffsetY = 20
    api.rect(cx, cy, cw, ch, '#181B23', 28, 'rgba(255,255,255,0.14)', 2)
    ctx.shadowColor = 'transparent'

    api.mono('TRANSCRIPT · 实时转写提示词', cx + 48, cy + 54, 22, '#8E92A0', 'left', 700)
    const chars = Array.from(String(cfg.transcript || ''))
    const n = Math.min(chars.length, Math.floor(Math.max(0, t - 0.35) * 16))
    const shown = chars.slice(0, n).join('')
    api.wrapText(shown + (n < chars.length ? ' ▋' : ''), cx + 48, cy + 145, cw - 96, 68, 44, '#FAF7F0', 'left', 750)

    api.alpha(api.pop(t, 4.1, 0.45, 1.2), () => {
      api.pill(cfg.badge, cx + 245, cy + ch - 58, 'rgba(34,197,94,0.18)', '#4ADE80', 26, 24, 10)
    })
    ctx.restore()
  },

  // ==================== CLI-08 · GitHub 开源高星项目名片（默认透明底） ====================
  cli_github_card(ctx, t, cfg, api) {
    const accent = cfg.accent || '#F5B841'
    api.bg()

    const w = 1140, h = 440, x = (1920 - w) / 2, y = (1080 - h) / 2
    const pop = api.pop(t, 0.06, 0.5, 1.25)
    const countP = api.easeOut(t, 0.65, 2.0)
    const starNum = Math.round((parseInt(String(cfg.stars || '2910').replace(/,/g, '')) || 2910) * countP)

    ctx.save()
    ctx.translate(960, 540); ctx.scale(api.mix(0.9, 1, pop), api.mix(0.9, 1, pop)); ctx.translate(-960, -540)
    ctx.shadowColor = 'rgba(0,0,0,0.42)'; ctx.shadowBlur = 48; ctx.shadowOffsetY = 22
    api.rect(x, y, w, h, '#0D1117', 28, '#30363D', 2.5)
    ctx.shadowColor = 'transparent'

    // 左侧 GitHub 仓库图标徽章
    api.rect(x + 48, y + 48, 78, 78, '#161B22', 18, '#30363D', 2)
    api.mono('<>', x + 87, y + 89, 34, '#58A6FF', 'center', 800)

    // 仓库名（owner / repo）
    api.mono(cfg.repo, x + 150, y + 88, 48, '#58A6FF', 'left', 800, 680)

    // 右上金色实时跳涨 Star 按钮
    api.rect(x + w - 270, y + 54, 222, 68, '#161B22', 14, api.hexRgba(accent, 0.65), 2)
    api.text('★  ' + starNum.toLocaleString(), x + w - 159, y + 89, 32, accent, 'center', 800)

    // 中文一句话介绍
    api.wrapText(cfg.desc, x + 48, y + 196, w - 96, 58, 38, '#E6EDF3', 'left', 600)

    // 底部语言与开源协议栏
    api.line(x + 48, y + h - 98, x + w - 48, y + h - 98, '#21262D', 2)
    api.dot(x + 62, y + h - 48, 9, '#3178C6')
    api.mono(cfg.lang, x + 86, y + h - 47, 26, '#8B949E', 'left', 600)
    api.pill('OPEN SOURCE · 免费开源', x + w - 185, y + h - 48, 'rgba(34,197,94,0.15)', '#4ADE80', 22, 20, 8)
    ctx.restore()
  },

  // ==================== WG-01 · Mac 快捷键物理按下挂件（默认透明底） ====================
  wg_keycap(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FF7442'
    api.bg()

    const enter = api.pop(t, 0.05, 0.48, 1.35)
    // 1.1s 按下保持到 2.1s 后回弹释放
    const press = api.snap(t, 1.05, 0.14) * (1 - api.easeOut(t, 2.25, 0.28))
    const hasTwo = Boolean(String(cfg.key2 || '').trim())
    const keys = hasTwo ? [cfg.key1 || '⌘', cfg.key2] : [cfg.key1 || 'fn']

    ctx.save()
    ctx.translate(960, 490); ctx.scale(api.mix(0.85, 1, enter), api.mix(0.85, 1, enter))

    const kw = 240, kh = 220, gap = 110
    const startX = hasTwo ? -(kw + gap / 2) : -kw / 2
    keys.forEach((label, i) => {
      const kx = startX + i * (kw + gap)
      const sink = press * 20
      // 键帽底座厚度
      ctx.shadowColor = 'rgba(0,0,0,0.36)'; ctx.shadowBlur = api.mix(38, 12, press); ctx.shadowOffsetY = api.mix(24, 6, press)
      api.rect(kx, -kh / 2 + 24, kw, kh, '#15171D', 34)
      ctx.shadowColor = 'transparent'
      // 键帽顶面（按下时发光描边）
      const topGrad = ctx.createLinearGradient(kx, -kh / 2 + sink, kx, kh / 2 + sink)
      topGrad.addColorStop(0, press > 0.2 ? '#343846' : '#2C2F3A')
      topGrad.addColorStop(1, '#1E2028')
      api.rect(kx, -kh / 2 + sink, kw, kh - 12, topGrad, 32, press > 0.2 ? accent : 'rgba(255,255,255,0.22)', press > 0.2 ? 4 : 2.5)
      if (press > 0.2) api.glow(kx + kw / 2, sink, 175, accent, 0.34 * press)
      api.text(label, kx + kw / 2, sink - 4, label.length > 2 ? 72 : 106, press > 0.2 ? accent : '#FAF7F0', 'center', 800, kw - 32)
    })

    if (hasTwo) api.text('+', 0, 0, 74, api.isTransparent() || api.isLight() ? '#333' : '#9B9DA8', 'center', 800)

    // 下方触发动作胶囊
    const actP = api.pop(t, 1.18, 0.42)
    if (actP > 0.01 && cfg.actionText) {
      api.alpha(actP, () => {
        api.pill(cfg.actionText, 0, 235 + (1 - actP) * 24, '#181A20', '#FAF7F0', 38, 38, 16)
      })
    }
    ctx.restore()
  },

  // ==================== WG-02 · 灵动岛 / macOS 通知弹窗（默认透明底） ====================
  wg_toast(ctx, t, cfg, api) {
    const accent = cfg.accent || '#34D399'
    api.bg()

    // 0.2s 胶囊弹性展开 -> 停留至 4.1s -> 优雅缩回灵动岛
    const open = api.pop(t, 0.25, 0.55, 1.25) * (1 - api.glide(t, 4.15, 0.55))
    const w = api.mix(210, 960, api.clamp(open, 0, 1.04))
    const h = api.mix(58, 184, api.clamp(open, 0, 1.04))
    const cx = 960, cy = 220

    ctx.save()
    ctx.shadowColor = 'rgba(0,0,0,0.34)'; ctx.shadowBlur = 42; ctx.shadowOffsetY = 18
    api.rect(cx - w / 2, cy - h / 2, w, h, '#121419', h / 2 > 44 ? 44 : h / 2, 'rgba(255,255,255,0.16)', 2)
    ctx.shadowColor = 'transparent'

    const contentA = api.easeOut(t, 0.55, 0.35) * (1 - api.easeOut(t, 4.0, 0.22))
    api.alpha(contentA, () => {
      // 左侧状态图标圆盘
      api.dot(cx - w / 2 + 86, cy, 46, api.hexRgba(accent, 0.2), accent, 3)
      api.text('✓', cx - w / 2 + 86, cy + 2, 46, accent, 'center', 900)
      // 文案区
      api.text(cfg.app, cx - w / 2 + 158, cy - 42, 24, accent, 'left', 700, 560)
      api.text(cfg.title, cx - w / 2 + 158, cy + 2, 36, '#FAF7F0', 'left', 800, 680)
      api.text(cfg.sub, cx - w / 2 + 158, cy + 44, 24, '#9B9DA8', 'left', 500, 680)
      api.mono(cfg.badge, cx + w / 2 - 44, cy - 42, 22, '#7D808D', 'right')
    })
    ctx.restore()
  },

  // ==================== WG-03 · 拟人光标移动 + 点击波纹（默认透明底） ====================
  wg_cursor(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FF7442'
    api.bg()

    const bx = 960, by = 520, bw = 540, bh = 132
    const move = api.glide(t, 0.25, 1.25)
    const clickP = api.snap(t, 1.65, 0.14) * (1 - api.easeOut(t, 1.85, 0.22))
    const done = t >= 1.82
    const hover = move > 0.85

    // 目标胶囊按钮
    ctx.save()
    ctx.translate(bx, by); const bs = 1 - clickP * 0.06; ctx.scale(bs, bs)
    ctx.shadowColor = 'rgba(0,0,0,0.28)'; ctx.shadowBlur = 32; ctx.shadowOffsetY = 14
    api.rect(-bw / 2, -bh / 2, bw, bh, done ? '#16281E' : hover ? '#242630' : '#181A20', 66, done ? '#22C55E' : hover ? accent : 'rgba(255,255,255,0.22)', 3.5)
    ctx.shadowColor = 'transparent'
    api.text(done ? cfg.afterBtn : cfg.beforeBtn, 0, 2, 46, done ? '#4ADE80' : '#FAF7F0', 'center', 800, bw - 60)
    ctx.restore()

    // 双层点击波纹扩散
    if (t >= 1.68) {
      for (let k = 0; k < 2; k++) {
        const ru = api.clamp((t - 1.68 - k * 0.14) / 0.72)
        if (ru > 0 && ru < 1) {
          api.alpha(1 - ru, () => api.dot(bx + 42, by + 18, 22 + ru * 165, '', accent, 5 * (1 - ru)))
        }
      }
    }

    // 拟人弧线光标轨迹 + 经典 macOS 黑心白边箭头
    const cx = api.mix(560, bx + 42, move) + Math.sin(move * api.PI) * 55
    const cy = api.mix(760, by + 18, move) - Math.sin(move * api.PI) * 85
    ctx.save()
    ctx.translate(cx, cy); const cs = 1 - clickP * 0.16; ctx.scale(cs, cs)
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 6
    ctx.beginPath()
    ctx.moveTo(0, 0); ctx.lineTo(0, 74); ctx.lineTo(20, 56); ctx.lineTo(36, 86); ctx.lineTo(48, 80); ctx.lineTo(32, 50); ctx.lineTo(56, 48); ctx.closePath()
    ctx.fillStyle = '#111216'; ctx.fill(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke()
    ctx.restore()
  },

  // ==================== WG-04 · 社媒热评 / 推特卡片挂件（默认透明底） ====================
  wg_social_card(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FF7442'
    api.bg()

    const w = 1040, h = 470, x = (1920 - w) / 2, y = (1080 - h) / 2
    const pop = api.pop(t, 0.08, 0.52, 1.3)
    const countP = api.easeOut(t, 0.9, 1.8)
    const likes = Math.round((parseInt(cfg.likes) || 2840) * countP)
    const saves = Math.round((parseInt(cfg.saves) || 1920) * countP)

    ctx.save()
    ctx.translate(960, 540); ctx.scale(api.mix(0.9, 1, pop), api.mix(0.9, 1, pop)); ctx.translate(-960, -540)
    ctx.shadowColor = 'rgba(0,0,0,0.22)'; ctx.shadowBlur = 46; ctx.shadowOffsetY = 20
    api.rect(x, y, w, h, '#FFFFFF', 28, '#E4E2DC', 2)
    ctx.shadowColor = 'transparent'

    // 作者栏
    api.dot(x + 76, y + 76, 36, '#1E2028')
    api.text(String(cfg.author || 'A').slice(0, 1), x + 76, y + 78, 34, '#FFFFFF', 'center', 800)
    api.text(cfg.author, x + 132, y + 60, 32, '#141518', 'left', 800)
    api.text(cfg.handle, x + 132, y + 96, 24, '#767882', 'left', 500)
    api.pill('热评', x + w - 82, y + 76, api.hexRgba(accent, 0.14), accent, 24, 20, 8)

    // 正文（大字清晰不拥挤）
    api.wrapText(cfg.body, x + 48, y + 188, w - 96, 62, 40, '#18191D', 'left', 650)

    // 底部互动计数滚动
    api.line(x + 48, y + h - 98, x + w - 48, y + h - 98, '#ECEAE4', 2)
    api.text('♥  ' + likes.toLocaleString(), x + 48, y + h - 48, 30, '#E5484D', 'left', 800)
    api.text('★  ' + saves.toLocaleString(), x + 290, y + h - 48, 30, '#D97706', 'left', 800)
    api.text('Eric 的 AI 进化论 · 真实反馈', x + w - 48, y + h - 48, 24, '#8A8C96', 'right', 500)
    ctx.restore()
  },

  // ==================== WG-05 · 提示词 / 配置红删绿增 Diff（默认透明底） ====================
  wg_code_diff(ctx, t, cfg, api) {
    const accent = cfg.accent || '#22C55E'
    api.bg()

    const w = 1360, h = 660, x = (1920 - w) / 2, y = (1080 - h) / 2
    const enter = api.pop(t, 0.05, 0.45, 1.25)
    const strike = api.easeOut(t, 1.15, 0.65)
    const addP = api.pop(t, 2.05, 0.55, 1.2)

    ctx.save()
    ctx.translate(960, 540); ctx.scale(api.mix(0.92, 1, enter), api.mix(0.92, 1, enter)); ctx.translate(-960, -540)
    ctx.shadowColor = 'rgba(0,0,0,0.38)'; ctx.shadowBlur = 48; ctx.shadowOffsetY = 20
    api.rect(x, y, w, h, '#14161D', 26, 'rgba(255,255,255,0.14)', 2)
    ctx.shadowColor = 'transparent'

    api.rect(x, y, w, 78, '#1D202A', 26); api.rect(x, y + 48, w, 30, '#1D202A')
    api.text(cfg.fileTitle, x + 42, y + 40, 32, '#E6E7EE', 'left', 700)
    api.mono('DIFF · BEFORE / AFTER', x + w - 42, y + 40, 22, '#888B98', 'right')

    // 红底旧写法 (-)
    const ry = y + 124
    api.rect(x + 42, ry, w - 84, 156, 'rgba(239,68,68,0.16)', 18, 'rgba(239,68,68,0.45)', 2)
    api.mono('−', x + 76, ry + 78, 52, '#F87171', 'center', 900)
    api.wrapText(cfg.oldLine, x + 122, ry + 54, w - 210, 54, 38, strike > 0.4 ? '#A4858A' : '#FCA5A5', 'left', 600)
    if (strike > 0.01) api.line(x + 120, ry + 56, x + 120 + (w - 230) * strike, ry + 56, '#EF4444', 5)

    // 绿底新写法 (+)
    const gy = y + 318
    api.alpha(addP, () => {
      api.rect(x + 42, gy + (1 - addP) * 24, w - 84, 198, api.hexRgba(accent, 0.16), 18, accent, 2.5)
      api.mono('+', x + 76, gy + 96 + (1 - addP) * 24, 52, accent, 'center', 900)
      api.wrapText(cfg.newLine, x + 122, gy + 56 + (1 - addP) * 24, w - 210, 56, 40, '#F0FFF4', 'left', 750)
    })

    if (cfg.tip) {
      api.alpha(api.easeOut(t, 3.0, 0.45), () => api.text('💡 ' + cfg.tip, x + 46, y + h - 54, 30, '#C7CAD6', 'left', 600, w - 92))
    }
    ctx.restore()
  },

  // ==================== WG-06 · 浏览器搜索栏输入 + 加载（默认透明底） ====================
  wg_searchbar(ctx, t, cfg, api) {
    const accent = cfg.accent || '#52A8FF'
    api.bg()

    const w = 1350, x = (1920 - w) / 2, y = 310
    const pop = api.pop(t, 0.05, 0.48, 1.25)
    const run=api.typeRun(cfg.query,(t-.32)/1.69)
    const shown=run.value
    const load = api.glide(t, 2.05, 0.95)
    const drop = api.pop(t, 2.85, 0.48, 1.15)

    ctx.save()
    ctx.translate(960, 460); ctx.scale(api.mix(0.92, 1, pop), api.mix(0.92, 1, pop)); ctx.translate(-960, -460)
    ctx.shadowColor = 'rgba(0,0,0,0.24)'; ctx.shadowBlur = 42; ctx.shadowOffsetY = 18
    api.rect(x, y, w, 124, '#FFFFFF', 62, '#DCD9D0', 2.5)
    ctx.shadowColor = 'transparent'

    // 放大镜与输入网址
    api.dot(x + 64, y + 58, 18, '', '#666', 4)
    api.line(x + 78, y + 72, x + 90, y + 84, '#666', 4.5)
    const cursor = !run.done || t<2.08 ? '|' : ''
    api.mono(shown + cursor, x + 124, y + 64, 48, '#141518', 'left', 700, w - 290)
    api.pill('前往', x + w - 82, y + 62, accent, '#FFFFFF', 28, 26, 12)

    // 底部加载条
    if (load > 0.01 && load < 0.99) {
      api.rect(x + 56, y + 118, (w - 112) * load, 6, accent, 3)
    }

    // 下拉命中建议卡
    if (drop > 0.01) {
      const dy = y + 150 + (1 - drop) * 20
      api.alpha(drop, () => {
        ctx.shadowColor = 'rgba(0,0,0,0.18)'; ctx.shadowBlur = 32; ctx.shadowOffsetY = 14
        api.rect(x + 28, dy, w - 56, 214, '#FFFFFF', 24, '#E5E3DC', 2)
        ctx.shadowColor = 'transparent'
        api.rect(x + 52, dy + 22, w - 104, 78, api.hexRgba(accent, 0.12), 14)
        api.text('↗  ' + cfg.hit1, x + 78, dy + 62, 40, '#141518', 'left', 700, w - 160)
        api.text('★  ' + cfg.hit2, x + 78, dy + 152, 38, '#5A5D68', 'left', 600, w - 160)
      })
    }
    ctx.restore()
  },

  // ==================== WG-07 · 机械翻牌计时 / 倒计时（默认透明底） ====================
  wg_timer(ctx, t, cfg, api) {
    const accent = cfg.accent || '#FF7442'
    api.bg()

    const from = parseFloat(cfg.fromSec) || 0
    const to = parseFloat(cfg.toSec) || 5
    const cur = api.mix(from, to, api.clamp(t / 4.2))
    const val = Math.round(cur)
    const str = String(Math.abs(val)).padStart(2, '0')
    const pop = api.pop(t, 0.04, 0.45, 1.25)

    ctx.save()
    ctx.translate(960, 540); ctx.scale(api.mix(0.9, 1, pop), api.mix(0.9, 1, pop))
    api.pill(cfg.label, 0, -255, '#1A1C22', '#FAF7F0', 34, 30, 12)

    // 双位机械翻牌盒
    ;[-150, 150].forEach((ox, i) => {
      ctx.shadowColor = 'rgba(0,0,0,0.38)'; ctx.shadowBlur = 36; ctx.shadowOffsetY = 18
      api.rect(ox - 130, -180, 260, 340, '#181A20', 30, 'rgba(255,255,255,0.15)', 2.5)
      ctx.shadowColor = 'transparent'
      api.rect(ox - 130, -180, 260, 170, 'rgba(255,255,255,0.035)', 30)
      api.mono(str[i], ox, -4, 210, i === 1 ? accent : '#FAF7F0', 'center', 800)
      api.line(ox - 130, -10, ox + 130, -10, '#090A0D', 6)
    })

    // 底部进度条 + 单位胶囊
    api.rect(-280, 204, 560, 14, 'rgba(24,26,32,0.22)', 7)
    api.rect(-280, 204, 560 * api.clamp(t / 4.2), 14, accent, 7)
    if (cfg.unit) api.pill(cfg.unit, 0, 275, accent, '#141518', 36, 36, 14)
    ctx.restore()
  },

  // ==================== WG-08 · 实体盖章砸屏挂件（默认透明底） ====================
  wg_stamp(ctx, t, cfg, api) {
    const accent = cfg.accent || '#E5484D'
    api.bg()

    // 0.25s 高速砸下 + 0.45s 撞击微震
    const slam = api.snap(t, 0.22, 0.22)
    const shakeT = t - 0.44
    const shakeX = shakeT > 0 && shakeT < 0.24 ? Math.sin(shakeT * 95) * 14 * (1 - shakeT / 0.24) : 0
    const shakeY = shakeT > 0 && shakeT < 0.24 ? Math.cos(shakeT * 82) * 10 * (1 - shakeT / 0.24) : 0
    const sc = api.mix(2.6, 1.0, slam)

    if (slam <= 0.01) return
    ctx.save()
    ctx.translate(960 + shakeX, 540 + shakeY)
    ctx.rotate(-0.14)
    ctx.scale(sc, sc)
    api.alpha(api.clamp(slam * 1.4), () => {
      const w = 780, h = 320
      // 外粗框 + 内细框经典实体印章
      api.rect(-w / 2, -h / 2, w, h, api.hexRgba(accent, 0.12), 26, accent, 14)
      api.rect(-w / 2 + 22, -h / 2 + 22, w - 44, h - 44, '', 16, accent, 4.5)
      api.text(cfg.text, 0, -18, 138, accent, 'center', 900, w - 90)
      if (cfg.sub) api.mono(cfg.sub, 0, 86, 28, accent, 'center', 700, w - 100)
      // 撞击印泥微粒斑点
      const rand = api.seedRand(7788)
      for (let i = 0; i < 28; i++) {
        const px = (rand() - 0.5) * (w + 90), py = (rand() - 0.5) * (h + 70)
        if (Math.abs(px) < w * 0.42 && Math.abs(py) < h * 0.35) continue
        api.dot(px, py, 3 + rand() * 6, api.hexRgba(accent, 0.55))
      }
    })
    ctx.restore()
  },
  ep_prompt(ctx,t,cfg,a){
    a.bg()
    const u=t/5,accent=cfg.accent, ink='#222331'
    const enter=a.easeOut(t,0,.53),out=a.glide(t,4.55,.45)
    if(!enter||out>=1)return
    const sent=a.glide(t,3.94,.24),bump=Math.sin(a.PI*a.clamp((t-3.85)/.39))
    const scale=(.908+.092*enter+.043*a.glide(t,.45,3.12)-.043*a.glide(t,3.65,.77))*(1-.075*out)
    const y=cfg.placement==='下方'?728:cfg.placement==='上方'?354:540
    ctx.save()
    ctx.translate(960,y+86*(1-enter)-50*out)
    ctx.scale(scale,scale)
    ctx.transform(1,-.013*(1-sent),.012*(1-sent),1,0,0)
    ctx.globalAlpha=enter*(1-out)
    const left=-718,top=-240,w=1436,h=480
    // Translucent bevel, substantially opaque writing surface for contrast over any footage.
    ctx.save()
    ctx.shadowColor='#090e3461';ctx.shadowBlur=48;ctx.shadowOffsetY=27
    a.rect(left-11,top-11,w+22,h+30,'#121a3725',66,'#ffffff85',2)
    ctx.restore()
    a.rect(left-10,top-10,w+20,h+28,a.ramp(left,top,w/2,220,['#ffffffe0','#ffffff42','#ffffff8c']),66)
    a.rect(left,top,w,h,a.ramp(0,-240,0,240,['#fffffff9','#f9f9fefa','#edecf6fa']),57,'#fffffffb')
    const prog=(t-.46)/3.04
    a.drawTyping(cfg.prompt,prog,{x:left+68,y:-138,w:w-136,rows:3,size:65,accent,ink,focus:cfg.focus})
    // Remaining controls occupy a separate safe strip below the last line.
    a.dot(-611,146,45,'#ffffffdc','#d9dae6',2)
    a.line(-629,146,-593,146,ink,5);a.line(-611,128,-611,164,ink,5)
    a.alpha(1-sent,()=>{
      for(let j=0;j<5;j++){
        const len=9+(13+6*Math.sin(4*t+j))*Math.sin(Math.PI*j/4)
        a.line(430+j*12,146-len,430+j*12,146+len,'#444552',6)
      }
    })
    a.alpha(sent,()=>a.text('已发送',525,145,34,'#484b5b','right'))
    ctx.save();ctx.translate(610,142);ctx.scale(1-bump*.14,1-bump*.14)
    ctx.shadowColor=a.hexRgba(accent,.32);ctx.shadowOffsetY=8;ctx.shadowBlur=20
    a.dot(0,0,59,accent);ctx.shadowColor='transparent'
    a.dot(0,0,57,a.ramp(0,-60,0,60,['#ffffff38','#ffffff00','#00000015']),'#ffffff6a',2)
    a.alpha(1-sent,()=>{
      a.line(0,25,0,-24,'#fff',8);a.line(-22,-2,0,-24,'#fff',8);a.line(0,-24,22,-2,'#fff',8)
    })
    a.alpha(sent,()=>{
      a.line(-25,0,-6,19,'#fff',8);a.line(-6,19,26,-17,'#fff',8)
    })
    ctx.restore()
    a.alpha(.35*Math.sin(a.PI*a.clamp((t-.16)/1.03)),()=>{
      const pos=-1090+2220*a.glide(t,.16,1.03)
      a.rect(pos-160,-248,320,5,a.ramp(pos-160,0,pos+160,0,['#fff0','#fff','#fff0']),2)
    })
    ctx.restore()
  },
  ep_rewrite(ctx,t,cfg,a){
    a.bg()
    const appear=a.easeOut(t,0,.34),out=a.glide(t,4.19,.31)
    const select=a.glide(t,.72,.47),change=t>=1.57,ink='#fafafa',accent=cfg.accent
    const tail=change?a.typeRun(cfg.after,(t-1.57)/1.57).value:cfg.before
    const label=String(cfg.lead)
    const size=Math.min(82,Math.floor(1305/Math.max(1,Array.from(label).length+Math.max(Array.from(cfg.before).length,Array.from(cfg.after).length))))
    ctx.save()
    ctx.globalAlpha=appear*(1-out)
    ctx.translate(960,540+32*(1-appear)-42*out)
    const k=.92+.08*appear+.045*a.glide(t,.48,1.14)-.045*a.glide(t,3.25,.74);ctx.scale(k,k)
    ctx.shadowBlur=52;ctx.shadowColor='#0a123c88';ctx.shadowOffsetY=26
    a.rect(-747,-196,1494,392,a.ramp(-735,-206,600,218,['#34343dfc','#1c1c25fc','#13131cfa']),42,'#ffffff73',2)
    ctx.shadowColor='transparent'
    a.brandMark(-636,-92,.43,accent,ink)
    a.text(change?'改写后':'原提示词',-581,-90,34,'#d8d8e1','left')
    for(let i=0;i<2;i++)a.rect(550+i*61,-94,49,7,i===(change?1:0)?accent:'#5b5a67',4)
    ctx.font='650 '+size+'px '+a.FONT
    const x=-653,y=55,w=ctx.measureText(label).width,start=x+w,tw=ctx.measureText(tail).width
    if(!change){
      a.rect(start-3,y-size*.64,tw*select+7*select,size*1.35,a.hexRgba(accent,.37),7)
    }
    ctx.fillStyle=ink;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(label,x,y)
    ctx.fillStyle=change?accent:ink;ctx.fillText(tail,start,y)
    const cursor=start+(change?tw:tw*select)
    if(t<3.22||Math.floor(t*3.7)%2===0)a.rect(cursor+5,y-size*.58,5,size*1.19,accent,2)
    if(change&&t>3.12)a.line(start,y+size*.69,start+tw*a.easeOut(t,3.12,.41),y+size*.69,accent,5)
    ctx.restore()
  },
  ep_seam(ctx,t,cfg,api){api.wipe('seam',t/1.2,cfg)},
  ep_blinds(ctx,t,cfg,api){api.wipe('blinds',t/1.4,cfg)},
  ep_sweep(ctx,t,cfg,api){api.wipe('sweep',t,cfg)}

}

Object.assign(VIBE_SCENES,{
  ep_flow(c,t,v,a){
    a.bg()
    const {alpha,rect,line,dot,text,glide,mix,clamp,spring,ramp}=a
    const color=v.accent,ink='#171a23',muted='#636a7c',paper='#fcfcfa'
    const move=glide(t,.45,1.11),land=glide(t,1.4,.31),open=glide(t,1.56,.63)
    const submit=glide(t,4.66,.47),show=glide(t,6.06,.56),exit=glide(t,8.41,.39)
    const x=832-516*open,w=1604-x,y=338-90*submit-30*show
    function sheet(cx,cy,s,angle){
      c.save();c.translate(cx,cy);c.rotate(angle);c.scale(s,s)
      c.shadowColor='#131a4c47';c.shadowBlur=25*s;c.shadowOffsetY=13*s
      c.beginPath();c.moveTo(-60,-102);c.lineTo(26,-102);c.lineTo(80,-48);c.lineTo(80,82)
      c.arcTo(80,102,60,102,20);c.lineTo(-60,102);c.arcTo(-80,102,-80,82,20)
      c.lineTo(-80,-82);c.arcTo(-80,-102,-60,-102,20);c.fillStyle=ramp(0,-102,0,102,['#fff','#e2e8f7']);c.fill()
      c.shadowColor='transparent';line(25,-101,79,-48,'#b2bbce',2)
      c.beginPath();c.moveTo(26,-102);c.lineTo(26,-62);c.quadraticCurveTo(26,-48,40,-48);c.lineTo(80,-48)
      c.fillStyle='#c1cbe1';c.fill()
      for(let i=0;i<4;i++)line(-48,-21+i*26,i===3?9:46,-21+i*26,i===0?color:'#909fbf',10)
      c.restore()
    }
    alpha((1-exit)*a.easeOut(t,0,.22),()=>{
      c.translate(0,30*(1-a.easeOut(t,0,.35))+exit*32)
      const height=390-124*submit,hover=glide(t,.96,.24)*(1-land)
      c.save();c.shadowColor='#05133447';c.shadowBlur=65;c.shadowOffsetY=24
      rect(x,y,w,height,paper,48);c.restore()
      alpha(hover,()=>{rect(x+14,y+14,w-28,height-28,a.hexRgba(color,.1),37,color,5)})
      alpha(1-land,()=>{
        const cx=x+w/2
        c.save();c.setLineDash([12,12]);rect(x+32,y+32,w-64,height-64,'',35,'#bdc2cd',3);c.restore()
        line(cx,y+88,cx,y+162,ink,9);line(cx-37,y+125,cx+37,y+125,ink,9)
        text(t<1.18?'把文件拖到这里':'松开添加',cx,y+238,57,ink)
        text('对话框   /   操作示意',cx,y+304,30,muted)
      })
      alpha(land,()=>{
        const hh=y+80
        text(v.file,x+118,hh,39,ink,'left',650,w-400)
        text('操作示意',x+w-52,hh,30,muted,'right')
        line(x+56,y+144,x+w-56,y+144,'#dedfe5',2)
        alpha(1-submit,()=>{
          a.drawTyping(v.prompt,(t-2.16)/2.1,{x:x+54,y:y+211,w:w-230,rows:2,size:51,accent:color,ink})
          const cx=x+w-108,cy=y+height-100
          const pulse=1-.12*Math.sin(clamp((t-4.46)/.27)*Math.PI)
          dot(cx,cy,57*pulse,t>=4.2?color:'#c7ccd6')
          line(cx,cy+23,cx,cy-23,'#fff',7);line(cx,cy-23,cx-21,cy-2,'#fff',7);line(cx,cy-23,cx+21,cy-2,'#fff',7)
        })
        alpha(submit,()=>text(v.prompt,x+54,y+202,41,ink,'left',650,w-112))
      })
      const sx=mix(472,1052,move),sy=490+65*move-162*Math.sin(Math.PI*move)
      const fx=mix(sx,x+72,land),fy=mix(sy,y+80,land)+10*(spring(t,1.68,415,19)-1)*land
      const lift=Math.sin(Math.PI*move)
      sheet(fx,fy,mix(1.18+lift*.16,.39,land),(-.10+lift*.27)*(1-land))
      alpha(1-glide(t,.47,.32),()=>{text(v.file,470,678,47,'white','center',650,532)})
      alpha(glide(t,.18,.18)*(1-glide(t,1.64,.26)),()=>{
        c.translate(sx+34,sy+66)
        c.beginPath();c.moveTo(0,0);c.lineTo(14,76);c.lineTo(29,53);c.lineTo(51,83);c.lineTo(68,70);c.lineTo(46,41);c.lineTo(75,35);c.closePath()
        c.lineWidth=5;c.strokeStyle='white';c.lineJoin='round';c.stroke();c.fillStyle=ink;c.fill()
      })
      alpha(submit,()=>{
        const yy=y+height+21
        rect(x,yy,w,118+192*show,'#121522f5',42,'#ffffff35')
        alpha(1-show,()=>{
          for(let i=0;i<3;i++)dot(x+68+i*28,yy+59+8*Math.sin(10*t-i),9,color)
          text('正在整理',x+170,yy+59,38,paper,'left')
        })
        alpha(show,()=>{
          c.save();c.beginPath();c.rect(x,yy,w,118+192*show);c.clip()
          text('待办事项',x+62,yy+80,35,'#c4ccde','left')
          text('交付日期',x+870,yy+80,35,'#c4ccde','left')
          line(x+62,yy+132,x+w-62,yy+132,'#ffffff35',2)
          text(v.task,x+62,yy+210,61,paper,'left',650,746)
          alpha(glide(t,6.61,.3),()=>text(v.value,x+870,yy+210,58,color,'left',650,368))
          c.restore()
        })
      })
    })
  },
  ep_proof(c,t,v,a){
    a.bg()
    const {alpha,rect,text,line,glide}=a,enter=a.easeOut(t,0,.57),exit=glide(t,4.25,.35)
    alpha(enter*(1-exit),()=>{
      c.translate(960,512+280*(1-enter)+exit*95);c.rotate(-.024-.08*(1-enter))
      c.shadowColor='#13192f50';c.shadowBlur=38;c.shadowOffsetY=28
      rect(-654,-241,1324,505,'#e1dcce',7);c.shadowColor='transparent'
      rect(-670,-256,1340,508,a.ramp(-700,-240,630,250,['#f4edde','#fffdf6','#eee7d7']),7)
      for(let j=0;j<3;j++)line(-585,3+102*j,585,3+102*j,'#3122001c',2)
      text(v.ref,-582,-173,37,'#4d4840','left',650,910)
      text(v.sourceType,580,-173,35,'#655e56','right')
      line(-585,-109,585,-109,'#473d2e',3)
      const q=String(v.quote),at=v.focus?q.indexOf(v.focus):-1
      c.font='650 94px NotoShelf,Oppo,sans-serif'
      const width=str=>c.measureText(str).width,k=Math.min(1,1136/Math.max(width(q),1))
      c.save();c.translate(-579,46);c.scale(k,k)
      if(at>=0){
        const x=width(q.slice(0,at)),w=width(q.slice(0,at+v.focus.length))-x
        c.save();c.translate(x-7,12);c.transform(1,-.017,-.19,1,0,0)
        rect(0,-45,(w+16)*glide(t,1.02,.53),93,a.hexRgba(v.accent,.5),4);c.restore()
      }
      text(q,0,0,94,'#24211e','left',650,3000);c.restore()
      alpha(glide(t,2.03,.36),()=>{
        c.translate(0,30*(1-glide(t,2.03,.36)))
        text('我的判断',-580,175,32,'#6f665b','left')
        line(-400,153,-400,197,'#bbb4a9',2)
        text(v.note,-358,174,48,'#24211e','left',650,920)
      })
    })
  },
  ep_parts(c,t,v,a){
    a.bg()
    const {text,rect,alpha,glide,line}=a
    const [fixed,old,now]=[v.fixed,v.old,v.now].map(x=>/^\d+(\.\d{1,2})?$/.test(String(x).trim())?Math.round(Number(x)*100):NaN)
    const fmt=x=>String(x/100),max=fixed+Math.max(old,now),color=v.accent
    alpha(a.easeOut(t,0,.34)*(1-glide(t,5.3,.3)),()=>{
      c.translate(0,42*(1-a.easeOut(t,0,.47)))
      rect(243,200,1434,640,'#151823f7',36,'#ffffff3b')
      if(!Number.isFinite(max)||max<=0){text('请填入非负用时，合计需大于零',960,515,51);return}
      const scale=x=>x/max*870
      text('用时对照   /   '+v.unit,325,287,48,'#faf8f5','left')
      text(v.sourceType,1590,284,32,'#babecf','right')
      const x=490
      for(const [i,n] of [old,now].entries()){
        const y=397+i*134,p=glide(t,.41+i*1.02,.78)
        text(i?'现在':'原来',325,y+34,42,'#fff','left')
        rect(x,y,870,70,'#ffffff0e',4)
        if(fixed)rect(x,y,scale(fixed)*p,70,'#abb5d2',3)
        if(n)rect(x+scale(fixed)*p,y,scale(n)*p,70,color,3)
        alpha(p,()=>text(fmt(fixed+n),1591,y+34,69,'white','right',650,193))
      }
      const diff=now-old,edge=x+scale(fixed+Math.min(old,now))
      alpha(glide(t,2.54,.43),()=>{
        if(diff){line(edge,375,edge,618,'#fff',3,[8,9]);line(edge,500,1360,500,'#fff',3)}
        text(diff===0?'用时相同':(diff<0?'少用 ':'多用 ')+fmt(Math.abs(diff))+' '+v.unit,1591,718,53,'#fff','right',650,395)
      })
      rect(325,664,25,25,'#abb5d2',3);text(v.fixedName+'   '+fmt(fixed),378,675,36,'#cbd3ea','left',650,734)
      rect(325,738,25,25,color,3)
      text(v.step,378,749,36,'#fff','left',650,320)
      alpha(glide(t,3.21,.48),()=>text(fmt(old)+'   →   '+fmt(now),710,748,45,color,'left',650,406))
    })
  },
  ep_sign(c,t,v,a){
    a.bg()
    const {alpha,rect,dot,text,glide}=a,light=v.style==='浅色',ink=light?'#191920':'#fffdf9'
    const benefit=v.benefit?v.action+v.benefit:'',w=benefit?1180:790
    alpha(1-glide(t,3.68,.32),()=>{
      c.translate(v.placement==='左侧'?188:960-w/2,v.placement==='左侧'?595:405)
      const u=a.easeOut(t,0,.44)
      alpha(u,()=>rect(0,0,222+(w-222)*glide(t,.19,.48),256,light?'#fffdf9f5':'#13141bea',40,'#ffffff35'))
      for(let i=0;i<3;i++)rect(54,74+44*i,(i===1?78:113)*a.easeOut(t,.08+i*.06,.36),18,ink,9)
      dot(156,73+54*a.spring(t,.42,366,21),12*glide(t,.33,.2),v.accent)
      const p=glide(t,.39,.46)
      alpha(p,()=>{
        c.beginPath();c.rect(213,0,(w-234)*p,256);c.clip()
        text('Eric 的 AI 进化论',232,benefit?87:126,60,ink,'left',650,w-282)
        const k=glide(t,.83,.46)
        alpha(k,()=>text(benefit,232,171+23*(1-k),49,light?'#42434a':'#e9ebf3','left',650,w-288))
      })
    })
  }
})
Object.assign(VIBE_SCENES,{ep_spot(c,t,v,a){
  a.bg()
  const {text,rect,line,dot,alpha,glide,clamp}=a
  if(a.previewArt&&!a.exportTransparent&&a.isTransparent()&&!a.plates?.[0]){
    rect(320,258,1280,564,'#fffefa',38)
    text('导出待办',454,393,65,'#1e1f23','left')
    text('操作示意',1461,393,35,'#616675','right')
    line(452,479,1461,479,'#ddd',3)
    text('周会记录.csv',454,635,44,'#272b33','left')
    rect(1124,591,292,92,'#262735',22)
    text('保存文件',1270,636,42)
  }
  const w=clamp(Number(v.width)||328,40,1920),h=clamp(Number(v.height)||124,40,1080)
  const x=clamp(parseFloat(v.x)||0,w/2,1920-w/2),y=clamp(parseFloat(v.y)||0,h/2,1080-h/2)
  const p=glide(t,.46,.65),f=glide(t,.06,1.07),out=1-glide(t,2.63,.52)
  alpha(out,()=>{
    c.beginPath();c.rect(0,0,1920,1080)
    const dw=w+(1-p)*470,dh=h+(1-p)*290
    c.roundRect(x-dw/2,y-dh/2,dw,dh,27)
    c.fillStyle='rgba(5,8,24,'+.68*p+')';c.fill('evenodd')
    if(v.cursor==='只聚光')return
    const xx=x+w*.31,yy=y+h*.17
    c.translate(a.mix(x<960?1650:280,xx,f),a.mix(810,yy,f)-192*Math.sin(Math.PI*f))
    const pulse=clamp((t-1.34)/.44)
    alpha(1-pulse,()=>dot(0,0,86*a.easeOut(pulse,0,1),'',v.accent,6))
    alpha(glide(t,0,.26),()=>{
      const s=1-.21*Math.sin(Math.PI*clamp((t-1.23)/.24));c.scale(s,s)
      c.beginPath();c.moveTo(0,0);c.lineTo(14,69);c.lineTo(30,49);c.lineTo(49,76);c.lineTo(63,65);c.lineTo(42,39);c.lineTo(66,31);c.closePath()
      c.lineJoin='round';c.lineWidth=5;c.strokeStyle='#fff';c.stroke();c.fillStyle='#171821';c.fill()
    })
  })
}})
;

// ==================== A 暖砂柔光流动刊头底板（与 B 石墨压纹对称） ====================
function drawWarmSandBoard(ctx, width, height, elapsed) {
  const portrait = height > width, w = portrait ? 1080 : 1920, h = portrait ? 1440 : 1080;
  const t = Number.isFinite(elapsed) ? elapsed : 0, key = portrait ? 'portrait' : 'wide';
  const family = '"OPPO Sans","PingFang SC",sans-serif';
  const bank = (drawWarmSandBoard.cache ??= {});
  if (!bank[key]) {
    const layer = (a, b) => { const cv = document.createElement('canvas'); cv.width = a; cv.height = b; return cv; };
    const stock = layer(w, h), b = stock.getContext('2d');
    const g = b.createRadialGradient(w * 0.46, h * 0.18, 10, w * 0.5, h * 0.45, Math.max(w, h) * 0.78);
    g.addColorStop(0, '#FDFBF6');
    g.addColorStop(0.58, '#F6F1E6');
    g.addColorStop(1, '#EBE3D3');
    b.fillStyle = g; b.fillRect(0, 0, w, h);
    b.fillStyle = 'rgba(63, 109, 144, 0.055)';
    for (let i = 12; i < w; i += 54) b.fillRect(i, 0, 1.2, h);
    for (let j = 12; j < h; j += 54) b.fillRect(0, j, w, 1.2);
    let seed = 5903;
    for (let j = 0; j < 42000; j++) {
      seed = (seed * 16807) % 2147483647;
      b.fillStyle = j % 2 ? 'rgba(98, 68, 33, 0.032)' : 'rgba(32, 43, 54, 0.022)';
      b.fillRect(seed % w, Math.floor(seed / w) % h, 1.6, 1.2);
    }
    const strips = [0, 1].map((outline) => {
      const sheet = layer(3800, 204), s = sheet.getContext('2d');
      s.font = (outline ? 'italic 900 112px ' : '900 118px ') + family;
      s.textBaseline = 'middle'; s.lineWidth = 2.6;
      s.fillStyle = 'rgba(32, 43, 54, 0.75)';
      s.strokeStyle = 'rgba(182, 64, 22, 0.72)';
      s.filter = 'blur(2.6px)';
      const text = outline ? 'ORIGINAL · STUDIO' : 'Eric的AI进化论';
      const pitch = Math.ceil(s.measureText(text).width) + 180;
      for (let j = 0; j * pitch < sheet.width; j++) {
        s[outline ? 'strokeText' : 'fillText'](text, 26 + j * pitch, 96);
      }
      return { sheet, pitch };
    });
    bank[key] = { stock, strips };
  }
  const { stock, strips } = bank[key];
  ctx.save();
  ctx.scale(width / w, height / h);
  ctx.drawImage(stock, 0, 0);
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate(-11 * Math.PI / 180);
  ctx.globalAlpha = 0.055;
  if (portrait) ctx.scale(0.8, 0.8);
  for (let j = -7; j <= 7; j++) {
    const parity = Math.abs(j) % 2, { sheet, pitch } = strips[parity];
    const offset = ((t * 24 * (parity ? 1 : -1)) % pitch + pitch) % pitch;
    ctx.drawImage(sheet, -1180 - pitch + offset, j * 216 - 100);
  }
  ctx.restore();
  ctx.restore();
}

// ==================== Orbit Creator Studio 主控制器 ====================
(function initOrbitCreatorStudio() {
  const root = document.getElementById('creator-studio-root');
  const payloadEl = document.getElementById('creator-page-payload');
  if (!root || !payloadEl) return;

  let payload;
  try {
    payload = JSON.parse(payloadEl.textContent || '{}');
  } catch (err) {
    console.error('[Orbit Creator] payload parse error:', err);
    return;
  }

  const hub = payload.hub || {};
  const brand = payload.brand || {};
  const expr = payload.expression || {};

  if (brand.boardLogoDataUri) {
    window.__ERIC_BOARD_LOGO_URI__ = brand.boardLogoDataUri;
  }
  const boardLogo = new Image();
  if (brand.boardLogoDataUri) {
    boardLogo.src = brand.boardLogoDataUri;
  }

  const $ = (id) => document.getElementById(id);
  const escHtml = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  const fmtNum = (n) => (Number.isFinite(Number(n)) ? Number(n).toLocaleString('zh-CN') : '–');
  const fmtSec = (sec) => {
    const s = Math.round(Number(sec) || 0);
    if (s <= 0) return '–';
    const m = Math.floor(s / 60), r = s % 60;
    return m > 0 ? `${m}分${String(r).padStart(2, '0')}秒` : `${r}秒`;
  };

  function notify(msg) {
    let toast = document.getElementById('orbit-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'orbit-toast';
      toast.className = 'orbit-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.hidden = false;
    toast.style.animation = 'none';
    void toast.offsetWidth;
    toast.style.animation = '';
    clearTimeout(notify._t);
    notify._t = setTimeout(() => { toast.hidden = true; }, 2300);
  }

  async function copyText(text, okMsg = '已复制到剪贴板') {
    try {
      await navigator.clipboard.writeText(text);
      notify(okMsg);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      notify(okMsg);
    }
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 12000);
  }

  function downloadCanvasPng(canvas, filename) {
    canvas.toBlob((blob) => {
      if (!blob) return;
      downloadBlob(blob, filename.endsWith('.png') ? filename : filename + '.png');
      notify('已导出高清 PNG：' + filename);
    }, 'image/png');
  }

  // -------------------- 0. 顶部四大工作台吸顶导航联动 --------------------
  const wsLinks = Array.from(root.querySelectorAll('[data-cs-nav]'));
  if (wsLinks.length && 'IntersectionObserver' in window) {
    const secMap = new Map();
    wsLinks.forEach((a) => {
      const id = a.getAttribute('data-cs-nav');
      const sec = document.getElementById(id);
      if (sec) secMap.set(sec, a);
    });
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting);
        if (!vis.length) return;
        const targetLink = secMap.get(vis[0].target);
        if (!targetLink) return;
        wsLinks.forEach((l) => l.classList.toggle('is-active', l === targetLink));
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0.02 }
    );
    secMap.forEach((_, sec) => io.observe(sec));
  }

  // ==================== 1. 麦田数据管理系统 (#maitian-hub) ====================
  const mtSection = $('maitian-hub');
  if (mtSection) {
    const mtTabs = Array.from(mtSection.querySelectorAll('[data-mt-tab]'));
    const mtPanels = Array.from(mtSection.querySelectorAll('[data-mt-panel]'));

    function switchMtTab(tabId) {
      mtTabs.forEach((btn) => {
        const on = btn.getAttribute('data-mt-tab') === tabId;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-selected', String(on));
      });
      mtPanels.forEach((p) => {
        p.hidden = p.getAttribute('data-mt-panel') !== tabId;
      });
    }

    mtTabs.forEach((btn) => {
      btn.addEventListener('click', () => switchMtTab(btn.getAttribute('data-mt-tab')));
    });

    // 1.1 制作管线（系列筛选 + 看板/台账切换）
    let pipeSeries = 'all';
    let pipeView = 'kanban';
    const pipeSeriesBtns = Array.from(mtSection.querySelectorAll('[data-pipe-series]'));
    const pipeViewBtns = Array.from(mtSection.querySelectorAll('[data-pipe-view]'));
    const pipeKanban = $('mt-pipe-kanban');
    const pipeTable = $('mt-pipe-table');

    function syncPipelineUI() {
      pipeSeriesBtns.forEach((b) => b.classList.toggle('is-on', b.getAttribute('data-pipe-series') === pipeSeries));
      pipeViewBtns.forEach((b) => b.classList.toggle('is-on', b.getAttribute('data-pipe-view') === pipeView));
      if (pipeKanban) pipeKanban.hidden = pipeView !== 'kanban';
      if (pipeTable) pipeTable.hidden = pipeView !== 'table';

      mtSection.querySelectorAll('[data-pipe-card]').forEach((card) => {
        const s = card.getAttribute('data-series') || '';
        card.hidden = pipeSeries !== 'all' && s !== pipeSeries;
      });
      mtSection.querySelectorAll('[data-pipe-col]').forEach((col) => {
        const visibleCards = col.querySelectorAll('[data-pipe-card]:not([hidden])').length;
        const cntEl = col.querySelector('[data-pipe-col-count]');
        if (cntEl) cntEl.textContent = String(visibleCards);
        const emptyEl = col.querySelector('.mt-kcol-empty');
        if (emptyEl) emptyEl.hidden = visibleCards > 0;
      });
      mtSection.querySelectorAll('[data-pipe-row]').forEach((row) => {
        const s = row.getAttribute('data-series') || '';
        row.hidden = pipeSeries !== 'all' && s !== pipeSeries;
      });
    }

    pipeSeriesBtns.forEach((b) => {
      b.addEventListener('click', () => {
        pipeSeries = b.getAttribute('data-pipe-series') || 'all';
        syncPipelineUI();
      });
    });
    pipeViewBtns.forEach((b) => {
      b.addEventListener('click', () => {
        pipeView = b.getAttribute('data-pipe-view') || 'kanban';
        syncPipelineUI();
      });
    });

    // 1.2 发布日历与 5 平台对账矩阵
    const calMonths = hub.calendar?.months || [];
    const calEntries = hub.calendar?.entries || [];
    let calMonthIdx = 0;
    let selectedCalDay = calEntries[0]?.day || '';

    const calSubBtns = Array.from(mtSection.querySelectorAll('[data-cal-sub]'));
    const calMonthWrap = $('mt-cal-month-wrap');
    const calMatrixWrap = $('mt-cal-matrix-wrap');
    calSubBtns.forEach((b) => {
      b.addEventListener('click', () => {
        const sub = b.getAttribute('data-cal-sub');
        calSubBtns.forEach((x) => x.classList.toggle('is-on', x === b));
        if (calMonthWrap) calMonthWrap.hidden = sub !== 'month';
        if (calMatrixWrap) calMatrixWrap.hidden = sub !== 'matrix';
      });
    });

    const calGrid = $('mt-cal-grid');
    const calLabel = $('mt-cal-label');
    const calDetail = $('mt-cal-day-detail');
    const calPrev = $('mt-cal-prev');
    const calNext = $('mt-cal-next');

    function renderCalDayDetail(day) {
      if (!calDetail) return;
      const items = calEntries.filter((e) => e.day === day);
      if (!items.length) {
        calDetail.innerHTML = `<div class="mt-cal-detail-empty"><strong>${escHtml(day || '未选择日期')}</strong><p>当日无公开发布记录。点击左侧带标记的日期查看五平台发布链接与播放明细。</p></div>`;
        return;
      }
      const totalViews = items.reduce((s, x) => s + (x.views || 0), 0);
      calDetail.innerHTML = `
        <div class="mt-cal-detail-head">
          <div>
            <span class="cs-kicker">当日发布明细</span>
            <h4>${escHtml(day)}</h4>
          </div>
          <span class="mt-pill-stat">${items.length} 项 · ${fmtNum(totalViews)} 播放</span>
        </div>
        <div class="mt-cal-detail-list">
          ${items
            .map(
              (it) => `
            <article class="mt-cal-detail-card">
              <div class="mt-cdc-top">
                <span class="mt-ep-badge ${it.kind === 'episode' ? 'is-ep' : ''}">${escHtml(it.code || (it.kind === 'episode' ? '跨平台工程' : '单发'))}</span>
                <strong>${escHtml(it.fullName || it.title)}</strong>
              </div>
              <div class="mt-cdc-links">
                ${(it.platforms || [])
                  .map(
                    (p) =>
                      `<a href="${escHtml(p.url)}" target="_blank" rel="noopener" class="mt-plat-chip is-${escHtml(p.platform)}">
                        <span>${escHtml(p.name)}</span>
                        <b>${p.views > 0 ? fmtNum(p.views) : '已发'} ↗</b>
                      </a>`
                  )
                  .join('')}
              </div>
            </article>`
            )
            .join('')}
        </div>`;
    }

    function renderCalendarMonth() {
      if (!calGrid || !calMonths.length) return;
      const ym = calMonths[calMonthIdx];
      const [yStr, mStr] = ym.split('-');
      const year = Number(yStr), month = Number(mStr) - 1;
      if (calLabel) calLabel.textContent = `${year} 年 ${month + 1} 月`;
      if (calPrev) calPrev.disabled = calMonthIdx >= calMonths.length - 1;
      if (calNext) calNext.disabled = calMonthIdx <= 0;

      const byDay = new Map();
      calEntries.forEach((e) => {
        if (e.day.startsWith(ym)) {
          if (!byDay.has(e.day)) byDay.set(e.day, []);
          byDay.get(e.day).push(e);
        }
      });

      if (!selectedCalDay.startsWith(ym)) {
        const daysInMonth = Array.from(byDay.keys()).sort().reverse();
        selectedCalDay = daysInMonth[0] || `${ym}-01`;
      }

      const firstDay = new Date(year, month, 1);
      const startOffset = (firstDay.getDay() + 6) % 7; // 周一为首列
      const daysCount = new Date(year, month + 1, 0).getDate();
      const cells = [];

      for (let i = 0; i < startOffset; i++) {
        cells.push('<div class="mt-cal-cell is-pad" aria-hidden="true"></div>');
      }
      for (let d = 1; d <= daysCount; d++) {
        const key = `${ym}-${String(d).padStart(2, '0')}`;
        const list = byDay.get(key) || [];
        const isSel = key === selectedCalDay;
        const hasEp = list.some((x) => x.kind === 'episode');
        cells.push(`
          <button type="button" class="mt-cal-cell${list.length ? ' has-items' : ''}${hasEp ? ' has-ep' : ''}${isSel ? ' is-selected' : ''}" data-cal-day="${key}">
            <div class="mt-cal-num">
              <span>${d}</span>
              ${list.length ? `<b>${list.length}</b>` : ''}
            </div>
            <div class="mt-cal-chips">
              ${list
                .slice(0, 2)
                .map(
                  (item) =>
                    `<span class="mt-cal-chip ${item.kind === 'episode' ? 'is-ep' : ''}">${escHtml(item.title)}</span>`
                )
                .join('')}
              ${list.length > 2 ? `<small>+${list.length - 2} 项</small>` : ''}
            </div>
          </button>`);
      }

      calGrid.innerHTML = cells.join('');
      calGrid.querySelectorAll('[data-cal-day]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedCalDay = btn.getAttribute('data-cal-day') || '';
          calGrid.querySelectorAll('[data-cal-day]').forEach((x) => x.classList.toggle('is-selected', x === btn));
          renderCalDayDetail(selectedCalDay);
        });
      });
      renderCalDayDetail(selectedCalDay);
    }

    if (calPrev) {
      calPrev.addEventListener('click', () => {
        if (calMonthIdx < calMonths.length - 1) {
          calMonthIdx++;
          renderCalendarMonth();
        }
      });
    }
    if (calNext) {
      calNext.addEventListener('click', () => {
        if (calMonthIdx > 0) {
          calMonthIdx--;
          renderCalendarMonth();
        }
      });
    }
    renderCalendarMonth();

    // 1.3 全量 167 条公开作品明细探索器
    const allWorks = hub.works || [];
    const platNameMap = Object.fromEntries((hub.platforms || []).map((p) => [p.id, p.name]));
    let wkPlat = 'all';
    let wkSeries = 'all';
    let wkSort = 'views';
    let wkQuery = '';
    let wkPage = 0;
    const WK_PAGE_SIZE = 25;

    const wkPlatBtns = Array.from(mtSection.querySelectorAll('[data-wk-plat]'));
    const wkSeriesSel = $('mt-wk-series');
    const wkSortSel = $('mt-wk-sort');
    const wkQueryInput = $('mt-wk-query');
    const wkTbody = $('mt-wk-tbody');
    const wkCount = $('mt-wk-count');
    const wkPageInfo = $('mt-wk-page');
    const wkPrev = $('mt-wk-prev');
    const wkNext = $('mt-wk-next');

    function renderWorksTable() {
      if (!wkTbody) return;
      const q = wkQuery.trim().toLowerCase();
      const filtered = allWorks.filter((w) => {
        if (wkPlat !== 'all' && w.platform !== wkPlat) return false;
        if (wkSeries !== 'all' && w.series !== wkSeries) return false;
        if (q && !String(w.title || '').toLowerCase().includes(q)) return false;
        return true;
      });

      filtered.sort((a, b) => {
        if (wkSort === 'date') return String(b.date || '').localeCompare(String(a.date || '')) || (b.views || 0) - (a.views || 0);
        if (wkSort === 'favorites') return (b.favorites || 0) - (a.favorites || 0) || (b.views || 0) - (a.views || 0);
        if (wkSort === 'likes') return (b.likes || 0) - (a.likes || 0) || (b.views || 0) - (a.views || 0);
        if (wkSort === 'impressions') return (b.extra?.impressions ?? -1) - (a.extra?.impressions ?? -1);
        if (wkSort === 'ctr') return (b.extra?.ctr ?? -1) - (a.extra?.ctr ?? -1);
        if (wkSort === 'newFollowers') return (b.extra?.newFollowers ?? -1) - (a.extra?.newFollowers ?? -1);
        return (b.views || 0) - (a.views || 0);
      });

      const pageCount = Math.max(1, Math.ceil(filtered.length / WK_PAGE_SIZE));
      wkPage = Math.max(0, Math.min(wkPage, pageCount - 1));
      const slice = filtered.slice(wkPage * WK_PAGE_SIZE, (wkPage + 1) * WK_PAGE_SIZE);

      if (wkCount) wkCount.textContent = `共 ${filtered.length} 条匹配作品`;
      if (wkPageInfo) wkPageInfo.textContent = `第 ${wkPage + 1} / ${pageCount} 页`;
      if (wkPrev) wkPrev.disabled = wkPage <= 0;
      if (wkNext) wkNext.disabled = wkPage >= pageCount - 1;

      if (!slice.length) {
        wkTbody.innerHTML = `<tr><td colspan="7" class="mt-empty-td">当前筛选条件下没有匹配作品。</td></tr>`;
        return;
      }

      wkTbody.innerHTML = slice
        .map((w) => {
          const ex = w.extra || {};
          const badges = [];
          if (ex.impressions) badges.push(`曝光 ${fmtNum(ex.impressions)}`);
          if (ex.ctr != null) badges.push(`CTR ${ex.ctr}%`);
          if (ex.avgWatchSec) badges.push(`均看 ${fmtSec(ex.avgWatchSec)}`);
          if (ex.newFollowers) badges.push(`+${ex.newFollowers} 粉`);
          return `
            <tr>
              <td><span class="mt-plat-badge is-${escHtml(w.platform)}">${escHtml(platNameMap[w.platform] || w.platform)}</span></td>
              <td><span class="mt-series-pill">${escHtml(w.series || '独立单篇')}</span></td>
              <td class="mt-title-td">
                <a href="${escHtml(w.url)}" target="_blank" rel="noopener">${escHtml(w.title)} ↗</a>
                ${badges.length ? `<div class="mt-extra-row">${badges.map((b) => `<span>${escHtml(b)}</span>`).join('')}</div>` : ''}
              </td>
              <td class="is-num"><b>${fmtNum(w.views)}</b></td>
              <td class="is-num">${fmtNum(w.likes)}</td>
              <td class="is-num">${fmtNum(w.favorites)}</td>
              <td class="is-date">${escHtml(w.date || '–')}</td>
            </tr>`;
        })
        .join('');
    }

    wkPlatBtns.forEach((b) => {
      b.addEventListener('click', () => {
        wkPlat = b.getAttribute('data-wk-plat') || 'all';
        wkPlatBtns.forEach((x) => x.classList.toggle('is-on', x === b));
        wkPage = 0;
        renderWorksTable();
      });
    });
    if (wkSeriesSel) {
      wkSeriesSel.addEventListener('change', () => {
        wkSeries = wkSeriesSel.value;
        wkPage = 0;
        renderWorksTable();
      });
    }
    if (wkSortSel) {
      wkSortSel.addEventListener('change', () => {
        wkSort = wkSortSel.value;
        wkPage = 0;
        renderWorksTable();
      });
    }
    if (wkQueryInput) {
      wkQueryInput.addEventListener('input', () => {
        wkQuery = wkQueryInput.value;
        wkPage = 0;
        renderWorksTable();
      });
    }
    if (wkPrev) wkPrev.addEventListener('click', () => { if (wkPage > 0) { wkPage--; renderWorksTable(); } });
    if (wkNext) wkNext.addEventListener('click', () => { wkPage++; renderWorksTable(); });

    // 从五平台卡片或合集复盘行一键穿透到作品明细
    mtSection.querySelectorAll('[data-mt-jump-plat]').forEach((el) => {
      el.addEventListener('click', () => {
        const pid = el.getAttribute('data-mt-jump-plat') || 'all';
        wkPlat = pid;
        wkSeries = 'all';
        if (wkSeriesSel) wkSeriesSel.value = 'all';
        wkPlatBtns.forEach((b) => b.classList.toggle('is-on', b.getAttribute('data-wk-plat') === pid));
        wkPage = 0;
        switchMtTab('works');
        renderWorksTable();
      });
    });
    mtSection.querySelectorAll('[data-mt-jump-series]').forEach((el) => {
      el.addEventListener('click', () => {
        const sName = el.getAttribute('data-mt-jump-series') || 'all';
        wkSeries = sName;
        wkPlat = 'all';
        if (wkSeriesSel) wkSeriesSel.value = sName;
        wkPlatBtns.forEach((b) => b.classList.toggle('is-on', b.getAttribute('data-wk-plat') === 'all'));
        wkPage = 0;
        switchMtTab('works');
        renderWorksTable();
      });
    });

    renderWorksTable();
  }

  // ==================== 2. 个人品牌视觉资产库 (#brand-assets) ====================
  const brandSection = $('brand-assets');
  if (brandSection) {
    let activeWmPal = 'ink';
    const wmMap = brand.wordmarks || {};
    const mkMap = brand.marks || {};

    // 2.1 16 枚官方字标四色系实时切换与复制/下载
    const palBtns = Array.from(brandSection.querySelectorAll('[data-wm-palette]'));
    palBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const pal = btn.getAttribute('data-wm-palette') || 'ink';
        const bg = btn.getAttribute('data-wm-bg') || '#FAF8F3';
        const surface = btn.getAttribute('data-wm-surface') || 'light';
        activeWmPal = pal;
        palBtns.forEach((b) => b.classList.toggle('is-on', b === btn));
        brandSection.querySelectorAll('[data-wm-card]').forEach((card) => {
          const id = card.getAttribute('data-wm-card');
          const v = wmMap[id]?.[pal];
          if (!v) return;
          const stage = card.querySelector('.cs-wm-stage');
          if (stage) {
            stage.innerHTML = v.inlineSvg;
            stage.style.background = bg;
            stage.classList.toggle('is-dark', surface === 'dark');
          }
        });
      });
    });

    brandSection.querySelectorAll('[data-wm-copy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-wm-copy');
        const v = wmMap[id]?.[activeWmPal];
        if (v?.rawSvg) copyText(v.rawSvg, `已复制 ${v.filename} 纯矢量源码`);
      });
    });
    brandSection.querySelectorAll('[data-wm-download]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-wm-download');
        const v = wmMap[id]?.[activeWmPal];
        if (!v?.rawSvg) return;
        downloadBlob(new Blob([v.rawSvg], { type: 'image/svg+xml;charset=utf-8' }), v.filename);
        notify('已下载 ' + v.filename);
      });
    });

    // 2.2 13 枚手绘毛边标注 SVG 复制/下载
    brandSection.querySelectorAll('[data-mark-copy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-mark-copy');
        const m = mkMap[id];
        if (m?.rawSvg) copyText(m.rawSvg, `已复制手绘标注 ${m.filename}`);
      });
    });
    brandSection.querySelectorAll('[data-mark-download]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-mark-download');
        const m = mkMap[id];
        if (!m?.rawSvg) return;
        downloadBlob(new Blob([m.rawSvg], { type: 'image/svg+xml;charset=utf-8' }), m.filename);
        notify('已下载 ' + m.filename);
      });
    });

    // 2.3 实时流动刊头水印底板预览台 (B 石墨压纹 / A 暖砂柔光)
    const boardCanvas = $('cs-board-canvas');
    if (boardCanvas) {
      let boardTone = 'graphite';
      let boardRatio = '16:9';
      let boardPlaying = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let boardVisible = false;
      let boardRaf = 0;
      let boardClock = 0;
      let boardLast = 0;

      const boardToggle = $('cs-board-toggle');
      const boardExport = $('cs-board-export');

      function paintBoardFrame() {
        const ctx = boardCanvas.getContext('2d');
        if (boardTone === 'sand') {
          drawWarmSandBoard(ctx, boardCanvas.width, boardCanvas.height, boardClock);
        } else {
          drawStudioBoard(ctx, boardCanvas.width, boardCanvas.height, boardClock);
        }
      }

      function tickBoard(now) {
        boardRaf = 0;
        if (!boardPlaying || !boardVisible || document.hidden) return;
        const dt = boardLast ? Math.min(0.05, (now - boardLast) / 1000) : 0.016;
        boardLast = now;
        boardClock += dt;
        paintBoardFrame();
        boardRaf = requestAnimationFrame(tickBoard);
      }

      function ensureBoardLoop() {
        if (boardPlaying && boardVisible && !document.hidden && !boardRaf) {
          boardLast = 0;
          boardRaf = requestAnimationFrame(tickBoard);
        }
      }

      function syncBoardRatio() {
        if (boardRatio === '3:4') {
          boardCanvas.width = 720;
          boardCanvas.height = 960;
          boardCanvas.parentElement?.classList.add('is-portrait');
        } else {
          boardCanvas.width = 960;
          boardCanvas.height = 540;
          boardCanvas.parentElement?.classList.remove('is-portrait');
        }
        paintBoardFrame();
      }

      brandSection.querySelectorAll('[data-board-tone]').forEach((b) => {
        b.addEventListener('click', () => {
          boardTone = b.getAttribute('data-board-tone') || 'graphite';
          brandSection.querySelectorAll('[data-board-tone]').forEach((x) => x.classList.toggle('is-on', x === b));
          paintBoardFrame();
        });
      });
      brandSection.querySelectorAll('[data-board-ratio]').forEach((b) => {
        b.addEventListener('click', () => {
          boardRatio = b.getAttribute('data-board-ratio') || '16:9';
          brandSection.querySelectorAll('[data-board-ratio]').forEach((x) => x.classList.toggle('is-on', x === b));
          syncBoardRatio();
        });
      });
      if (boardToggle) {
        boardToggle.textContent = boardPlaying ? '暂停流动' : '播放流动';
        boardToggle.addEventListener('click', () => {
          boardPlaying = !boardPlaying;
          boardToggle.textContent = boardPlaying ? '暂停流动' : '播放流动';
          if (boardPlaying) ensureBoardLoop();
        });
      }
      if (boardExport) {
        boardExport.addEventListener('click', () => {
          const out = document.createElement('canvas');
          out.width = boardRatio === '3:4' ? 1080 : 1920;
          out.height = boardRatio === '3:4' ? 1440 : 1080;
          const g = out.getContext('2d');
          if (boardTone === 'sand') drawWarmSandBoard(g, out.width, out.height, boardClock);
          else drawStudioBoard(g, out.width, out.height, boardClock);
          downloadCanvasPng(out, `Eric流动底板_${boardTone === 'sand' ? 'A暖砂柔光' : 'B石墨压纹'}_${out.width}x${out.height}.png`);
        });
      }

      if ('IntersectionObserver' in window) {
        new IntersectionObserver(
          (entries) => {
            boardVisible = entries.some((e) => e.isIntersecting);
            if (boardVisible) ensureBoardLoop();
          },
          { threshold: 0.05 }
        ).observe(boardCanvas);
      } else {
        boardVisible = true;
      }
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) ensureBoardLoop();
      });
      syncBoardRatio();
    }

    // 2.4 透明合集角标实时生成器 (EricCollectionBadge)
    const badgePreview = $('cs-badge-preview-canvas');
    if (badgePreview && window.EricCollectionBadge) {
      const fullBadgeCanvas = document.createElement('canvas');
      const seriesIn = $('cs-badge-series');
      const numIn = $('cs-badge-num');
      const unitSel = $('cs-badge-unit');
      const fmtSel = $('cs-badge-format');
      const lightChk = $('cs-badge-light');
      const safeChk = $('cs-badge-safe');
      const surfaceBox = $('cs-badge-surface');
      const hintEl = $('cs-badge-hint');
      const dlBtn = $('cs-badge-download');

      function updateBadgePreview() {
        if (!seriesIn || !numIn || !unitSel || !fmtSel) return;
        const portrait = fmtSel.value === '3:4';
        const light = Boolean(lightChk?.checked);
        const safe = Boolean(safeChk?.checked);
        try {
          const box = window.EricCollectionBadge.render(fullBadgeCanvas, {
            series: seriesIn.value,
            number: numIn.value,
            unit: unitSel.value,
            portrait,
            light,
            safe,
          });
          badgePreview.width = Math.ceil(box.width + 44);
          badgePreview.height = Math.ceil(box.height + 40);
          const g = badgePreview.getContext('2d');
          g.clearRect(0, 0, badgePreview.width, badgePreview.height);
          g.drawImage(fullBadgeCanvas, 22 - box.x, 20 - box.y);
          if (surfaceBox) surfaceBox.classList.toggle('is-light', light);
          if (hintEl) {
            hintEl.textContent = `预览为左上局部放大；点击导出可获得 ${fullBadgeCanvas.width} × ${fullBadgeCanvas.height} 原尺寸透明整层 PNG，直接叠入无角标封面底稿。`;
            hintEl.classList.remove('is-err');
          }
          if (dlBtn) dlBtn.disabled = false;
        } catch (err) {
          if (hintEl) {
            hintEl.textContent = err.message || '请填写有效的合集名与编号（如 01 或 2-1）';
            hintEl.classList.add('is-err');
          }
          if (dlBtn) dlBtn.disabled = true;
        }
      }

      [seriesIn, numIn, unitSel, fmtSel, lightChk, safeChk].forEach((el) => {
        if (el) el.addEventListener('input', updateBadgePreview);
        if (el) el.addEventListener('change', updateBadgePreview);
      });
      brandSection.querySelectorAll('[data-badge-preset]').forEach((b) => {
        b.addEventListener('click', () => {
          if (seriesIn) {
            seriesIn.value = b.getAttribute('data-badge-preset') || 'AI 产品经理实战';
            updateBadgePreview();
          }
        });
      });
      if (dlBtn) {
        dlBtn.addEventListener('click', () => {
          updateBadgePreview();
          if (dlBtn.disabled) return;
          const tag = `${seriesIn.value}_第${numIn.value}${unitSel.value}_${fmtSel.value.replace(':', 'x')}`;
          downloadCanvasPng(fullBadgeCanvas, `合集角标_${tag}.png`);
        });
      }
      updateBadgePreview();
    }
  }

  // ==================== 3. 产品板书与事件表达组件实验室 (#expression-lab) ====================
  const exprSection = $('expression-lab');
  if (exprSection && expr.boardLibrary && window.EricLesson) {
    const lib = expr.boardLibrary;
    const plans = expr.teachingPlans || {};
    const exprTabs = Array.from(exprSection.querySelectorAll('[data-expr-tab]'));
    const stageHost = $('cs-expr-stage');
    const teachHost = $('cs-expr-teaching');
    let stopCurrentExpr = () => {};
    let activeExprKey = '';

    const el = (tag, cls = '', text = '') => {
      const n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text) n.textContent = text;
      return n;
    };
    const btn = (label, fn, cls = '') => {
      const b = el('button', cls, label);
      b.type = 'button';
      b.onclick = fn;
      return b;
    };
    const setPressed = (node, val) => node.setAttribute('aria-pressed', String(Boolean(val)));

    function mountReasonPlayer(container, data) {
      const wrap = el('div', 'cs-ls-grid cs-ls-reason');
      const picCol = el('div', 'cs-ls-stage-col');
      const sideCol = el('aside', 'cs-ls-side');
      const board = el('canvas', 'cs-ls-canvas');
      const bar = el('div', 'cs-ls-bar');
      const times = el('span', 'cs-ls-clock');

      const clock = el('input');
      clock.type = 'range'; clock.min = '0'; clock.max = String(data.seconds); clock.step = '0.01';
      clock.setAttribute('aria-label', '推演时间轴');

      const minutes = el('input');
      minutes.type = 'range'; minutes.min = '0'; minutes.step = '1';
      minutes.setAttribute('aria-label', '最后一次人工复核用时');

      let sceneIndex = 0, time = data.seconds, frame = 0, shot = null;

      function pause() {
        cancelAnimationFrame(frame);
        frame = 0;
        playBtn.textContent = time >= data.seconds || time === 0 ? '播放推演' : '继续推演';
      }

      const scenesRow = el('div', 'cs-ls-switch');
      const stepsCol = el('div', 'cs-ls-steps');
      const caption = el('p', 'cs-ls-desc');
      const revHead = el('div', 'cs-ls-slider-head');
      const readout = el('strong', '', '');
      revHead.append(el('span', '', '拖动改变最后一次复核耗时'), readout);

      const checkBox = el('div', 'cs-ls-verdict');
      const checkTitle = el('strong', '', '交付总账');
      const outcome = el('p', '', '');
      checkBox.append(checkTitle, outcome);

      function getParam() {
        return {
          ...data,
          sceneIndex,
          review: Number(minutes.value),
          chartMax: data.scenes[sceneIndex].ai + Number(minutes.max),
        };
      }

      function paint(next) {
        time = Math.min(data.seconds, Math.max(0, next));
        shot.draw(time);
        clock.value = String(time);
        times.textContent = `${time.toFixed(1)} / ${data.seconds.toFixed(1)} s`;
        const stepIdx = shot.stops.findIndex((s) => s >= time);
        Array.from(stepsCol.children).forEach((b, i) => setPressed(b, i === stepIdx));

        const saved = shot.results[2].saved;
        const s = data.scenes[sceneIndex];
        const revealed = time >= shot.duration * 0.75;
        const answer = saved > 0 ? `省下 ${saved} 分钟` : saved < 0 ? `反而多花 ${-saved} 分钟` : '与手动刚好持平';
        const msg = revealed
          ? `AI 处理 ${s.ai} 分钟 + 人工复核 ${minutes.value} 分钟 = 总计 ${shot.results[2].total} 分钟（对比手动 ${s.manual} 分钟：${answer}）。`
          : `先想一步：手动 ${s.manual} 分钟、AI 处理 ${s.ai} 分钟，复核超过几分钟优势就归零？`;
        outcome.textContent = msg;
        checkTitle.textContent = revealed ? '实时算账结果' : '先想一步';
      }

      function jump(sec) {
        paint(sec);
        pause();
      }

      function toggle() {
        if (frame) return pause();
        if (time >= data.seconds) paint(0);
        playBtn.textContent = '暂停';
        const base = performance.now() - time * 1000;
        const tick = (now) => {
          if (!board.isConnected || document.hidden) return pause();
          paint((now - base) / 1000);
          if (time < data.seconds) frame = requestAnimationFrame(tick);
          else pause();
        };
        frame = requestAnimationFrame(tick);
      }

      const playBtn = btn('播放推演', toggle, 'cs-btn-primary');
      const dlBtn = btn(
        '导出 1080p 板书图',
        () => {
          const still = document.createElement('canvas');
          window.EricReason.create(still, getParam(), boardLogo).draw(data.seconds);
          downloadCanvasPng(still, `算清总时间_${data.scenes[sceneIndex].name}_复核${minutes.value}分钟.png`);
        },
        'cs-btn-ghost'
      );

      bar.append(playBtn, clock, times, dlBtn);
      picCol.append(board, bar);

      function rebuildShot() {
        shot = window.EricReason.create(board, getParam(), boardLogo);
        readout.textContent = `${minutes.value} 分钟`;
        minutes.dataset.chartMax = String(data.scenes[sceneIndex].ai + Number(minutes.max));
        minutes.dataset.sceneIndex = String(sceneIndex);
        jump(data.seconds);
      }

      function setupScene(idx) {
        sceneIndex = idx;
        const s = data.scenes[idx];
        Array.from(scenesRow.children).forEach((b, n) => setPressed(b, n === idx));
        minutes.max = String(s.manual + 2);
        minutes.value = String(s.review);
        caption.textContent = `基准条件固定：手动交付需 ${s.manual} 分钟，AI 生成初稿需 ${s.ai} 分钟（临界值 = ${s.manual - s.ai} 分钟）。`;
        rebuildShot();
      }

      clock.oninput = () => jump(Number(clock.value));
      minutes.oninput = rebuildShot;

      data.scenes.forEach((s, i) => scenesRow.append(btn(s.name, () => setupScene(i))));
      data.steps.forEach((label, i) => {
        const b = btn('', () => jump(shot.stops[i]));
        b.append(el('span', '', String(i + 1).padStart(2, '0')), el('strong', '', label));
        stepsCol.append(b);
      });

      const sideTop = el('div', 'cs-ls-side-top');
      sideTop.append(el('h3', '', '切换任务与复核时长'), btn('重置参数', () => setupScene(sceneIndex), 'cs-link-btn'));
      sideCol.append(sideTop, scenesRow, caption, revHead, minutes, stepsCol, checkBox);
      wrap.append(picCol, sideCol);
      container.replaceChildren(wrap);
      setupScene(0);
      return pause;
    }

    function mountBoardLesson(container, eventItem) {
      const wrap = el('div', 'cs-ls-grid');
      const picCol = el('div', 'cs-ls-stage-col');
      const sideCol = el('aside', 'cs-ls-side');
      const c = el('canvas', 'cs-ls-canvas');
      c.width = lib.canvas[0];
      c.height = lib.canvas[1];
      const board = window.EricLesson.create(c, lib, boardLogo.naturalWidth ? boardLogo : null);

      const bar = el('div', 'cs-ls-bar');
      const slider = el('input');
      slider.type = 'range'; slider.min = '0'; slider.max = String(eventItem.seconds); slider.step = '0.01';
      slider.setAttribute('aria-label', '板书推演进度');
      const clock = el('span', 'cs-ls-clock');

      const choices = el('div', 'cs-ls-switch');
      const stepsCol = el('div', 'cs-ls-steps');
      const ends = [...(eventItem.pauses || []), eventItem.seconds];
      let variant = 0, frame = 0, t = eventItem.seconds;

      function drawAt(sec) {
        t = Math.max(0, Math.min(eventItem.seconds, sec));
        board.draw(eventItem.id, t, variant);
        slider.value = String(t);
        clock.textContent = `${t.toFixed(1)} / ${eventItem.seconds.toFixed(1)} s`;
        Array.from(stepsCol.children).forEach((b, i) => setPressed(b, ends.findIndex((v) => v >= t) === i));
        Array.from(choices.children).forEach((b, i) => setPressed(b, variant === i));
      }

      function pause() {
        cancelAnimationFrame(frame);
        frame = 0;
        playBtn.textContent = t >= eventItem.seconds || t === 0 ? '播放推演' : '继续推演';
      }

      function toggle() {
        if (frame) return pause();
        if (t >= eventItem.seconds) t = 0;
        playBtn.textContent = '暂停';
        const start = performance.now() - t * 1000;
        const tick = (now) => {
          if (!c.isConnected || document.hidden) return pause();
          drawAt((now - start) / 1000);
          if (t < eventItem.seconds) frame = requestAnimationFrame(tick);
          else pause();
        };
        frame = requestAnimationFrame(tick);
      }

      const playBtn = btn('播放推演', toggle, 'cs-btn-primary');
      const dlBtn = btn(
        '导出 1080p 板书图',
        () => {
          const out = document.createElement('canvas');
          out.width = lib.canvas[0];
          out.height = lib.canvas[1];
          window.EricLesson.create(out, lib, boardLogo.naturalWidth ? boardLogo : null).draw(eventItem.id, eventItem.seconds, variant);
          downloadCanvasPng(out, `产品板书_${eventItem.name}_${eventItem.states[variant]}.png`);
        },
        'cs-btn-ghost'
      );

      bar.append(playBtn, slider, clock, dlBtn);
      picCol.append(c, bar);

      slider.oninput = () => {
        drawAt(Number(slider.value));
        pause();
      };

      eventItem.states.forEach((stLabel, idx) => {
        choices.append(
          btn(stLabel, () => {
            variant = idx;
            drawAt(eventItem.seconds);
            pause();
          })
        );
      });
      eventItem.steps.forEach((stepLabel, idx) => {
        const b = btn('', () => {
          drawAt(ends[idx]);
          pause();
        });
        b.append(el('span', '', String(idx + 1).padStart(2, '0')), el('strong', '', stepLabel));
        stepsCol.append(b);
      });

      const checkBox = el('div', 'cs-ls-verdict');
      checkBox.append(el('strong', '', '留给观众的迁移问题'), el('p', '', eventItem.check));

      sideCol.append(el('h3', '', '只换一个条件'), el('p', 'cs-ls-desc', eventItem.ask), choices, stepsCol, checkBox);
      wrap.append(picCol, sideCol);
      container.replaceChildren(wrap);
      drawAt(t);
      return pause;
    }

    function mountAtlasGallery(container) {
      const wrap = el('div', 'cs-atlas-wrap');
      const topBar = el('div', 'cs-atlas-top');
      topBar.append(
        el('div', '', ''),
        btn(
          '导出 1920×1080 整页图标与图例总表 PNG',
          () => {
            const c = document.createElement('canvas');
            c.width = lib.canvas[0];
            c.height = lib.canvas[1];
            window.EricLesson.create(c, lib, boardLogo.naturalWidth ? boardLogo : null).atlas();
            downloadCanvasPng(c, 'Eric产品板书_13图标与6图例总表.png');
          },
          'cs-btn-primary'
        )
      );
      topBar.firstChild.innerHTML = `<strong>手绘板书零件库（点击任意单卡直接下载透明 PNG）</strong><span>黑字读题、藏青讲关系、陶橙标出改变判断的地方；同一枚符号在全合集保持同一种语义。</span>`;
      wrap.append(topBar);

      ['icons', 'marks'].forEach((group) => {
        const isMark = group === 'marks';
        const subTitle = el('h4', 'cs-atlas-sub', isMark ? `笔迹图例 · ${lib.marks.length} 种固定关系` : `Rough 手绘板书图标 · ${lib.icons.length} 枚透明零件`);
        const grid = el('div', isMark ? 'cs-atlas-grid is-marks' : 'cs-atlas-grid');
        for (const [id, label, meaning] of lib[group]) {
          const cv = document.createElement('canvas');
          cv.width = isMark ? 640 : 360;
          cv.height = isMark ? 270 : 360;
          window.EricLesson.part(cv, id, isMark);
          const card = btn(
            '',
            () => {
              const hi = document.createElement('canvas');
              hi.width = isMark ? 1040 : 520;
              hi.height = isMark ? 440 : 520;
              window.EricLesson.part(hi, id, isMark);
              downloadCanvasPng(hi, `板书${isMark ? '图例' : '图标'}_${label}_${id}.png`);
            },
            'cs-atlas-card'
          );
          card.title = `点击下载透明 PNG · ${label}`;
          card.append(cv, el('strong', '', label), el('span', '', meaning));
          grid.append(card);
        }
        wrap.append(subTitle, grid);
      });

      container.replaceChildren(wrap);
      return () => {};
    }

    function renderTeachingCard(key) {
      if (!teachHost) return;
      if (key === 'atlas') {
        teachHost.innerHTML = '';
        return;
      }
      const planKey = key === 'reason' ? 'cost' : key;
      const plan = plans[planKey];
      if (!plan) {
        teachHost.innerHTML = '';
        return;
      }

      const dims = [
        ['trap', '直觉误区'],
        ['fixed', '原位保留不变量'],
        ['change', '唯一画面变化动作'],
        ['counter', '关键反例'],
        ['limit', '适用边界'],
        ['transfer', '换一道题迁移'],
        ['test', '怎么听出真懂了'],
      ];

      const box = el('div', 'cs-teach-box');
      const head = el('div', 'cs-teach-head');
      const hLeft = el('div');
      hLeft.innerHTML = `<span class="cs-kicker">这一步怎么讲 · 表达方法论</span><h4>${escHtml(plan.method)}</h4>`;

      const hActions = el('div', 'cs-teach-actions');
      const copyPrompt = `复用「${plan.method}」事件表达结构：\n- 直觉误区：${plan.trap}\n- 保留不变量：${plan.fixed}\n- 画面唯一变化：${plan.change}\n- 关键反例：${plan.counter}\n- 适用边界：${plan.limit}\n- 迁移追问：${plan.transfer}`;
      hActions.append(
        btn('复制这套讲法给 Agent', () => copyText(copyPrompt, '已复制 7 维表达讲法结构'), 'cs-btn-ghost'),
        btn(
          '下载当前镜头 JSON 参数',
          () => {
            const switchRow = stageHost.querySelector('.epf-switch, .cs-ls-switch');
            const variant = switchRow
              ? Math.max(0, Array.from(switchRow.children).findIndex((b) => b.getAttribute('aria-pressed') === 'true'))
              : 0;
            const cfg = { event: planKey, method: plan.method, variant };
            if (key === 'reason') {
              const revIn = stageHost.querySelector('.cs-ls-reason input[aria-label*="复核"]');
              if (revIn) {
                cfg.content = {
                  sceneIndex: Number(revIn.dataset.sceneIndex || 0),
                  reviewMinutes: Number(revIn.value),
                  chartMax: Number(revIn.dataset.chartMax || 12),
                };
              }
            }
            downloadBlob(new Blob([JSON.stringify(cfg, null, 2)], { type: 'application/json' }), `镜头参数_${plan.method}.json`);
            notify('已下载当前镜头 JSON 参数');
          },
          'cs-btn-ghost'
        )
      );
      head.append(hLeft, hActions);

      const dl = el('dl', 'cs-teach-dl');
      dims.forEach(([k, label]) => {
        if (!plan[k]) return;
        const cell = el('div', 'cs-teach-cell');
        cell.append(el('dt', '', label), el('dd', '', plan[k]));
        dl.append(cell);
      });
      box.append(head, dl);

      // 若含四条通知总览实测对照（区分两种错 · caseStudy）
      if (plan.caseStudy && Array.isArray(plan.caseStudy.cases) && plan.caseStudy.cases.length) {
        const story = plan.caseStudy;
        const caseWrap = el('div', 'cs-case-study');
        const caseTabs = el('div', 'cs-ls-switch');
        const summaryQuote = el('blockquote', 'cs-case-quote');
        const origP = el('p', 'cs-case-orig');
        const verdictB = el('strong', 'cs-case-verdict');

        function pickCase(idx) {
          const item = story.cases[idx];
          Array.from(caseTabs.children).forEach((b, n) => setPressed(b, n === idx));
          summaryQuote.textContent = `AI 普通总览输出：「${item.summary}」`;
          const parts = String(item.original || '').split(item.highlight || '___');
          origP.replaceChildren();
          origP.append('对照原通知：', parts[0] || '');
          if (parts.length > 1) {
            origP.append(el('mark', '', item.highlight), parts.slice(1).join(item.highlight));
          }
          verdictB.textContent = `现场判断：${item.rule}`;
        }

        story.cases.forEach((cItem, idx) => {
          caseTabs.append(btn(`${cItem.id} · ${cItem.name}`, () => pickCase(idx)));
        });
        caseWrap.append(
          el('h5', '', `交互附加题 · ${story.title}`),
          caseTabs,
          summaryQuote,
          origP,
          verdictB,
          el('small', 'cs-case-note', story.label || '')
        );
        box.append(caseWrap);
        pickCase(0);
      }

      teachHost.replaceChildren(box);
    }

    function selectExprTab(key) {
      if (key === activeExprKey || !stageHost) return;
      stopCurrentExpr();
      activeExprKey = key;
      exprTabs.forEach((b) => {
        const on = b.getAttribute('data-expr-tab') === key;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });

      if (key === 'proof' && window.EricProof?.mount && expr.proofSample) {
        const mounted = window.EricProof.mount(stageHost, expr.proofSample);
        stopCurrentExpr = () => mounted.destroy();
      } else if (key === 'reason' && window.EricReason && expr.reasonSample) {
        stopCurrentExpr = mountReasonPlayer(stageHost, expr.reasonSample);
      } else if (key === 'atlas') {
        stopCurrentExpr = mountAtlasGallery(stageHost);
      } else {
        const evItem = lib.events.find((e) => e.id === key) || lib.events[0];
        stopCurrentExpr = mountBoardLesson(stageHost, evItem);
      }
      renderTeachingCard(key);
    }

    exprTabs.forEach((b) => {
      b.addEventListener('click', () => selectExprTab(b.getAttribute('data-expr-tab') || 'proof'));
    });

    boardLogo.addEventListener('load', () => {
      if (activeExprKey && activeExprKey !== 'proof') {
        const cur = activeExprKey;
        activeExprKey = '';
        selectExprTab(cur);
      }
    });

    selectExprTab('proof');
  }

  // ==================== 4. 43 套可复用口播动效工坊 & 14 类选镜库 (#motion-components) ====================
  const motionSection = $('motion-components');
  if (motionSection && typeof VIBE_CATALOG !== 'undefined' && typeof VIBE_SCENES !== 'undefined') {
    const catalog = VIBE_CATALOG.map((it) => ({ ...it, native: it.duration }));
    const byId = new Map(catalog.map((it) => [it.id, it]));
    const paramState = {};
    const bgModeState = {}; // 'preview' | 'checker' | 'paper' | 'dark' | 'board'
    const uploadedImgs = {};

    catalog.forEach((it) => {
      paramState[it.id] = { ...it.defaults };
      const def = it.bgDefault || 'transparent';
      bgModeState[it.id] = def === 'transparent' ? 'preview' : def === 'light' ? 'paper' : def;
    });

    const stage = $('cs-vibe-canvas');
    const playBtn = $('cs-vibe-play');
    const replayBtn = $('cs-vibe-replay');
    const scrubIn = $('cs-vibe-scrub');
    const clockEl = $('cs-vibe-clock');
    const rateBtn = $('cs-vibe-rate');
    const fieldsHost = $('cs-vibe-fields');
    const wallHost = $('cs-vibe-wall');
    const wallCount = $('cs-vibe-count');
    const searchIn = $('cs-vibe-search');
    const imgBox = $('cs-vibe-img-box');
    const imgIn = $('cs-vibe-img-input');
    const imgHint = $('cs-vibe-img-hint');
    const imgClear = $('cs-vibe-img-clear');

    let currentId = catalog[0].id;
    let activeCat = 'all';
    let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stageVisible = false;
    let rate = 1;
    let curTime = 0;
    let raf = 0;
    let lastNow = 0;

    const SOURCE_NAMES = {
      'vibe-motion': 'Vibe-Motion 精修',
      widget: '口播悬浮挂件',
      cli: '终端与 Agent 操作',
      studio: '频道片头片尾',
      transition: '图形转场',
    };

    function resolveEngineBg(uiBg) {
      if (uiBg === 'preview') return { bgMode: 'transparent', previewArt: true };
      if (uiBg === 'checker') return { bgMode: 'transparent', previewArt: false };
      return { bgMode: uiBg, previewArt: false };
    }

    function drawVibeFrame(targetCanvas, id, t, uiBg, clockSec, exportTransparent = false) {
      const item = byId.get(id);
      if (!item || !targetCanvas) return;
      const ctx = targetCanvas.getContext('2d');
      const { bgMode, previewArt } = resolveEngineBg(uiBg);
      const api = createVibeApi(ctx, 1920, 1080, bgMode, clockSec, uploadedImgs[id] || null);
      api.exportTransparent = exportTransparent;
      api.previewArt = previewArt && !exportTransparent;
      ctx.save();
      ctx.setTransform(targetCanvas.width / 1920, 0, 0, targetCanvas.height / 1080, 0, 0);
      try {
        VIBE_SCENES[id](ctx, (t * item.native) / item.duration, paramState[id], api);
      } catch (err) {
        console.error('[VibeScene]', id, err);
      }
      ctx.restore();
    }

    function paintHero(clockSec = performance.now() / 1000) {
      const item = byId.get(currentId);
      if (!item || !stage) return;
      drawVibeFrame(stage, currentId, curTime, bgModeState[currentId], clockSec, false);
      if (scrubIn) scrubIn.value = String(curTime);
      if (clockEl) clockEl.textContent = `${curTime.toFixed(2)} / ${item.duration.toFixed(2)}s`;
    }

    function tickVibe(now) {
      raf = 0;
      if (!playing || !stageVisible || document.hidden) return;
      const item = byId.get(currentId);
      const dt = lastNow ? Math.min(0.05, (now - lastNow) / 1000) : 0.016;
      lastNow = now;
      curTime = (curTime + dt * rate) % item.duration;
      paintHero(now / 1000);
      raf = requestAnimationFrame(tickVibe);
    }

    function ensureVibeLoop() {
      if (playing && stageVisible && !document.hidden && !raf) {
        lastNow = 0;
        raf = requestAnimationFrame(tickVibe);
      }
    }

    function syncBgButtons() {
      const uiBg = bgModeState[currentId];
      motionSection.querySelectorAll('[data-vibe-bg]').forEach((b) => {
        b.classList.toggle('is-on', b.getAttribute('data-vibe-bg') === uiBg);
      });
    }

    function buildFieldsUI() {
      const item = byId.get(currentId);
      if (!item || !fieldsHost) return;
      const codeEl = $('cs-vibe-code');
      const titleEl = $('cs-vibe-title');
      const sumEl = $('cs-vibe-summary');
      const useEl = $('cs-vibe-use');
      if (codeEl) codeEl.textContent = `${item.code} · ${SOURCE_NAMES[item.source] || item.source}`;
      if (titleEl) titleEl.textContent = item.name;
      if (sumEl) sumEl.textContent = item.summary || '';
      if (useEl) useEl.textContent = `适用选镜：${item.sceneUse || ''}`;

      if (imgBox) {
        imgBox.hidden = !item.supportsImage;
        if (item.supportsImage && imgHint) {
          imgHint.textContent = uploadedImgs[currentId]
            ? '已载入自定义图片（点击可更换）'
            : item.imageHint || '点击上传本地截图/封面嵌入动画实时预览';
        }
        if (imgClear) imgClear.hidden = !uploadedImgs[currentId];
      }

      fieldsHost.replaceChildren();
      const cfg = paramState[currentId];
      const swatches = ['#FF7442', '#07C160', '#FACC15', '#3B82F6', '#E5484D', '#FAF7F0'];

      (item.fields || []).forEach((f) => {
        const row = document.createElement('label');
        row.className = 'cs-vf-row';
        const lab = document.createElement('span');
        lab.textContent = f.label;
        row.appendChild(lab);

        if (f.choices) {
          const sel = document.createElement('select');
          f.choices.forEach((c) => sel.add(new Option(c, c)));
          sel.value = cfg[f.key];
          sel.onchange = () => {
            cfg[f.key] = sel.value;
            paintHero();
          };
          row.appendChild(sel);
        } else if (f.type === 'color') {
          const colorBar = document.createElement('div');
          colorBar.className = 'cs-vf-colors';
          const picker = document.createElement('input');
          picker.type = 'color';
          picker.value = cfg[f.key] || '#FF7442';
          picker.oninput = () => {
            cfg[f.key] = picker.value;
            paintHero();
          };
          colorBar.appendChild(picker);
          swatches.forEach((hex) => {
            const sw = document.createElement('button');
            sw.type = 'button';
            sw.className = 'cs-vf-swatch';
            sw.style.background = hex;
            sw.title = hex;
            sw.onclick = () => {
              cfg[f.key] = hex;
              picker.value = hex;
              paintHero();
            };
            colorBar.appendChild(sw);
          });
          row.appendChild(colorBar);
        } else if (f.type === 'area') {
          const ta = document.createElement('textarea');
          ta.rows = 2;
          if (f.limit) ta.maxLength = f.limit;
          ta.value = cfg[f.key] ?? '';
          ta.oninput = () => {
            cfg[f.key] = ta.value;
            paintHero();
          };
          row.appendChild(ta);
        } else {
          const inp = document.createElement('input');
          inp.type = 'text';
          inp.value = cfg[f.key] ?? '';
          inp.oninput = () => {
            cfg[f.key] = inp.value;
            paintHero();
          };
          row.appendChild(inp);
        }
        fieldsHost.appendChild(row);
      });
    }

    function selectVibeItem(id, jumpTop = false) {
      const item = byId.get(id);
      if (!item) return;
      currentId = id;
      curTime = playing ? 0 : item.poster || 0;
      if (scrubIn) scrubIn.max = String(item.duration);
      syncBgButtons();
      buildFieldsUI();
      paintHero();
      if (wallHost) {
        wallHost.querySelectorAll('[data-vibe-card]').forEach((c) => {
          c.classList.toggle('is-selected', c.getAttribute('data-vibe-card') === id);
        });
      }
      if (jumpTop && stage) {
        stage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      ensureVibeLoop();
    }

    function renderVibeWall() {
      if (!wallHost) return;
      const q = (searchIn?.value || '').trim().toLowerCase();
      const matched = catalog.filter((it) => {
        if (activeCat !== 'all' && it.source !== activeCat) return false;
        if (!q) return true;
        const hay = `${it.code} ${it.name} ${it.summary} ${it.sceneUse} ${it.tags || ''}`.toLowerCase();
        return hay.includes(q);
      });
      if (wallCount) wallCount.textContent = `显示 ${matched.length} / ${catalog.length} 套实时组件`;
      wallHost.innerHTML = matched
        .map(
          (it) => `
          <button type="button" class="cs-vibe-card${it.id === currentId ? ' is-selected' : ''}" data-vibe-card="${escHtml(it.id)}">
            <div class="cs-vc-top">
              <span class="cs-vc-code">${escHtml(it.code)}</span>
              <span class="cs-vc-cat">${escHtml(SOURCE_NAMES[it.source] || it.source)}</span>
              <small>${it.duration}s</small>
            </div>
            <strong>${escHtml(it.name)}</strong>
            <p>${escHtml(it.sceneUse || it.summary)}</p>
          </button>`
        )
        .join('');
      wallHost.querySelectorAll('[data-vibe-card]').forEach((btnEl) => {
        btnEl.addEventListener('click', () => selectVibeItem(btnEl.getAttribute('data-vibe-card'), true));
      });
    }

    function buildStandaloneHtml(id) {
      const item = byId.get(id);
      const cfg = paramState[id];
      const { bgMode } = resolveEngineBg(bgModeState[id]);
      const renderCode = VIBE_SCENES[id].toString().replace(/^[a-zA-Z0-9_]+\s*\(/, 'function render(');
      const cfgJson = JSON.stringify(cfg, null, 2).replace(/<\//g, '<\\/');
      const safeTitle = `${item.code} ${item.name} · Eric 可复用动画组件`.replace(/</g, '&lt;');
      return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${safeTitle}</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#111318;color:#faf7f0;font:14px/1.5 "OPPO Sans","PingFang SC","Microsoft YaHei",sans-serif;min-height:100dvh;display:grid;place-items:center;padding:18px}
.shell{width:min(100%,1160px);display:grid;gap:12px}
canvas{width:100%;aspect-ratio:16/9;border-radius:14px;display:block;background:transparent;box-shadow:0 24px 60px rgba(0,0,0,.4)}
.bar{display:flex;align-items:center;gap:12px;background:#1a1c22;border:1px solid rgba(255,255,255,.12);padding:10px 16px;border-radius:12px;flex-wrap:wrap}
button{cursor:pointer;border:1px solid rgba(255,255,255,.18);background:#252832;color:#faf7f0;padding:6px 14px;border-radius:8px;font:600 13px inherit}
input[type=range]{flex:1;min-width:140px;accent-color:#ff7442}
code{font:12px ui-monospace,Menlo,monospace;color:#b2b4bf}
</style>
</head>
<body>
<div class="shell" data-composition-id="${item.id}" data-width="1920" data-height="1080" data-duration="${item.duration}">
  <canvas id="stage" width="1920" height="1080"></canvas>
  <div class="bar">
    <button id="toggle">暂停</button>
    <button id="replay">重播</button>
    <input id="scrub" type="range" min="0" max="${item.duration}" step="0.01" value="0">
    <code id="clock">0.00 / ${item.duration.toFixed(2)}s</code>
  </div>
</div>
<script>
const CONFIG = ${cfgJson};
const BG_MODE = ${JSON.stringify(bgMode)};
const DURATION = ${item.duration};
${drawStudioBoard.toString()}
${id === 'vm_earth' && typeof renderEarthGL === 'function' ? renderEarthGL.toString() : ''}
${createVibeApi.toString()}
${renderCode}
const canvas = document.getElementById('stage'), scrub = document.getElementById('scrub'), clockEl = document.getElementById('clock'), toggleBtn = document.getElementById('toggle');
let t = 0, playing = true, last = performance.now();
function drawAt(sec, exportTransparent = false) {
  t = Math.max(0, Math.min(DURATION, sec));
  const ctx = canvas.getContext('2d');
  const api = createVibeApi(ctx, 1920, 1080, BG_MODE, t, null);
  api.previewArt = ${bgModeState[id] === 'preview'};
  api.exportTransparent = exportTransparent;
  ctx.save(); ctx.setTransform(canvas.width / 1920, 0, 0, canvas.height / 1080, 0, 0);
  render(ctx, t * ${item.native} / DURATION, CONFIG, api);
  ctx.restore();
  scrub.value = t; clockEl.textContent = t.toFixed(2) + ' / ' + DURATION.toFixed(2) + 's';
}
window.drawAt = drawAt;
toggleBtn.onclick = () => { playing = !playing; toggleBtn.textContent = playing ? '暂停' : '播放'; last = performance.now(); };
document.getElementById('replay').onclick = () => { t = 0; playing = true; toggleBtn.textContent = '暂停'; last = performance.now(); };
scrub.oninput = () => { playing = false; toggleBtn.textContent = '播放'; drawAt(+scrub.value); };
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (playing) { t = (t + dt) % DURATION; drawAt(t); }
  requestAnimationFrame(loop);
}
drawAt(0); requestAnimationFrame(loop);
<\/script>
</body>
</html>`;
    }

    if (playBtn) {
      playBtn.textContent = playing ? '暂停' : '播放';
      playBtn.addEventListener('click', () => {
        playing = !playing;
        playBtn.textContent = playing ? '暂停' : '播放';
        if (playing) ensureVibeLoop();
      });
    }
    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        curTime = 0;
        playing = true;
        if (playBtn) playBtn.textContent = '暂停';
        paintHero();
        ensureVibeLoop();
      });
    }
    if (scrubIn) {
      scrubIn.addEventListener('input', () => {
        playing = false;
        if (playBtn) playBtn.textContent = '播放';
        curTime = Number(scrubIn.value);
        paintHero();
      });
    }
    if (rateBtn) {
      rateBtn.addEventListener('click', () => {
        rate = rate === 1 ? 0.5 : 1;
        rateBtn.textContent = `${rate.toFixed(1)}×`;
      });
    }
    motionSection.querySelectorAll('[data-vibe-bg]').forEach((b) => {
      b.addEventListener('click', () => {
        bgModeState[currentId] = b.getAttribute('data-vibe-bg') || 'preview';
        syncBgButtons();
        paintHero();
      });
    });
    motionSection.querySelectorAll('[data-vibe-cat]').forEach((b) => {
      b.addEventListener('click', () => {
        activeCat = b.getAttribute('data-vibe-cat') || 'all';
        motionSection.querySelectorAll('[data-vibe-cat]').forEach((x) => x.classList.toggle('is-on', x === b));
        renderVibeWall();
      });
    });
    if (searchIn) searchIn.addEventListener('input', renderVibeWall);

    if (imgIn) {
      imgIn.addEventListener('change', () => {
        const file = imgIn.files?.[0];
        imgIn.value = '';
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const im = new Image();
          im.onload = () => {
            uploadedImgs[currentId] = im;
            buildFieldsUI();
            paintHero();
            notify('已将图片载入当前动效组件');
          };
          im.src = String(reader.result || '');
        };
        reader.readAsDataURL(file);
      });
    }
    if (imgClear) {
      imgClear.addEventListener('click', (e) => {
        e.preventDefault();
        delete uploadedImgs[currentId];
        buildFieldsUI();
        paintHero();
      });
    }

    const resetBtn = $('cs-vibe-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        const item = byId.get(currentId);
        if (!item) return;
        paramState[currentId] = { ...item.defaults };
        delete uploadedImgs[currentId];
        buildFieldsUI();
        paintHero();
        notify('已还原默认参数');
      });
    }

    const htmlBtn = $('cs-vibe-html');
    if (htmlBtn) {
      htmlBtn.addEventListener('click', () => {
        const item = byId.get(currentId);
        const html = buildStandaloneHtml(currentId);
        const safeName = item.name.replace(/[\/\\:*?"<>|]/g, '_');
        downloadBlob(new Blob([html], { type: 'text/html;charset=utf-8' }), `${item.code}_${safeName}.html`);
        notify(`已下载独立可运行动效网页：${item.code}`);
      });
    }

    const pngBtn = $('cs-vibe-png');
    if (pngBtn) {
      pngBtn.addEventListener('click', () => {
        const item = byId.get(currentId);
        const out = document.createElement('canvas');
        out.width = 1920;
        out.height = 1080;
        const uiBg = bgModeState[currentId];
        const wantAlpha = uiBg === 'preview' || uiBg === 'checker';
        drawVibeFrame(out, currentId, curTime, uiBg, curTime, wantAlpha);
        const safeName = item.name.replace(/[\/\\:*?"<>|]/g, '_');
        downloadCanvasPng(out, `${item.code}_${safeName}${wantAlpha ? '_透明通道' : ''}.png`);
      });
    }

    const agentBtn = $('cs-vibe-agent');
    if (agentBtn) {
      agentBtn.addEventListener('click', () => {
        const item = byId.get(currentId);
        const { bgMode } = resolveEngineBg(bgModeState[currentId]);
        const msg = [
          `请调用 Eric 可复用口播动画组件 [${item.code} · ${item.name}]（ID: ${item.id}，标准时长 ${item.duration}s，底板模式 ${bgMode}）：`,
          `- 适用镜头：${item.sceneUse}`,
          `- 组件参数 JSON：`,
          JSON.stringify(paramState[currentId], null, 2),
        ].join('\n');
        copyText(msg, `已复制 ${item.code} 组件参数给 Agent`);
      });
    }

    if (stage && 'IntersectionObserver' in window) {
      new IntersectionObserver(
        (entries) => {
          stageVisible = entries.some((e) => e.isIntersecting);
          if (stageVisible) ensureVibeLoop();
        },
        { threshold: 0.05 }
      ).observe(stage);
    } else {
      stageVisible = true;
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) ensureVibeLoop();
    });

    // 4.2 14 类口播选镜按职责筛选
    const shotBtns = Array.from(motionSection.querySelectorAll('[data-shot-group]'));
    shotBtns.forEach((b) => {
      b.addEventListener('click', () => {
        const g = b.getAttribute('data-shot-group') || 'all';
        shotBtns.forEach((x) => x.classList.toggle('is-on', x === b));
        motionSection.querySelectorAll('[data-shot-item]').forEach((card) => {
          card.hidden = g !== 'all' && card.getAttribute('data-shot-item') !== g;
        });
      });
    });

    renderVibeWall();
    selectVibeItem(catalog[0].id, false);
  }
})();

})();
