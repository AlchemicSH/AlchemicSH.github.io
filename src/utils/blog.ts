// 블로그 글 / 카테고리를 여러 페이지에서 같이 쓰기 위한 도우미 함수들
import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORIES } from '../consts';

type Post = CollectionEntry<'blog'>;

/** 최신순 정렬. 날짜가 같으면 파일 이름이 뒤쪽인 글(예: 06편)이 먼저 와요 */
export const byNewest = (a: Post, b: Post) =>
  b.data.date.valueOf() - a.data.date.valueOf() || b.id.localeCompare(a.id, undefined, { numeric: true });

/** 공개된(draft 가 아닌) 글을 최신순으로 */
export async function getPublishedPosts() {
  return (await getCollection('blog', ({ data }) => !data.draft))
    .sort(byNewest);
}

/** 카테고리 이름 → 주소용 이름 (예: "Visual Studio 2019" → "visual-studio-2019", "C++" → "cpp", "F.T.Z" → "f-t-z") */
export const categorySlug = (name: string) =>
  name.trim().toLowerCase().replace(/\+/g, 'p').replace(/[^a-z0-9가-힣]+/g, '-').replace(/^-+|-+$/g, '');

/** 글의 카테고리 주소 (하위 카테고리가 있으면 /blog/category/dev/github-pages/) */
export const categoryHref = (category: string, subcategory?: string) =>
  `/blog/category/${categorySlug(category)}/${subcategory ? `${categorySlug(subcategory)}/` : ''}`;

/** 화면에 보여줄 라벨 (예: "Dev/GitHub Pages") */
export const categoryLabel = (category: string, subcategory?: string) =>
  subcategory ? `${category}/${subcategory}` : category;

export interface SubNode { name: string; slug: string; posts: Post[]; }
export interface CatNode { name: string; slug: string; posts: Post[]; children: SubNode[]; }

/** consts.ts 의 CATEGORIES + 글에 적힌 카테고리를 합쳐서 트리로 만들어요 (글 개수 포함) */
export async function getCategoryTree(): Promise<CatNode[]> {
  const posts = await getPublishedPosts();
  const tree: CatNode[] = CATEGORIES.map((c) => ({
    name: c.name, slug: categorySlug(c.name), posts: [],
    children: c.children.map((s) => ({ name: s, slug: categorySlug(s), posts: [] })),
  }));
  for (const p of posts) {
    const cs = categorySlug(p.data.category);
    let cat = tree.find((c) => c.slug === cs);
    if (!cat) tree.push((cat = { name: p.data.category, slug: cs, posts: [], children: [] }));
    cat.posts.push(p);
    const sub = p.data.subcategory;
    if (sub) {
      const ss = categorySlug(sub);
      let node = cat.children.find((s) => s.slug === ss);
      if (!node) cat.children.push((node = { name: sub, slug: ss, posts: [] }));
      node.posts.push(p);
    }
  }
  return tree;
}
