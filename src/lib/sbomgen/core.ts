// sbomgen core: SBOM minimum elements entered in a workbook (.xlsx rows)
// -> CycloneDX 1.7 / SPDX 2.3 JSON. Field names follow the
// "2026 Minimum Elements for a Software Bill of Materials" (CISA et al., v2.1).
// 프로그램 제호: SBOM 최소 구성요소 기반 CycloneDX·SPDX 변환 프로그램
// Copyright (c) 2026 Se-Han Lee (C0D3_S). All rights reserved.
//
// Pure functions only (no DOM, no network), so the same code runs in the
// browser and in tests. The page reads the .xlsx into rows and calls these.

import { SPDX_IDS } from './spdx-ids';

export const TOOL = { name: 'sbomgen', version: '1.0.0', url: 'https://www.softtrack.co.kr/tools/sbomgen/' };

export type Cell = string | number | boolean | Date | null | undefined;
export interface SheetIn { sheet: string; data: Cell[][] }

export type Level = 'info' | 'warn' | 'error';
export interface Msg { level: Level; text: string }

export type Unknown = 'unknown' | 'withheld';
export interface Product {
  name: string; version: string; producer: string; supplier: string;
  description: string; type: string;
  /** SBOM metadata (minimum elements) */
  sbomAuthor: string; sbomVersion: string; generationContext: string;
}
export interface Hash { alg: 'SHA-1' | 'SHA-256' | 'SHA-384' | 'SHA-512'; content: string }
export interface Component {
  row: number; ref: string; name: string; version: string; type: string;
  producer: string; supplier: string; author: string; purl: string; cpe: string; otherIds: string[]; hashes: Hash[];
  license: string; copyright: string; dependsOn: string[]; scope: string;
  sourceUrl: string; description: string; notes: string;
  /** values that didn't fit the schema: kept, never silently dropped */
  extras: { name: string; value: string }[];
  /** minimum elements the author explicitly marked as unknown / withheld */
  unknowns: Partial<Record<UField, Unknown>>;
}
export type UField = 'version' | 'producer' | 'identifiers' | 'hash' | 'license';
export interface Vuln {
  row: number; id: string; components: string[]; severity: string; score?: number;
  vector: string; status: string; justification: string; responses: string[]; detail: string;
  extras: { name: string; value: string }[];
}
export interface Model { product: Product; components: Component[]; vulns: Vuln[] }

// ---------------------------------------------------------------- enums
export const COMPONENT_TYPES = [
  'application', 'framework', 'library', 'container', 'platform', 'operating-system', 'device',
  'device-driver', 'firmware', 'file', 'machine-learning-model', 'data', 'cryptographic-asset',
];
export const SCOPES = ['required', 'optional', 'excluded'];
export const SEVERITIES = ['critical', 'high', 'medium', 'low', 'info', 'none', 'unknown'];
export const VEX_STATES = ['resolved', 'resolved_with_pedigree', 'exploitable', 'in_triage', 'false_positive', 'not_affected'];
export const VEX_JUSTIFICATIONS = [
  'code_not_present', 'code_not_reachable', 'requires_configuration', 'requires_dependency', 'requires_environment',
  'protected_by_compiler', 'protected_at_runtime', 'protected_at_perimeter', 'protected_by_mitigating_control',
];
export const VEX_RESPONSES = ['can_not_fix', 'will_not_fix', 'update', 'rollback', 'workaround_available'];

// ---------------------------------------------------------------- columns
// Each field accepts a few header spellings so users can rename columns a bit.
const norm = (s: unknown) => String(s ?? '').toLowerCase().replace(/\(.*?\)|[*]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

const COMPONENT_COLS: Record<string, string[]> = {
  name: ['name', 'component name', 'package name', 'package'],
  version: ['version', 'component version'],
  type: ['type', 'component type'],
  producer: ['producer', 'component producer', 'manufacturer', 'vendor'],
  supplier: ['supplier', 'supplier name', 'distributor'],
  author: ['author', 'authors'],
  purl: ['purl', 'package url'],
  cpe: ['cpe'],
  otherIds: ['other identifiers', 'other ids', 'other identifier', 'swhid', 'omnibor', 'gitoid'],
  hash: ['hash', 'sha 256', 'sha256', 'checksum', 'hash value'],
  license: ['license', 'licenses', 'license expression', 'spdx license'],
  copyright: ['copyright'],
  dependsOn: ['depends on', 'dependencies', 'dependson'],
  scope: ['scope'],
  sourceUrl: ['source url', 'download url', 'download location', 'url', 'source'],
  description: ['description'],
  notes: ['notes', 'note', 'comment', 'comments'],
};
const VULN_COLS: Record<string, string[]> = {
  id: ['id', 'vulnerability id', 'cve', 'cve id', 'advisory id'],
  component: ['component', 'affected component', 'affects', 'component name'],
  severity: ['severity'],
  score: ['cvss score', 'score'],
  vector: ['cvss vector', 'vector'],
  status: ['status', 'analysis state', 'vex status', 'state'],
  justification: ['justification'],
  response: ['response', 'responses'],
  detail: ['detail', 'details', 'analysis detail', 'notes'],
};
const PRODUCT_KEYS: Record<string, string[]> = {
  name: ['product name', 'name'],
  version: ['product version', 'version'],
  producer: ['producer', 'product producer', 'manufacturer'],
  supplier: ['supplier'],
  description: ['description'],
  sbomAuthor: ['sbom author', 'author', 'authors', 'prepared by'],
  sbomVersion: ['sbom version'],
  generationContext: ['generation context', 'sbom generation context', 'lifecycle', 'lifecycle phase'],
  type: ['type', 'product type'],
};

function findKey(map: Record<string, string[]>, header: unknown) {
  const h = norm(header);
  if (!h) return null;
  for (const [k, aliases] of Object.entries(map)) if (aliases.includes(h)) return k;
  return null;
}

const text = (v: Cell): string => {
  if (v == null) return '';
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return String(v).trim();
};

function pickSheet(sheets: SheetIn[], names: string[]) {
  return sheets.find((s) => names.includes(norm(s.sheet)));
}

/** Finds the header row (first row in the top 30 that has every required column). */
function headerRow(data: Cell[][], map: Record<string, string[]>, required: string[]) {
  for (let r = 0; r < Math.min(data.length, 30); r++) {
    const cols: Record<string, number> = {};
    (data[r] || []).forEach((h, c) => {
      const k = findKey(map, h);
      if (k && cols[k] === undefined) cols[k] = c;
    });
    if (required.every((k) => cols[k] !== undefined)) return { r, cols };
  }
  return null;
}

// ---------------------------------------------------------------- validators
const PURL_RE = /^pkg:[a-z.+-][a-z0-9.+-]*\/\S+$/i;
const CPE23_RE = /^cpe:2\.3:[aho*-](:[^:\s]+){10}$/i;
const CPE22_RE = /^cpe:\/[aho]:[^\s]*$/i;
const HASH_BY_LEN: Record<number, Hash['alg']> = { 40: 'SHA-1', 64: 'SHA-256', 96: 'SHA-384', 128: 'SHA-512' };

export function parseHash(raw: string): Hash | null {
  // accepts "abc…", "sha256:abc…" or "SHA-256: abc…"
  const m = raw.trim().match(/^(?:(sha-?(?:1|256|384|512))\s*[:=]\s*)?([0-9a-f]+)$/i);
  if (!m) return null;
  const alg = HASH_BY_LEN[m[2].length];
  if (!alg) return null;
  if (m[1] && m[1].replace('-', '').toLowerCase() !== alg.replace('-', '').toLowerCase()) return null;
  return { alg, content: m[2].toLowerCase() };
}

/** 'id' = one SPDX id, 'expression' = SPDX expression, 'name' = free text */
export function licenseKind(lic: string): 'id' | 'expression' | 'name' {
  if (SPDX_IDS.has(lic)) return 'id';
  const tokens = lic.replace(/[()]/g, ' ').split(/\s+/).filter(Boolean);
  if (tokens.length >= 3 && tokens.some((t) => /^(AND|OR|WITH)$/.test(t)) &&
      tokens.every((t) => /^(AND|OR|WITH)$/.test(t) || SPDX_IDS.has(t.replace(/\+$/, '')) || /^LicenseRef-[A-Za-z0-9.-]+$/.test(t)))
    return 'expression';
  return 'name';
}

/** "unknown" / "withheld" written in a cell = explicitly identified unknown information */
export function unknownOf(v: string): Unknown | null {
  const t = v.trim().toLowerCase();
  if (/^(unknown|noassertion|n\/a|\?)$/.test(t)) return 'unknown';
  if (/^(withheld|redacted|confidential)$/.test(t)) return 'withheld';
  return null;
}

/** SBOM Generation Context -> CycloneDX lifecycle phase */
export function lifecyclePhase(v: string): string | null {
  const t = v.trim().toLowerCase().replace(/[\s_]+/g, '-');
  const map: Record<string, string> = {
    'before-build': 'pre-build', 'pre-build': 'pre-build', prebuild: 'pre-build', source: 'pre-build',
    build: 'build', 'after-build': 'post-build', 'post-build': 'post-build', postbuild: 'post-build', binary: 'post-build',
    design: 'design', operations: 'operations', runtime: 'operations', discovery: 'discovery', decommission: 'decommission',
  };
  return map[t] || null;
}

const splitList = (s: string) => s.split(/[,;\n]/).map((x) => x.trim()).filter(Boolean);
const enumOf = (s: string) => s.trim().toLowerCase().replace(/[\s-]+/g, '_');

// ---------------------------------------------------------------- parse
export function parseWorkbook(sheets: SheetIn[], log: Msg[]): Model {
  const say = (level: Level, t: string) => log.push({ level, text: t });

  // ---- product (optional "Product" sheet: key in col A, value in col B)
  const product: Product = { name: '', version: '', producer: '', supplier: '', description: '', type: 'application', sbomAuthor: '', sbomVersion: '', generationContext: '' };
  const ps = pickSheet(sheets, ['product', 'product info', 'product information']);
  if (ps) {
    for (const row of ps.data) {
      const k = findKey(PRODUCT_KEYS, row?.[0]);
      const v = text(row?.[1]);
      if (!k || !v) continue;
      (product as any)[k] = v;
    }
    say('info', `Product sheet: ${product.name || '(no name)'} ${product.version}`.trim());
  }

  // ---- components
  let cs = pickSheet(sheets, ['components', 'component list', 'sbom', 'sbom components']);
  let hdr = cs && headerRow(cs.data, COMPONENT_COLS, ['name']);
  if (!hdr) {
    // fall back: any sheet with Name + Version headers
    for (const s of sheets) {
      const h = headerRow(s.data, COMPONENT_COLS, ['name', 'version']);
      if (h) { cs = s; hdr = h; break; }
    }
  }
  if (!cs || !hdr) throw new Error('No component sheet found. Expected a "Components" sheet with at least a "Name" column.');
  say('info', `Components: reading sheet "${cs.sheet}" (header on row ${hdr.r + 1})`);

  const components: Component[] = [];
  const usedRefs = new Set<string>();
  const seen = new Map<string, number>();
  let blank = 0;
  const get = (row: Cell[], cols: Record<string, number>, k: string) => (cols[k] === undefined ? '' : text(row[cols[k]]));

  for (let r = hdr.r + 1; r < cs.data.length; r++) {
    const row = cs.data[r] || [];
    const g = (k: string) => get(row, hdr!.cols, k);
    const name = g('name');
    if (!name) { if (row.some((c) => text(c))) blank++; continue; }
    const rowNo = r + 1;
    const c: Component = {
      row: rowNo, ref: '', name, version: g('version'), type: 'library', producer: g('producer'), supplier: g('supplier'), author: g('author'),
      purl: '', cpe: '', otherIds: [], hashes: [], license: g('license'), copyright: g('copyright'), dependsOn: splitList(g('dependsOn')),
      scope: '', sourceUrl: g('sourceUrl'), description: g('description'), notes: g('notes'), extras: [], unknowns: {},
    };
    // explicitly identified unknown / withheld information
    const mark = (f: UField, v: string) => { const u = unknownOf(v); if (u) c.unknowns[f] = u; return !!u; };
    if (mark('version', c.version)) c.version = '';
    if (mark('producer', c.producer)) c.producer = '';
    if (unknownOf(c.supplier)) c.supplier = '';
    if (mark('license', c.license)) c.license = '';
    if (!c.producer && c.supplier && !c.unknowns.producer) c.producer = c.supplier; // 2021-style sheets: Supplier only
    const keep = (field: string, value: string, why: string) => {
      c.extras.push({ name: `sbomgen:unparsed:${field}`, value });
      say('warn', `Row ${rowNo} (${name}): ${why} "${value}". Kept as a property.`);
    };

    const type = g('type').toLowerCase().replace(/\s+/g, '-');
    if (type && !COMPONENT_TYPES.includes(type)) keep('type', g('type'), 'unknown type');
    else if (type) c.type = type;

    const purl = g('purl');
    if (purl && !mark('identifiers', purl)) PURL_RE.test(purl) ? (c.purl = purl) : keep('purl', purl, 'not a valid purl');
    const cpe = g('cpe');
    if (cpe && !mark('identifiers', cpe)) CPE23_RE.test(cpe) || CPE22_RE.test(cpe) ? (c.cpe = cpe) : keep('cpe', cpe, 'not a valid CPE');
    c.otherIds = splitList(g('otherIds')).filter((x) => !unknownOf(x));
    if (c.purl || c.cpe || c.otherIds.length) delete c.unknowns.identifiers;
    if (!mark('hash', g('hash'))) for (const h of splitList(g('hash'))) {
      const parsed = parseHash(h);
      parsed ? c.hashes.push(parsed) : keep('hash', h, 'not a SHA-1/256/384/512 hex digest');
    }
    const scope = g('scope').toLowerCase();
    if (scope) SCOPES.includes(scope) ? (c.scope = scope) : keep('scope', g('scope'), 'unknown scope');
    if (c.sourceUrl && !/^[a-z][a-z0-9+.-]*:\/\//i.test(c.sourceUrl)) { keep('sourceUrl', c.sourceUrl, 'not a URL'); c.sourceUrl = ''; }

    if (!c.version && !c.unknowns.version) say('warn', `Row ${rowNo} (${name}): Component Version is blank. Write "unknown" or "withheld" if it is not available.`);

    const key = `${name.toLowerCase()}@${c.version.toLowerCase()}`;
    if (seen.has(key)) say('warn', `Row ${rowNo}: "${name} ${c.version}" duplicates row ${seen.get(key)}.`);
    else seen.set(key, rowNo);

    // stable, readable bom-ref
    let ref = c.purl || `${name}@${c.version || 'unknown'}`.replace(/\s+/g, '-');
    if (usedRefs.has(ref)) { let i = 2; while (usedRefs.has(`${ref}#${i}`)) i++; ref = `${ref}#${i}`; }
    usedRefs.add(ref);
    c.ref = ref;
    components.push(c);
  }
  if (!components.length) throw new Error(`Sheet "${cs.sheet}" has no component rows.`);
  say('info', `Components: ${components.length} row(s) read${blank ? `, ${blank} row(s) without a name skipped` : ''}`);
  const blankOf = (f: UField, has: (c: Component) => boolean) => components.filter((c) => !has(c) && !c.unknowns[f]).length;
  const nProd = blankOf('producer', (c) => !!c.producer);
  if (nProd) say('warn', `${nProd} component(s) have a blank Component Producer. Write "unknown" if the provenance is unclear.`);
  const nId = blankOf('identifiers', (c) => !!(c.purl || c.cpe || c.otherIds.length));
  if (nId) say('warn', `${nId} component(s) have no identifier (purl / CPE / other), so scanners can't match them to vulnerabilities.`);
  const nLic = blankOf('license', (c) => !!c.license);
  if (nLic) say('warn', `${nLic} component(s) have a blank Component License. Write "unknown" if it is not known.`);
  const nHash = blankOf('hash', (c) => c.hashes.length > 0);
  if (nHash) say('warn', `${nHash} component(s) have a blank Component Hash. Write "unknown" if you don't have the artifact.`);

  // resolve "Depends On" names -> refs
  const byName = (n: string) => {
    const [nm, ver] = n.split('@').map((x) => x.trim().toLowerCase());
    return components.filter((c) => c.name.toLowerCase() === nm && (!ver || c.version.toLowerCase() === ver));
  };
  for (const c of components) {
    const refs: string[] = [];
    for (const d of c.dependsOn) {
      const hit = components.find((x) => x.ref === d) ? [components.find((x) => x.ref === d)!] : byName(d);
      if (hit.length === 1) refs.push(hit[0].ref);
      else if (hit.length > 1) say('warn', `Row ${c.row} (${c.name}): dependency "${d}" is ambiguous; write it as name@version.`);
      else say('warn', `Row ${c.row} (${c.name}): dependency "${d}" is not in the component list.`);
    }
    c.dependsOn = [...new Set(refs)];
  }

  // ---- vulnerabilities (optional)
  const vulns: Vuln[] = [];
  const vs = pickSheet(sheets, ['vulnerabilities', 'vulnerability', 'vulns', 'vex']);
  const vh = vs && headerRow(vs.data, VULN_COLS, ['id', 'component']);
  if (vs && !vh) say('warn', `Sheet "${vs.sheet}" found but it has no "ID" + "Component" header. Skipped.`);
  if (vs && vh) {
    for (let r = vh.r + 1; r < vs.data.length; r++) {
      const row = vs.data[r] || [];
      const g = (k: string) => get(row, vh.cols, k);
      const id = g('id');
      if (!id) continue;
      const rowNo = r + 1;
      const v: Vuln = { row: rowNo, id, components: [], severity: '', vector: g('vector'), status: '', justification: '', responses: [], detail: g('detail'), extras: [] };
      const keep = (field: string, value: string, why: string) => {
        v.extras.push({ name: `sbomgen:unparsed:${field}`, value });
        say('warn', `Vulnerability row ${rowNo} (${id}): ${why} "${value}". Kept as a property.`);
      };
      for (const n of splitList(g('component'))) {
        const hit = components.find((x) => x.ref === n) ? [components.find((x) => x.ref === n)!] : byName(n);
        if (hit.length) v.components.push(...hit.map((h) => h.ref));
        else say('warn', `Vulnerability row ${rowNo} (${id}): component "${n}" is not in the component list.`);
      }
      const sev = g('severity').toLowerCase();
      if (sev) SEVERITIES.includes(sev) ? (v.severity = sev) : keep('severity', g('severity'), 'unknown severity');
      const score = g('score');
      if (score) { const n = Number(score); n >= 0 && n <= 10 ? (v.score = n) : keep('score', score, 'CVSS score must be 0-10'); }
      const st = g('status') && enumOf(g('status'));
      if (st) VEX_STATES.includes(st) ? (v.status = st) : keep('status', g('status'), 'unknown VEX status');
      const j = g('justification') && enumOf(g('justification'));
      if (j) VEX_JUSTIFICATIONS.includes(j) ? (v.justification = j) : keep('justification', g('justification'), 'unknown justification');
      for (const resp of splitList(g('response'))) {
        const e = enumOf(resp);
        VEX_RESPONSES.includes(e) ? v.responses.push(e) : keep('response', resp, 'unknown response');
      }
      if (!v.components.length) { say('warn', `Vulnerability row ${rowNo} (${id}): no matching component, skipped.`); continue; }
      vulns.push(v);
    }
    say('info', `Vulnerabilities: ${vulns.length} entr${vulns.length === 1 ? 'y' : 'ies'} read`);
  }

  return { product, components, vulns };
}

// ---------------------------------------------------------------- CycloneDX 1.7
const prune = <T>(o: T): T => {
  // drop empty strings / arrays / objects so the output stays tidy
  if (Array.isArray(o)) return o.map(prune).filter((x) => !isEmpty(x)) as any;
  if (o && typeof o === 'object') {
    const out: any = {};
    for (const [k, v] of Object.entries(o)) { const p = prune(v); if (!isEmpty(p)) out[k] = p; }
    return out;
  }
  return o;
};
const isEmpty = (x: unknown) => x === '' || x == null || (Array.isArray(x) && !x.length) || (typeof x === 'object' && !Array.isArray(x) && !Object.keys(x as object).length);

function cdxLicenses(lic: string) {
  if (!lic) return [];
  const k = licenseKind(lic);
  if (k === 'id') return [{ license: { id: lic } }];
  if (k === 'expression') return [{ expression: lic }];
  return [{ license: { name: lic } }];
}

function cvssMethod(vector: string) {
  if (/^CVSS:4/i.test(vector)) return 'CVSSv4';
  if (/^CVSS:3\.1/i.test(vector)) return 'CVSSv31';
  if (/^CVSS:3/i.test(vector)) return 'CVSSv3';
  if (/^AV:[LAN]\/AC:/i.test(vector)) return 'CVSSv2';
  return 'other';
}

export function cdxComponent(c: Component) {
  return prune({
    type: c.type, 'bom-ref': c.ref,
    supplier: (c.supplier || c.producer) ? { name: c.supplier || c.producer } : undefined,
    manufacturer: c.producer ? { name: c.producer } : undefined,
    authors: c.author ? splitList(c.author).map((name) => ({ name })) : undefined,
    name: c.name, version: c.version, description: c.description, scope: c.scope,
    hashes: c.hashes, licenses: cdxLicenses(c.license), copyright: c.copyright, cpe: c.cpe, purl: c.purl,
    omniborId: c.otherIds.filter((x) => /^gitoid:/i.test(x)),
    swhid: c.otherIds.filter((x) => /^swh:/i.test(x)),
    externalReferences: c.sourceUrl ? [{ type: 'distribution', url: c.sourceUrl }] : undefined,
    properties: [
      ...(c.notes ? [{ name: 'sbomgen:notes', value: c.notes }] : []),
      ...c.otherIds.filter((x) => !/^(gitoid|swh):/i.test(x)).map((value) => ({ name: 'sbomgen:identifier', value })),
      ...Object.entries(c.unknowns).map(([f, v]) => ({ name: `sbomgen:${v}`, value: f })),
      ...c.extras,
    ],
  });
}

function cdxVuln(v: Vuln) {
  const src = /^CVE-\d{4}-\d+$/i.test(v.id) ? { name: 'NVD', url: `https://nvd.nist.gov/vuln/detail/${v.id.toUpperCase()}` }
    : /^GHSA-/i.test(v.id) ? { name: 'GitHub', url: `https://github.com/advisories/${v.id}` } : undefined;
  return prune({
    'bom-ref': `vuln:${v.id}:${v.row}`, id: v.id, source: src,
    ratings: v.severity || v.score !== undefined || v.vector
      ? [{ score: v.score, severity: v.severity, method: v.vector ? cvssMethod(v.vector) : undefined, vector: v.vector }] : undefined,
    analysis: v.status || v.justification || v.responses.length || v.detail
      ? { state: v.status, justification: v.justification, response: v.responses, detail: v.detail } : undefined,
    affects: [...new Set(v.components)].map((ref) => ({ ref })),
    properties: v.extras,
  });
}

function toolEntry() {
  return { type: 'application', name: TOOL.name, version: TOOL.version, externalReferences: [{ type: 'website', url: TOOL.url }] };
}

function dependencyGraph(rootRef: string, comps: Component[]) {
  const childRefs = new Set(comps.flatMap((c) => c.dependsOn));
  const top = comps.filter((c) => !childRefs.has(c.ref)).map((c) => c.ref);
  return [{ ref: rootRef, dependsOn: top }, ...comps.map((c) => ({ ref: c.ref, dependsOn: c.dependsOn }))];
}

export const uuid = () =>
  (globalThis.crypto && 'randomUUID' in globalThis.crypto) ? globalThis.crypto.randomUUID()
    : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (ch) => { const r = (Math.random() * 16) | 0; return (ch === 'x' ? r : (r & 3) | 8).toString(16); });
const nowIso = () => new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');

function needProduct(m: Model) {
  if (!m.product.name) throw new Error('Product name is missing. Fill in the Product sheet or type it on the page.');
}

/** SBOM Version: integer for CycloneDX; anything else is kept as a property */
const sbomVersionInt = (v: string) => (/^\d+$/.test(v.trim()) && Number(v) >= 1 ? Number(v) : 1);

export function toCycloneDX(m: Model) {
  needProduct(m);
  const root = 'product';
  const p = m.product;
  const phase = p.generationContext && lifecyclePhase(p.generationContext);
  return {
    bomFormat: 'CycloneDX',
    specVersion: '1.7',
    serialNumber: `urn:uuid:${uuid()}`,
    version: sbomVersionInt(p.sbomVersion),
    metadata: prune({
      timestamp: nowIso(),
      lifecycles: p.generationContext ? [phase ? { phase } : { name: p.generationContext }] : undefined,
      tools: { components: [toolEntry()] },
      authors: p.sbomAuthor ? [{ name: p.sbomAuthor }] : undefined,
      component: {
        type: COMPONENT_TYPES.includes(p.type) ? p.type : 'application', 'bom-ref': root, name: p.name, version: p.version,
        supplier: (p.supplier || p.producer) ? { name: p.supplier || p.producer } : undefined,
        manufacturer: p.producer ? { name: p.producer } : undefined,
        description: p.description,
      },
      manufacturer: p.producer ? { name: p.producer } : undefined,
      supplier: (p.supplier || p.producer) ? { name: p.supplier || p.producer } : undefined,
      properties: p.sbomVersion && sbomVersionInt(p.sbomVersion) !== Number(p.sbomVersion)
        ? [{ name: 'sbomgen:sbom-version', value: p.sbomVersion }] : undefined,
    }),
    components: m.components.map(cdxComponent),
    dependencies: dependencyGraph(root, m.components),
    ...(m.vulns.length ? { vulnerabilities: m.vulns.map(cdxVuln) } : {}),
  };
}

// ---------------------------------------------------------------- SPDX 2.3
const spdxSafe = (s: string) => s.replace(/[^A-Za-z0-9.-]+/g, '-').replace(/^-+|-+$/g, '') || 'x';
const SPDX_PURPOSE: Record<string, string> = {
  application: 'APPLICATION', framework: 'FRAMEWORK', library: 'LIBRARY', container: 'CONTAINER', platform: 'OTHER',
  'operating-system': 'OPERATING-SYSTEM', device: 'DEVICE', 'device-driver': 'OTHER', firmware: 'FIRMWARE', file: 'FILE',
  'machine-learning-model': 'OTHER', data: 'OTHER', 'cryptographic-asset': 'OTHER',
};

export function toSPDX(m: Model, log: Msg[]) {
  needProduct(m);
  const p = m.product;
  const ids = new Map<string, string>();
  const used = new Set<string>();
  const spdxId = (ref: string, base: string) => {
    let id = `SPDXRef-${spdxSafe(base)}`;
    if (used.has(id)) { let i = 2; while (used.has(`${id}-${i}`)) i++; id = `${id}-${i}`; }
    used.add(id); ids.set(ref, id); return id;
  };
  const extracted = new Map<string, string>(); // license name -> LicenseRef id
  const spdxLicense = (lic: string) => {
    if (!lic) return 'NOASSERTION';
    const k = licenseKind(lic);
    if (k !== 'name') return lic;
    if (!extracted.has(lic)) extracted.set(lic, `LicenseRef-${spdxSafe(lic)}`);
    return extracted.get(lic)!;
  };
  const org = (s: string) => (s ? `Organization: ${s}` : 'NOASSERTION');

  const rootId = spdxId('product', `Product-${p.name}`);
  const packages: any[] = [prune({
    SPDXID: rootId, name: p.name, versionInfo: p.version, supplier: org(p.supplier || p.producer),
    originator: p.producer ? org(p.producer) : undefined,
    downloadLocation: 'NOASSERTION', filesAnalyzed: false, description: p.description,
    primaryPackagePurpose: SPDX_PURPOSE[p.type] || 'APPLICATION',
  })];
  for (const c of m.components) {
    const id = spdxId(c.ref, `Package-${c.name}-${c.version}`);
    packages.push(prune({
      SPDXID: id, name: c.name, versionInfo: c.version, supplier: org(c.supplier || c.producer),
      originator: org(c.producer),
      downloadLocation: c.sourceUrl || 'NOASSERTION', filesAnalyzed: false,
      checksums: c.hashes.map((h) => ({ algorithm: h.alg.replace('-', ''), checksumValue: h.content })),
      licenseConcluded: 'NOASSERTION', licenseDeclared: spdxLicense(c.license),
      copyrightText: c.copyright || 'NOASSERTION', description: c.description,
      comment: [c.notes, ...c.extras.map((e) => `${e.name}=${e.value}`), c.scope && `scope=${c.scope}`,
        ...Object.entries(c.unknowns).map(([f, v]) => `${f}: ${v}`)].filter(Boolean).join('\n'),
      externalRefs: [
        ...(c.purl ? [{ referenceCategory: 'PACKAGE-MANAGER', referenceType: 'purl', referenceLocator: c.purl }] : []),
        ...(c.cpe ? [{ referenceCategory: 'SECURITY', referenceType: c.cpe.startsWith('cpe:2.3') ? 'cpe23Type' : 'cpe22Type', referenceLocator: c.cpe }] : []),
        ...c.otherIds.map((x) => /^swh:/i.test(x) ? { referenceCategory: 'PERSISTENT-ID', referenceType: 'swh', referenceLocator: x }
          : /^gitoid:/i.test(x) ? { referenceCategory: 'PERSISTENT-ID', referenceType: 'gitoid', referenceLocator: x }
          : { referenceCategory: 'OTHER', referenceType: 'identifier', referenceLocator: x.replace(/\s+/g, '') }),
      ],
      primaryPackagePurpose: SPDX_PURPOSE[c.type] || 'LIBRARY',
    }));
  }
  const rel = (a: string, type: string, b: string) => ({ spdxElementId: a, relationshipType: type, relatedSpdxElement: b });
  const relationships = [rel('SPDXRef-DOCUMENT', 'DESCRIBES', rootId)];
  for (const d of dependencyGraph('product', m.components))
    for (const to of d.dependsOn) relationships.push(rel(ids.get(d.ref)!, 'DEPENDS_ON', ids.get(to)!));

  if (m.vulns.length) log.push({ level: 'info', text: 'SPDX 2.3 has no vulnerability section, so vulnerabilities are only in the CycloneDX output.' });

  const name = `${p.name}-${p.version}`.replace(/\s+/g, '-');
  return prune({
    spdxVersion: 'SPDX-2.3',
    dataLicense: 'CC0-1.0',
    SPDXID: 'SPDXRef-DOCUMENT',
    name,
    documentNamespace: `https://www.softtrack.co.kr/spdxdocs/${encodeURIComponent(name)}-${uuid()}`,
    creationInfo: {
      created: nowIso(),
      creators: [`Tool: ${TOOL.name}-${TOOL.version}`, ...(p.sbomAuthor ? [`Organization: ${p.sbomAuthor}`] : [])],
      comment: [`SBOM version: ${p.sbomVersion || '1'}`, p.generationContext && `SBOM generation context: ${p.generationContext}`].filter(Boolean).join('; '),
    },
    documentDescribes: undefined,
    packages,
    relationships,
    hasExtractedLicensingInfos: [...extracted].map(([lic, id]) => ({
      licenseId: id, name: lic, extractedText: `License text not provided. Declared as: ${lic}`,
    })),
  });
}

// ---------------------------------------------------------------- merge (CycloneDX)
const lc = (s: unknown) => String(s ?? '').trim().toLowerCase();
const purlCore = (p: string) => lc(p).replace(/[?#].*$/, '');

/**
 * Merge the workbook into an existing CycloneDX BOM (e.g. a scanner result).
 * Workbook values win for matched components; scanner-only components are kept.
 */
export function mergeCycloneDX(existing: any, m: Model, log: Msg[]) {
  const say = (level: Level, t: string) => log.push({ level, text: t });
  if (!existing || existing.bomFormat !== 'CycloneDX') throw new Error('The file to merge into is not a CycloneDX JSON BOM.');
  const bom = structuredClone(existing);
  const from = bom.specVersion;
  if (from !== '1.7') say('info', `Existing BOM is CycloneDX ${from}; the merged result is written as 1.7.`);
  bom.specVersion = '1.7';
  bom.serialNumber = bom.serialNumber || `urn:uuid:${uuid()}`;
  bom.version = (Number(bom.version) || 1) + 1;
  bom.metadata = bom.metadata || {};
  bom.metadata.timestamp = nowIso();

  // tools: convert the legacy array form, then add ourselves
  const tools = bom.metadata.tools;
  if (Array.isArray(tools)) {
    bom.metadata.tools = { components: tools.map((t: any) => prune({ type: 'application', name: t.name || 'unknown', version: t.version, supplier: t.vendor ? { name: t.vendor } : undefined })) };
  } else if (!tools) bom.metadata.tools = { components: [] };
  bom.metadata.tools.components = bom.metadata.tools.components || [];
  bom.metadata.tools.components.push(toolEntry());

  if (m.product.name && !bom.metadata.component) {
    bom.metadata.component = prune({ type: 'application', 'bom-ref': 'product', name: m.product.name, version: m.product.version });
  }

  // flatten nested components for matching (scanners often nest)
  const all: any[] = [];
  const walk = (arr: any[]) => (arr || []).forEach((c) => { all.push(c); walk(c.components); });
  bom.components = bom.components || [];
  walk(bom.components);
  const refs = new Set(all.map((c) => c['bom-ref']).filter(Boolean));

  const refMap = new Map<string, string>(); // workbook ref -> ref in merged BOM
  let updated = 0, added = 0;
  for (const c of m.components) {
    const hit =
      (c.purl && all.find((x) => x.purl && purlCore(x.purl) === purlCore(c.purl))) ||
      (c.cpe && all.find((x) => x.cpe && lc(x.cpe) === lc(c.cpe))) ||
      all.find((x) => lc(x.name) === lc(c.name) && lc(x.version) === lc(c.version));
    const mine = cdxComponent(c) as any;
    if (hit) {
      // workbook wins, but keep scanner data the workbook doesn't have
      const keepRef = hit['bom-ref'];
      for (const [k, v] of Object.entries(mine)) {
        if (k === 'bom-ref') continue;
        if (k === 'properties') hit.properties = [...(hit.properties || []), ...(v as any[])];
        else if (k === 'hashes') {
          const have = new Set((hit.hashes || []).map((h: any) => h.alg + h.content));
          hit.hashes = [...(hit.hashes || []), ...(v as any[]).filter((h) => !have.has(h.alg + h.content))];
        } else hit[k] = v;
      }
      if (!keepRef) { hit['bom-ref'] = c.ref; refs.add(c.ref); }
      hit.properties = [...(hit.properties || []), { name: 'sbomgen:merged', value: `workbook row ${c.row}` }];
      refMap.set(c.ref, hit['bom-ref']);
      updated++;
    } else {
      let ref = c.ref;
      if (refs.has(ref)) { let i = 2; while (refs.has(`${ref}#${i}`)) i++; ref = `${ref}#${i}`; }
      refs.add(ref);
      mine['bom-ref'] = ref;
      mine.properties = [...(mine.properties || []), { name: 'sbomgen:added', value: `workbook row ${c.row}` }];
      bom.components.push(mine);
      all.push(mine);
      refMap.set(c.ref, ref);
      added++;
    }
  }
  const scannerOnly = all.length - updated - added;
  say('info', `Merge: ${updated} matched & updated, ${added} added from the workbook, ${scannerOnly} scanner-only kept`);

  // possible duplicates: same name, different/missing version
  const groups = new Map<string, any[]>();
  for (const c of all) { const k = lc(c.name); groups.set(k, [...(groups.get(k) || []), c]); }
  for (const [, g] of groups) {
    if (g.length > 1) say('warn', `Possible duplicate: "${g[0].name}" appears ${g.length}x (versions: ${g.map((x) => x.version || '?').join(', ')}). Please review.`);
  }

  // dependencies
  bom.dependencies = bom.dependencies || [];
  for (const c of m.components) {
    if (!c.dependsOn.length) continue;
    const ref = refMap.get(c.ref)!;
    let d = bom.dependencies.find((x: any) => x.ref === ref);
    if (!d) { d = { ref, dependsOn: [] }; bom.dependencies.push(d); }
    d.dependsOn = [...new Set([...(d.dependsOn || []), ...c.dependsOn.map((r) => refMap.get(r)!)])];
  }

  // vulnerabilities: update analysis of an existing entry with the same id + component, else append
  if (m.vulns.length) {
    bom.vulnerabilities = bom.vulnerabilities || [];
    let vu = 0, va = 0;
    for (const v of m.vulns) {
      const mapped = { ...v, components: v.components.map((r) => refMap.get(r)!) };
      const mine = cdxVuln(mapped) as any;
      const hit = bom.vulnerabilities.find((x: any) => lc(x.id) === lc(v.id) && (x.affects || []).some((a: any) => mapped.components.includes(a.ref)));
      if (hit) {
        if (mine.analysis) hit.analysis = mine.analysis;
        if (mine.ratings && !hit.ratings) hit.ratings = mine.ratings;
        vu++;
      } else {
        const bref = new Set(bom.vulnerabilities.map((x: any) => x['bom-ref']));
        if (bref.has(mine['bom-ref'])) mine['bom-ref'] += `:${uuid().slice(0, 8)}`;
        bom.vulnerabilities.push(mine);
        va++;
      }
    }
    say('info', `Vulnerabilities: ${vu} updated, ${va} added`);
  }
  return bom;
}

// ---------------------------------------------------------------- minimum elements check
export type MeStatus = 'ok' | 'partial' | 'missing' | 'auto' | 'na';
export interface MeRow { group: 'SBOM Metadata' | 'Component Data'; element: string; status: MeStatus; detail: string }

/** Checks the model against the 2026 SBOM Minimum Elements data fields (Appendix A). */
export function minimumElementsCheck(m: Model, formats: string[]): MeRow[] {
  const p = m.product;
  const n = m.components.length;
  const meta = (element: string, status: MeStatus, detail: string): MeRow => ({ group: 'SBOM Metadata', element, status, detail });
  const comp = (element: string, f: UField | null, has: (c: Component) => boolean): MeRow => {
    const filled = m.components.filter(has).length;
    const unk = f ? m.components.filter((c) => !has(c) && c.unknowns[f]).length : 0;
    const blank = n - filled - unk;
    const parts = [`${filled}/${n} filled`, unk && `${unk} marked unknown/withheld`, blank && `${blank} blank`].filter(Boolean);
    return { group: 'Component Data', element, status: blank === 0 ? 'ok' : filled + unk > 0 ? 'partial' : 'missing', detail: parts.join(' · ') };
  };
  const explicitDeps = m.components.filter((c) => c.dependsOn.length).length;
  return [
    meta('SBOM Author', p.sbomAuthor ? 'ok' : 'missing', p.sbomAuthor || 'Add "SBOM Author" to the Product sheet'),
    meta('SBOM Author Signature', 'na', 'Not added by sbomgen. Sign the generated file with your own signing process.'),
    meta('SBOM Data Format Name', 'auto', formats.join(' + ')),
    meta('SBOM Data Format Version', 'auto', formats.map((f) => (f === 'CycloneDX' ? '1.7' : '2.3')).join(' + ')),
    meta('SBOM Generation Context', p.generationContext ? 'ok' : 'missing', p.generationContext || 'Add "Generation Context" (before build / build / after build)'),
    meta('SBOM Timestamp', 'auto', 'Set to the time of generation'),
    meta('SBOM Tool Name', 'auto', TOOL.name),
    meta('SBOM Tool Version', 'auto', TOOL.version),
    meta('SBOM Version', p.sbomVersion ? 'ok' : 'auto', p.sbomVersion || '1 (first version)'),
    comp('Component Name', null, (c) => !!c.name),
    comp('Component Version', 'version', (c) => !!c.version),
    comp('Component Producer', 'producer', (c) => !!c.producer),
    comp('Component Identifiers', 'identifiers', (c) => !!(c.purl || c.cpe || c.otherIds.length)),
    comp('Component Hash Value', 'hash', (c) => c.hashes.length > 0),
    comp('Component Hash Algorithm', 'hash', (c) => c.hashes.length > 0),
    comp('Component License', 'license', (c) => !!c.license),
    { group: 'Component Data', element: 'Component Dependency Relationship', status: 'ok',
      detail: `${explicitDeps} component(s) with "Depends On"; the rest are attached directly to the product` },
  ];
}
