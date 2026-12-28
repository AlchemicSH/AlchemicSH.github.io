// MTD-Diorama 3D 화면. three.js 는 용량이 커서 3D 보기를 켤 때만 불러와요.
import {
  AmbientLight, BoxGeometry, CanvasTexture, CatmullRomCurve3, Color, CylinderGeometry, DirectionalLight, Group, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, PCFSoftShadowMap, PerspectiveCamera, PlaneGeometry, Raycaster, Scene, SphereGeometry,
  Sprite, SpriteMaterial, SRGBColorSpace, TorusGeometry, TubeGeometry, Vector2, Vector3, WebGLRenderer, type BufferGeometry, type Material, type Object3D,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { SECTIONS, type Result, type Section } from '../lib/mtd-diorama/core';

export type DioramaScene = {
  show(result: Result, animate: boolean): void;
  trace(mtd: string | null): void;
  setActive(on: boolean): void;
  resetView(): void;
  snapshot(): HTMLCanvasElement;
};
type Options = { names: Record<Section, string>; onHover(mtd: string | null): void; onPick(mtd: string): void };
type Traced = { mtd: string | null; surface: string | null; material: Material; base: number };

const WIDE: Record<Section | 'core', [number, number]> = { N: [-6.6, -3.4], S: [6.6, -3.4], O: [-6.9, 4], A: [0, 4.9], L: [6.9, 4], core: [0, -1.7] };
const NARROW: Record<Section | 'core', [number, number]> = { N: [-2.75, -6.4], S: [2.75, -6.4], O: [-2.75, 3], A: [2.75, 3], L: [0, 8.2], core: [0, -1.6] };

export function createScene(host: HTMLElement, options: Options): DioramaScene {
  const renderer = new WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');   // 같은 내용이 아래 표와 막대에 글자로 있어요
  host.append(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(24, 1, 0.1, 120);
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enableZoom: false, enablePan: false, enableDamping: !matchMedia('(prefers-reduced-motion: reduce)').matches, minPolarAngle: 0.45, maxPolarAngle: 1.25, minAzimuthAngle: -0.8, maxAzimuthAngle: 0.8, rotateSpeed: 0.45 });
  canvas.style.touchAction = 'pan-y';   // 휴대폰에서 위아래로 밀면 페이지가 스크롤돼요

  const ambient = new AmbientLight(0xffffff, 1.7);
  const sun = new DirectionalLight(0xffffff, 2.2);
  sun.position.set(-7, 16, 9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13 });
  sun.shadow.bias = -0.0008;
  scene.add(ambient, sun);

  const world = new Group();
  scene.add(world);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let traced: Traced[] = [], pickable: Sprite[] = [];
  let wires: { mesh: Mesh<TubeGeometry>; delay: number; total: number }[] = [];
  let packets: { mesh: Mesh; curve: CatmullRomCurve3; offset: number }[] = [];
  let signs: { sprite: Sprite; delay: number; w: number; h: number }[] = [];
  let last: Result | null = null, narrow = false, active = false, onScreen = true, born = 0, frame = 0, current: string | null = null;

  /* ---------- 재료 ---------- */
  let css: CSSStyleDeclaration;
  const color = (name: string) => new Color(css.getPropertyValue(name).trim());
  const solid = (c: Color, extra = {}) => new MeshStandardMaterial({ color: c, roughness: 0.75, metalness: 0.05, ...extra });
  function add(parent: Object3D, geometry: BufferGeometry, material: Material, x = 0, y = 0, z = 0) {
    const m = new Mesh(geometry, material);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  function track(material: Material, mtd: string | null, surface: string | null, base = 1) {
    material.transparent = true;
    material.opacity = base;
    traced.push({ mtd, surface, material, base });
  }

  /** 글자가 적힌 표지판. 늘 카메라를 바라봐요 */
  function sign(text: string, style: { fill: string; ink: string; line?: string; note?: string; mono?: boolean }, size = 0.66): { sprite: Sprite; w: number; h: number } {
    const c = document.createElement('canvas'), g = c.getContext('2d')!;
    const font = `700 44px ${css.getPropertyValue(style.mono ? '--font-mono' : '--font-sans')}`;
    const small = `400 32px ${css.getPropertyValue('--font-sans')}`;
    g.font = font;
    let w = g.measureText(text).width;
    if (style.note) { g.font = small; w = Math.max(w, g.measureText(style.note).width); }
    c.width = Math.ceil(w) + 52;
    c.height = style.note ? 118 : 78;
    g.beginPath();
    g.roundRect(4, 4, c.width - 8, c.height - 8, 18);
    g.fillStyle = style.fill;
    g.fill();
    if (style.line) { g.lineWidth = 6; g.strokeStyle = style.line; g.stroke(); }
    g.fillStyle = style.ink;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = font;
    g.fillText(text, c.width / 2, 41);
    if (style.note) { g.font = small; g.globalAlpha = 0.75; g.fillText(style.note, c.width / 2, 86); }
    const map = new CanvasTexture(c);
    map.colorSpace = SRGBColorSpace;
    map.anisotropy = 4;
    const sprite = new Sprite(new SpriteMaterial({ map, transparent: true, toneMapped: false, depthTest: false }));
    sprite.renderOrder = 5;   // 표지판 글자는 기둥이나 선에 가리지 않아요
    const k = ((narrow ? 0.95 : 1) * size) / 78;
    return { sprite, w: c.width * k, h: c.height * k };
  }

  /* ---------- 영역마다 올려둘 작은 모형 (직접 만든 도형이에요) ---------- */
  function model(code: Section, main: Material, soft: Material, dark: Material): Group {
    const g = new Group();
    const monitor = (x: number, z: number, s = 1) => {
      add(g, new RoundedBoxGeometry(0.8 * s, 0.56 * s, 0.08, 2, 0.03), dark, x, 0.52 * s, z);
      add(g, new BoxGeometry(0.68 * s, 0.44 * s, 0.02), main, x, 0.52 * s, z + 0.045);
      add(g, new CylinderGeometry(0.04, 0.04, 0.26 * s), dark, x, 0.13 * s, z);
      add(g, new BoxGeometry(0.4 * s, 0.04, 0.24), dark, x, 0.02, z);
    };
    if (code === 'N') {
      monitor(-0.75, 0.1, 0.85); monitor(0.75, 0.1, 0.85);
      add(g, new RoundedBoxGeometry(0.62, 0.16, 0.36, 2, 0.04), main, 0, 0.1, -0.25);
      for (const x of [-0.2, 0.2]) add(g, new CylinderGeometry(0.02, 0.02, 0.6), dark, x, 0.45, -0.35);
    } else if (code === 'S') {
      for (let i = 0; i < 3; i++) {
        add(g, new RoundedBoxGeometry(1.35, 0.34, 0.8, 2, 0.05), i % 2 ? soft : main, 0, 0.2 + i * 0.4, 0);
        for (let j = 0; j < 3; j++) add(g, new SphereGeometry(0.045, 10, 8), dark, -0.45 + j * 0.18, 0.2 + i * 0.4, 0.41);
      }
    } else if (code === 'O') {
      const gear = new Group();
      add(gear, new TorusGeometry(0.42, 0.15, 12, 36), main);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2, t = add(gear, new BoxGeometry(0.2, 0.22, 0.24), main, Math.cos(a) * 0.62, Math.sin(a) * 0.62);
        t.rotation.z = a - Math.PI / 2;
      }
      add(gear, new CylinderGeometry(0.13, 0.13, 0.3, 20), dark).rotation.x = Math.PI / 2;
      gear.position.y = 0.76;
      g.add(gear);
      add(g, new BoxGeometry(0.8, 0.08, 0.5), dark, 0, 0.04);
    } else if (code === 'A') {
      add(g, new RoundedBoxGeometry(1.6, 1.1, 0.1, 2, 0.05), soft, 0, 0.62);
      add(g, new BoxGeometry(1.6, 0.2, 0.12), main, 0, 1.06);
      for (let i = 0; i < 3; i++) add(g, new SphereGeometry(0.04, 10, 8), dark, -0.68 + i * 0.13, 1.06, 0.07);
      add(g, new BoxGeometry(0.55, 0.55, 0.04), main, -0.42, 0.56, 0.06);
      for (let i = 0; i < 3; i++) add(g, new BoxGeometry(0.62, 0.07, 0.04), dark, 0.32, 0.76 - i * 0.2, 0.06);
    } else {
      for (let i = 0; i < 3; i++) add(g, new BoxGeometry(1, 1.25, 0.05), i ? soft : main, 0.14 * i - 0.14, 0.66, -0.16 * i).rotation.y = -0.12;
      for (let i = 0; i < 4; i++) add(g, new BoxGeometry(i === 3 ? 0.4 : 0.7, 0.06, 0.03), dark, i === 3 ? -0.29 : -0.14, 1.02 - i * 0.22, 0.05).rotation.y = -0.12;
    }
    return g;
  }

  function wire(points: Vector3[], c: Color, radius: number, delay: number, mtd: string | null, surface: string | null, opacity = 1) {
    const curve = new CatmullRomCurve3(points);
    const material = new MeshBasicMaterial({ color: c, toneMapped: false });
    const mesh = new Mesh(new TubeGeometry(curve, 36, radius, 6), material);
    world.add(mesh);
    if (mtd) track(material, mtd, surface, opacity);
    wires.push({ mesh, delay, total: mesh.geometry.index!.count });
    return curve;
  }

  /* ---------- 장면 짓기 ---------- */
  function clear() {
    world.traverse((o) => {
      const m = o as Mesh;
      if (o instanceof Sprite) { o.material.map?.dispose(); o.material.dispose(); }
      else if (m.isMesh) { m.geometry.dispose(); (m.material as Material).dispose(); }
    });
    world.clear();
    traced = []; pickable = []; wires = []; packets = []; signs = [];
  }

  function build() {
    if (!last) return;
    clear();
    css = getComputedStyle(host);
    const text = (n: string) => css.getPropertyValue(n).trim();
    const surfaceColor = color('--surface'), atk = color('--atk'), def = color('--def'), ink = color('--text');
    const isDark = document.documentElement.dataset.theme === 'dark';
    ambient.intensity = isDark ? 1.3 : 1.55;
    sun.intensity = isDark ? 2 : 1.75;
    scene.background = color('--bg');
    const at = narrow ? NARROW : WIDE;

    // 바닥판
    const [bw, bd, bz] = narrow ? [11.4, 21, 0.9] : [21.4, 13.6, 0.7];
    add(world, new RoundedBoxGeometry(bw, 0.4, bd, 3, 0.18), solid(color(isDark ? '--surface-2' : '--border')), 0, -0.75, bz);
    const table = add(world, new PlaneGeometry(200, 200), new MeshBasicMaterial({ color: color('--bg') }), 0, -0.96);
    table.rotation.x = -Math.PI / 2;

    // 가운데 컴퓨팅 시스템
    const [cx, cz] = at.core;
    const core = new Group();
    core.position.set(cx, -0.55, cz);
    world.add(core);
    add(core, new CylinderGeometry(1.45, 1.6, 0.55, 48), solid(atk), 0, 0.27);
    add(core, new CylinderGeometry(1.3, 1.3, 0.1, 48), solid(surfaceColor), 0, 0.58);
    add(core, new RoundedBoxGeometry(1.5, 0.95, 0.12, 3, 0.05), solid(ink), 0, 1.45, -0.1);
    add(core, new BoxGeometry(1.34, 0.79, 0.02), solid(atk, { emissive: atk, emissiveIntensity: 0.35 }), 0, 1.45, -0.03);
    add(core, new CylinderGeometry(0.08, 0.08, 0.4), solid(ink), 0, 0.82, -0.1);
    add(core, new RoundedBoxGeometry(0.95, 0.07, 0.36, 2, 0.03), solid(ink), 0, 0.66, 0.42);
    const heart = new Vector3(cx, 0.95, cz);
    const title = sign(last.attack, { fill: text('--atk'), ink: text('--on-atk'), mono: true }, 0.8);
    title.sprite.position.set(cx, 2.2, cz);
    title.sprite.scale.set(title.w, title.h, 1);
    world.add(title.sprite);

    SECTIONS.forEach((code, n) => {
      const mine = last!.surfaces.filter((s) => s.section === code), hit = mine.length > 0;
      const [x, z] = at[code], tone = color(`--${code}`);
      const grey = color('--border');
      const island = new Group();
      island.position.set(x, hit ? 0 : -0.25, z);
      world.add(island);
      const main = solid(hit ? tone : grey), soft = solid((hit ? tone : grey).clone().lerp(surfaceColor, 0.55)), dark = solid(hit ? ink : grey.clone().lerp(ink, 0.25));
      const width = narrow ? 5 : 5.5;
      add(island, new RoundedBoxGeometry(width, 0.42, 3.3, 3, 0.16), main, 0, -0.35);
      add(island, new RoundedBoxGeometry(width - 0.16, 0.16, 3.14, 3, 0.07), solid(surfaceColor), 0, -0.13);
      const m = model(code, main, soft, dark);
      m.position.set(0, -0.05, -0.85);
      island.add(m);
      const name = sign(options.names[code], { fill: text('--surface'), ink: text(hit ? '--text' : '--muted'), line: text(hit ? `--${code}` : '--border') }, 0.5);
      name.sprite.position.set(0, 0.12, 1.75);
      name.sprite.scale.set(name.w, name.h, 1);
      island.add(name.sprite);
      if (!hit) return;

      const names = [...new Set(mine.flatMap((s) => s.mtds.map((k) => k.mtd)))];
      const spots = new Map<string, Vector3>();
      const post = (count: number, side: number, make: (i: number) => { sprite: Sprite; w: number; h: number; key: string }) => {
        const made = Array.from({ length: count }, (_, i) => make(i));
        const step = Math.min(Math.max(0, ...made.map((m) => m.h)) * (narrow ? 1.7 : 1.3) + 0.06, 5 / count);   // 위에서 비스듬히 봐도 겹치지 않는 간격
        const px = side < 0 ? -1.1 : 1.6;
        if (count) add(island, new CylinderGeometry(0.045, 0.045, step * count + 0.3, 8), dark, px, (step * count + 0.3) / 2 - 0.05, 0.7);
        for (let i = 0; i < count; i++) {
          const s = made[i], y = 0.62 + (count - 1 - i) * step;
          const sx = side < 0 ? 0.4 - s.w / 2 : (narrow ? 0.6 : 0.95) + s.w / 2;   // 두 기둥의 표지판 사이를 띄워요
          s.sprite.position.set(sx, y, 0.8);
          s.sprite.scale.set(s.w, s.h, 1);
          island.add(s.sprite);
          signs.push({ sprite: s.sprite, w: s.w, h: s.h, delay: 0.25 + n * 0.12 + i * 0.07 + (side > 0 ? 0.5 : 0) });
          spots.set(s.key, new Vector3(x + sx, y, z + 0.75));
        }
      };
      post(mine.length, -1, (i) => {
        const s = sign(mine[i].what, { fill: text('--surface'), ink: text('--text'), line: text('--atk'), note: mine[i].mtds.length ? undefined : host.dataset.none });
        track(s.sprite.material, null, mine[i].what);
        return { ...s, key: `s:${mine[i].what}` };
      });
      post(names.length, 1, (i) => {
        const s = sign(names[i], { fill: text('--def'), ink: text('--on-def'), mono: true });
        s.sprite.userData.mtd = names[i];
        pickable.push(s.sprite);
        track(s.sprite.material, names[i], null);
        return { ...s, key: `m:${names[i]}` };
      });

      // 공격 선: 영역까지 하나로 날아가서 공격 표면마다 갈라져요
      mine.forEach((s, i) => {
        const end = spots.get(`s:${s.what}`)!, mid = heart.clone().lerp(end, 0.5);
        mid.y = Math.max(heart.y, end.y) + 1.5;
        const curve = wire([heart, mid, end], atk, 0.035, n * 0.12 + i * 0.05, null, null);
        const ball = new Mesh(new SphereGeometry(0.1, 12, 10), new MeshBasicMaterial({ color: atk, toneMapped: false }));
        world.add(ball);
        packets.push({ mesh: ball, curve, offset: (n * 0.21 + i * 0.34) % 1 });
        s.mtds.forEach((k) => {
          const from = spots.get(`m:${k.mtd}`)!, bow = from.clone().lerp(end, 0.5);
          bow.z += 0.25;
          wire([from, bow, end], def, 0.03, 0.8 + n * 0.12 + i * 0.05, k.mtd, s.what, 0.8);
        });
      });
    });
    trace(current);
  }

  function trace(mtd: string | null) {
    current = mtd;
    const covered = new Set(traced.filter((t) => t.mtd === mtd && t.surface).map((t) => t.surface));
    for (const t of traced) {
      const on = !mtd || t.mtd === mtd || (t.mtd === null && covered.has(t.surface));
      t.material.opacity = on ? (mtd ? 1 : t.base) : 0.14;
    }
    draw();
  }

  /* ---------- 그리기 ---------- */
  function fit() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    const next = w < 640;
    const changed = next !== narrow;
    narrow = next;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (changed || !camera.userData.set) { resetView(); if (changed) build(); }
    draw();
  }
  function resetView() {
    camera.userData.set = true;
    const target = new Vector3(0, 0.2, narrow ? 1 : 0.5);
    const across = narrow ? 11.2 : 21.6, tan = Math.tan((camera.fov * Math.PI) / 360);
    // 가로 폭과 세로 높이가 모두 들어오는 거리
    const distance = Math.max(across / 2 / tan / camera.aspect + (narrow ? 5 : 3.5), (narrow ? 18.5 : 12) / 2 / tan);
    camera.userData.distance = distance;
    controls.minDistance = controls.maxDistance = distance;
    controls.target.copy(target);
    camera.position.copy(target).add(new Vector3(0, narrow ? 1.35 : 0.92, 1).normalize().multiplyScalar(distance));
    controls.update();
    draw();
  }
  const ease = (t: number) => 1 - (1 - Math.min(1, Math.max(0, t))) ** 3;
  function pose(now: number) {
    const age = still.matches ? 99 : (now - born) / 1000;
    for (const w of wires) w.mesh.geometry.setDrawRange(0, Math.floor((w.total * ease((age - w.delay) / 0.6)) / 36) * 36);
    for (const s of signs) { const k = Math.max(0.001, ease((age - s.delay) / 0.4)); s.sprite.scale.set(s.w * k, s.h * k, 1); }
    for (const p of packets) {
      const t = (age * 0.45 + p.offset) % 1;
      p.mesh.visible = !still.matches && age > 1.2;
      p.mesh.position.copy(p.curve.getPointAt(t));
      p.mesh.scale.setScalar(Math.sin(t * Math.PI) * 0.7 + 0.3);
    }
  }
  function draw() { if (active && last) { pose(performance.now()); renderer.render(scene, camera); } }
  function loop() {
    frame = 0;
    if (!active || !onScreen) return;
    controls.update();
    draw();
    if (!still.matches) frame = requestAnimationFrame(loop);
  }
  const wake = () => { if (!frame && active && onScreen) frame = requestAnimationFrame(loop); };
  controls.addEventListener('change', () => {
    // 옆으로 돌리면 바닥판이 길어 보이니 조금 물러나서 다 보이게 해요
    if (!narrow) controls.minDistance = controls.maxDistance = camera.userData.distance * (1 + 0.45 * controls.getAzimuthalAngle() ** 2);
  });
  controls.addEventListener('change', () => { if (still.matches) draw(); });
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; wake(); }).observe(host);
  new ResizeObserver(fit).observe(host);
  new MutationObserver(() => { build(); draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  document.fonts?.ready.then(() => { build(); draw(); });

  /* ---------- 마우스와 손가락 ---------- */
  const ray = new Raycaster(), point = new Vector2();
  const hitTest = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    point.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(point, camera);
    return (ray.intersectObjects(pickable)[0]?.object.userData.mtd as string | undefined) ?? null;
  };
  let down: [number, number] | null = null, hovered: string | null = null;
  canvas.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointerup', (e) => {
    const mtd = down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6 ? hitTest(e) : null;
    down = null;
    if (mtd) options.onPick(mtd);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || e.buttons) return;
    const mtd = hitTest(e);
    canvas.style.cursor = mtd ? 'pointer' : 'grab';
    if (mtd !== hovered) options.onHover((hovered = mtd));
  });
  canvas.addEventListener('pointerleave', () => { if (hovered) options.onHover((hovered = null)); });

  return {
    show(result, animate) { last = result; current = null; born = animate ? performance.now() : -1e6; fit(); build(); draw(); },
    trace,
    setActive(on) { active = on; if (on) { fit(); wake(); } },
    resetView,
    snapshot() {
      const keep = born;
      if (performance.now() - born < 3000) born = performance.now() - 3000;
      draw();
      born = keep;
      const c = document.createElement('canvas');
      c.width = canvas.width;
      c.height = canvas.height;
      c.getContext('2d')!.drawImage(canvas, 0, 0);
      return c;
    },
  };
}
