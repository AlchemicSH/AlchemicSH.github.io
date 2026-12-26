---
title: "[C Language] 19. Bitwise Operator in C Programming Language"
description: "C 언어 시리즈 마지막 편! 0과 1을 직접 다루는 비트 연산자(&, |, ^, ~, <<, >>), 비트 마스크로 스위치 켜고 끄기, CAN 메시지에서 엔진 회전수 꺼내기, 그리고 달리는 지프(Jeep)를 원격으로 조종한 자동차 해킹 사건까지."
date: 2026-12-20
category: Programming
subcategory: C
tags: [C, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
드디어 C 언어 시리즈의 마지막 편입니다! 본 포스팅에서는 0과 1을 직접 다루는 비트 연산자(Bitwise Operator)에 대해 알아보도록 하겠습니다!

</div>

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	unsigned char a = 0x3C;     // 0011 1100
	unsigned char b = 0x0F;     // 0000 1111

	printf("a & b = 0x%02X \n", a & b);

	return 0;
}
```

## 0x01. Bit

> 컴퓨터 속 작은 스위치들! 💡

06편에서 `1 바이트`는 `8 비트(bit)`이고, 비트 하나는 `0` 또는 `1` 두 가지 값만 가질 수 있다고 배웠습니다. 비트는 **전등 스위치**라고 생각하면 쉬워요. `1`이면 켜짐(ON), `0`이면 꺼짐(OFF)! 그러니까 1바이트는 스위치 8개가 한 줄로 붙어 있는 **스위치 판**인 셈입니다.  

예를 들어 `0x3C`를 2진수로 바꾸면 `0011 1100`입니다. 16진수 한 자리가 정확히 2진수 네 자리와 짝을 이루기 때문에(`3` = `0011`, `C` = `1100`), 프로그래머들은 비트를 다룰 때 16진수를 정말 많이 씁니다. 지금까지 이 시리즈에서 CAN ID나 데이터를 전부 `0x7DF`처럼 16진수로 썼던 이유가 바로 이것이에요! 😎  

지금까지 배운 연산자들은 `int`, `char` 같은 상자를 **통째로** 계산했습니다. 그런데 `비트 연산자(Bitwise Operator)`는 상자 안의 스위치를 **하나하나** 직접 다룰 수 있어요. 메모리가 작은 자동차 ECU나 임베디드 장치에서, 그리고 CAN 메시지를 해석할 때 정말 자주 쓰입니다. 🚗  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: GCC (MinGW-w64, MSYS2 UCRT64)
```

## 0x02. Bitwise Operators

> 스위치끼리 계산하기!

### 0x02 - 1. & | ^ ~

|연산자|이름|규칙|한 줄 요약|
|:---:|:---:|:---:|:---:|
|`&`|AND|둘 다 `1`이면 `1`|둘 다 켜져 있어?|
|`\|`|OR|하나라도 `1`이면 `1`|하나라도 켜져 있어?|
|`^`|XOR|서로 다르면 `1`|둘이 달라?|
|`~`|NOT|`0`과 `1`을 뒤집기|전부 반대로!|

07편의 `&&`, `||`와 모양이 비슷하죠? 하지만 `&&`, `||`는 값 전체를 **참/거짓 하나**로 판단하고, `&`, `|`는 **비트 하나하나**를 각각 계산한다는 점이 다릅니다. 헷갈리기 쉬우니 꼭 구분해주세요!  

### 0x02 - 2. << >>

|연산자|이름|하는 일|
|:---:|:---:|:---:|
|`<<`|왼쪽 시프트|비트를 왼쪽으로 밀기 (빈자리는 `0`)|
|`>>`|오른쪽 시프트|비트를 오른쪽으로 밀기|

비트를 한 칸 왼쪽으로 밀면 값이 **2배**, 오른쪽으로 밀면 **절반**이 됩니다. 10진수에서 숫자를 한 칸 왼쪽으로 밀면(`12` → `120`) 10배가 되는 것과 같은 원리예요!  

직접 확인해볼게요. 2진수로 보기 쉽게 출력하는 `print_bin()` 함수를 먼저 만들었습니다.  

```c
#include <stdio.h>

void print_bin(unsigned char v) {       // 1바이트를 2진수 8자리로 출력하는 함수
	int i;

	for (i = 7; i >= 0; i--) {
		printf("%d", (v >> i) & 1);
		if (i == 4) {
			printf(" ");
		}
	}
}

int main(int argc, char* argv[]) {
	unsigned char a = 0x3C;     // 0011 1100
	unsigned char b = 0x0F;     // 0000 1111

	printf("a      = "); print_bin(a);                        printf(" (0x%02X) \n", a);
	printf("b      = "); print_bin(b);                        printf(" (0x%02X) \n", b);
	printf("a & b  = "); print_bin(a & b);                    printf(" (0x%02X) \n", a & b);
	printf("a | b  = "); print_bin(a | b);                    printf(" (0x%02X) \n", a | b);
	printf("a ^ b  = "); print_bin(a ^ b);                    printf(" (0x%02X) \n", a ^ b);
	printf("~a     = "); print_bin((unsigned char)~a);        printf(" (0x%02X) \n", (unsigned char)~a);
	printf("a << 1 = "); print_bin((unsigned char)(a << 1));  printf(" (0x%02X) \n", (unsigned char)(a << 1));
	printf("a >> 2 = "); print_bin(a >> 2);                   printf(" (0x%02X) \n", a >> 2);

	return 0;
}
```

```
[실행 결과]
a      = 0011 1100 (0x3C)
b      = 0000 1111 (0x0F)
a & b  = 0000 1100 (0x0C)
a | b  = 0011 1111 (0x3F)
a ^ b  = 0011 0011 (0x33)
~a     = 1100 0011 (0xC3)
a << 1 = 0111 1000 (0x78)
a >> 2 = 0000 1111 (0x0F)
```

비트를 세로로 맞춰서 보면 규칙이 한눈에 보입니다!  

- `a & b` : `b`가 `1`인 아래쪽 4칸에서만 `a`의 비트가 살아남았습니다. 그래서 `&`는 **원하는 칸만 골라내는 체** 역할을 해요.
- `a | b` : 둘 중 하나라도 켜진 칸은 전부 켜졌습니다.
- `a ^ b` : 둘이 **다른** 칸만 켜졌습니다.
- `a << 1` : `0x3C`(60)가 `0x78`(120)으로, 정확히 2배가 됐습니다!

`print_bin()` 함수 안의 `(v >> i) & 1`도 눈여겨보세요. "`i`번째 비트를 맨 오른쪽까지 밀어온 다음, `& 1`로 그 한 칸만 골라내라!" 라는 뜻입니다. 오늘 배울 내용이 이 한 줄에 다 들어있어요. 😆  

## 0x03. Bit Mask

> 스위치 판에서 원하는 스위치만 딸깍!

자동차의 상태를 변수 4개(`door`, `headlight`, `seatbelt`, `engine`)로 따로 저장할 수도 있지만, 비트를 쓰면 **1바이트 하나**에 8가지 상태를 담을 수 있습니다. 이때 "몇 번째 스위치인지"를 나타내는 값을 `비트 마스크(Bit Mask)`라고 해요. 18편에서 배운 `#define`으로 이름을 붙여볼게요!  

```c
#include <stdio.h>

#define DOOR_OPEN   (1u << 0)       // 0000 0001
#define HEADLIGHT   (1u << 1)       // 0000 0010
#define SEATBELT    (1u << 2)       // 0000 0100
#define ENGINE_ON   (1u << 3)       // 0000 1000

int main(int argc, char* argv[]) {
	unsigned char status = 0;               // 모든 스위치 OFF

	status |= ENGINE_ON;                    // 켜기 (Set)
	status |= HEADLIGHT;
	printf("시동 + 전조등 ON : 0x%02X \n", status);

	status &= ~HEADLIGHT;                   // 끄기 (Clear)
	printf("전조등 OFF       : 0x%02X \n", status);

	status ^= DOOR_OPEN;                    // 뒤집기 (Toggle)
	printf("문 열기          : 0x%02X \n", status);

	if (status & SEATBELT) {                // 확인하기 (Check)
		printf("안전벨트 OK! \n");
	}
	else {
		printf("경고: 안전벨트를 매주세요! \n");
	}

	return 0;
}
```

```
[실행 결과]
시동 + 전조등 ON : 0x0A
전조등 OFF       : 0x08
문 열기          : 0x09
경고: 안전벨트를 매주세요!
```

비트를 다루는 공식은 딱 네 가지입니다. 이건 정말 외워둘 가치가 있어요! ⭐  

|하고 싶은 일|공식|원리|
|:---:|:---:|:---:|
|켜기 (Set)|`status \|= MASK;`|`\|`는 `1`과 만나면 무조건 `1`|
|끄기 (Clear)|`status &= ~MASK;`|`~MASK`는 그 칸만 `0`, `&`로 그 칸만 꺼짐|
|뒤집기 (Toggle)|`status ^= MASK;`|`^`는 `1`과 만나면 반대로|
|확인하기 (Check)|`if (status & MASK)`|그 칸이 켜져 있으면 `0`이 아닌 값 = 참|

- `1u << 3` : `1`을 왼쪽으로 3칸 밀면 `0000 1000`, 즉 **3번 스위치**만 켜진 마스크가 됩니다. (비트 번호도 배열처럼 `0`번부터 셉니다!)
- `1u`의 `u`는 `unsigned`라는 뜻입니다. 06편에서 `0.1f`, `LL`처럼 숫자 뒤에 붙였던 그 표시예요. 비트를 다룰 때는 0x05에서 이야기할 이유 때문에 **부호 없는 자료형**을 쓰는 것이 좋습니다.

## 0x04. CAN Signal Extraction

> CAN 메시지에서 원하는 값만 쏙! 🚗

### 0x04 - 1. Combining Bytes

17편에서 만든 CAN 로그에는 OBD-II 진단기가 "지금 차 속도 몇이야?" 하고 묻고, 엔진 ECU가 대답하는 메시지가 있었죠? 이번에는 **엔진 회전수(RPM)** 를 물어봤다고 해볼게요. 엔진 회전수는 값이 커서 1바이트(최대 255)에 다 담을 수 없기 때문에 **2바이트**에 나눠서 보내줍니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	// 엔진 ECU 의 응답 (7E8): 04 41 0C 1A F8 ...
	unsigned char data[8] = { 0x04, 0x41, 0x0C, 0x1A, 0xF8, 0x00, 0x00, 0x00 };
	unsigned int raw;
	unsigned int rpm;

	raw = ((unsigned int)data[3] << 8) | data[4];      // 두 바이트를 하나로 합치기!
	rpm = raw / 4;                                     // OBD-II 공식: (A x 256 + B) / 4

	printf("raw = 0x%04X (%u) \n", raw, raw);
	printf("엔진 회전수: %u rpm \n", rpm);

	return 0;
}
```

```
[실행 결과]
raw = 0x1AF8 (6904)
엔진 회전수: 1726 rpm
```

- `data[3]` = `0x1A`, `data[4]` = `0xF8`이 각각 회전수의 **위쪽 바이트**와 **아래쪽 바이트**입니다.
- `data[3] << 8` : `0x1A`를 왼쪽으로 8칸(1바이트) 밀어서 `0x1A00`으로 만들고,
- `| data[4]` : 비어 있는 아래쪽 8칸에 `0xF8`을 끼워 넣으면 `0x1AF8`이 완성됩니다! 🧩
- OBD-II 규칙에서 엔진 회전수는 이 값을 `4`로 나눈 것이라서, 최종 결과는 `1726 rpm`입니다.

`(unsigned int)`로 먼저 형 변환을 해준 것도 보이시죠? 1바이트짜리 `unsigned char`를 8칸이나 밀면 1바이트 상자를 넘어가 버리니까, 미리 **부호 없는 넉넉한 상자**로 옮겨 담은 다음 미는 것입니다. (C 언어가 계산할 때 알아서 `int`로 바꿔주긴 하지만, 부호 있는 `int`보다는 부호 없는 자료형이 0x05에서 이야기할 이유 때문에 더 안전해요!)  

### 0x04 - 2. Splitting a Byte

반대로 1바이트 안에 작은 신호 여러 개가 **나눠 담겨** 있는 경우도 많습니다. 예를 들어 위쪽 4비트에는 기어 단수, 아래쪽 4비트에는 다른 상태 값이 들어있는 식이죠. (아래 예제의 신호 배치는 설명을 위해 만든 예시예요!)  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	unsigned char byte = 0xA3;                  // 1010 0011
	unsigned char high = (byte >> 4) & 0x0F;    // 위쪽 4비트
	unsigned char low  = byte & 0x0F;           // 아래쪽 4비트

	printf("byte = 0x%02X \n", byte);
	printf("위쪽 4비트 = %u, 아래쪽 4비트 = %u \n", high, low);

	return 0;
}
```

```
[실행 결과]
byte = 0xA3
위쪽 4비트 = 10, 아래쪽 4비트 = 3
```

- 위쪽 4비트 : `>> 4`로 오른쪽 끝까지 밀어온 다음, `& 0x0F`(`0000 1111`)로 아래쪽 4칸만 골라냅니다.
- 아래쪽 4비트 : 밀 필요 없이 `& 0x0F`로 바로 골라냅니다.

**"밀고(`>>`), 거르기(`&`)"**, 이 두 동작이 CAN 신호 해석의 전부라고 해도 과언이 아닙니다! 실제 자동차 회사들은 어떤 신호가 몇 번째 비트부터 몇 비트 길이로 들어있는지를 `DBC 파일`이라는 신호 사전에 정리해두고, 이 방법으로 신호를 꺼내 씁니다. 📖  

## 0x05. Shift with Care

> 너무 멀리 밀면 위험해!

시프트 연산자에도 함정이 있습니다.  

- **자료형 크기 이상으로 밀면 안 됩니다.** 32비트 `int`를 `32`칸 이상 미는 것은 06편에서 배운 `정의되지 않은 동작(Undefined Behavior)`입니다.
- **부호 있는 값을 조심하세요.** `int`형 `1`을 `31`칸 밀면 부호 비트를 건드리게 되어 역시 문제가 생길 수 있고, 음수를 오른쪽으로 밀었을 때의 결과도 컴파일러마다 다를 수 있습니다.

그래서 비트를 다룰 때는 `unsigned char`, `unsigned int`, 그리고 06편에서 배운 `uint8_t`, `uint32_t` 같은 **부호 없는 자료형**을 쓰는 것이 철칙입니다. 0x03에서 `1` 대신 `1u`를 쓴 것도 바로 이 때문이에요! 👍  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
C 언어 시리즈의 마지막 보안 한 스푼은, 오늘 배운 비트들이 **실제 자동차를 움직인** 이야기입니다. 🚗 <br><br>
2015년, 보안 연구원 찰리 밀러(Charlie Miller)와 크리스 발라섹(Chris Valasek)은 아무것도 개조하지 않은 지프 체로키(Jeep Cherokee)를 **인터넷을 통해 원격으로** 조종하는 데 성공했습니다 [1]. 차량의 인포테인먼트 시스템(Uconnect)이 이동통신망에 연결되어 있었는데, 그 취약점을 통해 원격으로 침투한 다음, 내부의 칩을 다시 프로그래밍해서 차 안의 **CAN 버스에 조작된 메시지를 보낼 수 있게** 만든 것이죠 [1][2]. <br><br>
CAN 메시지는 오늘 배운 것처럼 결국 **비트의 묶음**입니다. 그런데 CAN에는 원래 "이 메시지를 진짜 그 ECU가 보냈는지" 확인하는 기능이 없습니다. 그래서 공격자가 비트만 정확하게 맞춰서 보내면, ECU들은 그 메시지를 진짜라고 믿고 따르게 되죠. 연구원들은 이렇게 엔진을 끄고 브레이크를 듣지 않게 만드는 등 차량을 조작할 수 있었고, 이 일로 피아트 크라이슬러(FCA)는 미국에서 약 **140만 대**의 차량을 리콜했습니다 [2][3]. 😱 <br><br>
이 사건은 자동차 보안의 큰 전환점이 되었습니다. CAN 메시지에 **위조 방지 도장**(메시지 인증 코드, MAC)을 붙여서 진짜인지 확인하는 `SecOC(Secure Onboard Communication)` 같은 기술이 본격적으로 쓰이기 시작했고 [4], 유럽 등에서는 `UN R155` 규정으로 자동차 회사가 사이버보안 관리 체계를 갖추도록 **의무화**했습니다 [5]. <br>
👉 비트 하나하나가 브레이크와 엔진을 움직일 수 있다는 것! 그래서 자동차 소프트웨어에서는 받은 메시지를 **그대로 믿지 않고 검증하는 것**이 무엇보다 중요합니다. 🔐

</div>

## 0x06. Conclusion

이번 포스팅에서는 0과 1을 직접 다루는 `비트 연산자(Bitwise Operator)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- 1바이트는 **스위치 8개**! 비트는 16진수로 보면 편하다 (`0x3C` = `0011 1100`) 💡
- `&` 둘 다, `|` 하나라도, `^` 서로 다르면, `~` 전부 뒤집기! (`&&`, `||`와 헷갈리지 않기!)
- `<<`는 2배, `>>`는 절반!
- 켜기 `|=`, 끄기 `&= ~`, 뒤집기 `^=`, 확인 `&`! ⭐
- CAN 신호는 **밀고 거르기**로 꺼낸다! (`>>`, `<<`, `&`) 🚗
- 비트 연산은 **부호 없는 자료형**으로! (`1u`, `uint8_t`)
- CAN 메시지는 그대로 믿지 말고 검증하기! (지프 해킹 사건 잊지 말기 🔐)

## 0x07. Series Finale

> C 언어 시리즈, 완주! 🏁

01편에서 `printf("hello world!\n");` 한 줄로 시작했던 우리가, 어느새 메모리 주소를 다루고, 구조체를 파일에 저장하고, CAN 메시지에서 엔진 회전수를 꺼내는 데까지 왔습니다. 지금까지 함께한 길을 한번 돌아볼까요? 🗺️  

|편|주제|보안 한 스푼|
|:---:|:---:|:---:|
|[01](/blog/c-language-01-introduction/)|C 언어 소개|메모리 안전성 70%|
|[02](/blog/c-language-02-basic-structure/)|기본 구조|Trojan Source|
|[03](/blog/c-language-03-standard-output/)|표준 출력|포맷 스트링|
|[04](/blog/c-language-04-standard-input/)|표준 입력|입력값 검증|
|[05](/blog/c-language-05-variable/)|변수|초기화되지 않은 변수|
|[06](/blog/c-language-06-data-type/)|자료형|정수 오버플로우|
|[07](/blog/c-language-07-operator/)|연산자|리눅스 백도어 시도|
|[08](/blog/c-language-08-conditional-statement/)|조건문|goto fail|
|[09](/blog/c-language-09-loop/)|반복문|Zune 무한 루프|
|[10](/blog/c-language-10-array/)|배열|Heartbleed|
|[11](/blog/c-language-11-string/)|문자열|Morris Worm|
|[12](/blog/c-language-12-function/)|함수|MISRA C와 재귀|
|[13](/blog/c-language-13-pointer/)|포인터|CrowdStrike|
|[14](/blog/c-language-14-pointer-and-array/)|포인터와 배열|Cloudbleed|
|[15](/blog/c-language-15-structure/)|구조체|패딩 정보 유출|
|[16](/blog/c-language-16-dynamic-memory/)|동적 메모리|Use-After-Free|
|[17](/blog/c-language-17-file-io/)|파일 입출력|Zip Slip|
|[18](/blog/c-language-18-preprocessor-and-constant/)|전처리기와 상수|하드코딩된 비밀번호|
|[19](/blog/c-language-19-bitwise-operator/)|비트 연산자|지프 원격 해킹|

19편 동안 함께 본 보안 사고들을 다시 보면, 대부분 **아주 작은 실수**에서 시작됐습니다. 등호 하나, 중괄호 하나, 범위 검사 하나, `free()` 다음의 `NULL` 하나. C 언어는 강력한 만큼 이런 작은 실수를 대신 막아주지 않습니다. 그래서 C 언어를 잘한다는 건, 코드를 **돌아가게** 만드는 것을 넘어 **안전하게** 만드는 것까지를 뜻한다고 생각해요. 🔐  

여기까지 끝까지 따라와주신 여러분, 정말 진심으로 대단합니다. 이제 여러분은 C 언어로 무엇이든 만들어볼 수 있는 기초 체력을 갖췄어요. 앞으로는 이 기초 위에서 자동차 보안, 시스템 해킹, 임베디드 개발처럼 더 재밌는 이야기들로 찾아오겠습니다! 마지막으로 다 함께 박수!!! (짝짝짝!!!) 👏👏👏  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

그동안 C 언어 시리즈를 읽어주셔서 정말 감사합니다! 다음에 또 다른 이야기로 만나요! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x08. References

<div class="references">

[1] C. Miller and C. Valasek, "Remote Exploitation of an Unaltered Passenger Vehicle," white paper, Black Hat USA, Aug. 2015. [Online]. Available: https://www.ioactive.com/remote-exploitation-of-an-unaltered-passenger-vehicle/<br>
[2] CERT/CC, "Fiat Chrysler Automobiles UConnect allows a vehicle to be remotely controlled," *Vulnerability Note VU#819439*, Jul. 24, 2015. [Online]. Available: https://www.kb.cert.org/vuls/id/819439<br>
[3] E. Kovacs, "Fiat Chrysler Recalls 1.4 Million Cars Following Jeep Hack," *SecurityWeek*, Jul. 24, 2015. [Online]. Available: https://www.securityweek.com/fiat-chrysler-recalls-14-million-cars-following-jeep-hack/<br>
[4] AUTOSAR, "Specification of Secure Onboard Communication," AUTOSAR Classic Platform R24-11. [Online]. Available: https://www.autosar.org/fileadmin/standards/R24-11/CP/AUTOSAR_CP_SWS_SecureOnboardCommunication.pdf<br>
[5] United Nations, "UN Regulation No. 155 – Uniform provisions concerning the approval of vehicles with regards to cyber security and cyber security management system," 2021. [Online]. Available: https://treaties.un.org/doc/Publication/MTDSG/Volume%20I/Chapter%20XI/XI-B-16-155.en.xml

</div>
