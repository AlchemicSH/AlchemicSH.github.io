// 프로젝트 목록. 새 프로젝트는 이 배열에 객체 하나만 추가하면 돼요.
// link 가 '/'로 시작하면 같은 탭에서, 아니면 새 탭에서 열려요. transition 은 카드가 페이지로 커지는 효과의 이름이에요.
export type Project = { title: string; year: string; summary: string; tags: string[]; link?: string; status: 'research' | 'paper' | 'tool'; transition?: string };

export const projects: Project[] = [
  {
    title: 'CRA Pathfinder', year: '2026', status: 'tool',
    summary: 'An interactive guide to the EU Cyber Resilience Act: product assessment, checklists, deadline calculators, document templates, an SBOM builder and the full legal text. Korean and English.',
    tags: ['CRA', 'EU', 'Compliance', 'SBOM'],
    link: '/projects/cra-pathfinder/', transition: 'cra-pathfinder',
  },
  {
    title: 'MTD-Diorama', year: '2024', status: 'research',
    summary: 'Pick a cyber attack and see which parts of a system it hits and which Moving Target Defense strategies respond. The interactive web version of the engine from my master’s thesis and Sensors 2024 paper.',
    tags: ['MTD', 'Visualization', 'Cyber Attack', 'Thesis'],
    link: '/projects/mtd-diorama/', transition: 'mtd-diorama',
  },
  // 예시:
  // {
  //   title: '프로젝트 이름', year: '2026', status: 'tool',
  //   summary: '한 줄 설명',
  //   tags: ['Automotive', 'Security'],
  //   link: 'https://github.com/...',
  // },
];
