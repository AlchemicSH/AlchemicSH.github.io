---
title: "[C++] 09. Inheritance"
description: "이미 만든 클래스를 물려받아 새 클래스를 만드는 상속! 자동차를 물려받은 전기차, 부모가 먼저 준비되는 순서, protected의 정체, 물려받은 기능 고쳐 쓰기, is-a와 has-a 구별법, 배터리가 잘려나가는 슬라이싱, 그리고 잘못된 형 변환 하나로 뚫린 크롬 이야기까지."
date: 2026-12-25
category: Programming
subcategory: C++
tags: [C++, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 이미 만들어둔 클래스를 물려받아 새로운 클래스를 만드는 방법, 상속(Inheritance)에 대해 알아보도록 하겠습니다!

</div>

```cpp
#include <iostream>

class Car {
public:
	void drive() const {
		std::cout << "부릉부릉 달려요" << '\n';
	}
};

class ElectricCar : public Car {       // Car 를 물려받았다!
public:
	void charge() const {
		std::cout << "찌릿찌릿 충전해요" << '\n';
	}
};

int main() {
	ElectricCar my_car;

	my_car.drive();                    // 만든 적 없는데 된다?!
	my_car.charge();
	return 0;
}
```

```
[실행 결과]
부릉부릉 달려요
찌릿찌릿 충전해요
```

## 0x01. Inheritance
------

> 물려받을 수 있는 건 물려받자! 🎁

### 0x01 - 1. What is Inheritance?

06편부터 열심히 만들어온 `Car`가 있는데, 이번에는 **전기차**를 만들어야 한다고 해볼게요. ⚡ 전기차도 이름이 있고, 속도가 있고, 가속도 합니다. 다른 점은 **배터리**가 있다는 것 정도예요.  

그럼 `Car`의 코드를 통째로 복사해서 배터리만 추가하면 될까요? 당장은 편하지만, 나중에 `Car`에서 버그를 발견하면 복사한 곳을 **전부 찾아다니며** 고쳐야 합니다. 트럭, 버스, 택시까지 있다면... 😱  

이럴 때 쓰는 것이 `상속(Inheritance)`입니다. **"`Car`가 가진 것은 전부 물려받고, 나는 새로운 것만 추가할게!"** 라는 뜻이에요!  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: G++ (MinGW-w64, MSYS2 UCRT64)
```

```cpp
#include <iostream>
#include <string>

class Car {
public:
	Car(const std::string& n, int s) : name(n), speed(s) {
	}

	void accelerate(int amount) {
		speed += amount;
	}

	void print() const {
		std::cout << name << ": " << speed << "km/h" << '\n';
	}

private:
	std::string name;
	int speed;
};

class ElectricCar : public Car {
public:
	ElectricCar(const std::string& n, int s, int b) : Car(n, s), battery(b) {
	}

	void show_battery() const {
		std::cout << "배터리: " << battery << "%" << '\n';
	}

private:
	int battery;                       // 새로 추가한 것!
};

int main() {
	ElectricCar my_car("Ioniq", 0, 80);

	my_car.accelerate(60);             // Car 에게 물려받은 기능
	my_car.print();                    // Car 에게 물려받은 기능
	my_car.show_battery();             // ElectricCar 만의 기능
	return 0;
}
```

```
[실행 결과]
Ioniq: 60km/h
배터리: 80%
```

`ElectricCar` 안에는 `accelerate()`도 `print()`도 적은 적이 없는데 잘 동작합니다! 비밀은 이 한 줄에 있어요.  

`class ElectricCar : public Car {` 👈 "`ElectricCar`는 `Car`를 물려받는다!"  

- 물려주는 클래스(`Car`) : `부모 클래스(Parent Class)` 또는 `기반 클래스(Base Class)`
- 물려받는 클래스(`ElectricCar`) : `자식 클래스(Child Class)` 또는 `파생 클래스(Derived Class)`

<p align="center"><img src="https://lh3.googleusercontent.com/d/1V9HCusXlyAy3S1a_38-HeIF4cnR3Ky-y" alt="inheritance"></p>

그림처럼 `ElectricCar` 객체 안에는 **`Car`가 통째로** 들어있습니다. 거기에 `battery`가 하나 더 붙은 모양이에요. 이제 `Car`의 버그를 고치면 물려받은 `ElectricCar`도 **저절로** 고쳐집니다! 🎉  

### 0x01 - 2. Parent First

위의 예제에서 생성자를 다시 볼까요?  

`ElectricCar(const std::string& n, int s, int b) : Car(n, s), battery(b) {`  

07편에서 배운 `초기화 리스트`에 멤버 변수가 아니라 **부모의 이름**이 들어있습니다! `name`과 `speed`는 `Car`가 `private`으로 숨겨둔 것이라 `ElectricCar`가 직접 채울 수 없어요. 그래서 "내 안의 `Car` 부분은 `Car`의 생성자가 준비해줘!" 하고 부탁하는 것입니다. 🙏  

그럼 부모와 자식 중에 누가 먼저 준비될까요? 직접 확인해보겠습니다.  

```cpp
#include <iostream>

class Car {
public:
	Car() {
		std::cout << "1. Car 준비" << '\n';
	}
	~Car() {
		std::cout << "4. Car 정리" << '\n';
	}
};

class ElectricCar : public Car {
public:
	ElectricCar() {
		std::cout << "2. ElectricCar 준비" << '\n';
	}
	~ElectricCar() {
		std::cout << "3. ElectricCar 정리" << '\n';
	}
};

int main() {
	ElectricCar my_car;
	return 0;
}
```

```
[실행 결과]
1. Car 준비
2. ElectricCar 준비
3. ElectricCar 정리
4. Car 정리
```

집을 지을 때와 똑같습니다. 🏠 **1층(부모)을 먼저** 짓고 2층(자식)을 올리고, 허물 때는 **2층부터** 허물어야 하죠. 07편에서 배운 "태어난 순서의 반대로 사라진다"가 여기서도 그대로 통하네요!  

(위의 예제처럼 부모의 생성자를 따로 적지 않으면, 부모의 **기본 생성자**가 자동으로 불립니다. 부모에게 기본 생성자가 없다면 초기화 리스트에 꼭 적어줘야 해요!)  

### 0x01 - 3. Don't Forget public

상속할 때 처음에 정말 자주 하는 실수가 하나 있습니다. `Car` 앞의 `public`을 깜빡하는 거예요!  

```cpp
#include <iostream>

class Car {
public:
	void drive() const {
		std::cout << "부릉부릉 달려요" << '\n';
	}
};

class ElectricCar : Car {              // public 을 깜빡했다!
};

int main() {
	ElectricCar my_car;

	my_car.drive();
	return 0;
}
```

```
[컴파일 결과]
main.cpp:16:21: error: 'void Car::drive() const' is inaccessible within this context
```

`class`는 아무 표시도 안 하면 **숨기는** 쪽을 고른다고 06편에서 배웠죠? 상속도 마찬가지라서, `public`을 빼먹으면 물려받은 기능들이 **바깥에서는 안 보이게** 숨겨져 버립니다. 😅 특별한 이유가 없다면 **`: public 부모`** 를 통째로 외워두세요!  

## 0x02. Parent and Child

> 부모님 물건이라고 전부 만질 수 있는 건 아니에요! 🙅

### 0x02 - 1. protected

08편의 표에서 "09편에서 만나요!"라고 미뤄뒀던 `protected`, 드디어 만날 시간입니다! 먼저 자식이 부모의 `private`을 건드리면 어떻게 되는지 볼게요.  

```cpp
class Car {
private:
	int speed = 0;
};

class ElectricCar : public Car {
public:
	void boost() {
		speed += 50;                   // 물려받았으니까 내 거 아니야?
	}
};

int main() {
	ElectricCar my_car;

	my_car.boost();
	return 0;
}
```

```
[컴파일 결과]
main.cpp:9:17: error: 'int Car::speed' is private within this context
```

물려받았는데도 만질 수 없습니다! 부모님이 금고를 물려주셨는데 비밀번호는 안 알려주신 상황이죠. 🔒 `speed`는 `ElectricCar` 안에 **분명히 들어있지만**, `private`이라서 `Car`의 함수로만 만질 수 있어요.  

**자식에게까지는** 열어주고 싶다면 `protected`를 쓰면 됩니다.  

```cpp
#include <iostream>

class Car {
public:
	void print() const {
		std::cout << speed << "km/h" << '\n';
	}

protected:                             // 물려받은 클래스까지는 OK!
	int speed = 0;
};

class ElectricCar : public Car {
public:
	void boost() {
		speed += 50;
	}
};

int main() {
	ElectricCar my_car;

	my_car.boost();
	my_car.print();
	return 0;
}
```

```
[실행 결과]
50km/h
```

이제 세 가지를 한꺼번에 정리해볼까요?  

|접근 지정자|자기 자신|자식 클래스|바깥 (`main()` 등)|
|:---:|:---:|:---:|:---:|
|`public:`|⭕|⭕|⭕|
|`protected:`|⭕|⭕|❌|
|`private:`|⭕|❌|❌|

그런데 `protected`는 조심해서 써야 합니다! 08편에서 `set_speed()`라는 **경비원**을 세워서 이상한 속도를 막았던 것, 기억나시죠? 💂 `speed`가 `protected`면 자식들은 경비원을 거치지 않고 `speed = -500;`을 바로 넣을 수 있습니다. 그래서 `C++ Core Guidelines`에도 "`protected` **데이터는 피하자**"는 규칙(C.133)이 있어요 [1].  

👉 **데이터는 `private`으로** 숨겨두고, 자식에게 꼭 필요한 기능만 **함수로** 열어주는 것이 안전합니다!  

### 0x02 - 2. Redefining a Function

물려받은 기능이 마음에 안 들면 어떻게 할까요? 같은 이름으로 **다시 만들면** 됩니다! 전기차의 `print()`는 배터리까지 보여주도록 바꿔볼게요.  

```cpp
#include <iostream>
#include <string>

class Car {
public:
	Car(const std::string& n) : name(n) {
	}

	void print() const {
		std::cout << "이름: " << name << '\n';
	}

private:
	std::string name;
};

class ElectricCar : public Car {
public:
	ElectricCar(const std::string& n, int b) : Car(n), battery(b) {
	}

	void print() const {               // 같은 이름으로 다시 만들기!
		Car::print();                  // 원래 하던 일은 Car 에게 맡기고
		std::cout << "배터리: " << battery << "%" << '\n';
	}

private:
	int battery;
};

int main() {
	Car dad_car("Sonata");
	ElectricCar my_car("Ioniq", 80);

	dad_car.print();
	std::cout << "-----" << '\n';
	my_car.print();
	return 0;
}
```

```
[실행 결과]
이름: Sonata
-----
이름: Ioniq
배터리: 80%
```

- `my_car.print();`처럼 **자식 객체**에서 부르면, 다시 만든 **자식의 함수**가 불립니다.
- 부모의 원래 기능도 쓰고 싶다면 `Car::print();`처럼 앞에 **부모의 이름**을 붙여주면 돼요. 06편에서 배운 "`Car` **안에 있는**"이라는 뜻의 그 `::`입니다!

만약 `Car::`를 빼먹고 `print();`라고만 쓰면? `ElectricCar`의 `print()`가 **자기 자신을 끝없이** 부르게 됩니다. C 언어 시리즈 12편에서 본 `스택 오버플로우`가 일어나는 거죠! 🤯  

## 0x03. Common Traps

> 상속은 편리하지만, 아무 데나 쓰면 안 돼요! ⚠️

### 0x03 - 1. is-a vs has-a

상속을 배우고 나면 자꾸 상속을 쓰고 싶어집니다. "자동차에는 엔진이 있으니까, `Car`가 `Engine`을 상속받으면 되겠네?" 하고요. 정말 그럴까요? 🤔 이럴 때는 **문장으로 말해보면** 바로 알 수 있습니다!  

- 전기차는 자동차**이다** (is-a) ⭕ 👉 **상속**
- 자동차는 엔진**이다** (is-a) ❌ 말이 이상하죠?
- 자동차는 엔진을 **가지고 있다** (has-a) ⭕ 👉 **멤버 변수**

```cpp
#include <iostream>

class Engine {
public:
	void start() const {
		std::cout << "엔진 시동!" << '\n';
	}
};

class Car {
public:
	void drive() const {
		engine.start();
		std::cout << "출발합니다" << '\n';
	}

private:
	Engine engine;                     // 자동차는 엔진을 "가지고 있다"
};

int main() {
	Car my_car;

	my_car.drive();
	return 0;
}
```

```
[실행 결과]
엔진 시동!
출발합니다
```

이렇게 다른 객체를 멤버 변수로 품는 방법을 `합성(Composition)`이라고 합니다. 헷갈리면 소리 내서 말해보세요. **"~이다"가 자연스러우면 상속, "~를 가지고 있다"가 자연스러우면 합성!** 📢  

### 0x03 - 2. Object Slicing

"전기차는 자동차이다"가 맞으니까, C++에서는 `Car`가 필요한 자리에 `ElectricCar`를 넣을 수 있습니다. 그런데 **어떻게 넘기느냐**에 따라 무서운 일이 생겨요. (클래스는 0x02 - 2와 똑같으니 아래쪽만 볼게요!)  

```cpp
void show_copy(Car car) {              // 값으로 받기
	car.print();
}

void show_ref(const Car& car) {        // 참조로 받기
	car.print();
}

int main() {
	ElectricCar my_car("Ioniq", 80);

	show_copy(my_car);
	std::cout << "-----" << '\n';
	show_ref(my_car);
	return 0;
}
```

```
[실행 결과]
이름: Ioniq
-----
이름: Ioniq
```

어라? 두 번 모두 배터리가 나오지 않았습니다! 그런데 이유는 서로 달라요.  

**첫 번째, 값으로 받은 `show_copy()`** 는 `Car` 크기의 새 객체를 만들고 거기에 **복사**합니다. `Car`에는 배터리 자리가 없으니 `battery`는 **싹둑 잘려나가요!** ✂️ 이것을 `객체 슬라이싱(Object Slicing)`이라고 합니다. `C++ Core Guidelines`에도 "자르지 말자"는 규칙(ES.63)이 있을 정도예요 [1].  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1g9sKPrcfqrcMAFvsP6CgO0Eg7i22BToF" alt="object_slicing"></p>

**두 번째, 참조로 받은 `show_ref()`** 는 복사하지 않으니 배터리가 멀쩡히 남아있습니다. 그런데도 `Car`의 `print()`가 불렸어요! 컴파일러가 `car`의 자료형이 `Car`인 것만 보고, `Car`의 함수를 부르기로 **미리 정해버렸기** 때문입니다.  

"진짜 정체가 전기차면 전기차의 `print()`를 불러줘!"라고 할 수는 없을까요? 그 방법이 바로 다음 편의 주인공, `virtual`입니다! 😎  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
전기차는 자동차이지만, **모든 자동차가 전기차는 아닙니다.** 당연한 말 같죠? 그런데 이걸 착각한 코드 때문에 크롬 브라우저가 뚫린 적이 있어요! 😱 <br><br>
`static_cast`를 쓰면 `Car*`를 `ElectricCar*`로 바꿀 수 있습니다. 이렇게 부모를 자식으로 바꾸는 것을 `다운캐스팅(Downcasting)`이라고 해요. <br>
`ElectricCar* e = static_cast<ElectricCar*>(car);` 👈 "이 차, 전기차 맞아요!" <br><br>
문제는 `static_cast`가 **진짜 전기차인지 확인하지 않는다**는 것입니다. 평범한 자동차였다면? 있지도 않은 `battery`를 찾아서 **객체 바깥의 메모리**를 건드리게 돼요. 이런 약점을 `타입 컨퓨전(Type Confusion)`이라고 하고, `CWE-843`이라는 번호가 붙어 있습니다 [2]. <br><br>
2013년 해킹 대회 `Pwn2Own`에서 크롬을 뚫을 때 쓰인 `CVE-2013-0912`가 바로 이 문제였어요 [3][4]. 크롬이 그림(SVG)을 그리다가, 실제로는 **96바이트**짜리인 `HTMLUnknownElement` 객체를 **160바이트**짜리 `SVGElement`로 착각했습니다 [4]. 객체 밖의 메모리까지 자기 것인 줄 알고 만지게 된 것이죠. <br><br>
👉 부모를 자식으로 바꾸는 `static_cast`는 **100% 확신할 때만** 쓰세요! 애초에 바꿀 필요가 없게 만드는 것이 가장 좋고, 그 방법은 10편에서 배웁니다! 🔐

</div>

<p align="center"><img src="https://lh3.googleusercontent.com/d/17F6kbvWNL8ZkXHeHheYi-eo6jYw0SLUz" alt="type_confusion"></p>

## 0x04. Conclusion

이번 포스팅에서는 이미 만든 클래스를 물려받는 `상속(Inheritance)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- `class 자식 : public 부모`! `public` 잊지 말기!
- 준비는 **부모 먼저**, 정리는 **자식 먼저**! 🏠
- 부모의 `private`은 자식도 못 만진다! `protected`는 **자식까지만** OK!
- 같은 이름으로 다시 만들면, 자식 객체에서는 **자식의 함수**가 불린다! 부모 것은 `부모::함수()`!
- **"~이다"면 상속, "~를 가지고 있다"면 합성!** 📢
- 자식을 부모 자료형의 **값으로** 넘기면 잘려나간다! ✂️ 참조로 넘기기!
- 모든 자동차가 전기차는 아니다! 다운캐스팅 조심하기! (크롬 사건 잊지 말기 🔐)

이제 비슷한 클래스를 처음부터 다시 만들 필요가 없습니다! 든든하게 물려준 `Car`에게 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 똑같이 `print()`라고 불러도 진짜 정체에 맞게 동작하게 만드는 방법, `다형성(Polymorphism)`과 `virtual`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x05. References

<div class="references">

[1] B. Stroustrup and H. Sutter, Eds., "C.133: Avoid protected data" and "ES.63: Don't slice," *C++ Core Guidelines*. [Online]. Available: https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines<br>
[2] MITRE, "CWE-843: Access of Resource Using Incompatible Type ('Type Confusion')," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/843.html<br>
[3] Zero Day Initiative, "(Pwn2Own) Google Chrome Type Confusion Remote Code Execution Vulnerability," *ZDI-13-064*, May 10, 2013. [Online]. Available: https://www.zerodayinitiative.com/advisories/ZDI-13-064/<br>
[4] B. Lee, C. Song, T. Kim, and W. Lee, "Type Casting Verification: Stopping an Emerging Attack Vector," in *Proc. 24th USENIX Security Symposium*, 2015. [Online]. Available: https://www.usenix.org/conference/usenixsecurity15/technical-sessions/presentation/lee

</div>
