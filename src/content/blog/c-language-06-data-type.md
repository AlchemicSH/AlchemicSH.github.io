---
title: "[C Language] 06. Data Type in C Programming Language"
description: "정수형, 실수형, 문자형 자료형의 크기와 범위, 그리고 오버플로우까지 알아보기."
date: 2026-12-15
category: Programming
subcategory: C
tags: [C, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 C 언어의 자료형(Data Type)에 대해 알아보도록 하겠습니다!

</div>

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int age = 27;           // 정수형 (Integer)
	double height = 175.5;  // 실수형 (Floating Point)
	char grade = 'A';       // 문자형 (Character)

	printf("나이: %d, 키: %.1f, 학점: %c \n", age, height, grade);

	return 0;
}
```

## 0x01. Data Type

> 상자의 종류가 이렇게나 많다고?! 📦📦📦

### 0x01 - 1. What is Data Type?

지난 포스팅에서 `변수(Variable)`는 **데이터를 담는 이름 붙은 상자**라고 배웠습니다. 그리고 그때 `int apple;`처럼 `int`라는 상자만 사용해봤죠? 😁  

그런데 이사할 때를 다시 생각해보면, 모든 짐을 똑같은 상자에 넣지는 않습니다.  

- 반지나 귀걸이 같은 작은 물건은 👉 **작은 보석함**
- 옷이나 책은 👉 **보통 크기의 박스**
- 이불이나 겨울 패딩은 👉 **아주 큰 리빙박스**
- 깨지기 쉬운 접시는 👉 **완충재가 들어있는 특수 상자**

작은 반지 하나를 커다란 리빙박스에 넣으면 공간 낭비고, 이불을 보석함에 넣으려고 하면.. 안 들어가겠죠? 😂  

C 언어도 마찬가지입니다. **어떤 종류의 데이터를, 얼마나 큰 값까지 담을지**에 따라 상자의 종류를 골라야 하는데, 이 상자의 종류를 `자료형(Data Type)`이라고 합니다.  

C 언어의 기본 자료형은 크게 세 가지로 나눌 수 있습니다.  

|분류|담는 데이터|대표 자료형|
|:---:|:---:|:---:|
|정수형 (Integer Type)|소수점이 없는 숫자 (`27`, `-3`)|`int`|
|실수형 (Floating Point Type)|소수점이 있는 숫자 (`175.5`, `3.14`)|`double`|
|문자형 (Character Type)|문자 하나 (`'A'`, `'z'`)|`char`|

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: GCC (MinGW-w64, MSYS2 UCRT64)
```

### 0x01 - 2. Size of Data Types

> 상자마다 크기가 얼마나 다를까?

지난 포스팅에서 배운 `sizeof()`를 이용하면 각 자료형이 메모리를 몇 바이트 차지하는지 직접 확인할 수 있습니다!  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	printf("char        : %zu 바이트 \n", sizeof(char));
	printf("short       : %zu 바이트 \n", sizeof(short));
	printf("int         : %zu 바이트 \n", sizeof(int));
	printf("long        : %zu 바이트 \n", sizeof(long));
	printf("long long   : %zu 바이트 \n", sizeof(long long));
	printf("float       : %zu 바이트 \n", sizeof(float));
	printf("double      : %zu 바이트 \n", sizeof(double));

	return 0;
}
```

```
[실행 결과]
char        : 1 바이트
short       : 2 바이트
int         : 4 바이트
long        : 4 바이트
long long   : 8 바이트
float       : 4 바이트
double      : 8 바이트
```

상자마다 크기가 정말 다르죠? 그런데 여기서 재밌는 사실 하나! 🤓  

같은 코드를 리눅스(Linux)에서 실행해보면 `long`이 `8 바이트`로 나옵니다. C 언어는 "`long`은 최소 4바이트 이상이어야 한다" 정도만 정해두고, 정확한 크기는 운영체제와 컴파일러가 정하도록 했기 때문입니다. 그래서 크기가 정말 중요할 때는 항상 `sizeof()`로 직접 확인하는 습관을 들이는 것이 좋습니다! 😉  

## 0x02. Integer Type

> 정수를 담는 상자들!

### 0x02 - 1. Range of Integer Types

`1 바이트`는 `8 비트(bit)`이고, 비트 하나는 `0` 또는 `1` 두 가지 값을 가질 수 있습니다. 그래서 `1 바이트`로는 2를 8번 곱한 `256`가지 숫자를 표현할 수 있습니다. 상자가 클수록(바이트가 많을수록) 더 큰 숫자를 담을 수 있는 것이죠!  

|자료형|크기 (Windows)|담을 수 있는 범위|
|:---:|:---:|:---:|
|`char`|1 바이트|-128 ~ 127|
|`short`|2 바이트|-32,768 ~ 32,767|
|`int`|4 바이트|-2,147,483,648 ~ 2,147,483,647|
|`long`|4 바이트|-2,147,483,648 ~ 2,147,483,647|
|`long long`|8 바이트|약 -922경 ~ 약 922경|

`int`만 해도 약 21억까지 담을 수 있으니까, 보통은 `int`만으로도 충분합니다. 그래서 정수를 담을 때는 대부분 `int`를 사용합니다! 하지만 우리나라 국가 예산(수백조 원!)처럼 엄청 큰 숫자를 다뤄야 한다면 `long long`을 사용해야 합니다. 💰  

이 범위를 외울 필요는 없습니다. `limits.h` 헤더 파일을 사용하면 컴퓨터가 직접 알려주거든요! (외우기 귀찮은 건 컴퓨터한테 맡기자구요 😆)  

```c
#include <stdio.h>
#include <limits.h>

int main(int argc, char* argv[]) {
	printf("int 최솟값: %d \n", INT_MIN);
	printf("int 최댓값: %d \n", INT_MAX);
	printf("unsigned int 최댓값: %u \n", UINT_MAX);

	return 0;
}
```

```
[실행 결과]
int 최솟값: -2147483648
int 최댓값: 2147483647
unsigned int 최댓값: 4294967295
```

### 0x02 - 2. signed and unsigned

> 03편에서 배웠던 %u, 기억나시나요?!

`표준 출력` 포스팅에서 `%u`는 음수를 표현 못하는 대신 양수를 두 배까지 표현할 수 있다고 배웠었죠? 그게 바로 `unsigned` 자료형 이야기입니다! 😎  

자료형 앞에 `unsigned`를 붙이면 **음수를 포기하는 대신, 그 공간만큼 양수를 더 담을 수 있는** 상자가 됩니다.  

|자료형|담을 수 있는 범위|
|:---:|:---:|
|`int` (= `signed int`)|-2,147,483,648 ~ 2,147,483,647|
|`unsigned int`|0 ~ 4,294,967,295|
|`char` (대부분의 PC에서는 `signed char`)|-128 ~ 127|
|`unsigned char`|0 ~ 255|

나이, 사람 수, 파일 크기처럼 **절대 음수가 될 수 없는 값**을 담을 때 `unsigned`를 사용하면 좋습니다.  

## 0x03. Floating Point Type

> 소수점이 있는 숫자를 담는 상자들!

### 0x03 - 1. float and double

실수를 담는 상자는 `float`(4 바이트)와 `double`(8 바이트) 두 가지가 대표적입니다. `double`은 이름 그대로 `float`보다 **두 배(double) 더 정밀한** 상자입니다.  

그런데 여기서 충격적인(?) 사실이 하나 있습니다. 컴퓨터는 사실 `0.1`을 정확하게 저장하지 못합니다! 😱 직접 확인해보도록 하겠습니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	float f = 0.1f;
	double d = 0.1;

	printf("float  0.1 = %.20f \n", f);
	printf("double 0.1 = %.20f \n", d);

	return 0;
}
```

```
[실행 결과]
float  0.1 = 0.10000000149011611938
double 0.1 = 0.10000000000000000555
```

`%.20f`는 "소수점 아래 20자리까지 보여줘!" 라는 뜻입니다. 결과를 보면 둘 다 `0.1`이 아니라 아주 살짝 다른 값이 저장되어 있죠?  

컴퓨터는 숫자를 `0`과 `1`(2진수)로만 저장하는데, `0.1`은 2진수로 바꾸면 `0.0001100110011...` 처럼 **끝없이 반복되는 숫자**가 됩니다. 우리가 `1 ÷ 3`을 `0.3333...`으로 끝까지 못 쓰는 것과 같은 이유죠! 그래서 상자 크기만큼만 잘라서 저장하다 보니 아주 작은 오차가 생깁니다.  

그래도 `double`이 `float`보다 훨씬 `0.1`에 가깝죠? 그래서 실수를 담을 때는 보통 `double`을 사용합니다! (참고로 `0.1f`처럼 숫자 뒤에 `f`를 붙이면 "이건 `float`형 숫자야!" 라는 뜻입니다.)  

## 0x04. Character Type

> char는 사실 숫자 상자였다?! 😮

`char`는 문자 하나를 담는 `1 바이트` 상자입니다. 그런데 앞의 정수형 표를 다시 보면 `char`가 정수형에도 들어있었죠?  

사실 컴퓨터는 문자를 그대로 저장하지 못하고, **문자마다 정해진 번호**로 바꿔서 저장합니다. 이 번호표를 `아스키 코드(ASCII Code)`라고 합니다. 예를 들어 `'A'`는 `65`번, `'B'`는 `66`번, `'a'`는 `97`번입니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	char ch = 'A';

	printf("문자로 출력: %c \n", ch);
	printf("숫자로 출력: %d \n", ch);

	ch = ch + 1;
	printf("1을 더하면?: %c (%d) \n", ch, ch);

	return 0;
}
```

```
[실행 결과]
문자로 출력: A
숫자로 출력: 65
1을 더하면?: B (66)
```

같은 상자에 들어있는 값인데, `%c`로 출력하면 `A`, `%d`로 출력하면 `65`가 나옵니다! 그리고 `'A'`에 1을 더하면 `66`, 즉 `'B'`가 되는 것을 확인할 수 있습니다. 문자도 결국 숫자라서 계산이 가능한 것이죠! 😆  

(그래서 `char`에는 `'A'` 같은 영어 문자 하나만 담을 수 있고, `'가'` 같은 한글은 `1 바이트`에 들어가지 않습니다. 한글과 문자열은 11편 `문자열(String)`에서 다시 알아보도록 하겠습니다!)  

## 0x05. Format Specifiers for Data Types

> 상자마다 꺼내는 방법(서식 문자)도 다르다!

`printf()`와 `scanf()`를 배울 때 서식 문자를 표로 정리했었죠? 이제 자료형을 배웠으니, **자료형마다 어떤 서식 문자를 써야 하는지** 한 번에 정리해보겠습니다! 이 표는 즐겨찾기 해두고 필요할 때마다 꺼내 보세요~ 😉  

|자료형|printf() 출력|scanf() 입력|
|:---:|:---:|:---:|
|`char`|`%c` (숫자로 보려면 `%d`)|`%c`|
|`short`|`%hd`|`%hd`|
|`int`|`%d`|`%d`|
|`unsigned int`|`%u`|`%u`|
|`long`|`%ld`|`%ld`|
|`long long`|`%lld`|`%lld`|
|`unsigned long long`|`%llu`|`%llu`|
|`float`|`%f`|`%f`|
|`double`|`%f` 또는 `%lf`|**반드시** `%lf`|

여기서 초보자분들이 정말 많이 실수하는 두 가지가 있습니다! 🚨  

- `long long` 변수를 `%d`로 출력하면 엉뚱한 값이 나옵니다. 꼭 `%lld`!
- `double` 변수를 `scanf()`로 입력받을 때 `%f`를 쓰면 값이 제대로 저장되지 않습니다. `printf()`에서는 `%f`도 괜찮지만, `scanf()`에서는 **꼭** `%lf`!

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	long long budget = 6000000000000LL;   // 6조! int에는 안 들어가요
	double pi;

	printf("예산: %lld 원 \n", budget);

	printf("원주율을 입력하세요: ");
	scanf("%lf", &pi);                  // double은 scanf에서 꼭 %lf!
	printf("입력한 원주율: %f \n", pi);

	return 0;
}
```

```
[실행 결과]
예산: 6000000000000 원
원주율을 입력하세요: 3.14159
입력한 원주율: 3.141590
```

(숫자 뒤에 붙은 `LL`은 "이 숫자는 `long long`형이에요!" 라는 표시입니다. 앞에서 본 `0.1f`의 `f`랑 같은 역할이죠! 😁)  

## 0x06. Overflow

> 상자에 너무 많이 넣으면 어떻게 될까?

`unsigned char`는 `0 ~ 255`까지만 담을 수 있다고 배웠습니다. 그럼 `255`가 들어있는 상자에 `1`을 더하면 어떻게 될까요? 🤔  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	unsigned char box = 255;     // unsigned char가 담을 수 있는 가장 큰 값!

	printf("box = %d \n", box);

	box = box + 1;               // 여기서 1을 더하면..?
	printf("box + 1 = %d \n", box);

	return 0;
}
```

```
[실행 결과]
box = 255
box + 1 = 0
```

`256`이 아니라 `0`이 됐습니다!!! 😱  

자동차 주행거리계를 떠올려보면 쉽습니다. 숫자가 `999999`까지만 표시되는 주행거리계에서 1km를 더 달리면 `000000`으로 돌아가버리죠? 상자가 가득 차서 넘쳐버린 것, 이것을 `오버플로우(Overflow)`라고 합니다.  

(참고로 `unsigned`가 아닌 일반 `int`에서 오버플로우가 나면, C 언어는 "무슨 일이 일어날지 책임 못 집니다!" 라고 정해두었습니다. 이것을 `정의되지 않은 동작(Undefined Behavior)`이라고 하는데, 그만큼 위험하다는 뜻입니다! 🚨)  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
오버플로우는 실제로 아주 유명한 보안 취약점의 원인이 됩니다. 이것을 `정수 오버플로우(Integer Overflow)` 취약점이라고 부릅니다 [1]. <br>
예를 들어 "사용자가 보낸 데이터 크기 + 1 만큼 메모리를 준비해줘!" 라는 코드가 있다고 해볼게요. 공격자가 일부러 그 자료형이 담을 수 있는 가장 큰 값을 보내면, +1을 하는 순간 크기가 `0`이 되어버립니다. 결국 아주 작은 공간만 준비된 상태에서 엄청난 양의 데이터가 들어오게 되고, 이것이 다른 메모리까지 덮어써버리는 더 큰 공격으로 이어질 수 있습니다. 😨 <br><br>
실제로 2002년, 원격 접속 프로그램인 `OpenSSH`에서 사용자가 보낸 응답의 개수를 계산하다가 값이 넘쳐버리는 정수 오버플로우 취약점(`CVE-2002-0639`)이 발견되었습니다. 공격자는 이를 이용해 서버에서 원하는 코드를 실행할 수 있었고, 이 서버 프로그램은 관리자(root) 권한으로 돌아가는 경우가 많아서 특히 위험했습니다 [2]. <br>
👉 그래서 계산하기 전에 **"이 값이 상자에 들어갈 수 있는 크기인가?"** 를 항상 확인하는 습관이 중요합니다 [3]!

</div>

## 0x07. Fixed-width Integer Types

> 크기가 컴퓨터마다 다르면.. 곤란하지 않을까?!

앞에서 `long`이 Windows에서는 `4 바이트`, 리눅스에서는 `8 바이트`였던 것 기억나시나요? 평소에는 크게 문제가 안 되지만, **크기가 딱 정해져 있어야 하는 곳**에서는 이게 큰 문제가 됩니다.  

대표적인 곳이 바로 자동차 🚗 입니다! 자동차 안에는 수십 개의 작은 컴퓨터(ECU)가 서로 `CAN 통신`으로 데이터를 주고받는데, "속도 값은 정확히 8비트!" 처럼 약속이 정해져 있습니다. 그런데 컴퓨터마다 상자 크기가 다르면 데이터가 엉뚱하게 해석되겠죠? 😵  

그래서 C 언어에는 **이름에 크기가 적혀 있는 자료형**이 있습니다. `stdint.h` 헤더 파일을 포함하면 사용할 수 있어요!  

|자료형|크기|의미|
|:---:|:---:|:---:|
|`int8_t` / `uint8_t`|1 바이트 (8비트)|부호 있는 / 없는 8비트 정수|
|`int16_t` / `uint16_t`|2 바이트 (16비트)|부호 있는 / 없는 16비트 정수|
|`int32_t` / `uint32_t`|4 바이트 (32비트)|부호 있는 / 없는 32비트 정수|
|`int64_t` / `uint64_t`|8 바이트 (64비트)|부호 있는 / 없는 64비트 정수|

이름을 읽는 방법은 간단합니다. `u`가 붙으면 `unsigned`, 숫자는 `비트 수`, `_t`는 `type`의 약자입니다. 즉, `uint8_t`는 **"부호 없는(u) 정수(int) 8비트(8) 타입(_t)"** 이라는 뜻이죠! 😎  

```c
#include <stdio.h>
#include <stdint.h>

int main(int argc, char* argv[]) {
	uint8_t  speed = 120;        // 부호 없는 8비트 (0 ~ 255)
	int16_t  temperature = -40;  // 부호 있는 16비트
	uint32_t can_id = 0x7DF;     // 부호 없는 32비트

	printf("uint8_t  : %zu 바이트, speed = %d \n", sizeof(speed), speed);
	printf("int16_t  : %zu 바이트, temperature = %d \n", sizeof(temperature), temperature);
	printf("uint32_t : %zu 바이트, can_id = 0x%X \n", sizeof(can_id), can_id);

	return 0;
}
```

```
[실행 결과]
uint8_t  : 1 바이트, speed = 120
int16_t  : 2 바이트, temperature = -40
uint32_t : 4 바이트, can_id = 0x7DF
```

이 자료형들은 Windows든 리눅스든, 자동차 ECU든 **어디서나 똑같은 크기**를 보장합니다. 그래서 자동차나 임베디드 분야의 코딩 규칙인 `MISRA C`에서도 `int`, `long` 대신 이렇게 크기가 명확한 자료형을 쓰라고 권장합니다 [4]! 👍  

## 0x08. Conclusion

이번 포스팅에서는 다양한 상자의 종류인 `자료형(Data Type)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- 자료형은 **상자의 종류**! 정수형, 실수형, 문자형이 있다! 📦
- 정수는 보통 `int`, 엄청 큰 정수는 `long long`!
- `unsigned`는 음수를 포기하고 양수를 두 배로!
- 실수는 보통 `double`! 그리고 컴퓨터는 `0.1`도 정확히 저장 못 한다!
- `char`는 사실 숫자 상자! `'A'`는 `65`!
- 자료형마다 서식 문자가 다르다! `long long`은 `%lld`, `double` 입력은 `%lf`!
- 상자에 너무 많이 넣으면 넘친다! `오버플로우(Overflow)` 조심! 🔐
- 크기가 중요할 땐 `stdint.h`의 `int32_t`, `uint8_t`! 🚗

열심히 공부하는 여러분들에게 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

이제 상자도 만들 줄 알고, 종류도 고를 줄 알게 됐으니, 다음은 상자에 든 값으로 이것저것 계산을 해볼 차례입니다!  

다음 포스팅에서는 `연산자(Operator)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x09. References

<div class="references">

[1] MITRE, "CWE-190: Integer Overflow or Wraparound," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/190.html<br>
[2] CERT/CC, "OpenSSH vulnerabilities in challenge response handling," *Vulnerability Note VU#369347*, Jun. 26, 2002. [Online]. Available: https://www.kb.cert.org/vuls/id/369347<br>
[3] Carnegie Mellon University SEI, "INT30-C. Ensure that unsigned integer operations do not wrap," *SEI CERT C Coding Standard*. [Online]. Available: https://wiki.sei.cmu.edu/confluence/display/c/INT30-C.+Ensure+that+unsigned+integer+operations+do+not+wrap<br>
[4] MISRA, *MISRA C:2012 – Guidelines for the use of the C language in critical systems*, 3rd ed., Nuneaton, UK: HORIBA MIRA, 2013. [Online]. Available: https://misra.org.uk/ (Directive 4.6)

</div>
