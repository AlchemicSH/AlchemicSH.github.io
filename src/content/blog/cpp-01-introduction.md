---
title: "[C++] 01. Introduction"
description: "C 언어 시리즈를 끝냈다면 이제 C++로! C++이 어떻게 태어났는지, C와 무엇이 같고 무엇이 다른지, 첫 번째 C++ Hello World, 그리고 'C/C++은 메모리 안전하지 않다'는 NSA 보고서 이야기까지."
date: 2026-12-21
category: Programming
subcategory: C++
tags: [C++, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
C 언어 시리즈에 이어서, 오늘부터는 새로운 C++ 시리즈를 시작합니다! <br>
본 포스팅에서는 C++이 무엇인지, 그리고 C 언어와 무엇이 다른지에 대해 알아보도록 하겠습니다!

</div>

```cpp
#include <iostream>

int main() {
	std::cout << "hello world!" << std::endl;
	return 0;
}
```

## 0x01. What is C++?
------

> C 언어에 날개를 달아보자! 🪽

### 0x01 - 1. Birth of C++

C 언어 시리즈 01편에서 C 언어가 1972년 벨 연구소(Bell Labs)에서 태어났다고 배웠었죠? C++도 같은 벨 연구소에서 태어났습니다.  

1979년, 덴마크 출신의 컴퓨터 과학자 `비야네 스트롭스트룹(Bjarne Stroustrup)`은 벨 연구소에 들어가서 C 언어에 `클래스(Class)`라는 기능을 덧붙이는 연구를 시작했습니다 [1]. 그래서 처음 이름도 아주 솔직하게 `C with Classes`(클래스가 있는 C)였어요. 😆  

그리고 1983년, 이 언어는 `C++`이라는 새 이름을 얻게 됩니다 [2]. C 언어 시리즈 07편에서 배운 `++` 연산자, 기억나시나요? `++`는 "값을 1 증가시켜라!"라는 뜻이었죠. 그러니까 `C++`은 **"C에서 한 단계 더 나아간 언어"** 라는 프로그래머다운 말장난 이름인 셈입니다. 🤓  

### 0x01 - 2. C++ Standards

C++은 1985년에 처음 상용 제품으로 세상에 나왔고 [1][2], 1998년에는 국제 표준(ISO)으로 정해졌습니다. 이 첫 표준을 `C++98`이라고 부릅니다 [2].  

그 뒤로도 C++은 계속 발전해서, 지금은 약 **3년마다** 새로운 버전이 나오고 있어요.  

|버전|특징|
|:---:|:---|
|`C++98`|첫 번째 국제 표준|
|`C++11`|"거의 새로운 언어" 라고 불릴 만큼 큰 변화 (`auto`, 람다, 스마트 포인터 ...)|
|`C++14`, `C++17`|C++11을 다듬고 편의 기능 추가|
|`C++20`, `C++23`|더 현대적인 기능들이 계속 추가 중|

C++이 걸어온 길을 한눈에 정리해보면 이렇습니다!  

<p align="center"><img src="https://lh3.googleusercontent.com/d/10Av2JIEdPqPza9bvGbjzTLQ3XuEnVp9e" alt="History_of_CPP"></p>

그래서 C++11 이후의 C++을 따로 `모던 C++(Modern C++)`이라고 부르기도 합니다. 이 시리즈의 마지막 편에서 모던 C++ 기능들을 따로 모아서 다뤄볼 거예요! 😎  

## 0x02. C vs C++

> 같은 듯 다른 형제!

### 0x02 - 1. What's the Same?

C++은 C 언어를 바탕으로 만들어졌기 때문에, **C 언어 코드의 대부분이 C++에서도 그대로 동작**합니다. 우리가 C 언어 시리즈에서 배운 변수, 자료형, 연산자, 조건문, 반복문, 배열, 포인터, 구조체... 이 모든 것을 C++에서도 그대로 쓸 수 있어요! 🎉  

직접 확인해볼까요? C 언어 스타일의 코드를 C++ 컴파일러로 컴파일해보겠습니다.  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: G++ (MinGW-w64, MSYS2 UCRT64)
```

```cpp
#include <stdio.h>

int main() {
	int speed = 60;
	printf("C 언어 코드도 C++에서 잘 돌아가요! 속도: %d km/h\n", speed);
	return 0;
}
```

```
[실행 결과]
C 언어 코드도 C++에서 잘 돌아가요! 속도: 60 km/h
```

`printf()`도 `stdio.h`도 그대로 쓸 수 있죠? 그래서 C 언어를 공부한 우리는 C++의 절반은 이미 알고 시작하는 셈입니다! 👍  

(다만 "거의" 그대로라는 점! C에서는 되지만 C++에서는 에러가 나는 코드도 조금 있어요. 예를 들어 C에서는 `int* p = malloc(4);`처럼 형 변환 없이 써도 되지만, C++에서는 에러가 나기 때문에 C 언어 시리즈 16편에서처럼 `(int*)`를 꼭 붙여야 합니다. 이런 차이는 앞으로 나올 때마다 알려드릴게요!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1kZKwEj0Oqt0MU5YecKMYE2f8wVoxLBIo" alt="C_and_CPP"></p>

### 0x02 - 2. What's New?

그럼 C++에는 무엇이 더 생겼을까요? 이번 시리즈에서 하나씩 배워볼 내용들을 미리 살짝 보면 이렇습니다.  

|새로운 기능|한 줄 설명|배울 편|
|:---:|:---|:---:|
|`참조(Reference)`|변수에 붙이는 **별명**|03편|
|`함수 오버로딩`|이름이 같은 함수를 여러 개 만들기|04편|
|`new` / `delete`|C++ 스타일의 동적 메모리|05편|
|`클래스(Class)`|데이터와 함수를 하나로 묶은 **설계도**|06~10편|
|`템플릿(Template)`|자료형에 상관없이 쓰는 **틀**|12편|
|`STL`|미리 만들어진 자료구조 도구 상자|13~15편|
|`스마트 포인터`|`free()`를 깜빡해도 알아서 정리!|17편|

이 중에서 C++의 주인공은 단연 `클래스`입니다. C 언어 시리즈 15편의 구조체(`struct`)가 **데이터**만 묶었다면, 클래스는 데이터와 그 데이터를 다루는 **함수까지** 한 덩어리로 묶을 수 있어요. 이렇게 프로그램을 "물건(객체)"들의 모임으로 만드는 방식을 `객체 지향 프로그래밍(Object-Oriented Programming, OOP)`이라고 합니다. 🧱  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1Uc1YklYIli_r-pPOiEvzJyOjUZ7fVw7A" alt="struct_vs_class"></p>

C 언어가 튼튼한 **공구 상자**라면, C++은 그 공구 상자에 **조립식 부품 세트**까지 얹어준 느낌이에요. 큰 프로그램을 블록처럼 착착 조립해서 만들 수 있게 해주거든요!  

### 0x02 - 3. Where is C++ Used?

C++은 C 언어만큼 빠르면서도 큰 프로그램을 만들기 편해서, **속도가 정말 중요한 곳**에서 많이 쓰입니다.  

- 🎮 게임과 게임 엔진 (예: 언리얼 엔진)
- 🌐 웹 브라우저 (예: Chrome, Firefox의 핵심 부분)
- 🚗 자동차 소프트웨어 (자율주행, 인포테인먼트 등. 자동차 소프트웨어 표준인 AUTOSAR의 Adaptive Platform도 C++로 만들어요!)
- 💹 금융 거래 시스템, 데이터베이스, 운영체제의 일부분 등등

## 0x03. Hello World in C++

> C++로 첫 인사를 해보자! 👋

### 0x03 - 1. Hello World

그럼 이제 진짜 C++ 스타일로 첫 프로그램을 만들어보겠습니다! C++ 파일은 확장자로 `.c` 대신 `.cpp`를 씁니다. `main.cpp` 파일을 만들고 아래 코드를 적어주세요.  

```cpp
#include <iostream>

int main() {
	std::cout << "hello world!" << std::endl;
	return 0;
}
```

그리고 컴파일할 때는 `gcc` 대신 `g++`를 사용합니다. C 언어 시리즈에서 설치한 MSYS2 UCRT64 툴체인에 `g++`도 함께 들어있으니까, 따로 설치할 필요는 없어요! 😉  

```
g++ -Wall main.cpp -o main.exe
./main.exe
```

```
[실행 결과]
hello world!
```

### 0x03 - 2. Line by Line

C 언어의 Hello World와 나란히 놓고 비교해볼게요.  

|C 언어|C++|
|:---|:---|
|`#include <stdio.h>`|`#include <iostream>`|
|`printf("hello world!\n");`|`std::cout << "hello world!" << std::endl;`|
|`gcc`로 컴파일, `.c` 파일|`g++`로 컴파일, `.cpp` 파일|

- `#include <iostream>` : C++의 입출력 도구 상자입니다. `iostream`은 **I**nput/**O**utput **Stream**(입출력 흐름)의 줄임말이에요. C++ 표준 헤더는 이렇게 `.h`가 붙지 않습니다.
- `std::cout` : 화면 출력을 담당하는 친구입니다. **c**haracter **out**put이라서 `cout`(씨-아웃)이라고 읽어요. 앞의 `std::`는 "C++ 표준(**st**an**d**ard) 도구 상자 안에 있는 `cout`"이라는 뜻인데, 다음 편에서 자세히 알아볼게요!
- `<<` : 데이터를 화살표 방향으로 **흘려보낸다**고 생각하면 쉽습니다. `"hello world!"`를 `cout`(화면) 쪽으로 쭉 흘려보내는 것이죠. 🌊
- `std::endl` : **end** **l**ine, 줄바꿈입니다. C 언어의 `\n`처럼 줄을 바꿔줘요. (사실 `std::endl`은 한 가지 일을 더 하는데, 그건 다음 편에서 알려드릴게요!)
- `int main()` : C 언어 시리즈에서는 `int main(int argc, char* argv[])`로 썼었죠? 명령줄 인자를 쓰지 않을 때는 이렇게 괄호를 비워두는 형태도 많이 씁니다. C++ 시리즈에서는 이 짧은 형태를 쓸게요!

### 0x03 - 3. A Taste of C++

C++이 얼마나 편한지 맛보기로 하나만 더 보여드릴게요! C 언어 시리즈 11편에서 문자열을 이어 붙일 때, 배열 크기가 넉넉한지 항상 신경 써야 했었죠?  

```c
#include <stdio.h>
#include <string.h>

int main(int argc, char* argv[]) {
	char name[20];                  // 20 바이트를 넘으면 큰일!

	strcpy(name, "C0D3_S");
	strcat(name, " 화이팅!");

	printf("%s (%zu 바이트)\n", name, strlen(name));
	return 0;
}
```

C++에서는 `std::string`을 쓰면 이렇게 됩니다.  

```cpp
#include <iostream>
#include <string>

int main() {
	std::string name = "C0D3_S";

	name += " 화이팅!";              // 공간이 모자라면 알아서 늘어나요!

	std::cout << name << " (" << name.size() << " 바이트)" << std::endl;
	return 0;
}
```

```
[실행 결과]
C0D3_S 화이팅! (17 바이트)
```

결과는 똑같지만, C++ 코드에는 배열 크기도, `strcpy()`도, `strcat()`도 없습니다. `+=` 한 번이면 이어 붙이기 끝! 게다가 `std::string`은 내용이 길어지면 **알아서 공간을 늘려주기** 때문에, C 언어처럼 배열 크기를 넘쳐서 생기는 실수를 크게 줄일 수 있어요. 😍 (한글 한 글자가 3바이트라서 17바이트가 나온 것도 C 언어 시리즈 11편에서 배운 그대로입니다!)  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
"C++은 C보다 발전했으니까 이제 메모리 걱정은 끝이겠지?" 라고 생각하면 큰일 납니다! 😱 <br><br>
2022년 11월, 미국 국가안보국(NSA)은 `소프트웨어 메모리 안전성(Software Memory Safety)`이라는 보안 안내서를 발표했습니다 [3]. 이 안내서에서 NSA는 C와 C++을 **메모리를 스스로 보호해주는 기능이 거의 없는 언어**의 대표적인 예로 꼽았고, 가능하다면 C#, Go, Java, Rust 같은 `메모리 안전 언어(Memory Safe Language)`를 쓰라고 권고했어요 [3]. C 언어 시리즈 01편의 보안 한 스푼에서 본 "보안 취약점의 약 70%가 메모리 안전성 문제"라는 통계가 그 근거 중 하나였습니다 [3]. <br><br>
그러자 C++을 만든 스트롭스트룹이 직접 반박 글을 냈습니다 [4]. 요약하면 "C와 C++을 한 덩어리로 묶지 말아 달라. **모던 C++** 의 기능과 지침(C++ Core Guidelines), 그리고 정적 분석 도구를 제대로 쓰면 C++로도 충분히 안전한 코드를 만들 수 있다"는 것이었죠 [4]. <br><br>
두 주장을 합쳐보면 결론은 하나입니다. C++은 **안전하게 쓰는 방법이 준비된 언어**이지만, 그 방법을 모르고 C 언어처럼만 쓰면 C 언어의 위험을 그대로 물려받는다는 것! 방금 본 `std::string`도 그 "안전하게 쓰는 방법" 중 하나예요. <br>
👉 그래서 이번 C++ 시리즈에서도 매 편 보안 한 스푼과 함께, **C++답게 안전하게 쓰는 방법**을 꼭 짚고 넘어가겠습니다! 🔐

</div>

## 0x04. Conclusion

이번 포스팅에서는 C++이 무엇인지, 그리고 C 언어와 무엇이 다른지에 대해 알아봤습니다! 정리해보면 다음과 같습니다.  

- C++은 1979년 벨 연구소에서 `C with Classes`로 시작해서, 1983년에 `C++`이 되었다! (`++` = 한 단계 업그레이드! 🤓)
- C 언어 코드의 **대부분**은 C++에서도 그대로 동작한다! (C를 배운 우리는 이미 절반은 안다!)
- C++의 주인공은 데이터와 함수를 하나로 묶는 `클래스(Class)`! 🧱
- 파일은 `.cpp`, 컴파일은 `g++`, 출력은 `std::cout << ... << std::endl;`
- 문자열은 `std::string`으로 편하고 안전하게!
- C++도 메모리 안전 언어는 아니다! **C++답게** 써야 안전하다! (NSA 보고서 잊지 말기 🔐)

C 언어라는 튼튼한 기초 위에, 이제 C++이라는 날개를 달 차례입니다! 새로운 시리즈의 시작을 함께 축하하며 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 오늘 살짝 본 `std::cout`과 그 짝꿍 `std::cin`, 그리고 `std::`의 정체인 `네임스페이스(Namespace)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x05. References

<div class="references">

[1] Nokia Bell Labs, "The rise of C++," *Bell Labs Innovation Stories*. [Online]. Available: https://bell-labs.com/bell-labs/about/history/innovation-stories/rise-c-plus-plus<br>
[2] cplusplus.com, "History of C++," *cplusplus.com*. [Online]. Available: https://cplusplus.com/info/history/<br>
[3] National Security Agency, "Software Memory Safety," *Cybersecurity Information Sheet*, Nov. 2022. [Online]. Available: https://media.defense.gov/2022/Nov/10/2003112742/-1/-1/0/CSI_SOFTWARE_MEMORY_SAFETY.PDF<br>
[4] B. Stroustrup, "A call to action: Think seriously about 'safety'; then do something sensible about it," *ISO/IEC JTC1/SC22/WG21 P2739R0*, Dec. 6, 2022. [Online]. Available: https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2023/p2739r0.pdf

</div>
