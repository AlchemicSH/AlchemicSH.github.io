---
title: "[F.T.Z] Level 03. When Input Becomes a Command"
description: "힌트에 프로그램 소스가 통째로 들어있는 F.T.Z Level 03! 내가 입력한 글자가 그대로 명령어가 되어버리는 '커맨드 인젝션'을 직접 해봅니다. 세미콜론 하나와 따옴표의 위치로 level4가 되는 과정, 그리고 이 허점이 왜 매년 가장 위험한 약점으로 꼽히는지 이야기해요."
date: 2026-12-28
category: WarGame
subcategory: F.T.Z
tags: [FTZ, HackerSchool, Linux, Security]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
지난 [Level 02](/blog/ftz-level-02/)에서는 편집기 `vi` 속에 숨은 문으로 `level3`이 되었죠. <br>
본 포스팅에서는 `level3`으로 들어가, 내가 입력한 글자가 그대로 **명령어가 되어버리는** 허점을 이용해 `level4`로 올라가 보겠습니다! 💉

</div>

<p align="center"><img src="https://lh3.googleusercontent.com/d/1Y57oFJw6C9-9C591zOWcUZQf5i0A0glF" alt="level_map"></p>

## 0x01. The Hint Is the Source Code

> 이번 힌트는 통 크게, 소스 코드 전부! 📜

`level3`으로 접속해서 힌트를 읽으면, 이번엔 프로그램 소스가 통째로 들어있습니다.

```c
int main(int argc, char **argv){
    char cmd[100];
    if( argc!=2 ){
        printf( "Auto Digger Version 0.9\n" );
        printf( "Usage : %s host\n", argv[0] );
        exit(0);
    }
    strcpy( cmd, "dig @" );
    strcat( cmd, argv[1] );
    strcat( cmd, " version.bind chaos txt");
    system( cmd );
}
```

힌트는 친절하게 이렇게 덧붙여요.

```
more hints.
- 동시에 여러 명령어를 사용하려면?
- 문자열 형태로 명령어를 전달하려면?
```

이 소스가 `autodig`라는 프로그램이고, 역시 setuid가 걸려 있습니다. (Level 01·02처럼 `find / -user level4 -perm -4000 2>/dev/null`로 찾으면 `/bin/autodig`가 나와요.) 주인은 `level4`니, 이걸 잘 구슬리면 `level4`가 될 수 있겠죠? 😏

## 0x02. Reading the Code

> 이 프로그램이 하는 일 📖

소스가 어려워 보여도, 하는 일은 단순합니다. `dig`은 인터넷 주소를 조회하는 도구인데, `autodig`은 그걸 **대신 실행해주는** 프로그램이에요.

- `char cmd[100];` 👉 명령어를 담을 **100칸짜리 글자 상자**를 준비합니다.
- `strcpy(cmd, "dig @");` 👉 상자에 `dig @`를 적어 넣습니다.
- `strcat(cmd, argv[1]);` 👉 그 뒤에 **내가 입력한 글자**(argv[1])를 이어 붙입니다.
- `strcat(cmd, " version.bind chaos txt");` 👉 마지막으로 고정된 뒷부분을 붙입니다.
- `system(cmd);` 👉 완성된 문자열을 **셸에게 통째로 넘겨** 실행합니다.

예를 들어 `autodig test`라고 치면, 상자 안에는 `dig @test version.bind chaos txt`가 만들어지고 그게 실행돼요. 여기서 문제의 핵심은 마지막 줄, **`system()`** 입니다. `system()`은 받은 문자열을 **셸(`/bin/sh`)에게 그대로 읽어달라고** 넘기거든요. 셸은 똑똑해서, 문자열 안에 특별한 기호가 있으면 그 뜻대로 해석합니다. 🤔

## 0x03. The Semicolon Trick

> 세미콜론 하나로 명령을 끼워 넣기! ✂️

셸에서 `;`(세미콜론)은 **"명령을 여기서 끊고, 다음 명령도 실행해"** 라는 뜻입니다. 터미널에 `echo hi; whoami`라고 치면 두 명령이 차례로 실행되는 것처럼요.

그럼 내가 입력하는 `argv[1]` 자리에 `;`을 몰래 끼워 넣으면 어떻게 될까요? 힌트의 첫 번째 질문, "동시에 여러 명령어를 사용하려면?"의 답이 바로 이것입니다.

<p align="center"><img src="https://lh3.googleusercontent.com/d/1naAKANK-T71026kHNehZ4-cui7TyURAq" alt="injection"></p>

내가 `A;my-pass`를 입력하면, 상자 안의 문자열은 이렇게 됩니다.

```
dig @A;my-pass version.bind chaos txt
```

`system()`이 이걸 셸에게 넘기면, 셸은 `;`를 보고 명령을 **둘로 자릅니다.** 앞쪽 `dig @A`는 그냥 실행되고(실패해도 상관없어요), 뒤쪽 `my-pass`가 실행됩니다. 그런데 `autodig`은 **`level4`의 사원증**을 걸고 있으니, 이 `my-pass`도 `level4` 권한으로 돌아갑니다! 🔑 원래는 "주소 조회만" 하라고 만든 입력칸에, 전혀 다른 명령을 몰래 태워 보낸 거예요. 이것을 `커맨드 인젝션(Command Injection)`이라고 부릅니다. 💉

## 0x04. Why the Quotes Matter

> 따옴표 하나로 운명이 갈린다 🔀

여기서 힌트의 두 번째 질문, "문자열 형태로 명령어를 전달하려면?"이 중요해집니다. 그냥 `autodig A;my-pass`라고 치면 안 되거든요.

<p align="center"><img src="https://lh3.googleusercontent.com/d/1SsFj2utCBUhUQyJ4c41ARdLVA_1bxNaH" alt="quotes"></p>

왜냐하면 `;`는 **지금 내 셸(level3)에서도** 특별한 기호이기 때문입니다. 따옴표 없이 입력하면, 내 셸이 `;`를 먼저 가로채서 "아, `autodig A` 실행하고, 그다음 `my-pass` 실행하라는 거구나" 하고 해석해버려요. 그러면 `my-pass`는 `autodig`과 상관없이 **내 권한(level3)으로** 실행돼서, `level4`가 아니라 `level3`의 비밀번호만 나옵니다. 헛수고죠. 😵

그래서 따옴표로 묶어줍니다.

```
[level3@ftz level3]$ autodig "A;my-pass"
```

따옴표로 감싸면 `A;my-pass`가 **통째로 하나의 입력**으로 `autodig`에 전달됩니다. 그러면 `;`는 내 셸이 아니라 **`autodig` 안의 `system()`에서** 작동하고, 바로 거기서 `level4` 권한이 걸려 있죠. 결과를 볼까요?

```
[level3@ftz level3]$ autodig "A;my-pass"
... (dig의 조회 실패 메시지) ...
Level4 Password is "**** ** *****".
```

`level4`의 비밀번호가 나왔습니다! 🎉 이번에도 직접 풀어보시라고 가려뒀어요. (`A` 자리는 아무 글자나 괜찮아요. 어차피 뒤의 `my-pass`가 핵심이니까요.)

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
"내 입력을 명령어에 그대로 붙이면 안 된다"는 이 교훈, 20년도 더 된 F.T.Z만의 이야기일까요? 전혀요. 이 허점에는 `CWE-78`, "운영체제 명령어 인젝션(OS Command Injection)"이라는 번호가 붙어 있는데, **매년 발표되는 '가장 위험한 소프트웨어 약점 Top 25'에 2019년부터 지금까지 한 해도 빠지지 않고** 올라 있습니다 [1]. 😱 <br><br>
얼마나 무서운지 보여주는 사건이 2014년의 `셸쇼크(Shellshock, CVE-2014-6271)`입니다. 공격자가 보낸 특별한 글자가 서버의 셸에 닿으면, 셸이 그 안에 숨은 명령을 그대로 실행해버리는 문제였어요 [2]. 공개 **한 시간 만에** 감염된 컴퓨터가 보고되기 시작했고, 한 보안 업체는 하루에 1,800개가 넘는 사이트를 노린 **1만 7천여 건**의 공격을, 다른 업체는 하루 **약 150만 건**의 공격·탐지 시도를 기록했습니다 [2]. 우리가 방금 `autodig`에 쓴 `;`과 똑같이, '입력이 셸에 닿는' 통로를 노린 것이죠. <br><br>
👉 막는 방법의 핵심은 **"입력을 명령어 문자열에 끼워 넣지 않기"** 입니다. 꼭 외부 프로그램을 불러야 한다면, 셸을 거치지 않고(`system()` 대신) 인자를 따로따로 넘기는 방식을 쓰고, 받은 값에 `;` `|` `&` 같은 특수문자가 없는지 반드시 확인해야 해요. 🛡️

</div>

## 0x05. Conclusion

이번 포스팅에서는 F.T.Z의 세 번째 계단을 올라갔습니다! 정리해보면 다음과 같습니다.

- `autodig`은 내 입력을 `dig @`와 이어 붙여 **`system()`으로 실행**한다! 📖
- `;`을 끼워 넣으면 **다른 명령을 몰래 실행**할 수 있다 (커맨드 인젝션)! ✂️
- `;`은 내 셸도 해석하니, **따옴표로 묶어** `autodig` 안에서 작동하게 해야 한다! 🔀
- `autodig "A;my-pass"`로 `level4`의 비밀번호를 얻었다! 🔑
- 입력을 명령어에 그대로 붙이는 실수가 바로 **CWE-78**, 매년 Top 25! 🚨

세 번째 계단도 함께 올라와주신 여러분, 수고 많으셨습니다. 박수!!! (짝짝짝!!!)

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 `level4`로 들어가 보겠습니다. 이번에는 눈에 보이는 프로그램이 아니라, 컴퓨터가 **자동으로 실행해주는 숨은 서비스**에 허점이 있다고 하네요. 보이지 않는 곳을 어떻게 공략할까요? ╰(*°▽°*)╯

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x06. References

<div class="references">

[1] MITRE, "CWE-78: Improper Neutralization of Special Elements used in an OS Command ('OS Command Injection')," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/78.html<br>
[2] "Shellshock (software bug)," *Wikipedia*. [Online]. Available: https://en.wikipedia.org/wiki/Shellshock_(software_bug)

</div>
