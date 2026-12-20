---
title: "[C Language] 18. Preprocessor and Constant in C Programming Language"
description: "02편에서 맛만 봤던 전처리기 다시 보기! #define 상수와 const, 매크로 함수의 함정, enum으로 기어 상태 만들기, #ifdef 조건부 컴파일, 그리고 프로그램 안에 박아둔 비밀번호가 그대로 드러난 사건까지."
date: 2026-12-20
category: Programming
subcategory: C
tags: [C, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 02편에서 살짝 맛만 봤던 전처리기(Preprocessor)와, 프로그램 안에서 바뀌지 않는 값인 상수(Constant)에 대해 알아보도록 하겠습니다!

</div>

```c
#include <stdio.h>

#define MAX_SPEED 180

int main(int argc, char* argv[]) {
	const int limit = 100;

	printf("최고 속도: %d, 제한 속도: %d \n", MAX_SPEED, limit);

	return 0;
}
```

## 0x01. Preprocessor

> 02편의 당근 손질 기계, 다시 등장! 🥕

### 0x01 - 1. What Preprocessor Does

02편에서 `전처리기(Preprocessor)`는 당근 주스를 만들기 전에 당근을 손질해주는 기계 같은 것이라고 배웠습니다. 컴파일러가 코드를 번역하기 **직전에**, `#`으로 시작하는 `지시자(Directives)`들을 먼저 처리해주는 것이죠.  

전처리기가 하는 일은 사실 아주 단순합니다. 바로 **글자 바꿔치기**예요. 워드 프로그램의 `찾아 바꾸기` 기능을 떠올리면 딱입니다! 🔍  

- `#include <stdio.h>` 👉 이 줄을 `stdio.h` 파일의 내용으로 **통째로 바꿔치기**
- `#define MAX 5` 👉 코드에 나오는 `MAX`를 전부 `5`로 **바꿔치기**
- `#ifdef ~ #endif` 👉 조건에 따라 코드를 **남기거나 지워버리기**

전처리기는 C 언어 문법을 이해하지 못합니다. 그냥 시키는 대로 글자만 바꿀 뿐이에요. 이 점이 오늘 배울 내용의 핵심이자, 함정이기도 합니다! 😉  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: GCC (MinGW-w64, MSYS2 UCRT64)
```

## 0x02. Constant

> 절대 바뀌지 않는 값!

### 0x02 - 1. Magic Number

지금까지 예제에서 `5`, `70` 같은 숫자를 코드 여기저기에 그냥 써왔습니다. 그런데 학생 수가 5명에서 30명으로 바뀌면 어떻게 될까요? 코드 속의 `5`를 하나하나 찾아서 고쳐야 하는데, 그중에는 학생 수가 아닌 **다른 의미의 5**도 섞여 있을 수 있습니다. 😵  

이렇게 코드 속에 설명 없이 덩그러니 박혀 있는 숫자를 `매직 넘버(Magic Number)`라고 부릅니다. "이 5는 대체 무슨 뜻이지?" 하고 마법처럼 알 수 없다는 뜻이에요. 🪄  

### 0x02 - 2. #define

`#define`을 쓰면 숫자에 **이름**을 붙일 수 있습니다.  

```c
#include <stdio.h>

#define STUDENT_COUNT 5         // 학생 수는 여기서 한 번만 정하기!
#define PASS_SCORE 70           // 합격 기준 점수

int main(int argc, char* argv[]) {
	int score[STUDENT_COUNT] = { 90, 65, 77, 100, 68 };
	int i;

	for (i = 0; i < STUDENT_COUNT; i++) {
		if (score[i] >= PASS_SCORE) {
			printf("%d번 학생: 합격 \n", i + 1);
		}
		else {
			printf("%d번 학생: 불합격 \n", i + 1);
		}
	}

	return 0;
}
```

```
[실행 결과]
1번 학생: 합격
2번 학생: 불합격
3번 학생: 합격
4번 학생: 합격
5번 학생: 불합격
```

- `#define STUDENT_COUNT 5` : 전처리기가 코드 속의 `STUDENT_COUNT`를 전부 `5`로 바꿔치기합니다. 그래서 배열 크기에도 쓸 수 있어요!
- 이제 학생 수가 바뀌면 **맨 위 한 줄만** 고치면 됩니다. 그리고 `score[i] >= PASS_SCORE`는 `score[i] >= 70`보다 무슨 뜻인지 훨씬 잘 보이죠? 😎
- `#define`으로 만든 상수는 보통 **대문자와 언더바(`_`)** 로 이름을 짓습니다. 일반 변수와 한눈에 구분하기 위한 약속이에요.
- 그리고 `#define` 줄 끝에는 세미콜론(`;`)을 붙이지 않습니다! 전처리기는 글자를 그대로 바꿔치기하기 때문에, `;`를 붙이면 `;`까지 같이 바뀌어 들어가서 엉뚱한 에러가 나요.

### 0x02 - 3. const

상수를 만드는 또 다른 방법은 14편, 15편에서 잠깐 봤던 `const`입니다. 변수를 선언할 때 앞에 `const`를 붙이면, **한 번 정한 값을 절대 바꿀 수 없는 변수**가 됩니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	const double PI = 3.14159;      // 한 번 정하면 바꿀 수 없는 변수!
	double r = 2.0;

	printf("원의 넓이: %.2f \n", PI * r * r);

	PI = 3.0;                       // 원주율을 바꾸려고 하면..?

	return 0;
}
```

```
[컴파일 결과]
main.c: In function 'main':
main.c:9:12: error: assignment of read-only variable 'PI'
    9 |         PI = 3.0;                       // 원주율을 바꾸려고 하면..?
      |            ^
```

`PI`는 `const`로 만들었기 때문에, 값을 바꾸려고 하는 순간 컴파일러가 "읽기 전용(read-only) 변수에 값을 넣으려고 하네요!" 하고 에러로 막아줍니다. 실수로 중요한 값을 바꿔버리는 일을 컴파일 단계에서 원천 차단하는 것이죠! 🛡️  

|구분|`#define`|`const`|
|:---:|:---:|:---:|
|누가 처리?|전처리기 (글자 바꿔치기)|컴파일러 (진짜 변수)|
|자료형|없음|있음 (`int`, `double` ...)|
|세미콜론|붙이지 않음|붙임|
|컴파일러의 자료형 검사|받지 못함|받을 수 있음|

`const`는 자료형이 있는 진짜 변수라서 컴파일러가 자료형을 검사해줄 수 있다는 장점이 있습니다. 반면 `#define`은 C 언어에서 배열 크기처럼 **컴파일할 때 정해져 있어야 하는 값**에 편하게 쓸 수 있어요. 그래서 실제 코드에서는 두 가지를 상황에 맞게 섞어서 씁니다. 👍  

### 0x02 - 4. enum

상수 여러 개를 **한 묶음**으로 만들고 싶을 때는 `열거형(enum, Enumeration)`을 씁니다. 자동차의 기어 단수(`P`, `R`, `N`, `D`)처럼 정해진 몇 가지 상태 중 하나를 고를 때 딱이에요! 🚗  

```c
#include <stdio.h>

typedef enum {
	GEAR_P,         // 0
	GEAR_R,         // 1
	GEAR_N,         // 2
	GEAR_D          // 3
} Gear;

int main(int argc, char* argv[]) {
	Gear gear = GEAR_D;

	switch (gear) {
	case GEAR_P:
		printf("주차 중 \n");
		break;
	case GEAR_R:
		printf("후진 중 \n");
		break;
	case GEAR_N:
		printf("중립 \n");
		break;
	case GEAR_D:
		printf("주행 중 (GEAR_D = %d) \n", gear);
		break;
	}

	return 0;
}
```

```
[실행 결과]
주행 중 (GEAR_D = 3)
```

- `enum`은 이름을 나열하기만 하면 `0`부터 차례대로 번호를 붙여줍니다. (`GEAR_P = 0`, `GEAR_R = 1` ...)
- 15편에서 배운 `typedef`로 `Gear`라는 별명을 붙여서, `int gear`가 아니라 `Gear gear`로 썼습니다. 이렇게 하면 "이 변수에는 기어 상태가 들어가는구나!" 하고 코드만 봐도 알 수 있죠.
- 08편의 `switch`와 정말 잘 어울립니다. `case 3:`보다 `case GEAR_D:`가 훨씬 읽기 쉽죠? 그리고 GCC는 `-Wall`을 붙이면 `enum`의 값 중에 `case`로 처리하지 않은 것이 있을 때 경고도 해줍니다. 👍

## 0x03. Macro Function

> 함수처럼 생긴 바꿔치기!

`#define`은 숫자뿐만 아니라 **함수처럼** 쓸 수도 있습니다. 이것을 `매크로 함수(Macro Function)`라고 해요. 그런데 여기에 유명한 함정이 있습니다!  

```c
#include <stdio.h>

#define SQUARE_BAD(x) x * x
#define SQUARE(x) ((x) * (x))

int main(int argc, char* argv[]) {
	printf("SQUARE_BAD(1 + 2) = %d \n", SQUARE_BAD(1 + 2));
	printf("SQUARE(1 + 2)     = %d \n", SQUARE(1 + 2));

	return 0;
}
```

```
[실행 결과]
SQUARE_BAD(1 + 2) = 5
SQUARE(1 + 2)     = 9
```

`(1 + 2)`의 제곱은 `9`인데, `SQUARE_BAD`는 `5`가 나왔습니다! 😱  

전처리기는 **글자만 바꿔치기**한다고 했었죠? 그래서 `SQUARE_BAD(1 + 2)`는 이렇게 바뀝니다.  

```c
1 + 2 * 1 + 2       // 07편 우선순위! 곱하기 먼저 해서 1 + 2 + 2 = 5
```

`x` 자리에 `1 + 2`라는 **글자**가 그대로 들어가서, 07편에서 배운 연산자 우선순위대로 곱하기부터 계산되어 버린 것입니다. 그래서 매크로 함수를 만들 때는 `((x) * (x))`처럼 **매개변수 하나하나와 전체를 괄호로 감싸는 것**이 철칙입니다!  

(참고로 괄호를 잘 쳐도 `SQUARE(i++)`처럼 쓰면 `((i++) * (i++))`로 바뀌어서 `i`가 두 번 증가하는 문제가 생깁니다. 그래서 요즘은 복잡한 계산은 매크로 대신 12편에서 배운 **진짜 함수**로 만드는 것을 더 추천합니다!)  

## 0x04. Conditional Compilation

> 상황에 따라 코드를 넣었다 뺐다!

### 0x04 - 1. #ifdef ~ #endif

개발하는 동안에는 변수 값이나 주소 같은 디버깅용 정보를 잔뜩 출력하고 싶지만, 완성된 프로그램에서는 그런 정보가 보이면 안 되겠죠? 이럴 때 쓰는 것이 `조건부 컴파일(Conditional Compilation)`입니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int speed = 60;

#ifdef DEBUG
	printf("[DEBUG] speed 변수의 주소: %p \n", (void*)&speed);
#endif

	printf("현재 속도: %d km/h \n", speed);

	return 0;
}
```

이 코드를 그냥 컴파일하면 이렇게 나오고,  

```
gcc -Wall main.c -o main.exe

[실행 결과]
현재 속도: 60 km/h
```

컴파일할 때 `-DDEBUG` 옵션을 붙이면 이렇게 나옵니다.  

```
gcc -Wall -DDEBUG main.c -o main.exe

[실행 결과] (주소는 실행할 때마다, 컴퓨터마다 다르게 나옵니다!)
[DEBUG] speed 변수의 주소: 000000B8F6DFF8AC
현재 속도: 60 km/h
```

- `#ifdef DEBUG` : "`DEBUG`라는 이름이 `#define`되어 있으면 `#endif`까지의 코드를 남기고, 아니면 **지워버려!**" 라는 뜻입니다.
- `-DDEBUG` : 코드 맨 위에 `#define DEBUG`를 쓴 것과 같은 효과를 내는 GCC 옵션입니다. 코드를 고치지 않고 컴파일 옵션만으로 디버그 버전과 완성 버전을 만들 수 있죠!

여기서 중요한 점은, `DEBUG`가 없을 때 그 코드가 **실행만 안 되는 것이 아니라 아예 지워진다**는 것입니다. 전처리기가 컴파일 전에 잘라내버리니까, 완성된 프로그램 안에는 그 코드의 흔적조차 남지 않아요.  

### 0x04 - 2. Header Guard

조건부 컴파일은 헤더 파일을 만들 때도 꼭 쓰입니다. 나중에 여러분이 직접 헤더 파일(`"myheader.h"`)을 만들게 되면, 맨 위와 맨 아래를 이렇게 감싸게 됩니다.  

```c
#ifndef MYHEADER_H
#define MYHEADER_H

// 헤더 파일 내용

#endif
```

`#ifndef`는 `#ifdef`의 반대로, "**정의되어 있지 않으면**" 이라는 뜻입니다. 처음 `#include`될 때는 `MYHEADER_H`가 없으니까 내용이 들어가면서 `MYHEADER_H`가 정의되고, 실수로 같은 헤더를 또 `#include`하면 이미 정의되어 있으니까 내용이 통째로 건너뛰어집니다. 같은 내용이 두 번 들어가서 생기는 에러를 막아주는 **문지기**인 셈이죠. 이것을 `헤더 가드(Header Guard)`라고 합니다. 💂  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
`#define`으로 이름을 붙이면 비밀번호도 코드 속에 깔끔하게 숨길 수 있을 것 같지 않나요? 예를 들어 이렇게요. <br><br>
`#define ADMIN_PASSWORD "S3cr3t!2026"` <br><br>
하지만 이건 **절대 숨긴 것이 아닙니다!** 전처리기는 글자를 바꿔치기할 뿐이라서, 이 문자열은 완성된 실행 파일 안에 **그대로** 들어갑니다. 이 비밀번호를 `strcmp()`로 비교하는 프로그램을 만들어 컴파일한 뒤, 실행 파일 속의 글자들을 뽑아주는 `strings` 명령(MSYS2 터미널에서도 쓸 수 있어요)을 써보면 이렇게 바로 나와버리죠. 😱 <br><br>
`$ strings check.exe | grep S3cr` <br>
`S3cr3t!2026` <br><br>
이렇게 프로그램 안에 비밀번호나 키를 직접 적어두는 실수를 `하드코딩된 인증 정보(Hard-coded Credentials)`라고 하고, `CWE-798`이라는 번호가 붙어 있습니다 [1]. 실제로 2016년 1월, 보안 장비 회사 포티넷(Fortinet)의 방화벽 등 여러 제품에서 문서화되지 않은 관리용 계정에 **고정된 비밀번호가 하드코딩**되어 있었다는 사실이 공개되었습니다(`CVE-2016-1909`). 누구든 그 비밀번호만 알면 SSH로 장비의 관리자 권한을 얻을 수 있었죠 [2][3]. 회사는 "관리 기능 때문에 생긴 의도하지 않은 결과"라고 설명했지만, 결과적으로는 백도어와 다를 바 없었습니다 [3]. <br>
👉 비밀번호, 암호화 키 같은 비밀은 **절대 코드 안에 적지 마세요!** 실행 파일은 언제든 분석될 수 있다고 생각해야 합니다. 그리고 `#ifdef DEBUG` 안에 넣어둔 디버깅용 기능도, 완성 버전을 만들 때 정말 빠졌는지 꼭 확인하세요! 🔐

</div>

## 0x05. Conclusion

이번 포스팅에서는 `전처리기와 상수(Preprocessor and Constant)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- 전처리기는 컴파일 직전의 **글자 바꿔치기** 기계! 🔍
- 의미를 알 수 없는 **매직 넘버** 대신 `#define`으로 이름 붙이기! (끝에 `;`는 붙이지 않기!)
- `const`는 바꿀 수 없는 진짜 변수! 실수로 바꾸려 하면 컴파일 에러로 막아준다! 🛡️
- 정해진 상태 몇 가지는 `enum`으로! `switch`와 찰떡궁합!
- 매크로 함수는 **괄호로 꽁꽁** 감싸기! 복잡하면 진짜 함수로!
- `#ifdef DEBUG`로 디버그 코드를 넣었다 뺐다! 헤더 파일에는 `#ifndef` 헤더 가드!
- 비밀번호는 `#define`으로도 숨겨지지 않는다! 하드코딩 금지! (포티넷 사건 잊지 말기 🔐)

이제 C 언어 코드를 볼 때 `#`으로 시작하는 줄들도 더 이상 낯설지 않으시죠? 정말 수고 많으셨습니다. 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 C 언어 시리즈의 마지막 편으로, `0`과 `1`을 직접 다루는 `비트 연산자(Bitwise Operator)`에 대해 알아보도록 하겠습니다! CAN 메시지에서 원하는 신호만 쏙 꺼내는 방법도 함께 배워볼 거예요. ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x06. References

<div class="references">

[1] MITRE, "CWE-798: Use of Hard-coded Credentials," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/798.html<br>
[2] NIST, "CVE-2016-1909 Detail," *National Vulnerability Database*. [Online]. Available: https://nvd.nist.gov/vuln/detail/CVE-2016-1909<br>
[3] L. Constantin, "FortiGuard SSH backdoor found in more Fortinet security appliances," *PCWorld*, Jan. 22, 2016. [Online]. Available: https://www.pcworld.com/article/419295/fortiguard-ssh-backdoor-found-in-more-fortinet-security-appliances.html

</div>
