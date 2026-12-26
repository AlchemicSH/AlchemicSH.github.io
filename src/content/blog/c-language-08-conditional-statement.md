---
title: "[C Language] 08. Conditional Statement in C Programming Language"
description: "if, else if, else와 switch 문으로 프로그램이 상황에 따라 다르게 움직이게 만들기. 그리고 중괄호 하나가 부른 보안 사고까지."
date: 2026-12-18
category: Programming
subcategory: C
tags: [C, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 C 언어의 조건문(Conditional Statement)에 대해 알아보도록 하겠습니다!

</div>

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int score = 85;

	if (score >= 80) {
		printf("합격입니다! \n");
	}
	else {
		printf("불합격입니다.. \n");
	}

	return 0;
}
```

## 0x01. Conditional Statement

> 프로그램도 상황에 따라 다르게 행동할 수 있을까?! 🤔

지금까지 우리가 만든 프로그램은 모두 **위에서 아래로, 한 줄씩 순서대로** 실행됐습니다. 그런데 실제 생활에서는 상황에 따라 다르게 행동해야 할 때가 많죠?  

- 비가 오면 👉 우산을 챙긴다 ☔
- 배가 고프면 👉 밥을 먹는다, 아니면 👉 커피만 마신다 ☕
- 신호등이 초록불이면 건너고, 노란불이면 멈추고, 빨간불이면 기다린다 🚦

이렇게 **"만약 ~라면, ~해라!"** 를 프로그램에게 시킬 수 있는 것이 바로 `조건문(Conditional Statement)`입니다. 지난 07편에서 배운 `관계 연산자`(`>=`, `==` ...)와 `논리 연산자`(`&&`, `||` ...)가 드디어 본격적으로 활약할 차례입니다! 😎  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: GCC (MinGW-w64, MSYS2 UCRT64)
```

## 0x02. if Statement

> 만약 ~라면!

### 0x02 - 1. if

가장 기본적인 조건문은 `if`입니다. 생김새는 다음과 같습니다.  

```c
if (조건) {
	// 조건이 참(1)이면 실행할 코드
}
```

괄호 `()` 안의 조건이 **참이면** 중괄호 `{}` 안의 코드를 실행하고, **거짓이면** 중괄호를 통째로 건너뜁니다. 07편에서 비교 결과는 참이면 `1`, 거짓이면 `0`이라고 배웠었죠? `if`는 그 결과를 보고 들어갈지 말지를 결정하는 **문지기** 같은 역할입니다! 💂  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int temperature;

	printf("오늘 기온을 입력하세요: ");
	scanf("%d", &temperature);

	if (temperature <= 0) {
		printf("영하입니다! 패딩 꼭 챙기세요! \n");
	}

	printf("오늘도 좋은 하루 보내세요! \n");

	return 0;
}
```

```
[실행 결과 1]
오늘 기온을 입력하세요: -5
영하입니다! 패딩 꼭 챙기세요!
오늘도 좋은 하루 보내세요!

[실행 결과 2]
오늘 기온을 입력하세요: 25
오늘도 좋은 하루 보내세요!
```

`-5`를 입력하면 조건(`temperature <= 0`)이 참이라서 패딩 안내가 나오고, `25`를 입력하면 조건이 거짓이라서 그 부분을 건너뛰는 것을 확인할 수 있습니다. 그리고 `if` 바깥에 있는 마지막 인사는 어느 쪽이든 항상 실행되죠! 😁  

### 0x02 - 2. if ~ else

> 아니면?!

조건이 거짓일 때 **다른 일을 하게** 하고 싶다면 `else`를 붙이면 됩니다. "만약 ~라면 A를 하고, **아니면** B를 해라!" 인 것이죠.  

07편에서 `%` 나머지 연산자로 짝수와 홀수를 구분할 수 있다고 했었죠? 바로 써먹어보겠습니다!  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int number;

	printf("정수를 입력하세요: ");
	scanf("%d", &number);

	if (number % 2 == 0) {
		printf("%d 은(는) 짝수입니다! \n", number);
	}
	else {
		printf("%d 은(는) 홀수입니다! \n", number);
	}

	return 0;
}
```

```
[실행 결과]
정수를 입력하세요: 7
7 은(는) 홀수입니다!
```

`if`와 `else`는 갈림길과 같습니다. 둘 중 **딱 하나의 길로만** 가게 되고, 두 길을 동시에 갈 수는 없습니다! 🛤️  

### 0x02 - 3. if ~ else if ~ else

> 선택지가 세 개 이상이라면?

신호등처럼 경우가 여러 개라면 `else if`를 사용해서 조건을 계속 이어 붙일 수 있습니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int score;

	printf("점수를 입력하세요: ");
	scanf("%d", &score);

	if (score >= 90) {
		printf("A 학점! 최고예요! \n");
	}
	else if (score >= 80) {
		printf("B 학점! 잘했어요! \n");
	}
	else if (score >= 70) {
		printf("C 학점! 조금만 더! \n");
	}
	else {
		printf("F 학점.. 다음엔 화이팅! \n");
	}

	return 0;
}
```

```
[실행 결과]
점수를 입력하세요: 85
B 학점! 잘했어요!
```

여기서 중요한 점! 조건은 **위에서부터 차례대로** 검사하고, 처음으로 참이 되는 곳 **딱 한 군데만** 실행한 뒤 나머지는 전부 건너뜁니다.  

그래서 `85`를 입력하면 `score >= 80`에서 참이 되어 B 학점이 출력되고, 그 아래의 `score >= 70`은 (사실 이것도 참이지만!) 검사조차 하지 않는 것이죠. 그래서 조건의 **순서**가 정말 중요합니다! 만약 `score >= 70`을 맨 위에 썼다면, 95점을 받아도 C 학점이 나오는 슬픈 일이 생깁니다.. 😭  

## 0x03. switch Statement

> 메뉴판에서 고르듯이!

### 0x03 - 1. switch ~ case

변수의 값이 **정확히 무엇인지**에 따라 여러 갈래로 나눠야 할 때는 `switch`를 사용하면 깔끔합니다. 카페 키오스크에서 메뉴 번호를 누르는 것을 떠올려보세요! ☕  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int menu;

	printf("[1] 아메리카노  [2] 카페라떼  [3] 녹차 \n");
	printf("메뉴를 고르세요: ");
	scanf("%d", &menu);

	switch (menu) {
	case 1:
		printf("아메리카노 나왔습니다! \n");
		break;
	case 2:
		printf("카페라떼 나왔습니다! \n");
		break;
	case 3:
		printf("녹차 나왔습니다! \n");
		break;
	default:
		printf("없는 메뉴입니다! \n");
		break;
	}

	return 0;
}
```

```
[실행 결과 1]
[1] 아메리카노  [2] 카페라떼  [3] 녹차
메뉴를 고르세요: 2
카페라떼 나왔습니다!

[실행 결과 2]
[1] 아메리카노  [2] 카페라떼  [3] 녹차
메뉴를 고르세요: 9
없는 메뉴입니다!
```

- `switch (menu)` : `menu` 상자에 든 값을 확인해서
- `case 1:` : 값이 `1`이면 여기서부터 실행!
- `break;` : 여기서 `switch`를 빠져나가!
- `default:` : 어떤 `case`에도 해당하지 않으면 여기를 실행! (`if`문의 마지막 `else`와 비슷하죠?)

### 0x03 - 2. Don't Forget break!

> break를 빼먹으면 어떻게 될까?

`break`를 모두 빼고, `1`번 메뉴를 골랐다고 해보겠습니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int menu = 1;

	switch (menu) {
	case 1:
		printf("아메리카노 나왔습니다! \n");
	case 2:
		printf("카페라떼 나왔습니다! \n");
	case 3:
		printf("녹차 나왔습니다! \n");
	default:
		printf("없는 메뉴입니다! \n");
	}

	return 0;
}
```

```
[실행 결과]
아메리카노 나왔습니다!
카페라떼 나왔습니다!
녹차 나왔습니다!
없는 메뉴입니다!
```

아메리카노 하나 시켰는데 음료가 세 잔이나 나오고, 마지막엔 없는 메뉴라고 합니다..?! 😂  

`case`는 사실 **"여기서부터 실행 시작!"** 이라는 표시일 뿐이고, 멈추라는 뜻은 없습니다. 그래서 `break`를 만나기 전까지는 아래에 있는 코드를 **줄줄이 다 실행**해버립니다. 이것을 `폴스루(Fall-through)`라고 합니다. 그러니까 `case`를 쓸 때는 `break`를 꼭 챙겨주세요! 🚨  

### 0x03 - 3. if vs switch

> 그럼 언제 뭘 써야 해?

|상황|추천|
|:---:|:---:|
|범위로 나눌 때 (`90점 이상`, `0도 이하` ...)|`if`|
|여러 조건을 `&&`, `\|\|`로 조합할 때|`if`|
|값이 **정확히** 몇인지로 나눌 때 (메뉴 번호, 요일 ...)|`switch`|

`switch`의 `case`에는 `1`, `2`, `'A'` 같은 **정수(문자 포함) 값만** 쓸 수 있고, `score >= 90` 같은 범위 조건은 쓸 수 없습니다. 그러니까 범위는 `if`, 딱 떨어지는 값은 `switch`! 이렇게 기억하면 됩니다. 😉  

## 0x04. Conditional Operator

> 07편에서 못 다룬 연산자 하나!

간단한 `if ~ else`는 `조건 연산자(Conditional Operator)`를 사용해서 한 줄로 쓸 수도 있습니다. 피연산자가 3개라서 `삼항 연산자(Ternary Operator)`라고도 부릅니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int a = 15, b = 27;
	int max;

	max = (a > b) ? a : b;    // a가 더 크면 a, 아니면 b

	printf("%d 와 %d 중 큰 수: %d \n", a, b, max);

	return 0;
}
```

```
[실행 결과]
15 와 27 중 큰 수: 27
```

`(조건) ? 참일 때 값 : 거짓일 때 값` 의 형태입니다. "조건이 맞아? 맞으면 이거, 아니면 저거!" 라고 읽으면 쉽습니다. 짧고 편하지만, 너무 복잡한 조건에 쓰면 오히려 읽기 어려워지니까 간단한 곳에만 쓰는 것을 추천합니다! 👍  

## 0x05. Always Use Braces!

> 중괄호 { } 는 귀찮은데.. 빼도 되지 않아?

사실 `if` 아래에 실행할 코드가 **딱 한 줄**이라면 중괄호를 생략할 수 있습니다. 그런데 이게 함정입니다! 다음 코드를 볼까요?  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int password_ok = 0;     // 0: 비밀번호 틀림

	if (password_ok)
		printf("비밀번호 확인 완료! \n");
		printf("관리자 페이지에 오신 것을 환영합니다! \n");

	return 0;
}
```

```
[실행 결과]
관리자 페이지에 오신 것을 환영합니다!
```

비밀번호가 틀렸는데 관리자 페이지에 들어와버렸습니다!!! 😱  

들여쓰기만 보면 두 `printf()`가 모두 `if` 안에 있는 것 같지만, 중괄호가 없으면 `if`는 **바로 아래 한 줄만** 책임집니다. 두 번째 `printf()`는 `if`와 아무 상관 없이 항상 실행되는 것이죠. 컴퓨터는 들여쓰기를 전혀 신경 쓰지 않거든요!  

다행히 `-Wall` 옵션을 붙이면 GCC가 이렇게 경고해줍니다.  

```
warning: this 'if' clause does not guard... [-Wmisleading-indentation]
```

"이 `if`가 지켜주지 않는 코드가 있는데, 들여쓰기 때문에 헷갈리게 생겼어요!" 라는 뜻입니다. 역시 경고는 꼭 읽어야겠죠? 😉  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
이 실수는 실제로 전 세계 수억 대의 기기를 위험에 빠뜨린 적이 있습니다! 2014년, 애플(Apple)의 iOS와 OS X(지금의 macOS)에서 발견된 일명 **"goto fail"** 버그(`CVE-2014-1266`)입니다 [1]. <br><br>
보안 연결(SSL/TLS)에서 상대방 서버가 진짜인지 확인하는 코드에 이런 부분이 있었습니다. <br><br>
`if ((err = SSLHashSHA1.update(&hashCtx, &signedParams)) != 0)` <br>
&nbsp;&nbsp;&nbsp;&nbsp;`goto fail;` <br>
&nbsp;&nbsp;&nbsp;&nbsp;`goto fail;` <br><br>
같은 줄이 실수로 **두 번** 들어가 있죠? 중괄호가 없으니 두 번째 `goto fail;`은 `if`와 상관없이 **항상** 실행됩니다. 그 결과 가장 중요한 "서명 확인" 단계를 통째로 건너뛰고, 아무 문제 없다는 결과를 돌려주게 되었습니다. 즉, 공격자가 가짜 서버를 만들어도 기기가 진짜라고 믿어버리는 상태였던 것이죠 [2]. 😨 (`goto`는 "여기로 점프해!" 라는 명령어입니다. 코드의 흐름을 복잡하게 만들기 쉬워서 평소에는 잘 쓰지 않는 편이에요!) <br>
👉 그래서 많은 보안 코딩 규칙(MISRA C, CERT C 등)에서 **"한 줄이라도 중괄호를 꼭 써라!"** 라고 강조합니다 [3][4]. 귀찮아도 중괄호는 항상! 🔐

</div>

## 0x06. Conclusion

이번 포스팅에서는 상황에 따라 프로그램이 다르게 움직이게 하는 `조건문(Conditional Statement)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- `if (조건) { }` : 조건이 참이면 실행!
- `else` : 아니면 이거! / `else if` : 아니면 이 조건은?
- `else if`는 **위에서부터** 검사하고, **처음 참인 곳 하나만** 실행! 그래서 순서가 중요!
- `switch`는 값이 **정확히** 몇인지로 나눌 때! `case` 끝에는 `break` 꼭 챙기기!
- `(조건) ? A : B` 로 간단한 `if ~ else`를 한 줄로!
- **한 줄이라도 중괄호 `{ }`는 항상!** (애플 goto fail 사건 잊지 말기 🔐)

열심히 공부하는 여러분들에게 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

이제 프로그램이 판단을 할 수 있게 됐습니다! 그런데 만약 "1부터 100까지 출력해줘!" 라고 한다면.. `printf()`를 100번 써야 할까요? 🤔 (설마요!)  

다음 포스팅에서는 같은 일을 반복시키는 `반복문(for, while)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x07. References

<div class="references">

[1] NIST, "CVE-2014-1266 Detail," *National Vulnerability Database*. [Online]. Available: https://nvd.nist.gov/vuln/detail/CVE-2014-1266<br>
[2] A. Langley, "Apple's SSL/TLS bug," *ImperialViolet*, Feb. 22, 2014. [Online]. Available: https://www.imperialviolet.org/2014/02/22/applebug.html<br>
[3] MISRA, *MISRA C:2012 – Guidelines for the use of the C language in critical systems*, 3rd ed., Nuneaton, UK: HORIBA MIRA, 2013. [Online]. Available: https://misra.org.uk/ (Rule 15.6)<br>
[4] Carnegie Mellon University SEI, "EXP19-C. Use braces for the body of an if, for, or while statement," *SEI CERT C Coding Standard*. [Online]. Available: https://wiki.sei.cmu.edu/confluence/display/c/EXP19-C.+Use+braces+for+the+body+of+an+if%2C+for%2C+or+while+statement

</div>
