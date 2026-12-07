"use client";

import * as React from "react";

/*
 * Hero: the name set in Instrument Serif, drawn into a texture, under a slow colour field.
 * A liquid-glass capsule follows the pointer (or drifts by itself on touch screens) and
 * refracts both, with per-channel dispersion at its bevelled rim.
 */

const VS = `#version 300 es
in vec2 p;
void main(){ gl_Position = vec4(p, 0., 1.); }`;

const FS = `#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D uText; uniform vec2 uRes; uniform vec2 uMouse;
uniform float uTime; uniform vec2 uSize; uniform float uDpr; uniform float uBevel; uniform float uK;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ink(vec2 px){ return texture(uText, px / uRes).r; }
float sdBox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r; }

// airy colour field: three large, slow blobs on paper, one drawn toward the glass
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
  return col;
}
vec3 scene(vec2 px){ return mix(field(px), vec3(.04), ink(px)); }

void main(){
  vec2 px = gl_FragCoord.xy;
  vec2 c = uMouse * uRes;
  vec2 p = px - c;
  vec2 b = uSize * .5;
  float rad = b.y;
  float d = sdBox(p, b, rad);
  float e = 1.5 * uDpr;
  vec2 n = normalize(vec2(sdBox(p + vec2(e, 0.), b, rad) - sdBox(p - vec2(e, 0.), b, rad),
                          sdBox(p + vec2(0., e), b, rad) - sdBox(p - vec2(0., e), b, rad)) + 1e-6);
  vec3 col;
  if (d < 0.) {
    float bevel = uBevel * uDpr;
    float t = clamp(-d / bevel, 0., 1.);
    float bend = pow(1. - t, 2.6);
    vec2 base = c + p * .88;
    float k = uK * uDpr * bend;
    col = vec3(scene(base - n * k * 0.82).r, scene(base - n * k).g, scene(base - n * k * 1.22).b);
    col = mix(col, vec3(1.), .03 + .08 * bend);
    float rim = 1. - smoothstep(0., 2.2 * uDpr, -d);
    float lit = clamp(dot(n, normalize(vec2(-.6, .8))), 0., 1.);
    col += rim * (.55 * lit + .18);
    col += (1. - smoothstep(0., 10. * uDpr, -d)) * .10 * lit;
    col -= (1. - smoothstep(0., 14. * uDpr, -d)) * .06 * clamp(dot(n, vec2(0., -1.)), 0., 1.);
  } else {
    col = scene(px);
    float sd = sdBox(p + vec2(0., 10. * uDpr), b, rad);
    col *= 1. - .10 * exp(-max(sd, 0.) / (18. * uDpr));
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
      size: gl.getUniformLocation(pr, "uSize"),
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

    // glass position in 0..1, GL y-up. It eases toward a target: the pointer, or a slow drift.
    const home = () => (mobile ? [0.62, 0.3] : [0.58, 0.24]);
    let pos = home();
    let target: number[] | null = null;
    let lastPointer = -Infinity;

    const drift = (t: number) => {
      const [hx, hy] = home();
      return mobile
        ? [hx + 0.2 * Math.sin(t * 0.37), hy + 0.06 * Math.sin(t * 0.53 + 1)]
        : [hx + 0.16 * Math.sin(t * 0.23), hy + 0.05 * Math.sin(t * 0.31 + 1)];
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // touch scrolls; the glass drifts on its own there
      const r = canvas.getBoundingClientRect();
      target = [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height];
      lastPointer = performance.now();
      kick();
    };
    const onLeave = () => {
      target = null;
    };

    const t0 = performance.now();
    let raf = 0;
    let visible = true;
    const render = (now: number) => {
      raf = 0;
      const t = frozen ? 1.3 : (now - t0) / 1000;
      const idle = !target || now - lastPointer > 4000;
      const goal = reduced || frozen ? home() : idle ? drift(t) : target!;
      const ease = idle ? 0.03 : 0.12;
      pos = [pos[0] + (goal[0] - pos[0]) * ease, pos[1] + (goal[1] - pos[1]) * ease];
      if (reduced || frozen) pos = goal;
      gl.uniform1i(U.text, 0);
      gl.uniform2f(U.res, canvas.width, canvas.height);
      gl.uniform2f(U.mouse, pos[0], pos[1]);
      gl.uniform1f(U.time, reduced ? 1.3 : t);
      gl.uniform2f(U.size, (mobile ? 170 : 340) * dpr, (mobile ? 92 : 170) * dpr);
      gl.uniform1f(U.dpr, dpr);
      gl.uniform1f(U.bevel, mobile ? 26 : 46);
      gl.uniform1f(U.k, mobile ? 16 : 40);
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
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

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
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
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
