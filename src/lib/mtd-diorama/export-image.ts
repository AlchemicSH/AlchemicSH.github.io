// 지금 화면의 다이어그램과 대응률을 PNG 한 장으로 그려요. 모두 브라우저 안에서 처리해요.
import type { Result } from './core';

/** 화면의 상자, 선, 글자를 같은 자리에 캔버스로 옮겨 그려요 (평면 지도용) */
export function paintStage(stage: HTMLElement, scale: number): HTMLCanvasElement {
  const base = stage.getBoundingClientRect();
  const c = document.createElement('canvas');
  c.width = Math.round(base.width * scale);
  c.height = Math.round(base.height * scale);
  const g = c.getContext('2d')!;
  g.scale(scale, scale);
  const place = (r: DOMRect) => [r.left - base.left, r.top - base.top, r.width, r.height] as const;
  const box = (e: Element) => {
    const s = getComputedStyle(e), [x, y, w, h] = place(e.getBoundingClientRect());
    if (!w || !h) return;
    const line = parseFloat(s.borderTopWidth) || 0;
    g.beginPath();
    g.roundRect(x + line / 2, y + line / 2, w - line, h - line, parseFloat(s.borderTopLeftRadius) || 0);
    g.fillStyle = s.backgroundColor;
    g.fill();
    g.setLineDash(s.borderTopStyle === 'dashed' ? [5, 4] : []);
    if (line) { g.lineWidth = line; g.strokeStyle = s.borderTopColor; g.stroke(); }
    g.setLineDash([]);
  };
  const paths = (svg: SVGSVGElement) => {
    const [x, y, w] = place(svg.getBoundingClientRect()), view = svg.viewBox.baseVal;
    const k = view.width ? w / view.width : 1;
    g.save();
    g.translate(x, y);
    g.scale(k, k);
    g.lineCap = g.lineJoin = 'round';
    svg.querySelectorAll('path').forEach((p) => {
      const s = getComputedStyle(p);
      g.globalAlpha = parseFloat(s.opacity);
      g.strokeStyle = s.stroke;
      g.lineWidth = parseFloat(s.strokeWidth);
      g.stroke(new Path2D(p.getAttribute('d')!));
    });
    g.restore();
  };
  g.fillStyle = getComputedStyle(stage).backgroundColor;
  g.fillRect(0, 0, base.width, base.height);
  stage.querySelectorAll('.island').forEach(box);
  stage.querySelectorAll<SVGSVGElement>('.wires').forEach(paths);
  stage.querySelectorAll('.core, .core b, .surface, .answer').forEach((e) => { g.globalAlpha = parseFloat(getComputedStyle(e).opacity); box(e); });
  g.globalAlpha = 1;
  stage.querySelectorAll<SVGSVGElement>('.core svg, .island h3 svg').forEach(paths);

  // 글자는 단어마다 화면에 놓인 자리를 읽어서 그려요 (줄바꿈이 그대로 유지돼요)
  const walker = document.createTreeWalker(stage, NodeFilter.SHOW_TEXT), range = document.createRange();
  g.textBaseline = 'middle';
  while (walker.nextNode()) {
    const node = walker.currentNode as Text, parent = node.parentElement!;
    if (!parent.getClientRects().length) continue;
    const s = getComputedStyle(parent);
    g.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
    g.fillStyle = s.color;
    g.globalAlpha = parseFloat(getComputedStyle(parent.closest('.surface, .answer') ?? parent).opacity);
    for (const word of node.data.matchAll(/\S+/g)) {
      range.setStart(node, word.index);
      range.setEnd(node, word.index + word[0].length);
      const [x, y, , h] = place(range.getBoundingClientRect());
      g.fillText(word[0], x, y + h / 2);
    }
  }
  return c;
}

export function composeImage(diagram: HTMLCanvasElement, result: Result, root: HTMLElement, label: string): HTMLCanvasElement {
  const css = getComputedStyle(root), v = (n: string) => css.getPropertyValue(n).trim();
  const W = 1600, pad = 60, inner = W - pad * 2;
  const portrait = diagram.height > diagram.width;
  const dw = portrait ? Math.min(inner, 900) : inner, dh = (diagram.height / diagram.width) * dw;
  const cols = 2, rows = Math.ceil(result.rates.length / cols), top = 150, barsY = top + dh + 80;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = Math.round(barsY + rows * 48 + 90);
  const g = c.getContext('2d')!;
  const sans = v('--font-sans'), mono = v('--font-mono');
  const write = (text: string, x: number, y: number, font: string, fill: string, align: CanvasTextAlign = 'left') => {
    g.font = font; g.fillStyle = fill; g.textAlign = align; g.fillText(text, x, y);
  };
  g.fillStyle = v('--surface');
  g.fillRect(0, 0, W, c.height);
  write('MTD-Diorama', pad, 92, `700 52px ${sans}`, v('--accent'));
  write(result.attack, W - pad, 92, `700 40px ${mono}`, v('--atk'), 'right');
  g.save();
  g.beginPath();
  g.roundRect((W - dw) / 2, top, dw, dh, 18);
  g.clip();
  g.drawImage(diagram, (W - dw) / 2, top, dw, dh);
  g.restore();
  write(label, pad, barsY - 24, `700 28px ${sans}`, v('--text'));
  const colW = (inner - 60) / cols;
  result.rates.forEach((r, i) => {
    const x = pad + (i % cols) * (colW + 60), y = barsY + Math.floor(i / cols) * 48 + 24, track = colW - 270;
    write(r.mtd, x, y + 8, `600 24px ${mono}`, v('--text'));
    g.fillStyle = v('--surface-2');
    g.fillRect(x + 150, y - 11, track, 22);
    g.fillStyle = v('--def');
    g.fillRect(x + 150, y - 11, (track * r.rate) / 100, 22);
    write(`${r.rate.toFixed(1)}%`, x + colW, y + 8, `700 24px ${sans}`, v('--text'), 'right');
  });
  write('www.softtrack.co.kr/projects/mtd-diorama', pad, c.height - 34, `400 22px ${mono}`, v('--muted'));
  return c;
}
