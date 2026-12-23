// 사이트에 올린 웹 도구 목록. /tools/ 페이지에 카드로 나와요.
export const tools = [
  {
    // 단독 HTML 파일: public/tools/cra-pathfinder/index.html
    slug: 'cra-pathfinder',
    icon: '🧭',
    title: 'CRA Pathfinder',
    summary: 'A full guide to EU Cyber Resilience Act compliance: product assessment, Annex I and II checklists, deadline calculators, document templates, an SBOM builder and the legal text. Korean and English.',
    tags: ['CRA', 'EU', 'Compliance', 'SBOM'],
  },
  {
    slug: 'sbomgen',
    icon: '📦',
    title: 'sbomgen',
    summary: 'Fill in the SBOM minimum elements in Excel and get an official CycloneDX 1.7 or SPDX 2.3 SBOM, with a 2026 Minimum Elements check. Runs entirely in your browser.',
    tags: ['SBOM', 'CycloneDX', 'SPDX', 'VEX'],
  },
  {
    slug: 'cra-check',
    icon: '⚖️',
    title: 'CRA Product Check',
    summary: 'Answer a few questions to see whether your product falls under the EU Cyber Resilience Act, which class it belongs to and which conformity assessment it needs, with the article behind each answer. Korean and English.',
    tags: ['CRA', 'EU', 'Conformity Assessment', 'Compliance'],
  },
];
