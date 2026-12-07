"use client";

import * as React from "react";

/*
 * Hero: the name set in Instrument Serif, drawn into a texture, under a slow colour field.
 * A liquid-glass drop follows the pointer (or drifts by itself on touch screens) and
 * refracts both, with per-channel dispersion at its bevelled rim.
 */

const VS = `#version 300 es
in vec2 p;
void main(){ gl_Position = vec4(p, 0., 1.); }`;

const FS = `#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D uText; uniform vec2 uRes; uniform vec2 uMouse;
uniform float uTime; uniform vec2 uA; uniform vec2 uAxis; uniform vec3 uE; uniform float uR; uniform float uDpr; uniform float uBevel; uniform float uK;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ink(vec2 px){ return texture(uText, px / uRes).r; }

// glass drop: a circle at rest, shaped by three soft jelly modes measured from its direction of travel (uAxis):
// uE.x drags the trailing side out and flattens the front, uE.y stretches (or, below zero, squashes) along
// the axis, uE.z is a three-lobed wobble that rolls around the rim after a knock
float sdBlob(vec2 x){
  vec2 p = x - uA;
  float l = length(p) + 1e-4;
  float c = dot(p, uAxis) / l;
  float a = atan(dot(p, vec2(-uAxis.y, uAxis.x)), dot(p, uAxis));
  float r = uR * (1. - uE.x * c + uE.y * (2. * c * c - 1.) + uE.z * cos(3. * a + uTime * 2.2));
  return (l - r) * .8;
}

// airy colour field: three large, slow blobs on paper, one drawn toward the glass, over a faint dot grid
vec3 field(vec2 px){
  vec2 uv = px / uRes;
  float asp = uRes.x / uRes.y;
  vec2 q = vec2(uv.x * asp, uv.y);
  float t = uTime * .06;
  vec2 m = vec2(uMouse.x * asp, uMouse.y);
  vec2 c1 = vec2(asp * (.78 + .08 * sin(t * 1.3)), .66 + .08 * cos(t));
  vec2 c2 = vec2(asp * (.22 + .07 * cos(t * .9)), .30 + .10 * sin(t * 1.1));
  vec2 c3 = mix(vec2(asp * .5, .5), m, .55);
  float b1 = exp(-dot(q - c1, q - c1) * 3.2);
  float b2 = exp(-dot(q - c2, q - c2) * 2.6);
  float b3 = exp(-dot(q - c3, q - c3) * 5.0);
  vec3 col = vec3(.937, .937, .918);
  col = mix(col, vec3(.93, 1., .18), b1 * .55);
  col = mix(col, vec3(.82, .74, 1.), b2 * .45);
  col = mix(col, vec3(.62, .86, 1.), b3 * .38);
  float g = 24. * uDpr;
  vec2 cell = mod(px, g) - .5 * g;
  float dots = 1. - smoothstep(.7 * uDpr, 1.5 * uDpr, length(cell));
  col = mix(col, vec3(.04), dots * .14);
  return col;
}
vec3 scene(vec2 px){ return mix(field(px), vec3(.04), ink(px)); }

void main(){
  vec2 px = gl_FragCoord.xy;
  float d = sdBlob(px);
  float e = 1.5 * uDpr;
  vec2 n = normalize(vec2(sdBlob(px + vec2(e, 0.)) - sdBlob(px - vec2(e, 0.)),
                          sdBlob(px + vec2(0., e)) - sdBlob(px - vec2(0., e))) + 1e-6);
  vec3 col;
  if (d < 0.) {
    float bevel = uBevel * uDpr;
    float t = clamp(-d / bevel, 0., 1.);
    float bend = pow(1. - t, 2.2);
    vec2 base = uA + (px - uA) * .86;
    float k = uK * uDpr * bend * (1. + 1.8 * (uE.x + abs(uE.y) + abs(uE.z)));
    col = vec3(scene(base - n * k * 0.8).r, scene(base - n * k).g, scene(base - n * k * 1.25).b);
    col = mix(col, vec3(1.), .015 + .05 * bend);
    float rim = 1. - smoothstep(0., 2.2 * uDpr, -d);
    float lit = clamp(dot(n, normalize(vec2(-.6, .8))), 0., 1.);
    col += rim * (.55 * lit + .18);
    col += (1. - smoothstep(0., 12. * uDpr, -d)) * .12 * lit;
    col -= (1. - smoothstep(0., 16. * uDpr, -d)) * .07 * clamp(dot(n, vec2(0., -1.)), 0., 1.);
  } else {
    col = scene(px);
    float sd = sdBlob(px + vec2(0., 12. * uDpr));
    col *= 1. - .10 * exp(-max(sd, 0.) / (20. * uDpr));
    col = mix(col, vec3(.55), (1. - smoothstep(0., 1.2 * uDpr, d)) * .35);
  }
  col += (hash(px + floor(uTime * 24.)) - .5) * .035;
  o = vec4(col, 1.);
}`;

const FONT = '"Instrument Serif"';

export function HeroGlass({ name, children }: { name: string; children?: React.ReactNode }) {
  const ref = React.useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = React.useState(false);

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl2", { antialias: false });
    if (!gl) {
      setFallback(true);
      return;
    }
    const mk = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s));
      return s;
    };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, mk(gl.VERTEX_SHADER, VS));
    gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FS));
    gl.bindAttribLocation(pr, 0, "p");
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) {
      setFallback(true);
      return;
    }
    gl.useProgram(pr);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const tex = gl.createTexture();
    const U = {
      text: gl.getUniformLocation(pr, "uText"),
      res: gl.getUniformLocation(pr, "uRes"),
      mouse: gl.getUniformLocation(pr, "uMouse"),
      time: gl.getUniformLocation(pr, "uTime"),
      a: gl.getUniformLocation(pr, "uA"),
      axis: gl.getUniformLocation(pr, "uAxis"),
      e: gl.getUniformLocation(pr, "uE"),
      r: gl.getUniformLocation(pr, "uR"),
      dpr: gl.getUniformLocation(pr, "uDpr"),
      bevel: gl.getUniformLocation(pr, "uBevel"),
      k: gl.getUniformLocation(pr, "uK"),
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const params = new URLSearchParams(window.location.search);
    const frozen = params.has("still"); // for screenshots: render one fixed frame
    let mobile = false;
    let dpr = 1;
    let fontReady = false;

    const paint = () => {
      mobile = window.innerWidth < 768;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(2, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(2, Math.round(canvas.clientHeight * dpr));
      canvas.width = w;
      canvas.height = h;
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const x = c.getContext("2d") as CanvasRenderingContext2D & { letterSpacing: string };
      x.fillStyle = "#000";
      x.fillRect(0, 0, w, h);
      if (fontReady) {
        const lines = mobile ? name.split(" ") : [name];
        x.fillStyle = "#fff";
        x.textBaseline = "alphabetic";
        const pad = (mobile ? 18 : 32) * dpr;
        x.font = `400 100px ${FONT}`;
        x.letterSpacing = "-2px";
        const size = Math.min(...lines.map((ln) => (100 * (w - pad * 2)) / x.measureText(ln).width));
        const cap = size * 0.7;
        const gap = size * (mobile ? 0.3 : 0.08);
        let y = h - size * 0.27 - pad * 0.4 - (lines.length - 1) * (cap + gap);
        x.font = `400 ${size}px ${FONT}`;
        x.letterSpacing = `${-size * 0.02}px`;
        for (const ln of lines) {
          x.fillText(ln, pad, y);
          y += cap + gap;
        }
      }
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.viewport(0, 0, w, h);
    };

    // Physics in CSS px, y down. The drop is a mass on a soft spring toward its goal (the pointer, or a slow
    // drift), so it lags and overshoots. The hero's edges are walls it bounces off, squashing as it hits.
    const size = () => [canvas.clientWidth, canvas.clientHeight];
    const home = () => {
      const [W, H] = size();
      return mobile ? [W * 0.62, H * 0.7] : [W * 0.58, H * 0.76];
    };
    let pos = home();
    let vel = [0, 0];
    let axis = [1, 0];
    // jelly modes [drag, stretch, wobble] and their velocities
    const e = [0, 0, 0];
    const ev = [0, 0, 0];
    // direction toward the wall it is touching, so the squashed side stays against the wall
    let contact = [0, 0];
    let lastT = performance.now();
    let target: number[] | null = null;
    let lastPointer = -Infinity;

    const drift = (t: number) => {
      const [hx, hy] = home();
      const [W, H] = size();
      return mobile
        ? [hx + W * 0.2 * Math.sin(t * 0.37), hy + H * 0.06 * Math.sin(t * 0.53 + 1)]
        : [hx + W * 0.16 * Math.sin(t * 0.23), hy + H * 0.05 * Math.sin(t * 0.31 + 1)];
    };

    const host = canvas.parentElement!;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // touch scrolls; the glass drifts on its own there
      const r = canvas.getBoundingClientRect();
      target = [e.clientX - r.left, e.clientY - r.top];
      lastPointer = performance.now();
      kick();
    };
    const onLeave = () => {
      target = null;
    };

    const step = (goal: number[], dt: number, R: number) => {
      const [W, H] = size();
      const Kp = 60, Cp = 10.5;
      vel = [vel[0] + (Kp * (goal[0] - pos[0]) - Cp * vel[0]) * dt, vel[1] + (Kp * (goal[1] - pos[1]) - Cp * vel[1]) * dt];
      pos = [pos[0] + vel[0] * dt, pos[1] + vel[1] * dt];
      // walls, a few px inside the hero
      const m = 6;
      // the leading edge reaches a little further while the drop is stretched
      const reach = R * (1 + Math.max(0, e[1] - e[0]));
      const lo = [m + reach, m + reach];
      const hi = [W - m - reach, H - m - reach];
      let press = 0;
      let touching = false;
      for (let i = 0; i < 2; i++) {
        const n = i === 0 ? [1, 0] : [0, 1];
        for (const side of [-1, 1]) {
          const out = side < 0 ? lo[i] - pos[i] : pos[i] - hi[i];
          // how hard the pointer keeps pushing past this wall
          const push = side < 0 ? lo[i] - goal[i] : goal[i] - hi[i];
          if (push > 0) {
            press = Math.max(press, Math.min(1, push / (R * 2)));
            axis = [n[0], n[1]];
          }
          if (out > -1) {
            touching = true;
            contact = [n[0] * side, n[1] * side];
          }
          if (out > 0) {
            pos[i] = side < 0 ? lo[i] : hi[i];
            const into = vel[i] * side;
            if (into > 0) {
              vel[i] = -vel[i] * 0.5;
              axis = [n[0], n[1]];
              // the knock squashes it flat against the wall and sets it wobbling
              ev[1] -= Math.min(into, 2500) * 0.0011;
              ev[2] += Math.min(into, 2500) * 0.0004 * (Math.random() < 0.5 ? -1 : 1);
            }
          }
        }
      }
      if (!touching) contact = [contact[0] * 0.9, contact[1] * 0.9];
      const sp = Math.hypot(vel[0], vel[1]);
      if (sp > 40 && press === 0) {
        const f = Math.min(1, sp / 700) * 0.35;
        axis = [axis[0] + (vel[0] / sp - axis[0]) * f, axis[1] + (vel[1] / sp - axis[1]) * f];
        const al = Math.hypot(axis[0], axis[1]) || 1;
        axis = [axis[0] / al, axis[1] / al];
      }
      const k = mobile ? 1.5 : 1;
      const goals = [Math.min(0.32, sp * 0.00022 * k), Math.min(0.42, sp * 0.00026 * k) - press * 0.12, 0];
      // soft, underdamped springs: the shape lags its target and wobbles before settling
      const Km = [70, 95, 120], Cm = [7, 5.5, 4];
      for (let j = 0; j < 3; j++) {
        ev[j] += (Km[j] * (goals[j] - e[j]) - Cm[j] * ev[j]) * dt;
        e[j] += ev[j] * dt;
      }
      e[1] = Math.max(-0.2, Math.min(0.5, e[1]));
      e[2] = Math.max(-0.12, Math.min(0.12, e[2]));
    };

    const t0 = performance.now();
    let raf = 0;
    let visible = true;
    const render = (now: number) => {
      raf = 0;
      const t = frozen ? 1.3 : (now - t0) / 1000;
      const idle = !target || now - lastPointer > 4000;
      const goal = reduced || frozen ? home() : idle ? drift(t) : target!;
      const R = mobile ? 64 : 118;
      const dt = Math.min(Math.max((now - lastT) / 1000, 1 / 240), 1 / 30);
      lastT = now;
      if (reduced || frozen) {
        pos = home();
        e.fill(0);
      } else {
        step(goal, dt / 2, R);
        step(goal, dt / 2, R);
      }
      const [W, H] = size();
      gl.uniform1i(U.text, 0);
      gl.uniform2f(U.res, canvas.width, canvas.height);
      gl.uniform2f(U.mouse, pos[0] / W, 1 - pos[1] / H);
      gl.uniform1f(U.time, reduced ? 1.3 : t);
      // squashed against a wall, the centre shifts toward it so the flattened side stays in contact
      const sq = Math.max(0, -e[1]) * R;
      const cx = pos[0] + contact[0] * sq, cy = pos[1] + contact[1] * sq;
      gl.uniform2f(U.a, cx * dpr, (H - cy) * dpr);
      gl.uniform2f(U.axis, axis[0], -axis[1]);
      gl.uniform3f(U.e, e[0], e[1], e[2]);
      gl.uniform1f(U.r, R * dpr);
      gl.uniform1f(U.dpr, dpr);
      gl.uniform1f(U.bevel, mobile ? 30 : 56);
      gl.uniform1f(U.k, mobile ? 18 : 42);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduced && !frozen && visible && !document.hidden) raf = requestAnimationFrame(render);
    };
    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(render);
    };

    const ro = new ResizeObserver(() => {
      paint();
      kick();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) kick();
    });
    io.observe(canvas);
    const onVis = () => !document.hidden && kick();
    document.addEventListener("visibilitychange", onVis);
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);

    let disposed = false;
    Promise.all([document.fonts.load(`400 100px ${FONT}`), document.fonts.ready]).then(() => {
      if (disposed) return;
      fontReady = true;
      paint();
      if (!raf) render(performance.now());
      canvas.dataset.ready = "1";
    });

    return () => {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(pr);
    };
  }, [name]);

  return (
    <section className="hero" aria-label="Introduction">
      <h1 className="sr-only">{name}, graphic and brand designer</h1>
      {fallback ? (
        <div className="fallback" aria-hidden="true">
          {name}
        </div>
      ) : (
        <canvas ref={ref} aria-hidden="true" />
      )}
      {children}
    </section>
  );
}
