// MTD-Diorama 화면 (웹 버전). 원본 PyQt5 프로그램의 네 화면(다이어그램, MTD 표, 영역 비율, 대응률)을 그대로 옮겼어요.
import { analyze, ATTACK_HEADER, compare, csvLine, MTD_HEADER, parseAttacks, parseMtds, type Attack, type CsvError, type Mtd, type Result, type Section } from '../lib/mtd-diorama/core';
import { ATTACK_CSV, MTD_CSV } from '../lib/mtd-diorama/dataset';
import { composeImage, paintStage } from '../lib/mtd-diorama/export-image';
import type { DioramaScene } from './mtd-diorama-scene';

type Lang = 'en' | 'ko';
const TEXT: Record<string, [en: string, ko: string]> = {
  intro: [
    'Moving Target Defense (MTD) keeps changing parts of a system so that what an attacker learned stops being true. Pick an attack to see what it hits, and which MTD strategies respond.',
    'MTD(Moving Target Defense)는 시스템의 일부를 계속 바꿔서, 공격자가 알아낸 정보를 쓸모없게 만드는 방어 방법이에요. 공격을 하나 고르면 어디를 노리는지, 어떤 MTD 전략이 대응하는지 보여줘요.',
  ],
  pick: ['Choose attack information', '공격 정보 고르기'],
  system: ['Computing System', '컴퓨팅 시스템'],
  idle: ['Not targeted by this attack', '이 공격이 노리지 않는 영역'],
  kAttack: ['Attack', '공격'],
  kSurface: ['Attack surface (what to move)', '공격 표면 (무엇을 바꿀까)'],
  kMtd: ['MTD strategy, click to trace it', 'MTD 전략, 누르면 연결을 따라가요'],
  shareTitle: ['Attack surfaces by section', '영역별 공격 표면'],
  rateTitle: ['Countermeasure rate per MTD', 'MTD별 대응률'],
  rateNote: ['Share of this attack’s surfaces that the strategy responds to.', '이 공격의 공격 표면 중 해당 전략이 대응하는 비율이에요.'],
  tableTitle: ['MTD components', 'MTD 구성 요소'],
  thSurface: ['Attack surface', '공격 표면'],
  thWhen: ['When to move', '언제 바꿀까'],
  thHow: ['How to move', '어떻게 바꿀까'],
  dataTitle: ['Try it with your own dataset', '내 데이터로 해보기'],
  dataNote: [
    'Add or remove rows and the diorama updates right away. Everything stays in this browser tab.',
    '줄을 추가하거나 지우면 디오라마에 바로 반영돼요. 데이터는 이 브라우저 탭 밖으로 나가지 않아요.',
  ],
  open: ['Open', '열기:'],
  apply: ['Apply CSV', 'CSV 적용하기'],
  viewMap: ['Map', '평면 지도'],
  resetView: ['Reset view', '시점 되돌리기'],
  save: ['Save image', '이미지로 저장'],
  download: ['Download PNG', 'PNG 내려받기'],
  close: ['Close', '닫기'],
  drag: ['Drag to turn the diorama. Click an MTD sign to trace it.', '끌면 디오라마가 돌아가요. MTD 표지판을 누르면 연결을 따라가요.'],
  compareWith: ['Compare with', '비교할 공격'],
  noCompare: ['No comparison', '비교 안 함'],
  overlapTitle: ['Attack surfaces of the two attacks', '두 공격의 공격 표면'],
  both: ['Both', '둘 다'],
  only: ['Only', '이 공격만:'],
  nothing: ['none', '없음'],
  kindAttack: ['Attack information', '공격 정보'],
  kindMtd: ['MTD strategy', 'MTD 전략'],
  fName: ['Name', '이름'],
  fSection: ['Section', '영역'],
  add: ['Add', '추가하기'],
  newName: ['new', '새로 만들기'],
  undo: ['Undo', '실행 취소'],
  remove: ['Remove', '지우기'],
  exists: ['is already in the list.', '은(는) 이미 목록에 있어요.'],
  lastRow: ['At least one row has to stay.', '적어도 한 줄은 남아 있어야 해요.'],
  csvTitle: ['Edit as CSV or open a file', 'CSV로 고치거나 파일 열기'],
  reset: ['Back to the paper’s dataset', '논문 데이터로 되돌리기'],
  applied: ['Dataset applied.', '적용했어요.'],
  aboutTitle: ['About this engine', '이 엔진에 대해'],
  about1: [
    'MTD-Diorama began as my master’s thesis and was extended in Sensors 24(13), 4369 (2024). It describes an MTD strategy by what to move, when to move and how to move, and links it to attack information through the attack surfaces they share.',
    'MTD-Diorama는 석사 학위 논문에서 시작해 Sensors 24(13), 4369 (2024) 논문으로 확장한 연구예요. MTD 전략을 무엇을, 언제, 어떻게 바꾸는지로 나눠 적고, 공격 정보와 겹치는 공격 표면을 기준으로 둘을 연결해요.',
  ],
  about2: [
    'The original is a desktop program written in Python and PyQt5. This page is its web version, loaded with the dataset printed in the paper.',
    '원본은 Python과 PyQt5로 만든 데스크톱 프로그램이고, 이 페이지는 논문에 실린 데이터셋을 넣은 웹 버전이에요.',
  ],
  paper: ['Read the paper (open access) ↗', '논문 읽기 (무료 공개) ↗'],
  rights: [
    'Korea Copyright Commission registration no. C-2026-072854 (original program). You are free to use this page online. Copying, modifying or redistributing its source code requires the author’s written permission.',
    '원본 프로그램 한국저작권위원회 등록번호 C-2026-072854. 온라인 사용은 자유예요. 소스 코드의 복사, 수정, 재배포에는 저작자의 서면 허락이 필요해요.',
  ],
  none: ['no MTD in dataset', '데이터에 대응 MTD 없음'],
  surfaces: ['surfaces', '공격 표면'],
  hint: ['Select an MTD strategy to trace what it protects.', 'MTD 전략을 누르면 무엇을 지키는지 따라가 볼 수 있어요.'],
  covers: ['responds to', '대응:'],
  empty: ['No MTD strategy in the dataset responds to this attack.', '데이터에 이 공격에 대응하는 MTD 전략이 없어요.'],
};
const HOW: Record<string, [string, string]> = {
  Shuffling: ['rearranges the existing values', '있던 값들의 자리를 서로 바꿔요'],
  Randomization: ['replaces the value with a random one', '값을 무작위 값으로 바꿔요'],
  Decoy: ['shows a fake value to mislead the attacker', '가짜 값을 보여줘서 공격자를 속여요'],
  Variation: ['switches to a different form of the same thing', '같은 역할의 다른 형태로 바꿔요'],
  Patternization: ['changes the value by a defined pattern', '정해둔 패턴에 따라 바꿔요'],
  'HW Switch': ['switches to different hardware', '다른 하드웨어로 전환해요'],
};
const NAMES: Record<Section, string> = { N: 'Network', S: 'Storage', O: 'OS Configuration', A: 'Application', L: 'Log' };
const ERRORS: Record<CsvError['code'], [string, string]> = {
  columns: ['a column is missing or empty', '빠지거나 빈 칸이 있어요'],
  section: ['the section code must be N, S, O, A or L', '영역 코드는 N, S, O, A, L 중 하나여야 해요'],
  name: ['the name must contain “MTD” (or “Attack” in the attack file)', '이름에 “MTD”(공격 파일은 “Attack”)가 들어가야 해요'],
  empty: ['there is no data', '데이터가 없어요'],
};
const SVG = 'http://www.w3.org/2000/svg';

const root = document.getElementById('mtd')!;
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const stage = $('stage'), wires = document.getElementById('wires')!;
const mtdBox = $<HTMLTextAreaElement>('csv-mtd'), attackBox = $<HTMLTextAreaElement>('csv-attack');

let lang: Lang = 'en';
let mtds: Mtd[] = parseMtds(MTD_CSV).data;
let attacks: Attack[] = parseAttacks(ATTACK_CSV).data;
let current = attacks[0].name;
let result: Result;
let pinned: string | null = null;
let versus = '';                                   // 비교할 공격 이름, 비교하지 않으면 빈 글자
let applied = { mtd: MTD_CSV, attack: ATTACK_CSV };  // 지금 화면에 반영된 데이터
let undoStack: (typeof applied)[] = [];
let kind: 'attack' | 'mtd' = 'attack';
let scene: DioramaScene | null = null;
let view: '3d' | 'map' = 'map';

const pickLang = (pair: [string, string]) => pair[lang === 'en' ? 0 : 1];
const t = (key: string) => pickLang(TEXT[key]);

// CSV에서 온 글자는 항상 textContent 로만 넣어요
function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = '', ...kids: Node[]): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  e.append(...kids);
  return e;
}
function svg(tag: string, attrs: Record<string, string | number>): SVGElement {
  const e = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  return e;
}

/* ---------- MTD 강조: 올리면 미리 보고, 누르면 고정 ---------- */
function mtdButton(name: string, cls: string): HTMLButtonElement {
  const b = el('button', cls, name);
  b.type = 'button';
  b.dataset.mtd = name;
  return b;
}
function highlight(name: string | null) {
  root.classList.toggle('tracing', !!name);
  const covered = result.rates.find((r) => r.mtd === name)?.covered ?? [];
  root.querySelectorAll<HTMLElement>('[data-mtd]').forEach((e) => {
    e.classList.toggle('on', e.dataset.mtd === name);
    if (e.tagName === 'BUTTON') e.setAttribute('aria-pressed', String(e.dataset.mtd === pinned));
  });
  root.querySelectorAll<HTMLElement>('[data-surface]').forEach((e) => e.classList.toggle('on', covered.includes(e.dataset.surface!)));
  scene?.trace(name && covered.length ? name : null);
}
function pin(name: string) {
  pinned = pinned === name ? null : name;
  highlight(pinned);
  drawDetail();
}
function drawDetail() {
  const box = $('detail');
  const rate = result.rates.find((r) => r.mtd === pinned);
  if (!rate) { box.replaceChildren(el('span', 'muted', t(result.rates.length ? 'hint' : 'empty'))); return; }
  // 같은 MTD라도 구성 요소마다 시점과 방법이 다를 수 있어서 줄마다 보여줘요
  const lines = result.surfaces.flatMap((s) => s.mtds.filter((m) => m.mtd === pinned).map((m) => {
    const how = HOW[m.how];
    return el('li', '', '', el('b', '', s.what), document.createTextNode(` · ${m.when} · ${m.how}${how ? ` (${pickLang(how)})` : ''}`));
  }));
  box.replaceChildren(el('p', '', '', el('b', 'mono', rate.mtd), document.createTextNode(` ${rate.covered.length}/${result.surfaces.length} · ${rate.rate.toFixed(1)}%`)), el('ul', '', '', ...lines));
}
const mtdOf = (e: Event) => (e.target as Element).closest<HTMLElement>('[data-mtd]')?.dataset.mtd ?? null;
root.addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse') highlight(mtdOf(e) ?? pinned); });
root.addEventListener('pointerleave', () => highlight(pinned));
root.addEventListener('click', (e) => {
  const name = mtdOf(e);
  if (name) pin(name);
});
root.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pinned) { pinned = null; highlight(null); drawDetail(); } });

/* ---------- 디오라마 ---------- */
function drawIslands() {
  $('core-attack').textContent = result.attack;
  stage.querySelectorAll<HTMLElement>('.island').forEach((island) => {
    const mine = result.surfaces.filter((s) => s.section === island.dataset.section);
    island.classList.toggle('hit', mine.length > 0);
    island.querySelector('.surfaces')!.replaceChildren(...mine.map((s) => {
      const chip = el('div', 'surface', s.what);
      chip.dataset.surface = s.what;
      if (!s.mtds.length) chip.append(el('small', '', t('none')));
      return chip;
    }));
    const names = [...new Set(mine.flatMap((s) => s.mtds.map((m) => m.mtd)))];
    island.querySelector('.answers')!.replaceChildren(...names.map((n) => mtdButton(n, 'answer mono')));
  });
}

/** 꺾이는 곳을 둥글게 한 직각 선 */
function elbow(points: [number, number][]): string {
  let d = `M${points[0]}`;
  for (let i = 1; i < points.length; i++) {
    const [px, py] = points[i - 1], [x, y] = points[i], next = points[i + 1];
    if (!next) { d += `L${x},${y}`; break; }
    const a = Math.hypot(x - px, y - py), b = Math.hypot(next[0] - x, next[1] - y);
    const r = Math.min(10, a / 2, b / 2);
    if (!r) continue;
    d += `L${x + ((px - x) / a) * r},${y + ((py - y) / a) * r}Q${x},${y} ${x + ((next[0] - x) / b) * r},${y + ((next[1] - y) / b) * r}`;
  }
  return d;
}

function drawWires(animate = false) {
  const base = stage.getBoundingClientRect();
  if (!base.width) return;
  const box = (e: Element) => {
    const r = e.getBoundingClientRect();
    return { l: r.left - base.left, r: r.right - base.left, t: r.top - base.top, b: r.bottom - base.top, cx: r.left + r.width / 2 - base.left, cy: r.top + r.height / 2 - base.top };
  };
  const core = box($('core'));
  const stacked = getComputedStyle(stage).getPropertyValue('--stacked').trim() === '1';
  const out: SVGElement[] = [];
  const line = (d: string, cls: string, delay: number, data: Record<string, string> = {}) => {
    const p = svg('path', { d, class: cls, pathLength: 1, style: `--d:${delay}s` });
    Object.assign(p.dataset, data);
    out.push(p);
  };

  stage.querySelectorAll<HTMLElement>('.island.hit').forEach((island, n) => {
    const b = box(island), code = island.dataset.section as Section;
    const right = !stacked && (code === 'N' || code === 'O');   // 가운데를 바라보는 쪽에 통로를 둬요
    const gutter = right ? b.r - 14 : b.l + 14;
    const chips = [...island.querySelectorAll<HTMLElement>('.surface')];
    const start = 0.12 * n;

    let trunk: [number, number][];
    if (stacked) {
      const y = b.t + 26;
      trunk = [[8, core.b - 20], [8, y], [gutter, y]];
      if (n === 0) line(elbow([[core.l, core.b - 20], [8, core.b - 20]]), 'atk', 0);
    } else if (code === 'N' || code === 'S') {
      trunk = [[right ? core.l : core.r, core.cy], [gutter, core.cy]];
    } else {
      const mid = (core.b + b.t) / 2;
      const from = core.cx + (code === 'O' ? -14 : code === 'L' ? 14 : 0);
      trunk = [[from, core.b], [from, mid], [gutter, mid], [gutter, b.t]];
    }
    line(elbow(trunk), 'atk', start);

    chips.forEach((chip, i) => {
      const c = box(chip), entry = trunk[trunk.length - 1][1];
      line(elbow([[gutter, entry], [gutter, c.cy], [right ? c.r : c.l, c.cy]]), 'atk thin', start + 0.35 + i * 0.05);
      const surface = result.surfaces.find((s) => s.what === chip.dataset.surface)!;
      surface.mtds.forEach((m) => {
        const target = island.querySelector(`.answer[data-mtd="${CSS.escape(m.mtd)}"]`);
        if (!target) return;
        const a = box(target);
        const x1 = right ? a.r : a.l, x2 = right ? c.l : c.r, k = (x2 - x1) / 2;
        line(`M${x1},${a.cy}C${x1 + k},${a.cy} ${x2 - k},${c.cy} ${x2},${c.cy}`, 'def', start + 0.75 + i * 0.08, { mtd: m.mtd });
      });
    });
  });
  wires.setAttribute('viewBox', `0 0 ${base.width} ${base.height}`);
  wires.classList.toggle('draw', animate);
  wires.replaceChildren(...out);
}

/* ---------- 차트 ---------- */
function drawShare() {
  const total = result.surfaces.length, R = 54, C = 2 * Math.PI * R;
  const ring = svg('svg', { viewBox: '0 0 140 140', role: 'img', 'aria-label': result.share.map((s) => `${NAMES[s.section]} ${s.whats.length}/${total}`).join(', ') });
  let at = 0;
  for (const s of result.share) {
    const len = (s.whats.length / total) * C, gap = result.share.length > 1 ? 2 : 0;
    const arc = svg('circle', { cx: 70, cy: 70, r: R, class: `sec-${s.section}`, 'stroke-dasharray': `${len - gap} ${C - len + gap}`, 'stroke-dashoffset': -at, transform: 'rotate(-90 70 70)' });
    const tip = svg('title', {});
    tip.textContent = `${NAMES[s.section]}: ${s.whats.join(', ')}`;
    arc.append(tip);
    ring.append(arc);
    at += len;
  }
  const num = svg('text', { x: 70, y: 72, class: 'big' });
  num.textContent = String(total);
  const unit = svg('text', { x: 70, y: 92, class: 'unit' });
  unit.textContent = t('surfaces');
  ring.append(num, unit);
  const list = el('ul', '', '', ...result.share.map((s) => el('li', '', '',
    el('i', `dot sec-${s.section}`),
    el('div', '', '', el('b', '', NAMES[s.section]), el('span', 'pct', `${s.whats.length} · ${((s.whats.length / total) * 100).toFixed(0)}%`), el('small', 'muted', s.whats.join(', '))))));
  $('share').replaceChildren(ring, list);
}

/* ---------- 두 공격 비교 ---------- */
function drawVersus() {
  const others = attacks.filter((a) => a.name !== current);
  if (!others.some((a) => a.name === versus)) versus = '';
  const none = el('option', '', t('noCompare'));
  none.value = '';
  $('versus').replaceChildren(none, ...others.map((a) => el('option', '', a.name)));
  $<HTMLSelectElement>('versus').value = versus;
  $('overlap').hidden = !versus;
}
function drawComparison() {
  const c = compare(result, analyze(attacks.find((a) => a.name === versus)!, mtds), mtds);
  const legend = el('p', 'pair', '', el('i', 'k ans'), document.createTextNode(current), el('i', 'k second'), document.createTextNode(versus));
  $('rates').replaceChildren(legend, ...c.rates.map((r) => {
    const b = mtdButton(r.mtd, 'rate two');
    const bar = (value: number, cls: string) => {
      const fill = el('i', cls);
      fill.style.width = `${value}%`;
      return el('span', 'line', '', el('span', 'track', '', fill), el('b', '', `${value.toFixed(1)}%`));
    };
    b.replaceChildren(el('span', 'mono', r.mtd), el('span', 'bars', '', bar(r.a, ''), bar(r.b, 'second')));
    b.setAttribute('aria-label', `${r.mtd}: ${current} ${r.a.toFixed(1)}%, ${versus} ${r.b.toFixed(1)}%`);
    return b;
  }));
  const column = (title: string, whats: string[], cls = '') => el('div', cls, '', el('h3', '', `${title} (${whats.length})`),
    whats.length ? el('ul', '', '', ...whats.map((w) => el('li', '', w))) : el('p', 'muted', t('nothing')));
  $('overlap-body').replaceChildren(column(`${t('only')} ${current}`, c.onlyA), column(t('both'), c.both, 'both'), column(`${t('only')} ${versus}`, c.onlyB));
}
$('versus').addEventListener('change', (e) => {
  versus = (e.target as HTMLSelectElement).value;
  pinned = null;
  drawVersus();
  drawRates();
  drawDetail();
  highlight(null);
});

function drawRates() {
  if (versus) { drawComparison(); return; }
  $('rates').replaceChildren(...result.rates.map((r) => {
    const b = mtdButton(r.mtd, 'rate');
    const fill = el('i');
    fill.style.width = `${r.rate}%`;
    b.replaceChildren(el('span', 'mono', r.mtd), el('span', 'track', '', fill), el('b', '', `${r.rate.toFixed(1)}%`));
    b.title = r.covered.join(', ');
    return b;
  }));
  if (!result.rates.length) $('rates').append(el('p', 'muted', t('empty')));
}

function drawTable() {
  $('rows').replaceChildren(...result.surfaces.flatMap((s) => s.mtds.map((m) => {
    const name = el('td', 'mono', m.mtd);
    const tr = el('tr', '', '', name, el('td', '', s.what), el('td', '', m.when), el('td', '', m.how));
    tr.dataset.mtd = m.mtd;
    return tr;
  })));
}

/* ---------- 전체 그리기 ---------- */
function drawAttacks() {
  $('attacks').replaceChildren(...attacks.map((a) => {
    const b = el('button', 'attack', '', el('span', 'mono', a.name), el('small', '', NAMES_LIST(a)));
    b.type = 'button';
    b.setAttribute('aria-pressed', String(a.name === current));
    b.addEventListener('click', () => {
      current = a.name;
      pinned = null;
      if (kind === 'attack') $<HTMLSelectElement>('f-name').value = current;
      $('attacks').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      render(true);
    });
    return b;
  }));
}
const NAMES_LIST = (a: Attack) => {
  const n = new Set(a.surfaces.map((s) => s.what)).size;
  return lang === 'en' ? `${n} attack surface${n === 1 ? '' : 's'}` : `공격 표면 ${n}개`;
};

function render(animate = false) {
  result = analyze(attacks.find((a) => a.name === current)!, mtds);
  drawVersus();
  drawIslands();
  drawShare();
  drawRates();
  drawTable();
  drawDetail();
  drawWires(animate);
  scene?.show(result, animate);
  highlight(pinned);
}

/* ---------- 3D 보기와 평면 지도 ---------- */
async function setView(next: typeof view) {
  if (next === '3d' && !scene) {
    try {
      $('scene').dataset.none = t('none');
      $('scene').hidden = false;
      const { createScene } = await import('./mtd-diorama-scene');
      scene = createScene($('scene'), { names: NAMES, onHover: (m) => highlight(m ?? pinned), onPick: pin });
      scene.show(result, true);
    } catch {
      // WebGL 을 쓸 수 없는 브라우저에서는 평면 지도만 보여줘요
      next = 'map';
      $('view').hidden = true;
    }
  }
  view = next;
  $('scene').hidden = $('drag').hidden = $('home').hidden = view !== '3d';
  stage.hidden = view === '3d';
  root.querySelectorAll<HTMLElement>('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
  scene?.setActive(view === '3d');
  if (view === 'map') drawWires();
  else scene?.trace(pinned);
}
root.querySelectorAll<HTMLElement>('[data-view]').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view as typeof view)));
$('home').addEventListener('click', () => scene?.resetView());

/* ---------- 이미지 저장 ---------- */
$('save').addEventListener('click', () => {
  const diagram = view === '3d' && scene ? scene.snapshot() : paintStage(stage, 2);
  composeImage(diagram, result, root, t('rateTitle')).toBlob((blob) => {
    if (!blob) return;
    const image = $<HTMLImageElement>('shot-img'), link = $<HTMLAnchorElement>('shot-save');
    if (image.src) URL.revokeObjectURL(image.src);
    image.src = link.href = URL.createObjectURL(blob);
    image.alt = `MTD-Diorama ${current}`;
    link.download = `mtd-diorama-${current.replace(/[^\w-]+/g, '_')}.png`;
    $<HTMLDialogElement>('shot').showModal();
  });
});
$('shot-close').addEventListener('click', () => $<HTMLDialogElement>('shot').close());
$('shot').addEventListener('click', (e) => { if (e.target === e.currentTarget) $<HTMLDialogElement>('shot').close(); });

function setLang(next: Lang) {
  lang = next;
  root.lang = next;
  root.querySelectorAll<HTMLElement>('[data-t]').forEach((e) => { e.textContent = t(e.dataset.t!); });
  root.querySelectorAll<HTMLElement>('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === next)));
  $('msg').replaceChildren();
  $('scene').dataset.none = t('none');
  drawAttacks();
  drawForm();
  render();
}
root.querySelectorAll<HTMLElement>('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang as Lang)));

/* ---------- 내 데이터 ---------- */
function apply() {
  const m = parseMtds(mtdBox.value), a = parseAttacks(attackBox.value);
  const errors = [...m.errors.map((e) => ['MTD.csv', e] as const), ...a.errors.map((e) => ['Attack_Info.csv', e] as const)];
  if (errors.length) {
    $('msg').replaceChildren(...errors.slice(0, 6).map(([file, e]) => el('p', 'err', `✕ ${file} ${lang === 'en' ? `line ${e.line}` : `${e.line}번째 줄`}: ${pickLang(ERRORS[e.code])}`)));
    return false;
  }
  if (mtdBox.value !== applied.mtd || attackBox.value !== applied.attack) {
    undoStack = [...undoStack.slice(-19), applied];
    applied = { mtd: mtdBox.value, attack: attackBox.value };
  }
  mtds = m.data;
  attacks = a.data;
  if (!attacks.some((x) => x.name === current)) current = attacks[0].name;
  pinned = null;
  drawAttacks();
  drawForm();
  render(true);
  $('msg').replaceChildren(el('p', 'ok', `✓ ${t('applied')} MTD ${mtds.length}, Attack ${attacks.length}`));
  return true;
}
const say = (text: string) => $('msg').replaceChildren(el('p', 'err', `✕ ${text}`));

type Row = { name: string; section: Section; what: string; when?: string; how?: string };
const rowsOf = (k: typeof kind): Row[] => (k === 'mtd'
  ? mtds.flatMap((m) => m.moves.map((x) => ({ name: m.name, ...x })))
  : attacks.flatMap((a) => a.surfaces.map((x) => ({ name: a.name, ...x }))));
function writeRows(rows: Row[]) {
  const text = [kind === 'mtd' ? MTD_HEADER : ATTACK_HEADER, ...rows.map((r) => csvLine(kind === 'mtd' ? [r.name, r.section, r.what, r.when!, r.how!] : [r.name, r.section, r.what]))].join('\n') + '\n';
  mtdBox.value = applied.mtd;
  attackBox.value = applied.attack;
  (kind === 'mtd' ? mtdBox : attackBox).value = text;
  apply();
}
/** 비어 있는 다음 번호로 새 이름을 만들어요 (예: Attack_05) */
function nextName(): string {
  const names = new Set(rowsOf(kind).map((r) => r.name)), prefix = kind === 'mtd' ? 'MTD_' : 'Attack_';
  let n = names.size + 1;
  while (names.has(prefix + String(n).padStart(2, '0'))) n++;
  return prefix + String(n).padStart(2, '0');
}
function drawForm() {
  root.querySelectorAll<HTMLElement>('[data-kind]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.kind === kind)));
  $('add').classList.toggle('is-mtd', kind === 'mtd');
  const rows = rowsOf(kind), names = [...new Set(rows.map((r) => r.name))], fresh = nextName();
  const select = $<HTMLSelectElement>('f-name'), before = select.value;
  const option = el('option', '', `+ ${fresh} (${t('newName')})`);
  option.value = fresh;
  select.replaceChildren(...names.map((n) => el('option', '', n)), option);
  select.value = names.includes(before) ? before : kind === 'attack' ? current : names[0];
  $('whats').replaceChildren(...[...new Set([...rowsOf('attack'), ...rowsOf('mtd')].map((r) => r.what))].map((w) => { const o = el('option'); o.value = w; return o; }));
  if (!$('f-how').childElementCount) $('f-how').append(...Object.keys(HOW).map((h) => el('option', '', h)));
  $('rowset').replaceChildren(...names.map((n) => el('div', '', '', el('b', 'mono', n), ...rows.filter((r) => r.name === n).map((r) => {
    const x = el('button', '', '×');
    x.type = 'button';
    x.setAttribute('aria-label', `${t('remove')}: ${n} ${r.what}`);
    x.addEventListener('click', () => (rows.length > 1 ? writeRows(rows.filter((o) => o !== r)) : say(t('lastRow'))));
    return el('span', '', `${r.section} · ${r.what}${r.how ? ` · ${r.how}` : ''}`, x);
  }))));
  $<HTMLButtonElement>('undo').disabled = !undoStack.length;
}
root.querySelectorAll<HTMLElement>('[data-kind]').forEach((b) => b.addEventListener('click', () => { kind = b.dataset.kind as typeof kind; $('msg').replaceChildren(); drawForm(); }));
$('add').addEventListener('submit', (e) => {
  e.preventDefault();
  const value = (id: string) => $<HTMLInputElement | HTMLSelectElement>(id).value.trim();
  const row: Row = { name: value('f-name'), section: value('f-section') as Section, what: value('f-what'), when: value('f-when'), how: value('f-how') };
  if (!row.what) return;
  const rows = rowsOf(kind);
  if (rows.some((r) => r.name === row.name && r.what === row.what)) { say(`${row.name} · ${row.what} ${t('exists')}`); return; }
  const at = rows.findLastIndex((r) => r.name === row.name);
  if (kind === 'attack') current = row.name;
  writeRows(at < 0 ? [...rows, row] : rows.toSpliced(at + 1, 0, row));
  $<HTMLInputElement>('f-what').value = '';
});
$('undo').addEventListener('click', () => {
  const back = undoStack.pop();
  if (!back) return;
  applied = back;
  mtdBox.value = back.mtd;
  attackBox.value = back.attack;
  apply();
});
$('apply').addEventListener('click', apply);
$('reset').addEventListener('click', () => { mtdBox.value = MTD_CSV; attackBox.value = ATTACK_CSV; apply(); });
root.querySelectorAll<HTMLInputElement>('input[type=file]').forEach((input) => input.addEventListener('change', async () => {
  const file = input.files?.[0];
  if (file) $<HTMLTextAreaElement>(input.dataset.for!).value = await file.text();
  input.value = '';
}));

mtdBox.value = MTD_CSV;
attackBox.value = ATTACK_CSV;
setLang('en');
drawWires(true);
// 넓은 화면은 3D, 좁은 화면은 글자가 잘 보이는 평면 지도로 시작해요
setView(matchMedia('(min-width: 700px)').matches ? '3d' : 'map');
new ResizeObserver(() => drawWires()).observe(stage);
document.fonts?.ready.then(() => drawWires());
