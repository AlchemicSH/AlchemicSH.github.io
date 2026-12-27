---
title: "[F.T.Z] Level 01. The Borrowed Badge"
description: "F.T.Z의 첫 번째 문제! 남의 사원증을 빌려주는 표시 setuid가 무엇인지, find 명령어로 어떻게 찾아내는지, 그리고 '딱 한 가지 명령만 실행해준다'는 프로그램에게 무엇을 부탁해야 하는지 하나씩 따라가 봅니다."
date: 2026-12-27
category: WarGame
subcategory: F.T.Z
tags: [FTZ, HackerSchool, Linux, Security]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
[F.T.Z 시작하기](/blog/ftz-00-getting-started/)와 [한글 나타내기](/blog/ftz-01-korean-in-xshell-putty/)를 쓴 것이 2021년이었는데, 그때 "다음 글부터 `Level 01`을 정복하겠습니다!"라고 약속했었죠. 네.. 거의 6년이 걸렸습니다. 😅 <br>
본 포스팅에서는 드디어 그 약속을 지켜보도록 하겠습니다! 리눅스를 처음 만져보는 분도 따라올 수 있게 천천히 가볼게요.

</div>

<p align="center"><img src="https://lh3.googleusercontent.com/d/1Q7N3W9Vq498yFgkxNpdAYVfscN9us6XG" alt="level_map"></p>

## 0x01. The First Hint

> 문제는 단 한 줄! 📜

F.T.Z의 규칙은 간단합니다. `level1`으로 들어가서 **`level2`의 비밀번호를 알아내면** 다음 계단으로 올라갈 수 있어요. 아이디와 비밀번호를 모두 `level1`로 입력해서 접속한 다음, 힌트부터 읽어봅시다.  

```
[level1@ftz level1]$ cat hint

level2 권한에 setuid가 걸린 파일을 찾는다.
```

`cat`은 파일의 내용을 화면에 보여주는 명령어입니다. 고양이 아니에요! 🐱 (글자가 깨져 보인다면 [이 글](/blog/ftz-01-korean-in-xshell-putty/)을 먼저 봐주세요.)  

한 줄짜리 힌트를 쪼개보면 할 일이 두 가지 나옵니다.  

- `setuid`가 **무엇인지** 알기
- 그것이 걸린 `level2`의 파일을 **찾기**

## 0x02. What is setuid?

> 잠깐만 제 사원증 쓰세요! 🪪

### 0x02 - 1. Everyone Has a Badge

리눅스는 여러 사람이 함께 쓰는 회사 건물과 비슷합니다. 사람마다 사원증이 있고, 파일마다 "누가 들어올 수 있는지"가 적혀 있어요. 우리가 프로그램을 실행하면, 그 프로그램은 **우리의 사원증**을 목에 걸고 돌아다닙니다. 그래서 내가 못 여는 파일은 내가 실행한 프로그램도 못 엽니다.  

그런데 이 규칙만으로는 곤란한 일이 생깁니다. 바로 **비밀번호 바꾸기**예요! 리눅스에서 비밀번호는 최고 관리자인 `root`만 고칠 수 있는 파일에 보관됩니다. 그럼 비밀번호를 바꿀 때마다 관리자를 불러야 할까요? 🤔  

### 0x02 - 2. The Borrowed Badge

그래서 나온 것이 `setuid(Set User ID)`입니다. 이 표시가 붙은 프로그램은 실행한 사람이 아니라 **파일 주인의 사원증**을 걸고 움직입니다. 비밀번호를 바꾸는 `passwd` 명령어가 대표적이에요. 주인이 `root`라서, 우리가 실행해도 비밀번호 파일을 고칠 수 있습니다.  

<p align="center"><img src="https://lh3.googleusercontent.com/d/11yMG16YWZv8n1ioSade0irZJHSHMGWjF" alt="setuid"></p>

이 아이디어를 낸 사람은 **데니스 리치(Dennis Ritchie)**, 바로 C 언어를 만든 그분입니다! 1973년에 특허까지 신청해서 1979년에 등록되었어요 [1]. 😲  

편리한 만큼 위험하기도 합니다. 사원증을 빌린 프로그램이 **우리가 시키는 대로 다 해준다면** 어떻게 될까요? 오늘 문제가 바로 그 이야기입니다. 😏  

## 0x03. Finding the File

> 건물 전체에서 파일 하나 찾기 🔍

### 0x03 - 1. The find Command

파일이 수만 개나 되는데 하나씩 열어볼 수는 없겠죠? 이럴 때 쓰는 것이 `find`입니다. 조건을 말해주면 대신 찾아줍니다.  

```
[level1@ftz level1]$ find / -user level2 -perm -4000 2>/dev/null
/bin/ExecuteMe
```

바로 하나가 나왔습니다! 🎉 외계어처럼 보이지만, 끊어서 읽으면 어렵지 않아요.  

|입력한 것|무슨 뜻일까?|
|:---:|:---:|
|`find /`|건물 전체(`/`)를 뒤져줘|
|`-user level2`|주인이 `level2`인 것 중에서|
|`-perm -4000`|setuid 표시가 붙은 것만|
|`2>/dev/null`|못 들어간 방에 대한 불평은 안 들을래|

`4000`은 setuid를 숫자로 적은 것입니다. 앞에 붙은 `-`가 중요한데, "다른 권한은 뭐든 상관없으니 **이 표시만 있으면** 전부 찾아줘"라는 뜻이에요 [2]. `-`를 빼고 `4000`이라고만 쓰면 권한이 **정확히 4000인 것**만 찾기 때문에, 오늘의 파일은 나오지 않습니다.  

(오래된 풀이에는 `-perm +4000`이라고 적힌 것도 많습니다. F.T.Z 같은 옛날 리눅스에서는 되지만, 요즘 리눅스의 `find`에서는 사라진 문법이라 오류가 나요 [2]. `-4000`으로 익혀두면 어디서나 통합니다! 👍)  

### 0x03 - 2. Where Do the Errors Go?

맨 끝의 `2>/dev/null`은 무엇일까요? `level1`은 못 들어가는 폴더가 많아서, 이것 없이 실행하면 "권한이 없습니다"라는 오류가 화면을 가득 채웁니다. 정작 찾던 답은 그 사이에 파묻혀버리죠.  

리눅스에서 `2`번은 **오류 메시지가 나오는 통로**이고, `/dev/null`은 무엇을 넣어도 사라지는 **블랙홀**입니다. 🕳️ 즉, "오류는 블랙홀에 버려줘!"라는 뜻이에요.  

### 0x03 - 3. Reading the Permissions

찾은 파일을 자세히 살펴봅시다.  

```
[level1@ftz level1]$ ls -l /bin/ExecuteMe
-rwsr-x---    1 level2   level1      12868  9월 10  2011 /bin/ExecuteMe
```

맨 앞의 `-rwsr-x---`가 "누가 무엇을 할 수 있는지"를 적어둔 부분입니다. 세 글자씩 끊어서 읽으면 돼요!  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1lwA5ZATQOK6ANx32qFemInkyyehnqVwF" alt="permission"></p>

실행을 뜻하는 `x`가 있어야 할 자리에 **`s`** 가 있죠? 이것이 바로 setuid 표시입니다! 그리고 파일의 그룹이 `level1`이라서 **우리도 실행할 수 있습니다.** 대놓고 "실행해봐(ExecuteMe)!"라고 차려놓은 밥상이네요. 🍚  

## 0x04. One Command, Your Choice

> 소원을 딱 하나만 들어드립니다 🧞

### 0x04 - 1. The Genie's Rule

그럼 이름대로 실행해보겠습니다!  

```
[level1@ftz level1]$ /bin/ExecuteMe

레벨2의 권한으로 당신이 원하는 명령어를
한가지 실행시켜 드리겠습니다.
(단, my-pass 와 chmod는 제외)

어떤 명령을 실행시키겠습니까?

[level2@ftz level2]$
```

`my-pass`는 F.T.Z에서 **지금 내 권한의 비밀번호를 알려주는** 명령어입니다. `level2` 권한으로 `my-pass`만 실행하면 끝인데, 딱 그것을 안 된다고 하네요. 명령은 한 가지뿐이고요. 😤  

잠깐 멈추고 생각해보세요. 램프의 요정이 소원을 **딱 하나만** 들어준다고 하면, 여러분은 무엇을 비시겠어요?  

### 0x04 - 2. "I Wish for More Wishes"

네, 맞습니다. **"소원을 계속 빌게 해주세요!"** 😎  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1X47g0piTINnLDTTRm5UIeU5b3ca0CJbl" alt="wish"></p>

리눅스에도 그런 소원이 있습니다. 우리가 명령어를 입력하던 그 창, 바로 `셸(Shell)`이에요. 셸도 사실은 `/bin/bash`라는 **프로그램 하나**입니다. 그러니까 "명령 한 가지"로 셸을 실행하면, 그 안에서 명령을 몇 번이든 내릴 수 있습니다!  

```
[level2@ftz level2]$ /bin/bash

[level2@ftz level2]$ id
uid=3002(level2) gid=3001(level1) groups=3001(level1)
```

`id`는 "지금 내 사원증이 누구 것이지?"를 확인하는 명령어입니다. `uid`가 `level2`로 바뀌었죠? 성공입니다! 🎉 (`gid`가 아직 `level1`인 것은 괜찮아요. setuid는 그룹이 아니라 **사용자**의 사원증만 빌려주니까요.)  

이제 요정이 안 된다고 했던 그 소원을 빌어봅시다.  

```
[level2@ftz level2]$ my-pass

Level2 Password is "****** ** *******".
```

비밀번호가 나왔습니다!!! 🔓 직접 풀어보는 재미를 위해 여기서는 가려두었으니, 꼭 손으로 입력해서 확인해보세요. 😉  

### 0x04 - 3. Why Did It Work?

요정의 실수는 무엇이었을까요? **하면 안 되는 것의 목록**을 만든 것입니다. `my-pass`와 `chmod`는 적어두었지만, 그 둘을 마음껏 실행할 수 있는 `/bin/bash`는 빠뜨렸어요. 나쁜 것을 전부 적는 일은 생각보다 훨씬 어렵습니다.  

이 실수에도 번호가 있습니다. 바로 `CWE-184`, "금지 목록이 불완전함(Incomplete List of Disallowed Inputs)"이에요 [3]. ([CWE가 무엇인지 궁금하다면 이 글로!](/blog/cwe-00-introduction/)) 반대로 "이것만 됩니다" 하고 **되는 것의 목록**을 만들었다면, `/bin/bash`는 저절로 막혔을 것입니다. ✅  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
"에이, 요즘 누가 저렇게 만들어요?" 싶으시죠? 2022년 1월, 주요 리눅스 배포판에 기본으로 설치되는 `pkexec`라는 프로그램에서 약점이 발견되었습니다. 이름은 `PwnKit(CVE-2021-4034)`. 이 프로그램에도 오늘 배운 **setuid**가 걸려 있었고, 주인은 무려 `root`였습니다 [4]. <br><br>
평범한 사용자가 이 약점을 이용하면 컴퓨터의 **최고 관리자**가 될 수 있었습니다. 더 놀라운 것은, 이 약점이 2009년 5월에 처음 만들어질 때부터 **12년 넘게** 숨어 있었다는 점이에요 [4]. 😱 <br><br>
당장 업데이트할 수 없는 사람들을 위해 안내된 응급 처치는 `chmod 0755 /usr/bin/pkexec`였습니다 [4]. 네, **setuid 표시를 떼는 것**입니다! 사원증을 빌려주지 않으면, 속아도 큰일이 나지 않으니까요. <br>
👉 내 리눅스에서도 `find / -user root -perm -4000 2>/dev/null`을 한번 실행해보세요. 관리자의 사원증을 빌려주는 프로그램이 누구누구인지 알아두는 것이 방어의 시작입니다! 🛡️

</div>

## 0x05. Conclusion

이번 포스팅에서는 F.T.Z의 첫 번째 계단을 올라갔습니다! 정리해보면 다음과 같습니다.  

- `setuid`가 걸린 프로그램은 **파일 주인의 사원증**을 걸고 움직인다! 🪪
- `find / -user 주인 -perm -4000 2>/dev/null`로 찾는다! 🔍
- 권한에서 `x` 자리에 `s`가 보이면 setuid! 👀
- 명령을 하나만 쓸 수 있다면, 명령을 계속 쓸 수 있는 **셸**을 부른다! 🧞
- "안 되는 것" 목록보다 **"되는 것" 목록**이 안전하다! ✅

첫 계단을 함께 올라와주신 여러분, 정말 수고 많으셨습니다. 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 방금 얻은 비밀번호로 `level2`에 들어가 보겠습니다. 이번에는 평범한 **텍스트 편집기**가 우리에게 사원증을 빌려준다고 하네요. 글만 쓰는 프로그램이 무슨 도움이 될까요? 이번에는 6년 안 걸립니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x06. References

<div class="references">

[1] D. M. Ritchie, "Protection of data file contents," U.S. Patent 4 135 240, Jan. 16, 1979. [Online]. Available: https://patents.google.com/patent/US4135240A<br>
[2] "find(1) — Linux manual page," *man7.org*. [Online]. Available: https://www.man7.org/linux/man-pages/man1/find.1.html<br>
[3] MITRE, "CWE-184: Incomplete List of Disallowed Inputs," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/184.html<br>
[4] Qualys Research Team, "pwnkit: Local Privilege Escalation in polkit's pkexec (CVE-2021-4034)," Jan. 25, 2022. [Online]. Available: https://www.qualys.com/2022/01/25/cve-2021-4034/pwnkit.txt

</div>
