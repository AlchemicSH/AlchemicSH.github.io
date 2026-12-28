// MTD-Diorama: 공격 정보와 MTD 전략을 연결하는 계산 부분 (화면과 분리)
// 원본: MTD-Diorama (Python + PyQt5), 한국저작권위원회 등록번호 C-2026-072854
// Original program (c) 2022, web version (c) 2026 Se-Han Lee (C0D3_S). All rights reserved.

export const SECTIONS = ['N', 'S', 'O', 'A', 'L'] as const;
export type Section = (typeof SECTIONS)[number];
export type Move = { section: Section; what: string; when: string; how: string };
export type Mtd = { name: string; moves: Move[] };
export type Attack = { name: string; surfaces: { section: Section; what: string }[] };
export type Match = { mtd: string; when: string; how: string };
export type Surface = { section: Section; what: string; mtds: Match[] };
export type Result = {
  attack: string;
  surfaces: Surface[];
  /** 대응률(%) = 이 MTD가 대응하는 공격 표면 수 / 공격 표면 수 */
  rates: { mtd: string; covered: string[]; rate: number }[];
  share: { section: Section; whats: string[] }[];
};
export type CsvError = { line: number; code: 'columns' | 'section' | 'name' | 'empty' };

export const MTD_HEADER = 'Name,Section Code,What,When,How';
export const ATTACK_HEADER = 'Name,Section Code,Attack Surface';

function splitLine(line: string): string[] {
  const out: string[] = [];
  let cell = '', quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quoted) {
      if (c === '"' && line[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"' && cell === '') quoted = true;
    else if (c === ',') { out.push(cell.trim()); cell = ''; }
    else cell += c;
  }
  out.push(cell.trim());
  return out;
}

/** 이름에 key('MTD' 또는 'Attack')가 들어간 줄만 데이터로 읽어요. 첫 줄 제목은 건너뛰어요. */
function readRows(text: string, key: string, columns: number): { rows: string[][]; errors: CsvError[] } {
  const rows: string[][] = [], errors: CsvError[] = [];
  text.replace(/^\uFEFF/, '').split(/\r?\n/).forEach((line, i) => {
    if (!line.trim()) return;
    const cells = splitLine(line);
    if (i === 0 && cells[0].toLowerCase() === 'name') return;
    if (!cells[0].includes(key)) errors.push({ line: i + 1, code: 'name' });
    else if (cells.length < columns || cells.slice(0, columns).some((c) => !c)) errors.push({ line: i + 1, code: 'columns' });
    else if (!(SECTIONS as readonly string[]).includes(cells[1])) errors.push({ line: i + 1, code: 'section' });
    else rows.push(cells);
  });
  if (!rows.length && !errors.length) errors.push({ line: 1, code: 'empty' });
  return { rows, errors };
}

function group<T>(rows: string[][], toItem: (cells: string[]) => T): Map<string, T[]> {
  const map = new Map<string, T[]>();
  for (const r of rows) map.set(r[0], [...(map.get(r[0]) ?? []), toItem(r)]);
  return map;
}

export function parseMtds(text: string): { data: Mtd[]; errors: CsvError[] } {
  const { rows, errors } = readRows(text, 'MTD', 5);
  const map = group<Move>(rows, ([, s, what, when, how]) => ({ section: s as Section, what, when, how }));
  return { data: [...map].map(([name, moves]) => ({ name, moves })), errors };
}

export function parseAttacks(text: string): { data: Attack[]; errors: CsvError[] } {
  const { rows, errors } = readRows(text, 'Attack', 3);
  const map = group(rows, ([, s, what]) => ({ section: s as Section, what }));
  return { data: [...map].map(([name, surfaces]) => ({ name, surfaces })), errors };
}

export function analyze(attack: Attack, mtds: Mtd[]): Result {
  // 같은 공격 표면이 두 번 적혀 있으면 한 번만 세요
  const unique = attack.surfaces.filter((s, i, all) => all.findIndex((x) => x.what === s.what) === i);
  const surfaces = unique.map((s) => ({
    ...s,
    mtds: mtds.flatMap((m) => {
      const move = m.moves.find((x) => x.what === s.what);
      return move ? [{ mtd: m.name, when: move.when, how: move.how }] : [];
    }),
  }));
  const rates = mtds.flatMap((m) => {
    const covered = surfaces.filter((s) => s.mtds.some((x) => x.mtd === m.name)).map((s) => s.what);
    return covered.length ? [{ mtd: m.name, covered, rate: (covered.length / surfaces.length) * 100 }] : [];
  });
  const share = SECTIONS.flatMap((section) => {
    const whats = surfaces.filter((s) => s.section === section).map((s) => s.what);
    return whats.length ? [{ section, whats }] : [];
  });
  return { attack: attack.name, surfaces, rates, share };
}

export type Comparison = {
  onlyA: string[];
  both: string[];
  onlyB: string[];
  /** 두 공격에 대한 MTD별 대응률(%). 대응하지 않으면 0 */
  rates: { mtd: string; a: number; b: number }[];
};

export function compare(a: Result, b: Result, mtds: Mtd[]): Comparison {
  const inA = a.surfaces.map((s) => s.what), inB = b.surfaces.map((s) => s.what);
  const rateIn = (r: Result, name: string) => r.rates.find((x) => x.mtd === name)?.rate ?? 0;
  return {
    onlyA: inA.filter((w) => !inB.includes(w)),
    both: inA.filter((w) => inB.includes(w)),
    onlyB: inB.filter((w) => !inA.includes(w)),
    rates: mtds.map((m) => ({ mtd: m.name, a: rateIn(a, m.name), b: rateIn(b, m.name) })).filter((r) => r.a || r.b),
  };
}

/** 데이터 줄을 CSV 한 줄로 (쉼표나 따옴표가 있으면 따옴표로 감싸요) */
export function csvLine(cells: string[]): string {
  return cells.map((c) => (/[",]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c)).join(',');
}
