// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // 실제 서비스 주소 (GitHub Pages + 커스텀 도메인)
  site: 'https://www.softtrack.co.kr',
  integrations: [
    mdx(),
    // public/ 에 있는 단독 HTML 도구는 자동으로 안 잡혀서 직접 추가
    sitemap({ customPages: ['https://www.softtrack.co.kr/tools/cra-pathfinder/'] }),
  ],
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
