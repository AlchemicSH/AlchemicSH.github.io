// CV(이력) 데이터. 기존 Sehan.Lee-Curriculum-Vitae 사이트에서 옮겨왔어요.
// 논문·특허·수상 목록은 publications.json 에 있어요.

export type TimelineItem = {
  period: string;
  title: string;
  org: string;
  url?: string;
  details?: string[];
  links?: { label: string; url: string }[]; // 카드 아래 버튼으로 나오는 링크 (발표자료, 증명서 등)
  tag: 'work' | 'research' | 'military' | 'club' | 'edu';
};

export const about = {
  headline: 'Hello, World! 👋',
  summary: [
    "I was a graduate student at the Graduate School of Sejong University in the Republic of Korea.",
    'Now I work in Cybersecurity Consulting for Certification Audit Readiness in the Automotive Industry, applying ISO/SAE 21434 in accordance with UNECE R155 (CSMS) and R156 (SUMS) requirements, and supporting EU Cyber Resilience Act (CRA) compliance.',
  ],
};

export const skills = [
  { group: 'Automotive Cybersecurity', items: ['ISO/SAE 21434', 'UNECE R155 (CSMS)', 'UNECE R156 (SUMS)', 'TARA', 'HEAVENS', 'CSMS/SUMS Audit Readiness'] },
  { group: 'Product Security Regulation', items: ['EU Cyber Resilience Act (CRA)', 'Conformity Assessment', 'SBOM'] },
  { group: 'Research', items: ['Moving Target Defense', 'Fuzzing (CPS / UAV)', 'IoT Security', 'Cyber Range / IaC', 'Anti-Tampering'] },
  { group: 'Dev & Tools', items: ['C/C++', 'Java', 'Python', 'Linux', 'Data Visualization'] },
];

export const experience: TimelineItem[] = [
  {
    period: 'Jul 2025 — Now', tag: 'work',
    title: 'Senior Research Engineer', org: 'Fescaro Co., Ltd.', url: 'https://www.fescaro.com',
    details: [
      'Cybersecurity Consulting for Certification Audit Readiness (Automotive): UNECE R155 (CSMS) & R156 (SUMS), ISO/SAE 21434',
      'EU Cyber Resilience Act (CRA) Compliance Consulting',
    ],
  },
  {
    period: 'Mar 2018 — Feb 2025', tag: 'research',
    title: 'Researcher', org: 'SysCore Lab, Sejong University', url: 'http://syscore.sejong.ac.kr',
    details: ['System Security and Computer Engineering Research Lab', 'Advisor: Prof. Ki-Woong Park'],
  },
  {
    period: 'May 2019 — Dec 2020', tag: 'military',
    title: 'Soldier (now reserve sergeant)', org: 'Republic of Korea Army', url: 'https://www.army.mil.kr/',
    details: ['MOS: Information Security (175,104)'],
  },
  {
    period: 'Mar 2014 — Aug 2015', tag: 'club',
    title: 'Vice President', org: 'Specialist — InfoSec Study Club @ KoreaTech',
    details: ['Seminar: “The ART of Human Hacking” (Nov 2014)', 'Seminar: “Basic Race Condition” (Jun 2015)'],
    links: [
      { label: 'Club Certificate', url: 'https://drive.google.com/file/d/1hRfx8STxCZnAtrdzzLYLlP7-DS3N2mDK/view?usp=sharing' },
      { label: '1st Seminar', url: 'https://drive.google.com/file/d/1Iyb09oJXW0HhB5LSJDDa59uJNACjNkwz/view?usp=sharing' },
      { label: 'Slides: The ART of Human Hacking', url: 'https://drive.google.com/file/d/17qNbChOExzwRCFrL1cYIcUUntKEt_NUc/view?usp=sharing' },
      { label: '2nd Seminar', url: 'https://drive.google.com/file/d/1Xl7UdR_oCVoQlNPgM5F352qfo7rbatZo/view?usp=sharing' },
      { label: 'Slides: Basic Race Condition', url: 'https://drive.google.com/file/d/1yJJOa-QgCw9eWrk2vrUOIgU4vzxTw1Yl/view?usp=sharing' },
    ],
  },
  {
    period: 'Oct 2013 — Feb 2018', tag: 'research',
    title: 'Researcher', org: 'NSTL (Network Security and Technology Lab), KoreaTech',
    details: ['Advisor: Prof. Hee-Suk Seo'],
  },
];

export const education: TimelineItem[] = [
  {
    period: 'Mar 2023 — Feb 2025', tag: 'edu',
    title: 'Ph.D. Candidate', org: 'Graduate School of Sejong University', url: 'http://graduate.sejong.ac.kr',
    details: ['Dept. of Computer and Information Security · SysCore Lab', 'GPA 4.39 / 4.5'],
  },
  {
    period: 'Mar 2018 — Feb 2023', tag: 'edu',
    title: 'M.S. — Information Security & Convergence Engineering for Intelligent Drone', org: 'Graduate School of Sejong University', url: 'http://graduate.sejong.ac.kr',
    details: ['Dept. of Computer and Information Security · SysCore Lab', 'GPA 4.43 / 4.5', 'Thesis: Data Visualization Engine for configuring MTD Strategy linked to Cyber Attack Information'],
    links: [
      { label: 'Master Thesis (RISS)', url: 'http://www.riss.kr/link?id=T16660410' },
    ],
  },
  {
    period: 'Jul 2017 — Mar 2018', tag: 'edu',
    title: '6th KITRI BoB (Best of the Best) — Security Consulting Track', org: 'KITRI', url: 'https://www.kitribob.kr/',
    details: ['Team project: HEAVENS-based Security Threat Modeling & Simulation in Autonomous Driving'],
    links: [
      { label: 'Team Project', url: 'https://drive.google.com/file/d/11gzhTU8uAv-IQ4YSPXHUCx6E0IoGxwkV/view?usp=sharing' },
    ],
  },
  {
    period: 'Mar 2012 — Feb 2017', tag: 'edu',
    title: 'B.E. — Computer Science and Engineering', org: 'KoreaTech', url: 'https://www.koreatech.ac.kr',
    details: ['Graduation work: Android app for Home Router Vulnerability Diagnosis'],
    links: [
      { label: 'Graduation Work', url: 'https://drive.google.com/file/d/1PlqVoh9oK88oZEq5nUrlXsykV-bdLW_S/view?usp=sharing' },
      { label: 'Poster', url: 'https://drive.google.com/file/d/1u_oWwyd0gEzIiVwHhzdpnUk84KfNa9xh/view?usp=sharing' },
      { label: 'Photo', url: 'https://www.facebook.com/photo.php?fbid=902468213166894&set=a.319959548084433.74158.100002111700129&type=3&width=500' },
    ],
  },
];
