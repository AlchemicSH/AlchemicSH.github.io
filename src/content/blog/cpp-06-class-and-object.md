---
title: "[C++] 06. Class and Object"
description: "드디어 C++의 주인공, 클래스와 객체! 데이터와 함수를 한 덩어리로 묶는 설계도, 설계도로 찍어내는 객체, 함수가 '누구 차'인지 아는 비밀 this, 약속을 지키는 const 멤버 함수, 그리고 컴파일러가 NULL 검사를 지워버려서 뚫린 리눅스 이야기까지."
date: 2026-12-24
category: Programming
subcategory: C++
tags: [C++, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 드디어 C++의 주인공! 데이터와 함수를 한 덩어리로 묶는 클래스(Class)와, 그 설계도로 만들어낸 객체(Object)에 대해 알아보도록 하겠습니다!

</div>

```cpp
#include <iostream>
#include <string>

class Car {
public:
	std::string name;
	int speed;

	void print() {
		std::cout << name << ": " << speed << "km/h" << '\n';
	}
};

int main() {
	Car my_car = {"Avante", 60};

	my_car.print();            // Avante: 60km/h
	return 0;
}
```

## 0x01. Class and Object
------

> 자동차 설계도 한 장이면, 자동차는 몇 대든 만들 수 있다! 🚗🚗🚗

### 0x01 - 1. From Structure to Class

C 언어 시리즈 15편에서 배운 `구조체(Structure)`, 기억나시나요? 서로 다른 데이터를 카드 한 장에 묶어주는 도구였죠. 📇 구조체로 자동차를 만들어보면 이렇습니다.  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: G++ (MinGW-w64, MSYS2 UCRT64)
```

```cpp
#include <iostream>
#include <string>

struct Car {
	std::string name;
	int speed;
};

void accelerate(Car& car, int amount) {
	car.speed += amount;
}

void print(const Car& car) {
	std::cout << car.name << ": " << car.speed << "km/h" << '\n';
}

int main() {
	Car my_car = {"Avante", 0};

	accelerate(my_car, 60);
	print(my_car);
	return 0;
}
```

```
[실행 결과]
Avante: 60km/h
```

잘 동작하지만 조금 아쉬운 점이 있습니다. "속도를 올린다", "상태를 보여준다"는 분명히 **자동차가 하는 일**인데, 함수들이 자동차 **바깥에** 따로 떨어져 있어요. 그래서 함수를 부를 때마다 "이 차 말이야, 이 차!" 하고 `my_car`를 매번 넘겨줘야 합니다.  

`클래스(Class)`는 데이터와 함수를 **한 덩어리로** 묶어줍니다. 01편에서 그림으로 살짝 봤던 바로 그것이에요!  

```cpp
#include <iostream>
#include <string>

class Car {
public:
	std::string name;                  // 데이터 (멤버 변수)
	int speed;

	void accelerate(int amount) {      // 동작 (멤버 함수)
		speed += amount;
	}

	void print() {
		std::cout << name << ": " << speed << "km/h" << '\n';
	}
};

int main() {
	Car my_car = {"Avante", 0};

	my_car.accelerate(60);             // 내 차야, 60만큼 달려!
	my_car.print();                    // 내 차야, 상태를 보여줘!
	return 0;
}
```

```
[실행 결과]
Avante: 60km/h
```

하나씩 살펴볼게요.  

- `class Car { ... };` : `Car`라는 새로운 자료형의 **설계도**입니다. 구조체처럼 닫는 중괄호 뒤에 **세미콜론**을 꼭 붙여야 해요!
- `public:` : "여기부터는 **누구나** 써도 돼요!"라는 표시입니다. 자세한 이야기는 08편에서 할 테니, 지금은 일단 붙여주세요.
- `name`, `speed` : 자동차의 **상태(데이터)** 입니다. `멤버 변수(Member Variable)`라고 불러요.
- `accelerate()`, `print()` : 자동차의 **동작(함수)** 입니다. `멤버 함수(Member Function)` 또는 `메서드(Method)`라고 불러요.
- `my_car.accelerate(60);` : 구조체의 칸을 꺼낼 때처럼 **점(.)** 을 찍어서 함수를 부릅니다. "`my_car`야, 60만큼 달려!"라고 읽으면 딱이에요!

멤버 함수 안에서는 `car.speed`가 아니라 그냥 `speed`라고만 써도 됩니다. 자기 차의 속도니까요! 😎  

### 0x01 - 2. Class vs Object

`클래스`와 `객체`는 처음에 정말 헷갈리는데요, 이렇게 기억하면 쉽습니다.  

- `클래스(Class)` = 자동차 **설계도** 📐
- `객체(Object)` = 설계도로 만든 **진짜 자동차** 🚗

설계도를 타고 출근할 수는 없죠? 설계도로 진짜 차를 만들어야 탈 수 있습니다. 그리고 설계도 한 장으로 차를 여러 대 만들 수 있고, 만들어진 차들은 **각자 따로** 움직여요. 위의 `Car` 클래스로 차를 두 대 만들어보겠습니다. (클래스는 위와 똑같으니 `main()`만 볼게요!)  

```cpp
int main() {
	Car my_car = {"Avante", 0};
	Car dad_car = {"Sonata", 0};

	my_car.accelerate(60);
	dad_car.accelerate(100);
	my_car.accelerate(20);

	my_car.print();
	dad_car.print();
	return 0;
}
```

```
[실행 결과]
Avante: 80km/h
Sonata: 100km/h
```

`my_car`의 속도를 올려도 `dad_car`는 아무 영향이 없습니다. 이름과 속도를 **각자 하나씩** 가지고 있기 때문이죠!  

<p align="center"><img src="https://lh3.googleusercontent.com/d/13GB2aAcUEXySWFuy6j3Vd56k7aK_HlJu" alt="class_and_object"></p>

이렇게 프로그램을 "스스로 상태를 가지고 동작하는 객체들의 모임"으로 만드는 방식이 바로 01편에서 이름만 소개했던 `객체 지향 프로그래밍(Object-Oriented Programming, OOP)`입니다. 🧱  

### 0x01 - 3. struct vs class

그럼 C++에서는 구조체를 못 쓸까요? 아니요! 03편과 05편에서도 이미 썼었죠. 심지어 C++의 `struct`에는 **함수도 넣을 수 있습니다.** 그러면 `class`와 뭐가 다를까요? 놀랍게도 핵심적인 차이는 **처음에 공개되어 있느냐, 숨겨져 있느냐**입니다.  

|구분|`struct`|`class`|
|:---:|:---:|:---:|
|함수를 넣을 수 있나?|가능|가능|
|아무 표시도 안 하면?|`public` (공개)|`private` (숨김)|
|주로 언제?|단순히 데이터만 묶을 때|데이터와 동작을 함께 묶을 때|

그래서 `class`에서 `public:`을 깜빡하면 이런 에러를 만나게 됩니다.  

```cpp
#include <string>

class Car {
	std::string name;          // public: 을 깜빡했다!
	int speed;
};

int main() {
	Car my_car;

	my_car.speed = 60;
	return 0;
}
```

```
[컴파일 결과]
main.cpp:11:16: error: 'int Car::speed' is private within this context
```

"`speed`는 숨겨져 있어서 여기서 못 써요!"라는 뜻입니다. 처음에 정말 자주 만나는 에러이니, `is private`가 보이면 `public:`을 빼먹지 않았는지부터 확인해보세요! 👀  

## 0x02. Member Function

> 함수는 하나인데, 누구 차인지 어떻게 알지? 🤔

### 0x02 - 1. Declaration and Definition

멤버 함수가 많아지고 길어지면 클래스가 한눈에 들어오지 않겠죠? 그래서 클래스 안에는 **목차(함수 원형)** 만 적어두고, 내용은 밖에 따로 적을 수도 있습니다.  

```cpp
#include <iostream>
#include <string>

class Car {
public:
	std::string name;
	int speed;

	void accelerate(int amount);       // 이런 기능이 있어요! (목차)
	void print();
};

void Car::accelerate(int amount) {     // Car 의 accelerate 는 이렇게 동작해요!
	speed += amount;
}

void Car::print() {
	std::cout << name << ": " << speed << "km/h" << '\n';
}

int main() {
	Car my_car = {"Avante", 0};

	my_car.accelerate(60);
	my_car.print();
	return 0;
}
```

```
[실행 결과]
Avante: 60km/h
```

밖에 적을 때는 함수 이름 앞에 `Car::`를 붙여야 합니다. `::`는 02편의 `std::cout`에서 "`std` 동네**의** `cout`"이라고 읽었던 그 기호예요. 여기서도 똑같이 "`Car` **의** `accelerate`"라는 뜻입니다. `Car::`를 빼먹으면 자동차와 상관없는 평범한 함수가 되어버리니 조심하세요!  

실제 프로젝트에서는 클래스(목차)를 `Car.h` 같은 헤더 파일에, 내용을 `Car.cpp`에 나눠 적는 경우가 아주 많습니다. 📁  

### 0x02 - 2. this

여기서 궁금한 점이 하나 생깁니다. 차가 두 대면 `speed`도 두 개인데, `accelerate()` 안에는 그냥 `speed`라고만 적혀 있잖아요. 그 `speed`가 **누구의** 속도인지 어떻게 알까요?  

비밀은 `this`입니다! 멤버 함수를 부르면, 컴파일러가 **"누가 불렀는지"를 가리키는 주소**를 몰래 같이 넘겨줍니다. `my_car.accelerate(60);`이라고 부르면 `my_car`의 주소가 함께 전달되는 것이죠. 정말 그런지 직접 확인해볼까요?  

```cpp
#include <iostream>

class Car {
public:
	int speed;
	int fuel;

	void show_address() {
		std::cout << "this    = " << this << '\n';
	}
};

int main() {
	Car my_car = {60, 50};

	std::cout << "&my_car = " << &my_car << '\n';
	my_car.show_address();
	std::cout << "크기    = " << sizeof(Car) << " 바이트" << '\n';
	return 0;
}
```

```
[실행 결과]
&my_car = 0x5ffe98
this    = 0x5ffe98
크기    = 8 바이트
```

(주소는 실행할 때마다, 컴퓨터마다 다르게 나옵니다!)  

`&my_car`와 `this`가 똑같죠? 그러니까 멤버 함수 안의 `speed`는 사실 `this->speed`를 줄여 쓴 것이었습니다. 결국 0x01에서 `my_car`를 매번 넘겨주던 일을, 이제는 **컴파일러가 대신** 해주는 셈이에요! 🎉  

그리고 크기도 재미있습니다. `int` 두 개니까 딱 **8바이트**, 함수는 크기에 들어가지 않았어요. 멤버 함수는 객체마다 하나씩 복사되는 것이 아니라, **딱 하나만 만들어두고 다 같이** 쓰기 때문입니다. 그래서 누가 불렀는지 알려주는 `this`가 꼭 필요한 것이죠!  

<p align="center"><img src="https://lh3.googleusercontent.com/d/197fDtOzA6_IcZ9OYMLsfdt7VUGMXNbIj" alt="this_pointer"></p>

평소에는 `this`를 생략하지만, 꼭 써야 할 때도 있습니다. **매개변수와 멤버 변수의 이름이 같을 때**예요.  

```cpp
#include <iostream>

class Car {
public:
	int speed;

	void set_wrong(int speed) {
		speed = speed;             // 매개변수에 매개변수를 넣기?!
	}

	void set_right(int speed) {
		this->speed = speed;       // 내 speed 에 매개변수 speed 를 넣기!
	}
};

int main() {
	Car my_car = {0};

	my_car.set_wrong(60);
	std::cout << "set_wrong: " << my_car.speed << '\n';

	my_car.set_right(60);
	std::cout << "set_right: " << my_car.speed << '\n';
	return 0;
}
```

```
[실행 결과]
set_wrong: 0
set_right: 60
```

이름이 같으면 **가까이 있는 매개변수**가 이깁니다. 그래서 `speed = speed;`는 매개변수를 자기 자신에게 넣는, 아무 의미 없는 코드가 되어버려요. `this->speed`라고 써야 "**내** 속도"라는 뜻이 됩니다! 🙋‍♂️  

### 0x02 - 3. const Member Function

03편에서 큰 데이터를 넘길 때는 `const` 참조를 쓰자고 했었죠? "복사는 안 하지만, 바꾸지 않겠다고 약속할게!"라는 뜻이었습니다. 그런데 객체를 `const` 참조로 받으면 이런 일이 생겨요.  

```cpp
#include <iostream>

class Car {
public:
	int speed;

	void print() {
		std::cout << speed << "km/h" << '\n';
	}
};

void show(const Car& car) {
	car.print();
}

int main() {
	Car my_car = {60};

	show(my_car);
	return 0;
}
```

```
[컴파일 결과]
main.cpp:13:18: error: passing 'const Car' as 'this' argument discards qualifiers [-fpermissive]
```

`print()`는 출력만 하는데 왜 안 될까요? 컴파일러는 `print()`가 속도를 바꾸지 않는다는 **약속을 받은 적이 없기 때문**입니다. 약속은 괄호 뒤에 `const`를 붙여서 합니다.  

```cpp
void print() const {           // 나는 멤버 변수를 바꾸지 않을게요!
	std::cout << speed << "km/h" << '\n';
}
```

이제 `const Car&`로 받은 차에서도 `print()`를 부를 수 있습니다. 그리고 `const`를 붙인 함수 안에서 실수로 `speed = 0;`이라고 쓰면 컴파일러가 바로 에러로 막아줘요. 그래서 **값을 보여주기만 하는 함수에는 항상 `const`** 를 붙이는 것이 좋은 습관입니다! 👍  

## 0x03. Objects Everywhere

> 주차장에도 세워두고, 렌터카로도 빌리고! 🅿️

클래스는 우리가 직접 만든 **자료형**이니까, `int`로 하던 일은 대부분 그대로 할 수 있습니다. 배열로 만들 수도 있고, 05편에서 배운 `new`로 빌릴 수도 있어요!  

```cpp
#include <iostream>
#include <string>

class Car {
public:
	std::string name;
	int speed;

	void print() const {
		std::cout << name << ": " << speed << "km/h" << '\n';
	}
};

int main() {
	Car parking_lot[3] = {
		{"Avante", 60},
		{"Sonata", 100},
		{"Porter", 80}
	};

	for (int i = 0; i < 3; i++) {
		parking_lot[i].print();
	}

	Car* rental = new Car{"Morning", 40};    // 05편의 렌터카!

	rental->print();                         // 포인터는 -> 로!
	delete rental;
	rental = nullptr;
	return 0;
}
```

```
[실행 결과]
Avante: 60km/h
Sonata: 100km/h
Porter: 80km/h
Morning: 40km/h
```

- `parking_lot[i].print();` : 배열에서 한 대를 꺼낸 다음 점(.)을 찍으면 됩니다.
- `rental->print();` : 포인터일 때는 C 언어 시리즈 15편에서 배운 `->`를 그대로 씁니다. 멤버 변수뿐만 아니라 **멤버 함수도** 부를 수 있어요!

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
`rental`을 `nullptr`로 만든 다음에 `rental->print();`를 부르면 어떻게 될까요? 🤔 차도 없는데 상태를 보여달라고 한 셈이니 `정의되지 않은 동작(Undefined Behavior)`입니다. 그래서 예전에는 멤버 함수 안에 `if (this == nullptr) return;` 같은 안전장치를 넣어둔 프로그램도 있었어요. <br><br>
그런데 이 안전장치는 믿을 수 없습니다! C++ 규칙대로라면 `this`는 절대 `nullptr`일 수 없어서, 컴파일러가 최적화를 할 때 **"어차피 필요 없는 검사네?" 하고 지워버릴 수 있거든요.** 실제로 `GCC 6`부터 이런 검사를 지우기 시작하면서, 크로미움(Chromium)과 `Qt 5` 같은 유명한 프로그램들도 문제를 겪었습니다 [1]. 😱 <br><br>
"검사가 사라지는" 일은 진짜 취약점이 되기도 합니다. 2009년 리눅스 커널에서 발견된 `CVE-2009-1897`이 바로 그런 경우예요 [2]. (리눅스 커널은 C 언어로 만들지만 원리는 똑같습니다!) <br><br>
`struct sock *sk = tun->sk;` 👈 포인터를 **먼저 사용**하고 <br>
`if (!tun) return POLLERR;` 👈 `NULL`인지는 **나중에** 확인! <br><br>
컴파일러는 "위에서 이미 사용했으니 `NULL`일 리가 없지!"라고 판단해서 아래 줄의 검사를 **통째로 지워버렸습니다** [3]. 분명히 코드에는 검사가 있는데, 완성된 프로그램에는 없었던 것이죠. 그 결과 컴퓨터를 쓰던 일반 사용자가 커널의 권한까지 얻을 수 있었습니다 [2][3]. <br><br>
👉 포인터는 **사용하기 전에, 부르는 쪽에서** 확인하세요! 먼저 `if (rental != nullptr)`로 확인하고, 그 안에서 부르는 거예요. 나중에 하는 검사는 없는 것과 같습니다! 🔐

</div>

## 0x04. Conclusion

이번 포스팅에서는 C++의 주인공인 `클래스(Class)`와 `객체(Object)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- 클래스는 **설계도** 📐, 객체는 설계도로 만든 **진짜 자동차** 🚗!
- 클래스는 데이터(`멤버 변수`)와 동작(`멤버 함수`)을 한 덩어리로 묶는다!
- `struct`와 `class`의 핵심 차이는 처음에 **공개냐, 숨김이냐**! `public:` 잊지 말기!
- 내용을 클래스 밖에 적을 때는 `Car::`를 꼭 붙이기!
- 멤버 함수는 하나를 다 같이 쓰고, 누가 불렀는지는 `this`가 알려준다!
- 값을 바꾸지 않는 함수에는 `const` 붙이기!
- 포인터는 **사용하기 전에** 확인! (사라진 `NULL` 검사 잊지 말기 🔐)

이제 여러분은 세상에 없던 자료형을 직접 만들 수 있게 되었습니다! 나만의 설계도를 손에 넣은 우리에게 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 객체가 태어날 때와 사라질 때 자동으로 불리는 함수, `생성자(Constructor)`와 `소멸자(Destructor)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x05. References

<div class="references">

[1] Free Software Foundation, "GCC 6 Release Series: Changes, New Features, and Fixes," *GCC, the GNU Compiler Collection*. [Online]. Available: https://gcc.gnu.org/gcc-6/changes.html<br>
[2] MITRE, "CVE-2009-1897," *CVE Program*, Jul. 20, 2009. [Online]. Available: https://www.cve.org/CVERecord?id=CVE-2009-1897<br>
[3] J. Corbet, "Fun with NULL pointers, part 1," *LWN.net*, Jul. 20, 2009. [Online]. Available: https://lwn.net/Articles/342330/

</div>
