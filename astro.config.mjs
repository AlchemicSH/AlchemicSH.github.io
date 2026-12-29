// @ts-check
import { existsSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// 검색에서 뺀 페이지(noindex)는 사이트맵에도 넣지 않기.
// 이 함수는 페이지가 다 만들어진 뒤에 불려서, 완성된 HTML 을 보고 판단해요.
/** @param {string} url */
function isIndexed(url) {
  const file = new URL(`./dist${decodeURIComponent(new URL(url).pathname)}index.html`, import.meta.url);
  return !(existsSync(file) && /<meta name="robots" content="noindex/.test(readFileSync(file, 'utf8')));
}

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // 실제 서비스 주소 (GitHub Pages + 커스텀 도메인)
  site: 'https://www.softtrack.co.kr',
  integrations: [mdx(), sitemap({ filter: isIndexed })],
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
