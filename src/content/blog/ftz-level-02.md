---
title: "[F.T.Z] Level 02. The Editor's Secret Door"
description: "그냥 텍스트 편집기일 뿐인데 어떻게 권한을 빼앗길까요? F.T.Z Level 02에서는 setuid가 걸린 editor를 열고, vi 안에 숨어 있는 '셸로 나가는 문'을 통해 level3이 되어봅니다. 평범한 도구가 위험해지는 순간에 대한 이야기예요."
date: 2026-12-27
category: WarGame
subcategory: F.T.Z
tags: [FTZ, HackerSchool, Linux, Security]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
지난 [Level 01](/blog/ftz-level-01/)에서는 `setuid`가 걸린 프로그램에게 "명령 하나"를 부탁해서 `level2`의 비밀번호를 얻었죠. <br>
본 포스팅에서는 그 비밀번호로 `level2`에 들어가서, 이번엔 **평범한 텍스트 편집기**를 이용해 `level3`으로 올라가 보겠습니다! 📝

</div>

<p align="center"><img src="https://lh3.googleusercontent.com/d/1AcLgZEVIaiRp5P-eE9-oKqAWf1j1haGg" alt="level_map"></p>

## 0x01. Logging In as level2

> 한 계단 올라왔습니다! 🪜

Level 01에서 얻은 비밀번호로 이번엔 아이디와 비밀번호를 **둘 다 `level2`로** 입력해서 접속합니다. 그리고 늘 그렇듯 힌트부터 읽어요.

```
[level2@ftz level2]$ cat hint

텍스트 파일 편집 중 쉘의 명령을 실행시킬 수 있다는데...
```

"텍스트 파일을 편집하다가 셸 명령을 실행한다"니, 무슨 말일까요? 🤔 일단 Level 01에서 배운 방법으로 범인부터 찾아봅시다.

## 0x02. Finding the File (Again)

> 이번엔 `level3`의 사원증을 빌려주는 파일! 🔍

Level 01에서 쓴 `find`를 그대로 씁니다. 찾는 주인만 `level3`으로 바꾸면 돼요.

```
[level2@ftz level2]$ find / -user level3 -perm -4000 2>/dev/null
/usr/bin/editor
```

`editor`라는 파일이 나왔습니다. 이름부터 "편집기"네요. 권한도 확인해볼까요?

```
[level2@ftz level2]$ ls -l /usr/bin/editor
-rwsr-x---  1 level3 level2  11651 Sep 10  2011 /usr/bin/editor
```

Level 01의 `ExecuteMe`와 똑같은 모양이죠? `x` 자리에 **`s`(setuid)** 가 있고, 그룹이 `level2`라서 **우리가 실행할 수 있습니다.** 주인이 `level3`이니, 이걸 실행하면 잠깐 `level3`의 사원증을 걸게 돼요. 🪪

## 0x03. Just a Text Editor?

> 편집기가 뭘 할 수 있다고? 🙄

실행해보면, 그냥 `vi`라는 텍스트 편집기가 열립니다. (`editor`는 속을 들여다보면 `setuid`로 권한을 바꾼 뒤 `/bin/vi`를 실행할 뿐이에요.)

`vi`는 리눅스에서 아주 오래된 편집기입니다. 글자를 쓰고 지우는 **일반 모드**와, 저장·종료 같은 명령을 내리는 **명령 모드**가 나뉘어 있어요. 처음 쓰면 "어떻게 빠져나가지?" 하고 당황하는 걸로 유명하죠. 😅

그런데 바로 이 `vi`에 **셸로 빠져나가는 문**이 숨어 있습니다.

<p align="center"><img src="https://lh3.googleusercontent.com/d/1rujvuJbGlE0xxlKxyeRz6ThJPsX6CKAO" alt="vi_mode"></p>

`vi`에서 `ESC`를 눌러 일반 모드로 간 뒤, `:`을 누르면 화면 맨 아래에 명령을 입력할 수 있습니다. 여기서 `!` 뒤에 명령어를 적으면, 그 명령이 **셸에서 그대로 실행**돼요. 편집하던 글을 잠깐 멈추고 다른 명령을 쓰라고 만든 편리한 기능입니다. 그런데 지금 이 `vi`는 `level3`의 사원증을 걸고 있죠? 그러니 여기서 부르는 셸도 `level3`이 됩니다! 😮

## 0x04. Opening the Door

> 비밀 통로로 나가자! 🚪

<p align="center"><img src="https://lh3.googleusercontent.com/d/1dye10IaWVGI3ar64Qf6g765XwABYKg5U" alt="secret_door"></p>

그럼 직접 열어봅시다. `editor`를 실행하면 `vi`가 뜨고, 거기서 이렇게 입력합니다.

```
:!/bin/bash
```

`:`로 명령 모드에 들어가서, `!/bin/bash`로 셸을 부르는 거예요. 엔터를 치면...

```
[level3@ftz level3]$ id
uid=3003(level3) gid=3002(level2) groups=3002(level2)
```

`uid`가 `level3`으로 바뀌었습니다! 🎉 (`gid`가 아직 `level2`인 건 Level 01과 같은 이유예요. setuid는 사용자 사원증만 빌려주니까요.) 이제 소원을 빌어봅시다.

```
[level3@ftz level3]$ my-pass

Level3 Password is "*** *** ***?".
```

`level3`의 비밀번호가 나왔습니다! 🔓 이번에도 직접 풀어보시라고 가려뒀어요. (`:!/bin/bash` 대신 `:sh`를 입력해도 똑같이 셸이 열립니다. 둘 중 편한 걸 쓰세요!)

### 0x04 - 1. Why Did It Work?

Level 01의 `ExecuteMe`는 "안 되는 명령 목록"을 만든 게 실수였죠. Level 02의 실수는 조금 다릅니다. **글만 고치면 되는 일에, 너무 힘센 도구를 쓴 것**이에요.

`vi`는 글자만 다루는 단순한 프로그램이 아닙니다. 셸 명령 실행, 다른 파일 열기 등 기능이 아주 많아요. 이렇게 **기능이 많은 프로그램에 높은 권한(setuid)을 주면**, 그 많은 기능 하나하나가 공격 통로가 됩니다. 필요한 건 "텍스트 편집" 하나뿐인데, "셸 실행"이라는 문까지 열어준 셈이죠. 🚪

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
"에이, 이것도 옛날 문제겠지?" 싶죠? 이 `vi`로 셸을 빠져나가는 수법은 지금도 현역입니다. 관리자가 특정 사용자에게 "너는 `vi`만 쓸 수 있어"라고 가둬놔도(제한 셸), 방금 배운 `:!/bin/bash` 한 줄이면 그 울타리를 넘어 평범한 셸로 나올 수 있어요 [1]. <br><br>
이런 '탈출로'가 하도 많아서, 보안 연구자들은 어떤 명령어로 권한을 넘을 수 있는지 **`GTFOBins`라는 목록**으로 정리해두었습니다. `vi`도 당연히 거기 올라가 있어요 [2]. 심지어 보안 솔루션에는 "누군가 `vi`에서 `:!/bin/bash`로 셸을 열면 경보를 울려라"라는 **탐지 규칙**까지 들어 있습니다 [1]. 그만큼 실제로 자주 쓰인다는 뜻이에요. 🚨 <br><br>
근본 원인에도 번호가 있습니다. `CWE-250`, "필요 이상의 권한으로 실행(Execution with Unnecessary Privileges)"이에요 [3]. <br>
👉 프로그램에는 **딱 필요한 권한만** 주고, 높은 권한이 필요하다면 **기능이 적고 단순한 도구**를 쓰세요. 화려한 맥가이버 칼보다, 할 일만 하는 작은 칼이 더 안전할 때가 많습니다! 🔪

</div>

## 0x05. Conclusion

이번 포스팅에서는 F.T.Z의 두 번째 계단을 올라갔습니다! 정리해보면 다음과 같습니다.

- `find / -user level3 -perm -4000`으로 `level3`의 setuid 파일 `editor`를 찾았다! 🔍
- `editor`는 `level3` 권한으로 **`vi`를 실행**해준다! 📝
- `vi`에서 `:!/bin/bash`(또는 `:sh`)로 **셸을 빠져나와** `level3`이 됐다! 🚪
- 글만 고치면 되는데 **힘센 도구에 높은 권한**을 준 게 문제였다! (CWE-250)

두 번째 계단도 함께 올라와주신 여러분, 수고 많으셨습니다. 박수!!! (짝짝짝!!!)

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 `level3`으로 들어가 보겠습니다. 이번에는 **다른 프로그램을 대신 실행해주는** 프로그램이 기다리고 있어요. 그런데 이 친구가 명령어를 받는 방식에 아주 위험한 허점이 있다고 하네요. ╰(*°▽°*)╯

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x06. References

<div class="references">

[1] Elastic, "Linux Restricted Shell Breakout via the vi command," *Elastic Security Prebuilt Rules*. [Online]. Available: https://www.elastic.co/guide/en/security/current/prebuilt-rule-8-1-1-linux-restricted-shell-breakout-via-the-vi-command.html<br>
[2] GTFOBins, "vi," *GTFOBins*. [Online]. Available: https://gtfobins.github.io/gtfobins/vi/<br>
[3] MITRE, "CWE-250: Execution with Unnecessary Privileges," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/250.html

</div>
