"use client";

import * as React from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/**
 * Hero: a framed window holding a pile of glossy objects. They are pulled to the
 * centre, bump into each other and get pushed aside by the cursor.
 * Physics is a small sphere solver (each object collides as its bounding sphere).
 */

type Body = {
  mesh: THREE.Mesh;
  p: THREE.Vector3;
  v: THREE.Vector3;
  w: THREE.Vector3; // angular velocity
  r: number;
  m: number;
  home: THREE.Vector2; // spot in the frame it drifts back to, in -1..1
  free: boolean; // floats on its own, outside the pull
  ph: number;
};

const ACID = 0xeeff05;

export function HeroPile({ name, children }: { name: string; children?: React.ReactNode }) {
  const frame = React.useRef<HTMLDivElement>(null);
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = React.useState(false);
  const [askTilt, setAskTilt] = React.useState<null | (() => void)>(null);

  React.useEffect(() => {
    const host = frame.current!;
    const cv = canvas.current!;
    const still = typeof location !== "undefined" && new URLSearchParams(location.search).has("still");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 767px)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.0;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;

    // Background inside the frame, so glass has something to bend
    // a dark field with light pools, a fine grid and + marks, so the glass has something to bend
    const bgc = document.createElement("canvas");
    const asp = Math.max(0.4, Math.min(2.6, host.clientWidth / Math.max(1, host.clientHeight)));
    const BH = 1024;
    const BW = Math.round(BH * asp);
    bgc.width = BW;
    bgc.height = BH;
    const g2 = bgc.getContext("2d")!;
    g2.fillStyle = "#07170f";
    g2.fillRect(0, 0, BW, BH);
    const pool = (x: number, y: number, r: number, c: string) => {
      const gr = g2.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, c);
      gr.addColorStop(1, "rgba(0,0,0,0)");
      g2.fillStyle = gr;
      g2.fillRect(0, 0, BW, BH);
    };
    // racing-green field: a deep green glow, a little lime light and a warm cream pool
    pool(BW * 0.6, BH * 0.4, BH * 0.85, "rgba(30,92,62,0.95)");
    pool(BW * 0.82, BH * 0.18, BH * 0.5, "rgba(200,240,40,0.26)");
    pool(BW * 0.16, BH * 0.8, BH * 0.55, "rgba(243,230,190,0.16)");
    const cell = BH / 12;
    g2.strokeStyle = "rgba(255,255,255,0.1)";
    g2.lineWidth = 1.5;
    g2.beginPath();
    for (let x = cell / 2; x < BW; x += cell) {
      g2.moveTo(x, 0);
      g2.lineTo(x, BH);
    }
    for (let y = cell / 2; y < BH; y += cell) {
      g2.moveTo(0, y);
      g2.lineTo(BW, y);
    }
    g2.stroke();
    g2.strokeStyle = "rgba(255,255,255,0.32)";
    g2.lineWidth = 2.5;
    g2.beginPath();
    for (let x = cell / 2; x < BW; x += cell * 3) {
      for (let y = cell / 2; y < BH; y += cell * 3) {
        g2.moveTo(x - 9, y);
        g2.lineTo(x + 9, y);
        g2.moveTo(x, y - 9);
        g2.lineTo(x, y + 9);
      }
    }
    g2.stroke();
    // a bright strip, like a softbox, for the glass to catch
    g2.save();
    g2.translate(BW * 0.52, BH * 0.12);
    g2.scale(BW * 0.34, BH * 0.045);
    const strip = g2.createRadialGradient(0, 0, 0, 0, 0, 1);
    strip.addColorStop(0, "rgba(255,255,255,0.2)");
    strip.addColorStop(0.6, "rgba(255,255,255,0.06)");
    strip.addColorStop(1, "rgba(255,255,255,0)");
    g2.fillStyle = strip;
    g2.fillRect(-1, -1, 2, 2);
    g2.restore();
    const bgTex = new THREE.CanvasTexture(bgc);
    bgTex.colorSpace = THREE.SRGBColorSpace;
    scene.background = bgTex;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 20);

    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(-6, 9, 12);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xe2f5d8, 1.2);
    rim.position.set(8, -4, -6);
    scene.add(rim);

    // Materials. The accent follows the site's --acid colour.
    const accent = getComputedStyle(frame.current ?? document.body).getPropertyValue("--acid").trim();
    const mats = {
      acid: new THREE.MeshPhysicalMaterial({ color: accent ? new THREE.Color(accent) : ACID, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.08 }),
      cream: new THREE.MeshPhysicalMaterial({ color: 0xf1ead6, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.1 }),
      // glossy racing green, like car paint
      green: new THREE.MeshPhysicalMaterial({ color: 0x0f4a32, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.03 }),
      brass: new THREE.MeshPhysicalMaterial({ color: 0xd8b56a, metalness: 1, roughness: 0.2 }),
      chrome: new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: 0.12 }),
      // clear glass with a little colour split at the edges, like the old hero drop
      glass: new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.06,
        transmission: 1,
        attenuationColor: new THREE.Color(0xe8f6dc),
        attenuationDistance: 2.5,
        sheen: 0.4,
        sheenColor: new THREE.Color(0xffffff),
        thickness: 1.1,
        ior: 1.5,
        dispersion: 6,
        iridescence: 0.25,
        clearcoat: 1,
        envMapIntensity: 2.2,
        specularIntensity: 1,
      }),
    };

    // Shapes, each with the radius of the sphere it collides as
    const shapes: { geo: THREE.BufferGeometry; r: number }[] = [
      { geo: new THREE.SphereGeometry(0.62, 48, 32), r: 0.62 },
      { geo: new THREE.CapsuleGeometry(0.36, 0.8, 12, 32), r: 0.72 },
      { geo: new THREE.TorusGeometry(0.52, 0.22, 24, 64), r: 0.74 },
      { geo: new RoundedBoxGeometry(0.95, 0.95, 0.95, 5, 0.2), r: 0.7 },
      { geo: new THREE.CylinderGeometry(0.5, 0.5, 0.42, 48, 1), r: 0.62 },
    ];
    const palette: (keyof typeof mats)[] = ["glass", "glass", "glass", "green", "green", "green", "acid", "acid", "cream", "cream", "brass", "chrome"];

    const N = small ? 13 : 46;
    const bodies: Body[] = [];
    const rand = mulberry32(7);
    const group = new THREE.Group();
    scene.add(group);
    for (let i = 0; i < N; i++) {
      const s = shapes[i % shapes.length];
      const scale = (small ? 1.3 : 1.35) * (0.8 + rand() * 0.5);
      const mesh = new THREE.Mesh(s.geo, mats[palette[Math.floor(rand() * palette.length)]]);
      mesh.scale.setScalar(scale);
      mesh.quaternion.setFromEuler(new THREE.Euler(rand() * 6.3, rand() * 6.3, rand() * 6.3));
      group.add(mesh);
      const a = rand() * Math.PI * 2;
      const d = 12 + rand() * 8;
      const r = s.r * scale;
      bodies.push({
        mesh,
        p: new THREE.Vector3(Math.cos(a) * d, Math.sin(a) * d, (rand() - 0.5) * 4),
        v: new THREE.Vector3(),
        w: new THREE.Vector3((rand() - 0.5) * 0.4, (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.4),
        r,
        m: r * r * r,
        home: new THREE.Vector2(),
        free: false,
        ph: rand() * 10,
      });
    }
    // a few loose ones that float around on their own
    const FREE = small ? 3 : 12;
    const freeMats: (keyof typeof mats)[] = ["glass", "glass", "brass", "acid", "cream"];
    for (let i = 0; i < FREE; i++) {
      const s = shapes[Math.floor(rand() * shapes.length)];
      const scale = (small ? 0.8 : 0.95) * (0.7 + rand() * 0.4);
      const mesh = new THREE.Mesh(s.geo, mats[freeMats[i % freeMats.length]]);
      mesh.scale.setScalar(scale);
      mesh.quaternion.setFromEuler(new THREE.Euler(rand() * 6.3, rand() * 6.3, rand() * 6.3));
      group.add(mesh);
      const r = s.r * scale;
      bodies.push({
        mesh,
        p: new THREE.Vector3((rand() - 0.5) * 20, (rand() - 0.5) * 10, -1 + rand() * 4),
        v: new THREE.Vector3((rand() - 0.5) * 2, (rand() - 0.5) * 2, 0),
        w: new THREE.Vector3((rand() - 0.5) * 0.5, (rand() - 0.5) * 0.5, (rand() - 0.5) * 0.5),
        r,
        m: r * r * r,
        home: new THREE.Vector2(),
        free: true,
        ph: rand() * 10,
      });
    }
    // spread the resting spots evenly over an ellipse (sunflower pattern), in random order
    const order = bodies.map((_, i) => i).filter((i) => !bodies[i].free).sort(() => rand() - 0.5);
    order.forEach((k, i) => {
      const rr = Math.sqrt((i + 0.5) / N);
      const a = i * 2.39996;
      bodies[k].home.set(Math.cos(a) * rr, Math.sin(a) * rr);
    });

    // Cursor as a kinematic sphere on the z = 0 plane
    const cursor = { p: new THREE.Vector3(999, 999, 0), prev: new THREE.Vector3(999, 999, 0), v: new THREE.Vector3(), r: small ? 1.4 : 1.7, on: false };
    const ndc = new THREE.Vector2();
    const ray = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const hit = new THREE.Vector3();

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      if (ray.ray.intersectPlane(plane, hit)) {
        if (!cursor.on) cursor.prev.copy(hit);
        cursor.p.copy(hit);
        cursor.on = true;
      }
    };
    const onLeave = () => {
      cursor.on = false;
      cursor.p.set(999, 999, 0);
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerdown", onMove);
    host.addEventListener("pointerleave", onLeave);

    // Centre of attraction, nudged right on wide screens so the name stays readable
    const centre = new THREE.Vector3();
    let halfW = 10;
    let halfH = 5;
    let spreadX = 6;
    let spreadY = 3;
    const anchor = new THREE.Vector3();

    // Phone tilt: gravity follows the phone
    const grav = new THREE.Vector2();
    let tiltOn = false;
    let baseBeta: number | null = null;
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.beta == null || e.gamma == null) return;
      if (baseBeta === null) baseBeta = Math.min(70, Math.max(10, e.beta));
      const gx = Math.sin(THREE.MathUtils.degToRad(Math.max(-60, Math.min(60, e.gamma))));
      const gy = -Math.sin(THREE.MathUtils.degToRad(Math.max(-60, Math.min(60, e.beta - baseBeta))));
      grav.set(gx, gy);
      tiltOn = true;
    };
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const DOE = (window as unknown as { DeviceOrientationEvent?: { requestPermission?: () => Promise<string> } }).DeviceOrientationEvent;
    if (touch && !still && !reduced) {
      const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      if (ios && DOE && typeof DOE.requestPermission === "function") {
        // iOS asks first, and only after a tap
        setAskTilt(() => () => {
          DOE.requestPermission!()
            .then((r) => {
              if (r === "granted") window.addEventListener("deviceorientation", onOrient);
            })
            .catch(() => {})
            .finally(() => setAskTilt(null));
        });
      } else {
        window.addEventListener("deviceorientation", onOrient);
      }
    }

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      halfW = halfH * camera.aspect;
      centre.set(camera.aspect > 1.2 ? halfW * 0.1 : 0, camera.aspect > 1.2 ? 0.2 : 0.6, 0);
      spreadX = halfW * (camera.aspect > 1.2 ? 0.78 : 0.7);
      spreadY = halfH * (camera.aspect > 1.2 ? 0.72 : 0.7);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const tmp = new THREE.Vector3();
    const n = new THREE.Vector3();
    const q = new THREE.Quaternion();
    let time = 0;

    const step = (dt: number) => {
      time += dt;
      cursor.v.copy(cursor.p).sub(cursor.prev).divideScalar(dt);
      if (!cursor.on) cursor.v.set(0, 0, 0);
      cursor.prev.copy(cursor.p);

      for (const b of bodies) {
        if (b.free) {
          // drift on a slow current, loosely kept to the middle so they don't park in corners
          b.v.x += (Math.sin(time * 0.31 + b.ph) * 1.1 - b.p.x * 0.02) * dt;
          b.v.y += (Math.cos(time * 0.27 + b.ph * 1.7) * 0.9 - b.p.y * 0.03) * dt;
          b.v.z += (Math.sin(time * 0.2 + b.ph * 2.3) * 0.4 - (b.p.z - 1.5) * 0.1) * dt;
          if (tiltOn) {
            b.v.x += grav.x * 18 * dt;
            b.v.y += grav.y * 18 * dt;
          }
          b.v.multiplyScalar(Math.exp(-0.5 * dt));
          b.w.multiplyScalar(Math.exp(-1.2 * dt));
          continue;
        }
        // pull back to its own spot, flatten in depth, a little idle drift
        anchor.set(centre.x + b.home.x * spreadX, centre.y + b.home.y * spreadY, 0);
        tmp.copy(anchor).sub(b.p);
        tmp.z *= 2.2;
        const tilt = tiltOn ? Math.min(1, grav.length() * 3) : 0;
        b.v.addScaledVector(tmp, 1.6 * (1 - 0.85 * tilt) * dt);
        if (tiltOn) {
          b.v.x += grav.x * 26 * dt;
          b.v.y += grav.y * 26 * dt;
        }
        b.v.x += Math.sin(time * 0.7 + b.r * 13) * 0.25 * dt;
        b.v.y += Math.cos(time * 0.6 + b.r * 17) * 0.25 * dt;
        b.v.multiplyScalar(Math.exp(-1.8 * dt));
        b.w.multiplyScalar(Math.exp(-2.6 * dt));
      }

      // collisions between bodies
      for (let i = 0; i < bodies.length; i++) {
        const a = bodies[i];
        for (let j = i + 1; j < bodies.length; j++) {
          const b = bodies[j];
          n.copy(b.p).sub(a.p);
          const d2 = n.lengthSq();
          const rr = (a.r + b.r) * 1.08;
          if (d2 >= rr * rr || d2 < 1e-8) continue;
          const d = Math.sqrt(d2);
          n.divideScalar(d);
          const pen = rr - d;
          const im = 1 / a.m + 1 / b.m;
          a.p.addScaledVector(n, (-pen * (1 / a.m)) / im);
          b.p.addScaledVector(n, (pen * (1 / b.m)) / im);
          const vn = tmp.copy(b.v).sub(a.v).dot(n);
          if (vn < 0) {
            const jn = (-(1 + 0.35) * vn) / im;
            a.v.addScaledVector(n, -jn / a.m);
            b.v.addScaledVector(n, jn / b.m);
            // spin from the tangential part of the hit
            tmp.copy(b.v).sub(a.v).addScaledVector(n, -tmp.dot(n));
            const spin = tmp.cross(n).multiplyScalar(0.12);
            a.w.addScaledVector(spin, 1 / a.r);
            b.w.addScaledVector(spin, -1 / b.r);
          }
        }
        // the cursor pushes everything away and hands over some of its speed
        if (cursor.on) {
          n.copy(a.p).sub(cursor.p);
          n.z *= 0.6;
          const d = n.length();
          const rr = a.r + cursor.r;
          if (d < rr && d > 1e-5) {
            n.divideScalar(d);
            a.p.addScaledVector(n, (rr - d) * 0.35);
            const vn = tmp.copy(a.v).sub(cursor.v).dot(n);
            if (vn < 0) a.v.addScaledVector(n, -vn * 0.55);
            a.v.addScaledVector(cursor.v, 0.012);
            tmp.copy(cursor.v).cross(n).multiplyScalar(-0.006 / a.r);
            a.w.add(tmp);
          }
        }
      }

      for (const b of bodies) {
        b.p.addScaledVector(b.v, dt);
        // soft walls at the edges of the frame
        const wx = halfW - b.r * 0.9;
        const wy = halfH - b.r * 0.9;
        if (b.p.x > wx) { b.p.x = wx; if (b.v.x > 0) b.v.x *= -0.4; }
        if (b.p.x < -wx) { b.p.x = -wx; if (b.v.x < 0) b.v.x *= -0.4; }
        if (b.p.y > wy) { b.p.y = wy; if (b.v.y > 0) b.v.y *= -0.4; }
        if (b.p.y < -wy) { b.p.y = -wy; if (b.v.y < 0) b.v.y *= -0.4; }
        if (b.p.z > 3) b.p.z = 3;
        if (b.p.z < -4) b.p.z = -4;
        // keep spin slow and heavy
        if (b.w.lengthSq() > 2.25) b.w.setLength(1.5);
        const wl = b.w.length();
        if (wl > 1e-4) {
          q.setFromAxisAngle(tmp.copy(b.w).divideScalar(wl), wl * dt);
          b.mesh.quaternion.premultiply(q);
        }
        b.mesh.position.copy(b.p);
      }
    };

    // Scroll: the pile turns a little and the frame eases back
    let scrollT = 0;
    const onScroll = () => {
      const h = host.offsetHeight || 1;
      scrollT = Math.min(1, Math.max(0, window.scrollY / h));
      host.style.setProperty("--s", scrollT.toFixed(3));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const render = () => {
      group.rotation.x = scrollT * 0.5;
      group.position.y = scrollT * 3;
      renderer.render(scene, camera);
    };

    let raf = 0;
    let last = performance.now();
    let visible = true;
    const startAt = performance.now() + 900;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min(1 / 30, (now - last) / 1000);
      last = now;
      if (now > startAt) {
        step(dt / 2);
        step(dt / 2);
      }
      render();
    };

    if (still || reduced) {
      // settle the pile, then draw a single frame
      for (let i = 0; i < 900; i++) step(1 / 120);
      render();
      if (reduced && !still) {
        const r2 = () => render();
        window.addEventListener("resize", r2);
      }
    } else {
      raf = requestAnimationFrame(loop);
    }

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(host);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerdown", onMove);
      host.removeEventListener("pointerleave", onLeave);
      shapes.forEach((s) => s.geo.dispose());
      Object.values(mats).forEach((m) => m.dispose());
      window.removeEventListener("deviceorientation", onOrient);
      bgTex.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section className="hero pile" aria-label="Introduction">
      <h1 className="sr-only">{name}, graphic and brand designer</h1>
      <div className="pile-frame" ref={frame}>
        {!failed && <canvas ref={canvas} aria-hidden="true" />}
        <div className="pile-name serif" aria-hidden="true">
          {name}
        </div>
        {askTilt && (
          <button className="tilt-ask small" onClick={askTilt}>
            Tilt your phone to play
          </button>
        )}
      </div>
      <div className="pile-foot small">
        <span className="plus" aria-hidden="true">+</span>
        {children}
        <span className="scroll-cue">Scroll to explore</span>
        <span className="plus" aria-hidden="true">+</span>
      </div>
    </section>
  );
}

function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
