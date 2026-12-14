// 프로젝트 목록. 새 프로젝트는 이 배열에 객체 하나만 추가하면 돼요.
export type Project = { title: string; year: string; summary: string; tags: string[]; link?: string; status: 'research' | 'paper' | 'tool' };

export const projects: Project[] = [
  // 예시:
  // {
  //   title: '프로젝트 이름', year: '2026', status: 'tool',
  //   summary: '한 줄 설명',
  //   tags: ['Automotive', 'Security'],
  //   link: 'https://github.com/...',
  // },
];
