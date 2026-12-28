// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // 실제 서비스 주소 (GitHub Pages + 커스텀 도메인)
  site: 'https://www.softtrack.co.kr',
  integrations: [mdx(), sitemap()],
  // 공개 소스의 라이선스 문구(/*! ... */)는 빌드 뒤에도 남기기
  vite: { build: { rolldownOptions: { output: { comments: { legal: true } } } } },
  markdown: {
    // 따옴표를 ‘ ’ 같은 둥근 따옴표로 자동 변환하지 않기 (코드/특수문자 글이 많아서)
    smartypants: false,
    shikiConfig: {
      // 밝은 테마 / 어두운 테마 각각의 코드 하이라이트 색
      themes: { light: 'github-light', dark: 'github-dark-dimmed' },
      wrap: true,
    },
  },
});
