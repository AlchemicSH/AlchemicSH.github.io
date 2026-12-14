---
title: "블로그 글 쓰는 법 (나를 위한 메모)"
description: "새 글을 추가할 때 참고하는 템플릿과 마크다운 기능 모음."
date: 2026-12-05
category: Guide
tags: [guide, markdown]
draft: true   # 나만 보는 메모라서 사이트에는 안 보이게
---

이 글은 **미래의 나**를 위한 메모예요. 새 글을 쓸 때 이 파일을 복사해서 시작하면 돼요.

## 1. 파일 만들기

`src/content/blog/` 폴더에 `my-new-post.md` 같은 파일을 만들면 끝이에요.
파일 이름이 곧 주소가 돼요 → `/blog/my-new-post/`

## 2. 맨 위 머리말(front matter)

```yaml
---
title: "글 제목"
description: "목록에 보일 한 줄 요약"
date: 2026-12-06
category: WarGame         # 큰 카테고리 (src/consts.ts 의 CATEGORIES 참고)
subcategory: pwnable.kr   # 작은 카테고리 (없으면 이 줄은 빼도 돼요)
tags: [automotive, iso21434]
draft: true               # true 면 사이트에 안 보여요 (작성 중일 때)
---
```

## 3. 자주 쓰는 마크다운

### 코드 블록

코드 블록에 마우스를 올리면 오른쪽 위에 **copy** 버튼이 나와요.

```c
#include <stdio.h>

int main(void) {
    printf("Hello, World!\n");
    return 0;
}
```

### 인용문

> 보안은 제품이 아니라 과정이다. — Bruce Schneier

### 표

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 내 컴퓨터에서 미리보기 (http://localhost:4321) |
| `npm run build` | 배포용 파일 만들기 (`dist/` 폴더) |

## 4. 이미지 넣기

`public/images/` 에 그림을 넣고 `![설명](/images/파일이름.png)` 처럼 쓰면 돼요.
