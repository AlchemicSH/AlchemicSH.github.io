// 사이트 전체에서 쓰는 기본 정보. 여기만 고치면 여러 페이지에 한 번에 반영돼요.
export const SITE = {
  title: 'SoftTrack Security Blog',
  shortTitle: 'SoftTrack', // 홈이 아닌 페이지 탭 제목 뒤에 붙는 이름
  author: 'Se-Han Lee',
  handle: 'C0D3_S',
  description: 'Personal website & cybersecurity blog of Se-Han Lee (C0D3_S), automotive cybersecurity engineer',
  email: 'sehanlee141@gmail.com',
};

export const NAV = [
  { label: 'home', href: '/' },
  { label: 'about', href: '/about/' },
  { label: 'blog', href: '/blog/' },
  { label: 'tools', href: '/tools/' },
  { label: 'projects', href: '/projects/' },
];

export const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/AlchemicSH' },
  { label: 'GitHub', href: 'https://github.com/AlchemicSH' },
  { label: 'Facebook', href: 'https://www.facebook.com/Alchemic.SH' },
  { label: 'Instagram', href: 'https://www.instagram.com/alchemic_sh/' },
];

// 홈 화면 타이핑 애니메이션에 번갈아 나오는 문구
export const ROLES = [
  'Automotive Cybersecurity Researcher and Compliance Consultant',
  'ISO/SAE 21434 · UNECE R155 · R156 · EU CRA',
  'Cybersecurity Research Engineer',
];

// ===== 구글 애널리틱스 (GA4) =====
// 방문 통계용 측정 ID. 비워두면('') 측정 코드가 사이트에서 빠져요.
export const GA_ID = 'G-C5489R9G2C';

// ===== 구글 애드센스 =====
// 승인이 나면 아래 두 곳만 채우면 광고가 켜져요. 비워두면 광고 코드가 아예 안 들어가요.
// client 예: 'ca-pub-1234567890123456'   (애드센스 > 계정 > 계정 정보 의 "게시자 ID")
// slots  예: '1234567890'               (애드센스 > 광고 > 광고 단위별 > 디스플레이 광고 만들기 후 받은 숫자)
export const ADSENSE = {
  client: 'ca-pub-2161925652493067',
  slots: {
    postBottom: '', // 블로그 글 맨 아래
    blogList: '',   // 블로그 목록 아래
  },
};

// ===== 블로그 카테고리 =====
// 블로그 왼쪽 메뉴에 나오는 카테고리 구조예요. 글이 없어도 여기 적힌 건 메뉴에 보여요.
// 글 맨 위(frontmatter)에는 이렇게 적어요:  category: Dev  /  subcategory: GitHub Pages
// 여기 없는 이름을 글에 적어도 메뉴에 자동으로 추가돼요.
export const CATEGORIES: { name: string; children: string[] }[] = [
  { name: 'Dev', children: ['Visual Studio 2019', 'Visual Studio Code', 'GitHub Pages'] },
  { name: 'Programming', children: ['C', 'C++', 'Python', 'Rust'] },
  { name: 'Security', children: ['CWE', 'Automotive'] },
  { name: 'WarGame', children: ['F.T.Z', 'Webhacking.kr', 'Reversing.kr', 'pwnable.kr'] },
  { name: 'Notice', children: [] },
];
