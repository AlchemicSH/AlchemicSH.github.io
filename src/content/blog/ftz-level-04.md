---
title: "[F.T.Z] Level 04. The Backdoor Someone Left Open"
description: "눈에 보이는 프로그램이 아니라, 컴퓨터가 몰래 띄워둔 '숨은 서비스'를 공략하는 F.T.Z Level 04! 누군가 xinetd에 심어둔 백도어가 내 폴더의 파일을 level5 권한으로 실행해줍니다. 빈 슬롯에 내 프로그램을 넣고 포트를 두드려 level5가 되는 과정, 그리고 2024년 세상을 떨게 한 XZ 백도어 이야기까지."
date: 2026-12-28
category: WarGame
subcategory: F.T.Z
tags: [FTZ, HackerSchool, Linux, Security]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
지난 [Level 03](/blog/ftz-level-03/)에서는 입력에 `;`을 끼워 넣는 커맨드 인젝션으로 `level4`가 되었죠. <br>
본 포스팅에서는 지금까지와 조금 다릅니다. 눈앞의 프로그램이 아니라, 컴퓨터가 **몰래 띄워둔 숨은 서비스**에 심어진 백도어를 공략해 `level5`로 올라가 보겠습니다! 🚪

</div>

<p align="center"><img src="https://lh3.googleusercontent.com/d/1Ksp6kG0GCU40lMnKwpuR2LV41KvzFTtS" alt="level_map"></p>

## 0x01. A Short, Scary Hint

> 이번 힌트는 딱 한 줄 😨

`level4`로 접속해서 힌트를 읽으면, 짧지만 섬뜩한 문장이 나옵니다.

```
[level4@ftz level4]$ cat hint

누군가 /etc/xinetd.d/에 백도어를 심어놓았다.!
```

이번엔 찾아야 할 setuid 파일 이야기가 없습니다. 대신 `/etc/xinetd.d/`라는 폴더와 `백도어(Backdoor)`라는 무서운 단어가 나오네요. 하나씩 알아봅시다.

## 0x02. What is xinetd?

> 포트를 지키는 문지기 🚪

컴퓨터는 바깥과 통신할 때 `포트(Port)`라는 번호가 붙은 창구를 씁니다. 웹은 80번, 메일은 25번처럼요. 그런데 이 많은 창구마다 프로그램을 **항상 켜두면** 메모리가 아깝겠죠?

그래서 `xinetd`라는 **문지기**가 있습니다. 평소엔 조용히 포트만 지키다가, 누군가 특정 포트를 **두드리면(접속하면)** 그때 해당 프로그램을 띄워주는 역할이에요. 어떤 포트에 누가 오면 어떤 프로그램을 실행할지는 `/etc/xinetd.d/` 폴더 안의 설정 파일들이 정합니다. 📁

이제 힌트가 왜 이 폴더를 가리켰는지 보이시죠? 누군가 이 문지기에게 **수상한 지시서**를 끼워 넣은 겁니다.

## 0x03. Reading the Backdoor

> 지시서를 뜯어보자 🔍

`/etc/xinetd.d/` 안을 보면 `backdoor`라는 노골적인 이름의 파일이 있습니다. 열어보면 이렇게 생겼어요.

<p align="center"><img src="https://lh3.googleusercontent.com/d/1WeoUS5EW3JgWuA4A07SPTB57AcZPpVTZ" alt="xinetd_config"></p>

```
service finger
{
    disable = no
    wait    = no
    user    = level5
    server  = /home/level4/tmp/backdoor
    log_on_failure += USERID
}
```

겉으로는 `finger`라는 평범한 서비스인 척하고 있습니다. (`finger`는 원래 사용자 정보를 보여주는 오래된 서비스로, 79번 포트를 써요.) 하지만 두 줄이 수상합니다.

- `user = level5` 👉 이 서비스가 실행될 때 **`level5`의 권한**으로 돌아갑니다! 🔑
- `server = /home/level4/tmp/backdoor` 👉 그런데 실행할 파일이 **내 폴더(`/home/level4/tmp/`)** 안에 있네요?

정리하면 이 지시서는 이렇게 말하고 있습니다. **"누군가 79번 포트를 두드리면, `/home/level4/tmp/backdoor`라는 파일을 `level5` 권한으로 실행하라."** 그런데 그 파일이 들어갈 자리가 **내가 마음대로 쓸 수 있는 내 폴더**라는 게 핵심이에요. 😏

## 0x04. Filling the Empty Slot

> 빈 칸을 내 것으로 채우기 ✍️

확인해보면 `/home/level4/tmp/backdoor`라는 파일은 **아직 없습니다.** 지시서는 있는데 정작 실행할 프로그램은 비어 있는 거죠. 그리고 그 폴더는 `level4`인 내가 **파일을 만들 수 있습니다.**

<p align="center"><img src="https://lh3.googleusercontent.com/d/1uIEbQJ_nN82U99J6fE4Mqw3MhwVhK_7g" alt="backdoor_flow"></p>

그럼 그 빈 자리에 **내가 원하는 프로그램**을 넣으면 되겠죠? `level5` 권한으로 실행될 테니, `level5`의 비밀번호를 알려줄 프로그램을 만들면 됩니다. 간단한 C 코드 하나면 돼요.

```c
// backdoor.c
int main() {
    system("my-pass");
    return 0;
}
```

이걸 지시서가 가리키는 바로 그 위치에 컴파일해서 넣고, 실행 권한을 줍니다.

```
[level4@ftz level4]$ cd /home/level4/tmp
[level4@ftz tmp]$ vi backdoor.c
[level4@ftz tmp]$ cc -o backdoor backdoor.c
```

이제 문지기를 **두드리기만** 하면 됩니다. 79번 포트에 접속하는 가장 쉬운 방법은 `finger`를 내 컴퓨터로 보내는 거예요.

```
[level4@ftz tmp]$ finger @localhost

Level5 Password is "**** ** **** ****?".
```

`finger @localhost`로 79번 포트를 두드리는 순간, 문지기 `xinetd`가 지시서대로 `/home/level4/tmp/backdoor`를 **`level5` 권한으로** 실행했습니다. 그 안의 `my-pass`가 돌아가면서 `level5`의 비밀번호가 화면으로 돌아온 거예요! 🎉 (이번에도 가려뒀어요. `backdoor` 프로그램의 출력이 접속 통로를 타고 그대로 돌아온다는 점이 포인트랍니다.)

### 0x04 - 1. Why Did It Work?

누군가 이 시스템에 백도어를 심을 때, **두 가지 실수**가 겹쳤습니다. 하나는 낮은 권한의 사용자도 쓸 수 있는 `/home/level4/tmp/` 같은 폴더에 실행할 파일을 둔 것이고, 다른 하나는 그 파일을 **더 높은 권한(`level5`)으로** 실행하게 한 것입니다. 이 둘이 만나면, 낮은 권한의 내가 **높은 권한으로 실행될 내용을 마음대로 정할 수 있게** 돼요. 권한을 가르는 문의 열쇠를, 문밖에 걸어둔 셈이죠. 🗝️

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
"누군가 백도어를 심어놓았다"는 이 설정, 게임 속 이야기만은 아닙니다. 2024년 3월, 전 세계 보안 담당자들이 **주말을 반납**하게 만든 사건이 있었어요. 바로 `XZ 백도어(CVE-2024-3094)`입니다 [1]. <br><br>
리눅스 서버 거의 어디에나 쓰이는 압축 라이브러리 `XZ Utils`에, 원격에서 서버를 장악할 수 있는 백도어가 숨겨져 있었습니다. 더 소름 돋는 건 그 과정이에요. `Jia Tan`이라는 인물이 **2년이 넘게** 성실한 자원봉사자인 척 활동하며 신뢰를 쌓아, 결국 관리자 권한을 손에 넣은 뒤 백도어를 심은 것이죠 [1]. 위험도 점수는 **만점인 10.0**이었습니다 [1]. <br><br>
이 폭탄이 터지기 직전에 멈춘 건 거의 기적이었어요. 한 개발자(안드레스 프룬트)가 SSH 로그인이 **평소보다 아주 조금 느려진 것**을 이상하게 여겨 파고들다가 발견했거든요. 덕분에 백도어가 널리 퍼지기 전에 막을 수 있었습니다 [1]. 😮‍💨 <br><br>
👉 우리가 `level4`에서 본 교훈과 똑같습니다. **높은 권한으로 실행되는 것일수록, 그 내용을 누가 바꿀 수 있는지 철저히 지켜야** 해요. 권한이 높은 프로그램이 **아무나 쓸 수 있는 위치의 파일**을 실행하게 두는 것은, 가장 위험한 설정 중 하나입니다 (CWE-732) [2]. 🛡️

</div>

## 0x05. Conclusion

이번 포스팅에서는 F.T.Z의 네 번째 계단을 올라갔습니다! 정리해보면 다음과 같습니다.

- `xinetd`는 포트를 두드리면 **설정대로 프로그램을 실행**해주는 문지기다! 🚪
- `/etc/xinetd.d/backdoor`는 79번 포트를 **`level5` 권한**으로, **내 폴더의 파일**을 실행한다! 📄
- 비어 있는 그 자리에 `my-pass`를 실행하는 **내 프로그램을 넣었다**! ✍️
- `finger @localhost`로 포트를 두드려 `level5`의 비밀번호를 받았다! 🔑
- 높은 권한으로 실행되는 파일을 **아무나 쓸 수 있는 곳**에 두면 안 된다! (CWE-732) 🚨

네 번째 계단도 함께 올라와주신 여러분, 수고 많으셨습니다. 박수!!! (짝짝짝!!!)

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 `level5`로 들어가 보겠습니다. 이번에는 프로그램이 잠깐 만들었다 지우는 **임시 파일**에 허점이 있다고 하네요. 눈 깜짝할 사이에 생겼다 사라지는 파일을, 과연 어떻게 노릴까요? ╰(*°▽°*)╯

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x06. References

<div class="references">

[1] "XZ Utils backdoor," *Wikipedia*. [Online]. Available: https://en.wikipedia.org/wiki/XZ_Utils_backdoor<br>
[2] MITRE, "CWE-732: Incorrect Permission Assignment for Critical Resource," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/732.html<br>

</div>
