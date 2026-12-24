---
title: "[C++] 05. Dynamic Memory with new and delete"
description: "malloc과 free의 C++ 버전, new와 delete! 빌리면서 값까지 채우기, NULL 대신 nullptr, 여러 칸을 빌리는 new[]와 delete[], 짝을 잘못 맞추면 생기는 일, 그리고 문자 하나로 안드로이드 폰을 뚫을 수 있었던 Stagefright 취약점까지."
date: 2026-12-24
category: Programming
subcategory: C++
tags: [C++, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 C 언어의 malloc()과 free()를 대신하는 C++ 스타일의 동적 메모리, new와 delete에 대해 알아보도록 하겠습니다!

</div>

```cpp
#include <iostream>

int main() {
	int* p = new int(27);      // 메모리 빌리기!

	std::cout << *p << '\n';   // 27

	delete p;                  // 메모리 반납하기!
	return 0;
}
```

## 0x01. new and delete
------

> 렌터카 회사가 새로 단장했습니다! 🚗✨

### 0x01 - 1. Renting Memory in C++

C 언어 시리즈 16편에서 배운 `동적 메모리 할당(Dynamic Memory Allocation)`, 기억나시나요? 프로그램이 실행되는 도중에 필요한 만큼 메모리를 빌리는 것이었죠. `malloc()`으로 렌터카를 **빌리고**, 다 타면 `free()`로 꼭 **반납**해야 했습니다. 🚗

C++에서도 `malloc()`과 `free()`를 쓸 수는 있지만, 더 편하고 똑똑한 방법이 따로 있습니다. 바로 `new`와 `delete`입니다!

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: G++ (MinGW-w64, MSYS2 UCRT64)
```

```cpp
#include <iostream>

int main() {
	int* score = new int;      // int 한 칸 빌려줘!

	*score = 95;
	std::cout << "점수: " << *score << '\n';

	delete score;              // 다 썼으면 반납!
	score = nullptr;           // 송장도 바로 지우기!
	return 0;
}
```

```
[실행 결과]
점수: 95
```

C 언어로 똑같이 빌리려면 이렇게 써야 했습니다.

```c
int* score = (int*)malloc(sizeof(int));     // C 언어
```

```cpp
int* score = new int;                       // C++
```

훨씬 짧아졌죠? 😎 "`int` 한 칸 새로 줘!"라고만 하면, 크기 계산도 형 변환도 알아서 해줍니다. 하나씩 비교해보면 이렇습니다.

|구분|`malloc()` / `free()`|`new` / `delete`|
|:---:|:---:|:---:|
|정체|함수|연산자(C++ 문법)|
|크기|`sizeof`로 직접 계산|자료형만 말하면 끝!|
|형 변환|C++에서는 `(int*)` 필수|필요 없음|
|처음 값|못 정함|빌리면서 바로 정할 수 있음|
|빌리기 실패|`NULL`을 돌려줌|예외(`std::bad_alloc`) 발생|
|헤더 파일|`<cstdlib>`|없어도 됨|

표의 아래쪽 내용들은 지금부터 차근차근 알아볼게요!

### 0x01 - 2. Initialization

그냥 `new int`라고만 쓰면 빌린 칸에는 `malloc()`처럼 **쓰레기 값**이 들어있을 수 있습니다. 앞 사람이 쓰고 반납한 렌터카를 청소하지 않고 받은 것이죠. 🗑️ 하지만 `new`는 뒤에 괄호만 붙이면 빌리는 순간 값까지 채워줍니다.

```cpp
#include <iostream>

int main() {
	int* a = new int();        // 0 으로 청소해서 빌려줘!
	int* b = new int(27);      // 27 을 넣어서 빌려줘!

	std::cout << "a = " << *a << '\n';
	std::cout << "b = " << *b << '\n';

	delete a;
	delete b;
	return 0;
}
```

```
[실행 결과]
a = 0
b = 27
```

- `new int` : 청소 안 된 차 (쓰레기 값이 있을 수 있음!)
- `new int()` : **청소된 차** (0으로 채워줌! C 언어의 `calloc()` 느낌)
- `new int(27)` : **내가 원하는 짐까지 실어둔 차** (27로 채워줌!)

괄호 하나 차이로 결과가 달라지니, 특별한 이유가 없다면 **괄호를 붙이는 습관**을 들이는 것이 좋습니다! 👍

### 0x01 - 3. nullptr

C 언어에서는 `free()` 다음 줄에 `= NULL;`을 짝꿍처럼 붙였죠? C++에서는 `NULL` 대신 `nullptr`를 씁니다. "아무것도 가리키지 않는 포인터"라는 뜻이 이름에 그대로 들어있어요!

굳이 새로 만든 이유가 있습니다. `NULL`은 원래 포인터라기보다 **숫자 0**에 가까워서, 04편에서 배운 오버로딩을 만나면 문제가 생기거든요.

```cpp
#include <iostream>

void check(int value) {
	std::cout << "정수: " << value << '\n';
}

void check(int* p) {
	std::cout << "포인터!" << '\n';
}

int main() {
	check(NULL);               // 포인터를 넘긴 건데...
	return 0;
}
```

```
[컴파일 결과]
main.cpp:12:14: error: call of overloaded 'check(NULL)' is ambiguous
```

포인터를 넘기고 싶었는데, 컴파일러는 "숫자야? 포인터야?" 하고 또 **애매하다**고 합니다. 😅 (컴파일러에 따라서는 에러도 없이 `int` 쪽을 불러버리기도 해요!) 이제 `NULL`을 `nullptr`로 바꿔볼까요?

```cpp
int main() {
	check(nullptr);            // 이번에는 nullptr!
	return 0;
}
```

```
[실행 결과]
포인터!
```

`nullptr`는 **포인터로만** 쓰이는 값이라 헷갈릴 일이 없습니다. 그리고 `free(NULL)`이 안전했던 것처럼, `nullptr`가 들어 있는 포인터를 `delete`해도 **아무 일도 일어나지 않아서** 안전해요. 그래서 이제부터는 `delete` 다음 줄에 `= nullptr;`를 짝꿍으로 붙여주면 됩니다! 👫

## 0x02. new[] and delete[]

> 단체 손님은 단체로 빌리고, 단체로 반납하기! 🚌

### 0x02 - 1. Array

여러 칸을 빌릴 때는 자료형 뒤에 `[칸 수]`를 붙입니다. C 언어 시리즈 16편의 학생 점수 프로그램을 C++로 바꿔볼게요.

```cpp
#include <iostream>

int main() {
	int count;

	std::cout << "학생 수를 입력하세요: ";
	std::cin >> count;

	if (!std::cin || count <= 0) {
		std::cout << "학생 수가 이상합니다!" << '\n';
		return 1;
	}

	int* score = new int[count];       // int 칸을 count 개만큼 빌려줘!

	for (int i = 0; i < count; i++) {
		score[i] = 80 + i * 5;         // 빌린 메모리는 배열처럼 사용!
		std::cout << i << "번 학생: " << score[i] << "점" << '\n';
	}

	delete[] score;                    // 여러 칸을 빌렸으면 delete[] 로 반납!
	score = nullptr;
	return 0;
}
```

```
[실행 결과]
학생 수를 입력하세요: 5
0번 학생: 80점
1번 학생: 85점
2번 학생: 90점
3번 학생: 95점
4번 학생: 100점
```

`sizeof(int) * count` 대신 **`count`칸**이라고만 말하면 됩니다. `new int[count]()`처럼 뒤에 괄호를 붙이면 모든 칸을 0으로 채워주기도 해요.

여기서 제일 중요한 것은 마지막의 `delete[]`입니다! 여러 칸을 `new[]`로 빌렸으면, 반납할 때도 꼭 **대괄호를 붙인** `delete[]`를 써야 합니다. 대괄호가 "한 칸이 아니라 여러 칸이야!"라고 알려주는 표시거든요.

(그런데 C 언어의 `realloc()`처럼 크기를 바꾸는 `new`는 없습니다. 대신 크기가 알아서 늘어나는 훨씬 편한 도구인 `std::vector`가 있는데, 13편에서 만나볼게요!)

### 0x02 - 2. Structure

구조체도 빌릴 수 있습니다. 그리고 여기에서 `new`의 진짜 실력이 드러나요!

```cpp
#include <iostream>
#include <string>

struct Student {
	std::string name;
	int score;
};

int main() {
	Student* s = new Student{"C0D3_S", 95};

	std::cout << s->name << ", " << s->score << "점" << '\n';

	delete s;
	s = nullptr;
	return 0;
}
```

```
[실행 결과]
C0D3_S, 95점
```

`{ }` 안에 순서대로 값을 적어서, 빌리는 순간 이름과 점수까지 한 번에 채웠습니다. 그런데 이 구조체 안에는 01편과 02편에서 써본 `std::string`이 들어있죠? `std::string`은 글자를 담기 전에 **스스로 준비하는 과정**이 필요합니다.

- `malloc(sizeof(Student))` : 딱 **땅만** 빌려줍니다. `name`은 준비가 안 된 상태라, 그대로 쓰면 무슨 일이 생길지 아무도 장담할 수 없어요! 😱
- `new Student` : 땅을 빌린 다음 `name`을 **쓸 수 있게 준비까지** 해줍니다. `delete`도 `name`을 깔끔하게 정리한 다음에 땅을 반납하고요!

<p align="center"><img src="https://lh3.googleusercontent.com/d/1q0qn9il15c4_wn8cRJUxrxGYrXxuiogu" alt="malloc_vs_new"></p>

이 "준비"와 "정리"를 맡는 것이 07편에서 배울 `생성자`와 `소멸자`입니다. C++에서 `malloc()` 대신 `new`를 써야 하는 가장 큰 이유이니 꼭 기억해두세요!

### 0x02 - 3. When Memory Runs Out

`malloc()`은 메모리를 빌리지 못하면 `NULL`을 돌려줬습니다. 그럼 `new`는 어떨까요? 말도 안 되게 큰 메모리를 빌려보겠습니다.

```cpp
#include <iostream>

int main() {
	int* p = new int[100000000000000];      // int 100조 칸 빌려줘!

	p[0] = 1;
	std::cout << "빌렸다!" << '\n';

	delete[] p;
	return 0;
}
```

```
[실행 결과]
terminate called after throwing an instance of 'std::bad_alloc'
  what():  std::bad_alloc
```

`nullptr`를 돌려주는 대신 `std::bad_alloc`이라는 `예외(Exception)`를 던지면서 프로그램이 그 자리에서 멈췄습니다! "빌려줄 차가 없습니다!" 하고 비상벨을 울린 것이죠. 🚨 이 비상벨을 받아서 처리하는 방법은 14편 `예외 처리`에서 배울 거예요.

만약 C 언어처럼 `nullptr`로 확인하고 싶다면, `std::nothrow`(예외를 던지지 마!)를 붙이면 됩니다.

```cpp
#include <iostream>
#include <new>          // std::nothrow

int main() {
	int* p = new (std::nothrow) int[100000000000000];

	if (p == nullptr) {
		std::cout << "메모리를 빌리지 못했습니다!" << '\n';
		return 1;
	}

	delete[] p;
	return 0;
}
```

```
[실행 결과]
메모리를 빌리지 못했습니다!
```

## 0x03. Common Mistakes

> 빌린 곳에 반납하세요! 🙅

### 0x03 - 1. Mixing Them Up

C 언어 시리즈 16편에서 배운 메모리 누수, 댕글링 포인터, 이중 해제는 `new`와 `delete`에서도 **똑같이** 일어납니다. 여기에 C++만의 실수가 하나 더 있어요. 바로 **짝을 잘못 맞추는 것**입니다!

<p align="center"><img src="https://lh3.googleusercontent.com/d/1EayaMWLS2PvNtpMGLFMS-30i1Dsz6oz8" alt="new_delete_pairs"></p>

```cpp
#include <cstdlib>

int main() {
	int* a = new int[5];
	delete a;              // [] 를 깜빡!

	int* b = new int;
	free(b);               // new 로 빌리고 free 로 반납?!
	return 0;
}
```

A 렌터카에서 빌린 차를 B 렌터카에 반납하면 안 되겠죠? 이렇게 짝이 안 맞으면 `정의되지 않은 동작(Undefined Behavior)`이라서, 운 좋게 넘어갈 수도 있고 프로그램이 갑자기 멈출 수도 있습니다. 😱 다행히 이렇게 눈에 잘 띄는 실수는 `g++`에 `-Wall`을 붙여서 컴파일하면 `[-Wmismatched-new-delete]`라는 **경고**로 알려주기도 해요. 하지만 빌리는 곳과 반납하는 곳이 멀리 떨어져 있으면 놓칠 수 있으니, 직접 짝을 맞추는 습관이 중요합니다!

### 0x03 - 2. Do We Really Need new?

```cpp
void read_sensor(bool error) {
	int* buffer = new int[100];

	if (error) {
		return;                // 앗! 반납을 안 하고 나가버렸다!
	}

	delete[] buffer;
}
```

아래에 `delete[]`를 분명히 적어두었는데도, 중간에 `return`으로 나가버리면 **메모리 누수**가 생깁니다. 함수가 길어지고 나가는 길이 많아질수록 사람이 전부 챙기기는 정말 어렵겠죠? 🤯

그래서 요즘 C++에서는 `new`와 `delete`를 **직접 쓰는 일을 되도록 줄입니다.** C++을 만든 비야네 스트롭스트룹이 함께 정리한 `C++ Core Guidelines`에도 "`new`와 `delete`를 직접 부르지 말자"는 규칙(R.11)이 있을 정도예요 [1]. 대신 이런 도구들이 알아서 빌리고 알아서 반납해줍니다.

- 여러 칸이 필요하다면? 👉 `std::vector` (13편)
- 한 칸이나 구조체 하나를 빌려야 한다면? 👉 `스마트 포인터` (15편)

"그럼 왜 배웠어요?!" 하실 수도 있는데 😂, 저 도구들도 **속에서는** 메모리를 빌리고 반납하고 있습니다. 원리를 알아야 도구도 제대로 쓸 수 있고, 이미 만들어진 수많은 C++ 코드를 읽고 분석하려면 `new`와 `delete`는 꼭 알아야 해요!

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
`new[]`에 넘기는 **칸 수**를 공격자가 정할 수 있다면 어떻게 될까요? 🤔 2015년, 안드로이드가 동영상을 처리할 때 쓰던 C++ 라이브러리 `Stagefright`에서 여러 취약점이 한꺼번에 발견됐습니다. 발표 당시 안드로이드 기기의 **95%, 약 9억 5천만 대**가 위험하다고 했고, 특수하게 만든 동영상이 담긴 문자(MMS)를 받으면 **사용자가 아무것도 하지 않아도** 공격당할 수 있었어요 [2]. 😱 <br><br>
그중 하나인 `CVE-2015-1538`은 바로 `new[]`에 넘긴 칸 수 때문이었습니다 [3][4]. MP4 동영상 파일 속에 적힌 칸 수로 크기를 계산하면서, **곱셈 결과가 넘칠 수 있다는 것**을 확인하지 않았거든요 [4]. <br><br>
`mSampleToChunkEntries = new SampleToChunkEntry[mNumSampleToChunkOffsets];` <br><br>
한 칸이 12바이트인데, 32비트 프로그램에서 칸 수를 `357,913,942`라고 적어두면 어떻게 될까요? 필요한 크기는 약 43억 바이트인데, 32비트가 담을 수 있는 가장 큰 수(4,294,967,295)를 넘어가면서 겨우 **8바이트**가 되어버립니다! C 언어 시리즈 06편에서 배운 `정수 오버플로우(Integer Overflow)`죠. 한 칸도 안 되는 땅을 빌려놓고 3억 칸이 넘는 줄 알고 데이터를 쓰면, 옆에 있는 메모리까지 덮어쓰게 됩니다. <br><br>
고친 방법은 의외로 간단했어요. 빌리기 전에 **"곱했을 때 넘치지 않는 칸 수인지"** 먼저 확인하는 두 줄을 추가한 것입니다 [4]. C++11부터는 칸 수가 너무 크면 `new[]`가 스스로 `std::bad_array_new_length` 예외를 던지도록 정해져 있어서 [5] 훨씬 안전해졌지만, 그렇다고 아무 숫자나 믿어도 되는 것은 아닙니다. <br>
👉 밖에서 들어온 숫자로 메모리를 빌릴 때는, 0x02의 예제에서 `count`를 확인했던 것처럼 **빌리기 전에 꼭 말이 되는 숫자인지 확인**하세요! 🔐

</div>

## 0x04. Conclusion

이번 포스팅에서는 C++ 스타일의 동적 메모리인 `new`와 `delete`에 대해 배웠습니다! 정리해보면 다음과 같습니다.

- `new`로 빌리고, `delete`로 반납! 크기 계산도 형 변환도 필요 없다! 🚗
- `new int()`는 0으로, `new int(27)`은 27로 채워서 빌려준다!
- `NULL` 대신 `nullptr`! `delete` 다음 줄에는 `= nullptr;`!
- 여러 칸은 `new[]`로 빌리고 `delete[]`로 반납! **짝을 꼭 맞추기!**
- `new`는 땅만 빌려주는 게 아니라 **쓸 수 있게 준비까지** 해준다!
- 빌리지 못하면 `nullptr` 대신 `std::bad_alloc` 예외!
- 밖에서 들어온 칸 수는 **빌리기 전에 확인**! (Stagefright 잊지 말기 🔐)

여기까지가 C 언어를 더 편하게 바꿔주는 C++의 기본 도구들이었습니다! 이제 진짜 C++의 주인공을 만날 준비가 끝났어요! 박수!!! (짝짝짝!!!)

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 드디어 C++의 주인공, 데이터와 함수를 한 덩어리로 묶는 `클래스(Class)`와 `객체(Object)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x05. References

<div class="references">

[1] B. Stroustrup and H. Sutter, Eds., "R.11: Avoid calling new and delete explicitly," *C++ Core Guidelines*. [Online]. Available: https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#rr-newdelete<br>
[2] Zimperium, "Experts Found a Unicorn in the Heart of Android," *Zimperium Blog*, Jul. 27, 2015. [Online]. Available: https://zimperium.com/blog/experts-found-a-unicorn-in-the-heart-of-android<br>
[3] MITRE, "CVE-2015-1538," *CVE Program*, Oct. 1, 2015. [Online]. Available: https://www.cve.org/CVERecord?id=CVE-2015-1538<br>
[4] J. J. Drake, "Fix integer overflow during MP4 atom processing," *Android Open Source Project*, Apr. 8, 2015. [Online]. Available: https://android.googlesource.com/platform/frameworks/av/+/0b572f5%5E%21/<br>
[5] cppreference.com, "std::bad_array_new_length." [Online]. Available: https://en.cppreference.com/w/cpp/memory/new/bad_array_new_length

</div>
