---
title: "[C Language] 15. Structure in C Programming Language"
description: "서로 다른 자료형을 하나로 묶는 구조체! struct 선언과 점(.) 연산자, typedef, 구조체 배열, 구조체 포인터와 화살표(->) 연산자, CAN 프레임 구조체, 패딩(Padding), 그리고 보이지 않는 4바이트가 커널 메모리를 흘린 사건까지."
date: 2026-12-20
category: Programming
subcategory: C
tags: [C, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 서로 다른 자료형을 하나로 묶어서 다룰 수 있는 구조체(Structure)에 대해 알아보도록 하겠습니다!

</div>

```c
#include <stdio.h>

struct Student {
	char name[20];
	int age;
	int score;
};

int main(int argc, char* argv[]) {
	struct Student s1 = { "C0D3_S", 27, 95 };

	printf("%s, %d살, %d점 \n", s1.name, s1.age, s1.score);

	return 0;
}
```

## 0x01. Structure
------

> 학생 한 명의 정보를 한 상자에 쏙! 🗂️

### 0x01 - 1. Why Structure?

학생 3명의 이름, 나이, 점수를 저장해야 한다고 생각해볼게요. 지금까지 배운 걸로 만들면 이렇게 됩니다.  

```c
char name[3][20];
int age[3];
int score[3];
```

동작은 하지만, 학생 한 명의 정보가 **배열 3개에 흩어져** 있습니다. 학생 한 명을 지우거나 순서를 바꾸려면 배열 3개를 똑같이 다 고쳐야 하고, 하나라도 빼먹으면 이름과 점수가 서로 엇갈려버리죠. 😵  

학교 학생기록부를 떠올려보세요. 이름은 이름 서류철에, 나이는 나이 서류철에 따로 보관하지 않잖아요? **학생 한 명당 카드 한 장**에 이름, 나이, 점수를 다 적어두죠. 📇  

`구조체(Structure)`가 바로 그 **카드**입니다. 서로 다른 자료형(`char` 배열, `int`, ...)을 하나로 묶어서 **나만의 새로운 자료형**을 만드는 것이죠!  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: GCC (MinGW-w64, MSYS2 UCRT64)
```

```c
#include <stdio.h>

struct Student {        // "학생"이라는 새로운 상자 설계도!
	char name[20];
	int age;
	int score;
};

int main(int argc, char* argv[]) {
	struct Student s1 = { "C0D3_S", 27, 95 };

	printf("이름: %s \n", s1.name);
	printf("나이: %d \n", s1.age);
	printf("점수: %d \n", s1.score);

	s1.score = 100;     // 점(.)으로 원하는 칸만 꺼내서 바꾸기!
	printf("바뀐 점수: %d \n", s1.score);

	return 0;
}
```

```
[실행 결과]
이름: C0D3_S
나이: 27
점수: 95
바뀐 점수: 100
```

### 0x01 - 2. How to Use

- `struct Student { ... };` : "학생 카드는 이름, 나이, 점수 칸으로 되어 있어!" 라는 **설계도**를 만듭니다. 설계도만으로는 아직 메모리에 아무것도 생기지 않아요. (그리고 닫는 중괄호 뒤의 **세미콜론**을 절대 빼먹으면 안 됩니다!)
- `struct Student s1 = { ... };` : 설계도대로 진짜 카드 `s1`을 한 장 만듭니다. 배열처럼 중괄호 안에 **순서대로** 값을 넣어서 초기화할 수 있어요.
- `s1.name`, `s1.score` : 카드에서 원하는 칸을 꺼낼 때는 **점(.)** 을 찍습니다. "`s1` 카드**의** `score` 칸" 이라고 읽으면 딱이에요!

구조체 안에 들어있는 `name`, `age`, `score`를 `멤버(Member)`라고 부릅니다. 각 멤버는 평범한 변수처럼 출력하고, 계산하고, 값을 바꿀 수 있습니다.  

## 0x02. typedef and Structure Array

> 매번 struct 쓰기 귀찮다면?

### 0x02 - 1. typedef

구조체 변수를 만들 때마다 `struct Student`라고 두 단어를 쓰는 건 꽤 귀찮습니다. 이럴 때 `typedef`를 쓰면 자료형에 **별명**을 붙일 수 있어요.  

```c
typedef struct {
	char name[20];
	int age;
	int score;
} Student;              // 이 설계도의 별명은 Student!
```

이제 `struct` 없이 `Student s1;`처럼 `int`나 `char`를 쓰듯이 편하게 쓸 수 있습니다. 실제 C 코드에서는 이 방식을 정말 많이 사용해요.  

### 0x02 - 2. Structure Array

구조체도 자료형이니까 당연히 **배열**로 만들 수 있습니다. 학생 카드 3장을 묶어서 반 전체 명단을 만들어볼게요. 📋  

```c
#include <stdio.h>

typedef struct {
	char name[20];
	int age;
	int score;
} Student;              // 이제 그냥 Student 라고만 써도 OK!

int main(int argc, char* argv[]) {
	Student students[3] = {
		{ "Alice", 20, 88 },
		{ "Bob",   22, 95 },
		{ "Chris", 21, 79 }
	};
	int count = sizeof(students) / sizeof(students[0]);
	int best = 0;
	int i;

	for (i = 0; i < count; i++) {
		printf("%-6s %d살 %d점 \n", students[i].name, students[i].age, students[i].score);

		if (students[i].score > students[best].score) {
			best = i;
		}
	}

	printf("1등: %s (%d점) \n", students[best].name, students[best].score);

	return 0;
}
```

```
[실행 결과]
Alice  20살 88점
Bob    22살 95점
Chris  21살 79점
1등: Bob (95점)
```

- `students[i].score` : "`i`번 카드의 점수 칸" 이라는 뜻입니다. 배열의 `[ ]`로 카드를 고르고, 점(`.`)으로 칸을 고르는 거예요.
- `sizeof(students) / sizeof(students[0])` : 10편에서 배운 칸 개수 구하기가 구조체 배열에서도 그대로 통합니다!
- `%-6s` : 03편에서 배운 `%-5d`처럼, 문자열을 **6칸 너비로 왼쪽 정렬**해서 출력하라는 뜻입니다. 이름 길이가 달라도 뒤의 나이와 점수가 깔끔하게 줄을 맞춰요.

1등을 찾을 때 점수만 따로 기억하지 않고 **카드 번호(`best`)** 를 기억해뒀더니, 이름과 점수를 같이 꺼낼 수 있었죠? 이게 바로 정보를 한 카드에 묶어두는 구조체의 힘입니다! 💪  

## 0x03. Structure and Pointer

> 점(.) 대신 화살표(->)!

### 0x03 - 1. Arrow Operator

12편에서 함수에는 **복사본**이 넘어간다고 배웠죠? 구조체도 마찬가지라서, 함수에서 원본 카드를 고치고 싶다면 13편처럼 **주소**를 넘겨줘야 합니다.  

```c
#include <stdio.h>

typedef struct {
	char name[20];
	int age;
	int score;
} Student;

void add_bonus(Student* s, int bonus) {
	s->score += bonus;          // (*s).score += bonus; 와 같은 뜻!
}

int main(int argc, char* argv[]) {
	Student s1 = { "C0D3_S", 27, 90 };

	add_bonus(&s1, 5);
	printf("%s 의 점수: %d \n", s1.name, s1.score);

	return 0;
}
```

```
[실행 결과]
C0D3_S 의 점수: 95
```

포인터 `s`로 카드의 칸을 꺼낼 때는 `(*s).score`처럼 써야 하는데, 괄호에 별표까지 매번 쓰기는 너무 번거롭습니다. 그래서 C 언어는 이걸 줄여 쓰는 **화살표 연산자(`->`)** 를 준비해뒀어요.  

|구조체 변수일 때|구조체 포인터일 때|뜻|
|:---:|:---:|:---:|
|`s1.score`|`s->score`|카드의 `score` 칸|
|`s1.name`|`s->name`|카드의 `name` 칸|

"송장(`s`)에 적힌 주소로 **화살표 따라** 찾아가서, 그 카드의 `score` 칸!" 이라고 생각하면 쉽습니다. 👉  
(참고로 구조체는 배열과 다르게 `Student b = a;`처럼 `=`로 통째로 복사할 수도 있어요. 하지만 구조체가 크면 복사하는 데 시간이 걸리니까, 함수에 넘길 때는 보통 주소를 넘기는 편이 좋습니다!)  

### 0x03 - 2. CAN Frame Structure

자동차 보안을 공부하다 보면 구조체를 정말 자주 만나게 됩니다. 자동차 안의 ECU들이 주고받는 `CAN 메시지`도 구조체로 표현하면 아주 깔끔하거든요. 06편에서 봤던 CAN ID `0x7DF`를 다시 꺼내보겠습니다. 🚗  

```c
#include <stdio.h>

typedef struct {
	unsigned int id;            // CAN ID
	unsigned char dlc;          // 데이터 길이 (0 ~ 8)
	unsigned char data[8];      // 실제 데이터
} CanFrame;

void print_frame(const CanFrame* f) {
	int i;

	printf("ID: 0x%03X  DLC: %d  DATA:", f->id, f->dlc);
	for (i = 0; i < f->dlc; i++) {
		printf(" %02X", f->data[i]);
	}
	printf("\n");
}

int main(int argc, char* argv[]) {
	CanFrame req = { 0x7DF, 8, { 0x02, 0x01, 0x0D, 0x00, 0x00, 0x00, 0x00, 0x00 } };

	print_frame(&req);

	return 0;
}
```

```
[실행 결과]
ID: 0x7DF  DLC: 8  DATA: 02 01 0D 00 00 00 00 00
```

이 메시지는 OBD-II 진단기가 "**지금 차 속도 몇이야?**" 하고 물어보는 요청입니다.  

- `0x7DF` : 진단을 지원하는 차 안의 모든 ECU에게 한꺼번에 보내는 진단 요청용 ID
- `02` : 뒤에 오는 의미 있는 데이터가 2바이트
- `01` : "현재 데이터를 보여줘!" (Service 01)
- `0D` : 그중에서 **차량 속도** (PID 0x0D)

그리고 `print_frame()`의 매개변수가 `const CanFrame* f`인 것도 보이시죠? 14편에서 배운 것처럼 "주소로 찾아가서 **읽기만** 할게요!" 라는 약속입니다. 출력만 하는 함수니까 원본을 바꿀 일이 없거든요. 😎  

## 0x04. Padding

> 4 + 1 + 1 = 12?!

구조체의 크기는 멤버 크기를 다 더한 것과 같을까요? 멤버는 똑같고 **순서만 다른** 구조체 두 개로 확인해보겠습니다.  

```c
#include <stdio.h>

struct A {
	char c1;
	int  num;
	char c2;
};

struct B {
	int  num;
	char c1;
	char c2;
};

int main(int argc, char* argv[]) {
	printf("struct A: %zu 바이트 \n", sizeof(struct A));
	printf("struct B: %zu 바이트 \n", sizeof(struct B));

	return 0;
}
```

```
[실행 결과]
struct A: 12 바이트
struct B: 8 바이트
```

멤버는 둘 다 `char` 2개 + `int` 1개 = `6바이트`인데, 실제 크기는 `12바이트`와 `8바이트`입니다! 🤔  

컴퓨터(CPU)는 `int` 같은 4바이트 자료형을 **4의 배수 주소**에서 읽을 때 가장 빠르고 편하게 읽을 수 있습니다. 그래서 컴파일러가 멤버 사이사이에 **빈 칸**을 몰래 끼워 넣어서 자리를 맞춰주는데, 이 빈 칸을 `패딩(Padding)`이라고 합니다. 주차장에서 큰 차가 칸에 딱 맞게 서도록 작은 차 옆에 빈자리를 남겨두는 것과 비슷해요. 🚙  

```
struct A (12바이트)
[c1][ 빈칸 ][ 빈칸 ][ 빈칸 ][  num  num  num  num  ][c2][ 빈칸 ][ 빈칸 ][ 빈칸 ]

struct B (8바이트)
[  num  num  num  num  ][c1][c2][ 빈칸 ][ 빈칸 ]
```

- `struct A` : `c1` 뒤에 3칸을 비워야 `num`이 4의 배수 자리에 오고, 구조체 전체 크기도 4의 배수로 맞추느라 `c2` 뒤에도 3칸이 붙었습니다.
- `struct B` : `num`을 맨 앞에 두니까 `c1`, `c2`가 바로 붙고 빈칸은 2개뿐입니다.

그래서 멤버를 **큰 자료형부터** 순서대로 선언하면 메모리를 아낄 수 있습니다. 메모리가 아주 작은 자동차 ECU 같은 임베디드 환경에서는 이런 작은 차이도 꽤 중요해요! 그리고 0x03의 `CanFrame`도 `4 + 1 + 8 = 13바이트`처럼 보이지만, 실제로는 패딩이 붙어서 `16바이트`가 됩니다. (패딩이 어떻게 붙는지는 컴파일러와 CPU에 따라 달라질 수 있으니, 구조체 크기는 꼭 `sizeof`로 확인하세요!)  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
눈에 보이지 않는 패딩 **4바이트**가 정보를 흘린 사건이 있습니다. 2016년, 리눅스 커널에서 `CVE-2016-4486` 취약점이 발견되었습니다 [1]. <br><br>
커널은 네트워크 장치 정보를 사용자 프로그램에게 알려줄 때 `rtnl_link_ifmap`이라는 `32바이트`짜리 구조체에 값을 채워서 통째로 보내주고 있었습니다. 그런데 이 구조체의 **마지막 4바이트**는 컴파일러가 끼워 넣은 패딩이었죠. 멤버들은 전부 값을 넣어줬지만, **패딩은 아무도 초기화하지 않았습니다.** <br><br>
05편에서 초기화하지 않은 변수에는 쓰레기 값이 들어있다고 했죠? 그 쓰레기 값은 그냥 아무 의미 없는 숫자가 아니라, **그 메모리를 직전에 쓰던 누군가가 남긴 흔적**입니다. 결국 커널 메모리에 남아있던 값 4바이트가 구조체에 섞여서 일반 사용자 프로그램에게 그대로 전달되었습니다. 이런 흔적은 공격자가 다른 공격을 준비할 때 힌트로 쓰일 수 있어요. 😱 <br><br>
해결 방법은 간단했습니다. 구조체에 값을 채우기 전에 `memset(&map, 0, sizeof(map));`으로 **패딩까지 포함한 구조체 전체를 0으로 깨끗하게 지운** 것이죠 [2]. (`memset()`은 `string.h`에 들어있는, 메모리를 원하는 값으로 쭉 채워주는 함수입니다.) <br>
👉 구조체를 파일에 저장하거나, 네트워크나 CAN으로 보내거나, 다른 프로그램에게 넘겨줄 때는 **먼저 `memset()`으로 0으로 지우고** 값을 채우세요. 멤버만 초기화해서는 패딩에 남은 흔적까지 지워진다는 보장이 없습니다! 🔐

</div>

## 0x05. Conclusion

이번 포스팅에서는 서로 다른 자료형을 하나로 묶는 `구조체(Structure)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- 구조체는 여러 정보를 한 장에 모아둔 **카드**! (`struct 이름 { ... };`, 세미콜론 잊지 말기!)
- 멤버를 꺼낼 때는 **점(`.`)**, 구조체 포인터라면 **화살표(`->`)**!
- `typedef`로 별명을 붙이면 `struct` 없이 편하게 쓸 수 있다!
- 구조체 배열로 여러 장의 카드를 한 번에 관리! (`students[i].score`)
- 함수에서 원본을 고치거나 큰 구조체를 넘길 때는 **주소**로! 읽기만 한다면 `const`도 함께!
- 컴파일러는 멤버 사이에 **패딩**을 끼워 넣는다! 크기는 꼭 `sizeof`로 확인하기!
- 밖으로 내보낼 구조체는 `memset()`으로 먼저 깨끗하게! (CVE-2016-4486 잊지 말기 🔐)

이제 C 언어로 이름, 나이, 점수는 물론이고 CAN 메시지 같은 실제 데이터까지 깔끔하게 표현할 수 있게 되었습니다. 정말 수고 많으셨습니다. 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 프로그램이 실행되는 도중에 필요한 만큼 메모리를 빌려 쓰고 돌려주는 `동적 메모리 할당(Dynamic Memory Allocation)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x06. References

<div class="references">

[1] NIST, "CVE-2016-4486 Detail," *National Vulnerability Database*. [Online]. Available: https://nvd.nist.gov/vuln/detail/CVE-2016-4486<br>
[2] K. Lu, "net: fix infoleak in rtnetlink," Linux kernel patch (Ubuntu kernel-team backport), May 2016. [Online]. Available: https://lists.ubuntu.com/archives/kernel-team/2016-May/077219.html

</div>
