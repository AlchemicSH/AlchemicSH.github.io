---
title: "[C++] 10. Polymorphism"
description: "똑같이 불러도 진짜 정체에 맞게 동작하는 다형성! virtual과 override, 코드 한 줄로 세 가지 동작 만들기, 컴퓨터가 진짜 정체를 알아내는 비밀인 가상 함수 테이블, 추상 클래스, 메모리가 새는 소멸자 함정, 안전한 dynamic_cast, 그리고 해커들이 노리는 vptr 이야기까지."
date: 2026-12-25
category: Programming
subcategory: C++
tags: [C++, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 똑같은 함수를 불러도 객체의 진짜 정체에 맞게 동작하게 만드는 방법, 다형성(Polymorphism)에 대해 알아보도록 하겠습니다!

</div>

```cpp
#include <iostream>

class Car {
public:
	virtual void refuel() const {
		std::cout << "주유소로 갑니다" << '\n';
	}
};

class ElectricCar : public Car {
public:
	void refuel() const override {
		std::cout << "충전소로 갑니다" << '\n';
	}
};

void go(const Car& car) {
	car.refuel();              // 어떤 차가 올지 모르는데?!
}

int main() {
	Car dad_car;
	ElectricCar my_car;

	go(dad_car);
	go(my_car);
	return 0;
}
```

```
[실행 결과]
주유소로 갑니다
충전소로 갑니다
```

## 0x01. Virtual Function
------

> 겉모습에 속지 말고, 진짜 정체를 봐줘! 🕵️

### 0x01 - 1. What is virtual?

09편은 조금 찝찝하게 끝났었죠? 전기차를 `const Car&`로 받아서 `print()`를 불렀더니, 배터리는 쏙 빼놓고 **`Car`의 `print()`** 가 불렸습니다. 컴파일러가 자료형이 `Car`인 것만 보고 부를 함수를 **미리** 정해버렸기 때문이었어요. 🙄  

해결 방법은 놀랄 만큼 간단합니다. 부모의 함수 앞에 `virtual`을 붙여주면 돼요!  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: G++ (MinGW-w64, MSYS2 UCRT64)
```

```cpp
#include <iostream>
#include <string>

class Car {
public:
	Car(const std::string& n) : name(n) {
	}

	virtual void print() const {           // virtual 을 붙였다!
		std::cout << "이름: " << name << '\n';
	}

private:
	std::string name;
};

class ElectricCar : public Car {
public:
	ElectricCar(const std::string& n, int b) : Car(n), battery(b) {
	}

	void print() const override {          // 부모 함수를 다시 만든다는 표시!
		Car::print();
		std::cout << "배터리: " << battery << "%" << '\n';
	}

private:
	int battery;
};

void show_ref(const Car& car) {
	car.print();
}

int main() {
	ElectricCar my_car("Ioniq", 80);

	show_ref(my_car);
	return 0;
}
```

```
[실행 결과]
이름: Ioniq
배터리: 80%
```

드디어 배터리가 나왔습니다! 🎉 `show_ref()`는 09편과 **한 글자도** 다르지 않은데 말이죠.  

- `virtual` : "이 함수는 자식이 바꿀 수 있으니까, 미리 정하지 말고 **실행할 때 진짜 정체를 보고** 불러줘!"
- `override` : "나는 부모의 `virtual` 함수를 **다시 만드는 중**이야!"

이런 함수를 `가상 함수(Virtual Function)`라고 하고, 부모의 가상 함수를 자식이 다시 만드는 것을 `오버라이딩(Overriding)`이라고 합니다. 04편에서 배운 `오버로딩`과 이름이 정말 비슷하죠? 😵 이렇게 구별하세요!  

- `오버로딩(Overloading)` : 이름은 같고 **매개변수가 다른** 함수를 여러 개 만들기
- `오버라이딩(Overriding)` : 부모의 함수를 자식이 **똑같은 모양으로** 다시 만들기

### 0x01 - 2. One Line, Many Behaviors

`virtual`의 진짜 매력은 **여러 종류를 한꺼번에** 다룰 때 드러납니다!  

```cpp
#include <iostream>

class Car {
public:
	virtual void refuel() const {
		std::cout << "주유소로 갑니다" << '\n';
	}
};

class ElectricCar : public Car {
public:
	void refuel() const override {
		std::cout << "충전소로 갑니다" << '\n';
	}
};

class HydrogenCar : public Car {
public:
	void refuel() const override {
		std::cout << "수소 충전소로 갑니다" << '\n';
	}
};

int main() {
	Car sonata;
	ElectricCar ioniq;
	HydrogenCar nexo;

	Car* parking_lot[3] = {&sonata, &ioniq, &nexo};

	for (int i = 0; i < 3; i++) {
		parking_lot[i]->refuel();          // 코드는 한 줄, 동작은 세 가지!
	}
	return 0;
}
```

```
[실행 결과]
주유소로 갑니다
충전소로 갑니다
수소 충전소로 갑니다
```

반복문 안의 코드는 `parking_lot[i]->refuel();` **딱 한 줄**인데, 차마다 다르게 동작했습니다. 이것이 바로 `다형성(Polymorphism)`이에요! 하나의 코드가 **여러 가지 모습**으로 동작한다는 뜻입니다. 🎭  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1KrMYreBVg4XyB5TSqxfhCmLrWGTZxrh6" alt="polymorphism"></p>

다형성이 없었다면 `if`로 "전기차면 충전소, 수소차면 수소 충전소, 아니면 주유소..." 하고 하나씩 물어봐야 했을 거예요. 새로운 차가 나올 때마다 그 `if`를 전부 찾아서 고쳐야 하고요. 다형성을 쓰면 **새로운 클래스만 추가**하면 끝입니다! 09편 보안 한 스푼에서 "애초에 바꿀 필요가 없게 만드는 것이 가장 좋다"고 했던 방법이 바로 이거예요. 😎  

(주의! 다형성은 **참조나 포인터**로 다룰 때만 동작합니다. 값으로 넘기면 09편에서 배운 `객체 슬라이싱` 때문에 잘려나가서, 진짜 `Car`가 되어버리거든요! ✂️)  

### 0x01 - 3. Always Write override

사실 `override`는 안 붙여도 동작합니다. 그런데 왜 꼭 붙이라고 할까요? 아래 코드에서 이상한 점을 찾아보세요!  

```cpp
#include <iostream>

class Car {
public:
	virtual void refuel() const {
		std::cout << "주유소로 갑니다" << '\n';
	}
};

class ElectricCar : public Car {
public:
	void refuel() {                        // 앗! const 를 깜빡했다
		std::cout << "충전소로 갑니다" << '\n';
	}
};

int main() {
	ElectricCar my_car;
	const Car& car = my_car;

	car.refuel();
	return 0;
}
```

```
[실행 결과]
주유소로 갑니다
```

전기차가 주유소로 가버렸습니다! 😱 자식의 `refuel()`에 `const`가 빠져서, 컴파일러는 이것을 **전혀 다른 새 함수**라고 생각한 거예요. 에러도 없이 조용히 틀린 결과가 나옵니다. (최신 g++는 `-Wall`을 붙이면 `[-Woverloaded-virtual=]` **경고**로 알려주기도 합니다.)  

여기에 `override`를 붙여두면 어떻게 될까요?  

`void refuel() override {`  

```
[컴파일 결과]
main.cpp:12:14: error: 'void ElectricCar::refuel()' marked 'override', but does not override
```

"다시 만든다고 했는데, 부모한테 그런 함수가 없는데요?" 하고 **에러로** 확실하게 알려줍니다! 오타를 냈을 때도 마찬가지예요. 그러니 자식이 가상 함수를 다시 만들 때는 **항상 `override`** 를 붙여주세요! 👍  

## 0x02. Behind the Scenes

> 실행 중에 정체를 어떻게 알아내는 걸까? 🔍

### 0x02 - 1. vtable and vptr

자료형은 분명 `Car`인데, 컴퓨터는 진짜 정체가 전기차인 것을 어떻게 알았을까요? 힌트는 **객체의 크기**에 있습니다!  

```cpp
#include <iostream>

class Plain {
public:
	int speed = 0;
	void print() const {
	}
};

class Virtual {
public:
	int speed = 0;
	virtual void print() const {
	}
};

int main() {
	std::cout << "virtual 없음: " << sizeof(Plain) << " 바이트" << '\n';
	std::cout << "virtual 있음: " << sizeof(Virtual) << " 바이트" << '\n';
	return 0;
}
```

```
[실행 결과]
virtual 없음: 4 바이트
virtual 있음: 16 바이트
```

`int` 하나만 들어있는데, `virtual`을 붙였더니 **12바이트**나 커졌습니다! 😮 컴파일러가 객체 안에 **비밀 포인터**를 몰래 넣어뒀기 때문이에요. (64비트 프로그램 기준으로, 포인터 8바이트에 C 언어 시리즈 15편에서 배운 `패딩` 4바이트가 더해진 크기입니다!)  

- `가상 함수 테이블(vtable)` : 클래스마다 하나씩 있는 **전화번호부**. "`refuel()`은 이 주소로 연락하세요!" 📒
- `vptr` : 객체마다 하나씩 들어있는 포인터. **내 전화번호부가 어디 있는지** 가리킵니다. 👉

가상 함수를 부르면 컴퓨터는 이렇게 움직입니다.  

1. 객체 안의 `vptr`을 따라가서
2. 그 클래스의 `vtable`을 찾고
3. 거기 적힌 주소의 함수를 부른다!

<p align="center"><img src="https://lh3.googleusercontent.com/d/1A4jyKqb7gU9XszrXlVDJMrDR2qFlkNLV" alt="vtable"></p>

전기차 객체의 `vptr`은 **태어날 때부터** 전기차의 전화번호부를 가리키고 있으니, `Car`인 척 넘겨도 진짜 정체를 숨길 수 없는 것이죠! 🕵️  

(C++ 표준이 이 방법을 쓰라고 정해둔 것은 아니지만, g++를 비롯한 주요 컴파일러들이 이렇게 만듭니다.)  

### 0x02 - 2. Abstract Class

"탈것은 움직인다"는 건 분명한데, 그냥 "탈것"이 어떻게 움직이는지는 말할 수가 없죠? 자전거인지 보트인지 알아야 하니까요. 이럴 때는 함수의 **내용을 비워두고**, 자식에게 숙제로 넘길 수 있습니다! 📝  

```cpp
#include <iostream>

class Vehicle {
public:
	virtual void move() const = 0;         // 내용은 없다! 자식이 꼭 만들 것!
};

class Bike : public Vehicle {
public:
	void move() const override {
		std::cout << "페달을 밟아요" << '\n';
	}
};

class Boat : public Vehicle {
public:
	void move() const override {
		std::cout << "노를 저어요" << '\n';
	}
};

void go(const Vehicle& v) {
	v.move();
}

int main() {
	Bike my_bike;
	Boat my_boat;

	go(my_bike);
	go(my_boat);
	return 0;
}
```

```
[실행 결과]
페달을 밟아요
노를 저어요
```

`= 0`을 붙인 함수를 `순수 가상 함수(Pure Virtual Function)`라고 하고, 이런 함수가 하나라도 있는 클래스를 `추상 클래스(Abstract Class)`라고 합니다. 추상 클래스로는 객체를 직접 만들 수 없어요!  

```cpp
class Vehicle {
public:
	virtual void move() const = 0;
};

int main() {
	Vehicle v;                 // "탈것"을 만들어주세요!
	return 0;
}
```

```
[컴파일 결과]
main.cpp:7:17: error: cannot declare variable 'v' to be of abstract type 'Vehicle'
```

자식이 숙제(`move()`)를 안 하면 그 자식도 추상 클래스가 되어서 역시 객체를 만들 수 없습니다. **"탈것이라면 `move()`는 꼭 있어야 해!"** 라는 약속을 컴파일러가 지켜주는 셈이에요. 🤝  

## 0x03. Common Traps

> 정리도 진짜 정체에 맞게! 🧹

### 0x03 - 1. Virtual Destructor

07편에서 소멸자는 객체가 사라질 때 자동으로 불린다고 배웠죠? 그런데 **부모 포인터로** 자식을 `delete`하면 이런 일이 생깁니다.  

```cpp
#include <iostream>

class Car {
public:
	~Car() {                               // virtual 이 없다!
		std::cout << "Car 정리" << '\n';
	}
};

class ElectricCar : public Car {
public:
	ElectricCar() : data(new int[100]) {
	}
	~ElectricCar() {
		delete[] data;
		std::cout << "ElectricCar 정리" << '\n';
	}

private:
	int* data;
};

int main() {
	Car* car = new ElectricCar;            // 부모 포인터로 자식을 가리키기

	delete car;
	return 0;
}
```

```
[실행 결과]
Car 정리
```

`ElectricCar`의 소멸자가 **불리지 않았습니다!** 😱 소멸자도 함수라서, `virtual`이 없으면 자료형(`Car*`)만 보고 `Car`의 소멸자를 불러버린 거예요. `data`로 빌린 메모리는 프로그램이 끝날 때까지 반납되지 않고 **새어버려요.** C++ 규칙으로는 아예 `정의되지 않은 동작`이라서, 다른 결과가 나와도 이상하지 않아요.  

고치는 방법은? 부모의 소멸자에도 `virtual`을 붙이면 됩니다!  

`virtual ~Car() {`  

```
[실행 결과]
ElectricCar 정리
Car 정리
```

이제 09편에서 배운 순서대로 **자식 먼저, 부모 나중**에 깔끔하게 정리됩니다. `C++ Core Guidelines`에도 부모 클래스의 소멸자가 `public`이라면 `virtual`로 만들라는 규칙(C.35)이 있어요 [1]. **상속하라고 만든 클래스에는 `virtual` 소멸자!** 꼭 기억하세요. (앞의 예제들은 `delete`를 쓰지 않아서 생략했지만, 실제로는 붙여두는 것이 좋습니다!)  

### 0x03 - 2. dynamic_cast

그래도 가끔은 "이 차가 **진짜** 전기차인지" 확인해야 할 때가 있습니다. 09편의 `static_cast`는 확인을 안 해줘서 위험했죠? 다행히 확인까지 해주는 `dynamic_cast`가 있습니다!  

```cpp
#include <iostream>

class Car {
public:
	virtual ~Car() {
	}
};

class ElectricCar : public Car {
public:
	void charge() const {
		std::cout << "충전합니다" << '\n';
	}
};

void try_charge(const Car* car) {
	const ElectricCar* e = dynamic_cast<const ElectricCar*>(car);

	if (e != nullptr) {
		e->charge();
	} else {
		std::cout << "전기차가 아니에요!" << '\n';
	}
}

int main() {
	Car sonata;
	ElectricCar ioniq;

	try_charge(&ioniq);
	try_charge(&sonata);
	return 0;
}
```

```
[실행 결과]
충전합니다
전기차가 아니에요!
```

전기차가 맞으면 주소를, 아니면 **`nullptr`** 을 돌려줍니다. 그래서 쓰기 전에 `if`로 꼭 확인해야 해요! 부모에게 가상 함수가 하나라도 있어야 쓸 수 있고, 실행 중에 정체를 확인하느라 `static_cast`보다 느립니다. 그러니 **1순위는 가상 함수**, 꼭 필요할 때만 `dynamic_cast`를 쓰는 것이 좋습니다!  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
다형성의 비밀인 `vptr`은 해커들에게도 아주 매력적인 목표입니다. 왜일까요? 🤔 가상 함수를 부르는 순간, 프로그램은 `vptr`이 가리키는 전화번호부를 **그대로 믿고** 거기 적힌 주소로 달려가기 때문이에요! <br><br>
만약 공격자가 메모리 버그를 이용해서 `vptr`이 **가짜 전화번호부**를 가리키게 바꿔치기하면? 프로그램은 `refuel()`을 부른다고 생각하면서 공격자가 고른 코드를 실행하게 됩니다. 😱 <br><br>
09편에서 본 크롬 사건 `CVE-2013-0912`가 바로 이렇게 끝났습니다. 작은 객체를 큰 객체로 착각하게 만든 공격자들은 객체 **바깥의** 메모리를 건드릴 수 있었죠? 그걸로 **바로 옆에 있던 객체의 `vptr`** 을 망가뜨렸고, 결국 크롬이 실행할 코드의 흐름을 빼앗았어요 [2]. <br><br>
그래서 요즘은 가상 함수를 부르기 전에 "이 전화번호부, 진짜 맞아?" 하고 확인하는 `제어 흐름 무결성(CFI, Control Flow Integrity)`이라는 방어 기술을 씁니다. `Clang` 컴파일러가 이 기능을 제공하고 [3], 리눅스용(x86-64) 공식 크롬도 54 버전부터 가상 함수 호출에 적용했습니다 [4]. 🛡️ <br><br>
👉 하지만 CFI는 마지막 안전벨트일 뿐이에요! `vptr`을 바꿔치기하려면 먼저 메모리를 건드릴 틈이 있어야 하니, **Use-After-Free, 배열 넘침, 잘못된 형 변환** 같은 메모리 버그부터 막는 것이 가장 중요합니다! 🔐

</div>

<p align="center"><img src="https://lh3.googleusercontent.com/d/1T304F7iFIsiCIA__J_c-1HZiRYUDN2Rz" alt="vptr_hijack"></p>

## 0x04. Conclusion

이번 포스팅에서는 하나의 코드가 여러 모습으로 동작하는 `다형성(Polymorphism)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- `virtual`을 붙이면 **진짜 정체**에 맞는 함수가 불린다! 🕵️
- 다형성은 **참조나 포인터**로 다룰 때만! 값으로 넘기면 싹둑! ✂️
- 다시 만들 때는 **항상 `override`** 붙이기!
- 비밀은 객체 속의 `vptr`과 클래스마다 있는 `vtable`! 📒
- `= 0`은 자식에게 내주는 **숙제**! 추상 클래스는 객체를 못 만든다!
- 상속하라고 만든 클래스에는 **`virtual` 소멸자**! 🧹
- 정체를 확인할 때는 `dynamic_cast`, 그래도 1순위는 가상 함수!
- 해커는 `vptr`을 노린다! 메모리 버그부터 막기! 🔐

06편부터 시작한 객체 지향의 핵심인 **클래스, 캡슐화, 상속, 다형성**을 드디어 모두 배웠습니다! 여기까지 온 우리 모두에게 정말 큰 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 우리가 만든 객체끼리 `+`나 `==`를 쓸 수 있게 해주는 `연산자 오버로딩(Operator Overloading)`에 대해 알아보도록 하겠습니다! 07편에서 미뤄둔 `operator=`의 정체도 그때 밝혀집니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x05. References

<div class="references">

[1] B. Stroustrup and H. Sutter, Eds., "C.35: A base class destructor should be either public and virtual, or protected and non-virtual," *C++ Core Guidelines*. [Online]. Available: https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#rc-dtor-virtual<br>
[2] B. Lee, C. Song, T. Kim, and W. Lee, "Type Casting Verification: Stopping an Emerging Attack Vector," in *Proc. 24th USENIX Security Symposium*, 2015. [Online]. Available: https://www.usenix.org/conference/usenixsecurity15/technical-sessions/presentation/lee<br>
[3] LLVM Project, "Control Flow Integrity," *Clang Documentation*. [Online]. Available: https://clang.llvm.org/docs/ControlFlowIntegrity.html<br>
[4] The Chromium Projects, "Control Flow Integrity," *Chromium.org*. [Online]. Available: https://www.chromium.org/developers/testing/control-flow-integrity/

</div>
