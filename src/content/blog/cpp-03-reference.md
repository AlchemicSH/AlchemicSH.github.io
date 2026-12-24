---
title: "[C++] 03. Reference"
description: "변수에 붙이는 별명, 참조(Reference)! 참조를 만드는 규칙, 포인터 없이 swap 하기, cin이 & 없이 동작하던 비밀, 큰 데이터를 복사 없이 안전하게 넘기는 const 참조, 그리고 사라진 변수를 가리키는 댕글링 참조까지."
date: 2026-12-24
category: Programming
subcategory: C++
tags: [C++, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 C++에서 새로 생긴 기능인 참조(Reference)에 대해 알아보도록 하겠습니다!

</div>

```cpp
#include <iostream>

int main() {
	int score = 90;
	int& ref = score;     // score 의 별명, ref!

	ref = 100;
	std::cout << score << '\n';     // 100
	return 0;
}
```

## 0x01. Reference
------

> 길동이도, 홍길동도, 다 같은 사람! 🙋

### 0x01 - 1. What is Reference?

친구 "홍길동"을 우리는 "길동아~"라고 부르기도 하고, 별명으로 "홍반장"이라고 부르기도 합니다. 부르는 이름은 여러 개지만, **사람은 딱 한 명**이죠. 그래서 "홍반장한테 과자 줬어!"라고 하면, 홍길동이 과자를 받은 것과 똑같습니다. 🍪  

C++의 `참조(Reference)`가 바로 이 **별명**입니다. 이미 있는 변수에 이름을 하나 더 붙여주는 것이죠. 자료형 뒤에 `&`를 붙여서 만듭니다.  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: G++ (MinGW-w64, MSYS2 UCRT64)
```

```cpp
#include <iostream>

int main() {
	int score = 90;
	int& ref = score;          // score 에게 ref 라는 별명 붙이기!

	ref = 100;                 // 별명으로 값을 바꾸면?

	std::cout << "score = " << score << '\n';
	std::cout << "ref   = " << ref << '\n';
	std::cout << "&score = " << &score << '\n';
	std::cout << "&ref   = " << &ref << '\n';
	return 0;
}
```

```
[실행 결과] (주소는 실행할 때마다, 컴퓨터마다 다르게 나옵니다!)
score = 100
ref   = 100
&score = 0x5ffe7c
&ref   = 0x5ffe7c
```

- `int& ref = score;` : "`ref`는 `score`의 별명이야!"라는 뜻입니다.
- `ref = 100;` : 별명으로 값을 바꿨더니, `score`도 `100`이 됐습니다. 이름만 두 개일 뿐 **같은 변수**니까요!
- 주소를 찍어봐도 `&score`와 `&ref`가 **똑같습니다.** 새로운 상자가 생긴 게 아니라, 원래 상자에 **이름표가 하나 더** 붙은 것이에요. 🏷️

여기서 `&` 기호가 헷갈릴 수 있어요! C 언어 시리즈 13편에서 `&`는 "이 변수의 주소는?"이라는 뜻이었죠? `&`가 어디에 붙느냐에 따라 뜻이 달라집니다.  

|쓰는 곳|예시|뜻|
|:---:|:---:|:---:|
|변수 **앞** (값을 쓸 때)|`&score`|`score`의 **주소**|
|자료형 **뒤** (선언할 때)|`int& ref`|`int`형 **참조(별명)**|

### 0x01 - 2. Reference vs Pointer

"어? 그럼 포인터랑 뭐가 달라요?" 하는 생각이 드시죠? 그림으로 비교해볼게요!  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1rQsizZGb6RLHdlNwMC6F7esm6niYeIDZ" alt="reference_vs_pointer"></p>

포인터는 **주소를 담는 상자가 따로** 생기고, 값을 보려면 `*p`처럼 주소를 따라가야 합니다. 반면 참조는 새 상자 없이 **원래 상자에 이름표만** 하나 더 붙이는 것이라, 그냥 원래 변수처럼 쓰면 돼요. `*`도 `->`도 필요 없습니다! 😎  

### 0x01 - 3. Rules of Reference

참조에는 꼭 지켜야 하는 규칙이 두 가지 있습니다.  

**첫째, 만들 때 바로 누구의 별명인지 정해야 합니다.** 별명은 "누군가의" 별명이어야 하니까, 주인 없는 별명은 만들 수 없어요.  

```cpp
int main() {
	int& ref;          // 누구의 별명인데?!
	return 0;
}
```

```
[컴파일 결과]
main.cpp:2:14: error: 'ref' declared as reference but not initialized
```

**둘째, 한 번 정하면 다른 변수의 별명으로 바꿀 수 없습니다.** 아래 코드를 보세요.  

```cpp
#include <iostream>

int main() {
	int a = 10;
	int b = 20;
	int& ref = a;      // ref 는 이제 평생 a 의 별명!

	ref = b;           // ref 가 b 의 별명이 되는 걸까?

	std::cout << "a = " << a << ", b = " << b << '\n';
	return 0;
}
```

```
[실행 결과]
a = 20, b = 20
```

`ref = b;`는 "`ref`를 `b`의 별명으로 바꿔라"가 **아니라**, "`ref`(= `a`)에 `b`의 값을 넣어라"라는 뜻입니다. 그래서 `a`가 `20`이 됐어요. 참조는 처음 정한 주인을 **평생** 따라다닙니다. 🐶  

이 두 규칙 덕분에 참조는 포인터보다 안전합니다. 포인터는 `NULL`일 수도 있고 중간에 다른 곳을 가리킬 수도 있지만, 참조는 **반드시 누군가를, 끝까지** 가리키니까요.  

|비교|포인터 (`int* p`)|참조 (`int& r`)|
|:---:|:---:|:---:|
|선언할 때 초기화|안 해도 됨|**반드시** 해야 함|
|`NULL` 가능?|가능|불가능|
|다른 변수로 바꾸기|가능|불가능|
|값 사용|`*p`|`r` (그냥 변수처럼!)|

## 0x02. Call by Reference

> 포인터 없이 swap 하기! 🔄

### 0x02 - 1. Three Ways to Swap

참조가 가장 빛나는 곳은 **함수의 매개변수**입니다. C 언어 시리즈 12편에서 함수에 값을 넘기면 **복사본**이 넘어간다(Call by Value)고 배웠고, 13편에서는 그래서 `swap_fail()`이 원본을 못 바꾸는 것을 보고 포인터로 해결했었죠? 이번에는 세 가지 방법을 나란히 비교해볼게요!  

```cpp
#include <iostream>

void swap_value(int x, int y) {           // C 12편: 값 복사 (13편의 swap_fail)
	int temp = x;
	x = y;
	y = temp;
}

void swap_pointer(int* x, int* y) {       // C 13편: 주소 전달 (13편의 swap)
	int temp = *x;
	*x = *y;
	*y = temp;
}

void swap_ref(int& x, int& y) {           // C++ 03편: 참조 전달
	int temp = x;
	x = y;
	y = temp;
}

int main() {
	int a = 1, b = 2;
	swap_value(a, b);
	std::cout << "swap_value  : a = " << a << ", b = " << b << '\n';

	a = 1; b = 2;
	swap_pointer(&a, &b);
	std::cout << "swap_pointer: a = " << a << ", b = " << b << '\n';

	a = 1; b = 2;
	swap_ref(a, b);
	std::cout << "swap_ref    : a = " << a << ", b = " << b << '\n';
	return 0;
}
```

```
[실행 결과]
swap_value  : a = 1, b = 2
swap_pointer: a = 2, b = 1
swap_ref    : a = 2, b = 1
```

- `swap_value` : `x`, `y`는 `a`, `b`의 **복사본**이라서, 복사본끼리 바꿔봤자 원본은 그대로입니다.
- `swap_pointer` : 주소를 넘겨서 원본을 바꿨습니다. 동작은 하지만, 부를 때 `&a`, 안에서는 `*x`... 기호가 많아서 복잡하죠?
- `swap_ref` : `x`, `y`가 `a`, `b`의 **별명**이라서, 함수 안에서 `x`를 바꾸면 바로 `a`가 바뀝니다! 함수 안의 코드는 `swap_value`와 **똑같이 생겼는데** 결과는 `swap_pointer`와 같아요. 부를 때도 그냥 `swap_ref(a, b)`! 👍

이렇게 참조로 매개변수를 넘기는 것을 `참조에 의한 호출(Call by Reference)`이라고 합니다.  

### 0x02 - 2. The Secret of cin

이제 02편의 떡밥을 회수할 시간입니다! `scanf("%d", &age)`에는 `&`가 꼭 필요했는데, `std::cin >> age`는 왜 `&` 없이도 `age`의 값을 바꿀 수 있었을까요? 🤔  

정답은 바로 **참조**입니다! `cin`의 `>>`는 내부적으로 `int&`처럼 **참조로 변수를 받도록** 만들어져 있어요. 그래서 `age`를 넘기면 `age`의 별명이 만들어지고, 그 별명을 통해 키보드에서 읽은 값을 원본 `age`에 직접 넣을 수 있는 것이죠. 우리가 방금 만든 `swap_ref(a, b)`가 `&` 없이 `a`, `b`를 바꾼 것과 똑같은 원리입니다! 🎉  

## 0x03. const Reference

> 빠르게, 그리고 안전하게! 🔒

### 0x03 - 1. Copying is Expensive

함수에 **큰 데이터**를 넘길 때를 생각해볼게요. C 언어 시리즈 15편에서 배운 구조체에 주행 기록이 1000개나 들어있다면?  

```cpp
#include <iostream>
#include <string>

struct Car {
	std::string model;
	int speed;
	int log[1000];           // 주행 기록 (4000 바이트!)
};

void print_copy(Car car) {               // 통째로 복사
	std::cout << car.model << " (" << sizeof(car) << " 바이트 복사)" << '\n';
}

void print_ref(const Car& car) {         // 복사 없이 별명으로!
	std::cout << car.model << " (복사 없음!)" << '\n';
}

int main() {
	Car my_car = {"Avante", 60};

	print_copy(my_car);
	print_ref(my_car);
	return 0;
}
```

```
[실행 결과]
Avante (4040 바이트 복사)
Avante (복사 없음!)
```

`print_copy()`는 이름 하나 출력하려고 **4040바이트**를 통째로 복사했습니다. 이 함수를 1초에 수천 번 부른다면 정말 큰 낭비겠죠? 😵 반면 `print_ref()`는 별명만 만들기 때문에 복사가 전혀 없습니다.  

### 0x03 - 2. Why const?

그런데 `print_ref()`의 매개변수를 보면 `Car&`가 아니라 `const Car&`라고 썼죠? 그냥 참조로 넘기면 복사는 안 되지만, 함수 안에서 **원본을 실수로 바꿀 수도** 있기 때문입니다. 그래서 C 언어 시리즈 18편에서 배운 `const`를 붙여서 "보기만 하고 절대 바꾸지 마!"라고 못을 박는 거예요.  

```cpp
#include <iostream>
#include <string>

struct Car {
	std::string model;
	int speed;
};

void print_ref(const Car& car) {
	car.speed = 200;          // 앗, 실수로 값을 바꾸려고 하면?
	std::cout << car.model << '\n';
}

int main() {
	Car my_car = {"Avante", 60};
	print_ref(my_car);
	return 0;
}
```

```
[컴파일 결과]
main.cpp:10:19: error: assignment of member 'Car::speed' in read-only object
```

컴파일러가 "읽기 전용(read-only)인데 왜 바꾸려고 해!" 하고 막아줬습니다. 🛡️ 세 가지 방법을 정리하면 이렇습니다.  

<p align="center"><img src="https://lh3.googleusercontent.com/d/17-sc96BQCx1g1IoiF2bvTeKwWVxvjpMF" alt="pass_by_const_reference"></p>

그래서 C++에서는 **"큰 데이터를 읽기만 할 거라면 `const` 참조로 넘긴다"** 가 거의 공식처럼 쓰입니다. 앞으로 이 시리즈에서도 `const std::string&` 같은 모양을 정말 자주 보게 될 거예요! (`int`, `double`처럼 작은 값은 복사해도 금방이라 그냥 값으로 넘겨도 괜찮습니다.)  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
참조는 "반드시 누군가를 가리킨다"고 했죠? 그런데 그 **누군가가 사라져버리면** 어떻게 될까요? 😨 <br><br>
`int& get_speed() {` <br>
&nbsp;&nbsp;&nbsp;&nbsp;`int speed = 60;` <br>
&nbsp;&nbsp;&nbsp;&nbsp;`return speed;` <br>
`}` <br><br>
`speed`는 함수 안에서 만든 지역 변수라서, 함수가 끝나는 순간 사라집니다. 그런데 이 함수는 사라질 변수의 **별명**을 밖으로 돌려주고 있어요. 주인은 이미 떠났는데 이름표만 남은 것이죠. 이런 참조를 `댕글링 참조(Dangling Reference)`라고 합니다. 이 별명으로 값을 읽으면 엉뚱한 값이 나오거나 프로그램이 죽고, 공격자가 그 메모리 자리에 다른 데이터를 채워 넣을 수 있다면 더 큰 문제로 이어질 수 있어요. C 언어 시리즈 16편의 `Use-After-Free`와 같은 집안의 문제입니다! <br><br>
이 실수는 `CWE-562 (Return of Stack Variable Address)`라는 이름이 붙어 있을 만큼 대표적인 약점이고 [1], SEI CERT C++ 코딩 표준에서도 "수명이 끝난 객체에 접근하지 말 것(EXP54-CPP)"을 규칙으로 정해두었습니다 [2]. <br><br>
다행히 g++는 이렇게 경고를 해줍니다. <br>
`warning: reference to local variable 'speed' returned [-Wreturn-local-addr]` <br><br>
하지만 **에러가 아니라 경고**라서 컴파일은 그대로 성공해버려요. 이걸 실행하면 프로그램이 바로 죽기도 하고, 환경에 따라서는 그럴듯한 값이 나와서 아무 문제 없는 것처럼 보이기도 합니다. 이게 진짜 위험한 거죠! <br>
👉 지역 변수의 참조(와 주소)는 절대 돌려주지 말고, 이럴 땐 그냥 **값으로** 돌려주세요(`int get_speed()`). 그리고 컴파일러의 경고는 **무시하지 말고** 꼭 고치는 습관! 🔐

</div>

## 0x04. Conclusion

이번 포스팅에서는 C++의 `참조(Reference)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- 참조는 변수에 붙이는 **별명**! 새 상자 없이 이름표만 하나 더! 🏷️
- `int& ref = score;` 선언할 때 `&`는 참조, 값 앞의 `&score`는 주소!
- 참조는 만들 때 **반드시** 주인을 정해야 하고, 한 번 정하면 **평생** 그 주인만!
- 매개변수를 참조로 받으면 `*`, `&` 없이도 원본을 바꿀 수 있다! (`cin`의 비밀 🎉)
- 큰 데이터를 읽기만 할 때는 `const` 참조로! **빠르고 안전하게!** 🔒
- 사라지는 지역 변수의 참조를 돌려주면 **댕글링 참조**! 경고는 꼭 고치기! (CWE-562 잊지 말기 🔐)

이제 포인터의 복잡한 `*`와 `&` 없이도 원본을 다룰 수 있게 됐습니다! C++의 첫 번째 새 무기를 손에 넣은 기념으로 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 이름이 같은 함수를 여러 개 만들 수 있는 `함수 오버로딩(Function Overloading)`과, 매개변수에 기본값을 정해두는 `기본 인자(Default Argument)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x05. References

<div class="references">

[1] MITRE, "CWE-562: Return of Stack Variable Address," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/562.html<br>
[2] Carnegie Mellon University SEI, "EXP54-CPP. Do not access an object outside of its lifetime," *SEI CERT C++ Coding Standard*. [Online]. Available: https://wiki.sei.cmu.edu/confluence/display/cplusplus/EXP54-CPP.+Do+not+access+an+object+outside+of+its+lifetime

</div>
