---
title: "[C++] 17. Smart Pointer"
description: "delete는 이제 안녕! 자동차 열쇠로 알아보는 스마트 포인터. 열쇠가 딱 하나인 unique_ptr, 나눠 가질 수 있는 shared_ptr, 서로 붙잡고 놓아주지 않는 순환 참조와 weak_ptr, 스마트 포인터도 못 막는 함정, 그리고 크롬이 15,000개가 넘는 포인터를 바꿔서 만든 기적의 포인터 이야기까지."
date: 2026-12-25
category: Programming
subcategory: C++
tags: [C++, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 빌린 메모리를 알아서 반납해주는 똑똑한 포인터, 스마트 포인터(Smart Pointer)에 대해 알아보도록 하겠습니다! 렌터카 반납을 깜빡하던 시절은 오늘로 끝입니다! 🚗🔑

</div>

```cpp
#include <iostream>
#include <memory>
#include <string>

class Car {
public:
	Car(const std::string& name) : name(name) {
		std::cout << name << " 빌림" << '\n';
	}
	~Car() {
		std::cout << name << " 반납" << '\n';
	}

	void drive() const {
		std::cout << name << " 부릉부릉~" << '\n';
	}

private:
	std::string name;
};

int main() {
	std::unique_ptr<Car> car = std::make_unique<Car>("Avante");

	car->drive();
	return 0;
}                                        // delete가 없는데?!
```

```
[실행 결과]
Avante 빌림
Avante 부릉부릉~
Avante 반납
```

## 0x01. std::unique_ptr
------

> 열쇠는 세상에 딱 하나! 🔑

### 0x01 - 1. Goodbye, delete

05편에서 `new`로 빌렸으면 꼭 `delete`로 반납해야 한다고 배웠습니다. 깜빡하면 `메모리 누수`, 두 번 하면 `Double Free`, 반납하고 또 쓰면 `Use-After-Free`... 신경 쓸 것이 너무 많았죠? 😵  

그런데 맨 위의 예제에는 `new`도 `delete`도 없는데 **빌리고 반납까지** 완벽합니다! 비결은 07편에서 배운 `RAII`예요. "빌린 것은 객체에게 맡기고, 객체가 사라질 때 같이 반납하자!" `스마트 포인터`는 바로 그 일을 해주는 **열쇠고리**입니다.  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: G++ (MinGW-w64, MSYS2 UCRT64)
```

- `std::make_unique<Car>("Avante")` : `Car`를 빌리고, 그 열쇠를 `std::unique_ptr`에 담아서 줍니다. 괄호 안에는 생성자에 넣을 값을 적어요.
- `car->drive()` : 쓰는 방법은 원래 포인터와 **똑같습니다!** `->`도 되고, `*car`도 됩니다.
- `car`가 사라지는 순간 자동으로 `delete`! 중간에 `return`을 해도, 16편에서 배운 `예외`가 날아가도 빠짐없이 반납됩니다.

`<memory>`를 가져와야 쓸 수 있고, `make_unique`는 `C++14`부터 있습니다. (여러 칸을 빌리고 싶다면? 그때는 13편의 `std::vector`가 정답입니다!)  

### 0x01 - 2. There Is Only One Key

`unique`는 "하나뿐인"이라는 뜻입니다. 그래서 `unique_ptr`은 **복사할 수 없어요!**  

```cpp
#include <memory>

int main() {
	std::unique_ptr<int> a = std::make_unique<int>(100);
	std::unique_ptr<int> b = a;          // 복사할 수 있을까?
	return 0;
}
```

```
[컴파일 결과]
main.cpp:5:34: error: use of deleted function 'std::unique_ptr<_Tp, _Dp>::unique_ptr(const std::unique_ptr<_Tp, _Dp>&) [with _Tp = int; _Dp = std::default_delete<int>]'
```

에러가 길어서 무섭지만, 앞부분만 보면 됩니다. `use of deleted function`! 07편에서 `SensorBuffer`의 복사를 막을 때 `= delete`를 붙이고 만났던 바로 그 에러예요. 열쇠가 두 개가 되면 둘 다 반납하려다가 `Double Free`가 나니까, **아예 복사를 못 하게** 막아둔 것입니다. 🛡️  

### 0x01 - 3. Handing Over the Key

복사는 안 되지만 **넘겨줄 수는** 있습니다! 이때 쓰는 것이 `std::move`예요.  

```cpp
#include <iostream>
#include <memory>

int main() {
	std::unique_ptr<int> a = std::make_unique<int>(100);
	std::unique_ptr<int> b = std::move(a);     // 열쇠를 넘겨주기

	if (a == nullptr) {
		std::cout << "a는 빈손!" << '\n';
	}
	std::cout << "b가 가진 값: " << *b << '\n';
	return 0;
}
```

```
[실행 결과]
a는 빈손!
b가 가진 값: 100
```

<p align="center"><img src="https://lh3.googleusercontent.com/d/1UUcK47DNZndJoXGy1RDwPOrrRixO0bq0" alt="unique_move"></p>

열쇠가 `a`에서 `b`로 넘어갔고, `a`는 `nullptr`이 되었습니다. 열쇠는 여전히 **하나뿐**이죠! 넘겨준 다음에 `*a`를 쓰면 `nullptr`를 따라가는 셈이니 조심하세요. ⚠️ (`std::move`의 정체는 다음 편에서 더 자세히 알아볼게요!)  

함수에 넘길 때도 똑같이 생각하면 됩니다. **구경만** 시켜줄지, **열쇠까지** 줄지 정하는 거예요.  

```cpp
#include <iostream>
#include <memory>
#include <string>

class Car {
public:
	Car(const std::string& name) : name(name) {
		std::cout << name << " 빌림" << '\n';
	}
	~Car() {
		std::cout << name << " 반납" << '\n';
	}

	void drive() const {
		std::cout << name << " 부릉부릉~" << '\n';
	}

private:
	std::string name;
};

void test_drive(const Car& car) {              // 잠깐 구경만
	car.drive();
}

void return_car(std::unique_ptr<Car> car) {    // 열쇠를 아예 받기
	std::cout << "반납 접수!" << '\n';
}

int main() {
	auto car = std::make_unique<Car>("Avante");

	test_drive(*car);
	return_car(std::move(car));
	std::cout << "집에 가자!" << '\n';
	return 0;
}
```

```
[실행 결과]
Avante 빌림
Avante 부릉부릉~
반납 접수!
Avante 반납
집에 가자!
```

- `test_drive(*car)` : 자동차만 **참조로** 보여줍니다. 열쇠는 그대로 내 주머니에! 대부분은 이걸로 충분해요.
- `return_car(std::move(car))` : 열쇠를 **완전히** 넘깁니다. 받은 함수가 끝날 때 반납까지 끝났죠?

함수의 모양만 봐도 "아, 이 함수는 열쇠를 가져가는구나!" 하고 **누가 반납을 책임지는지** 알 수 있습니다. 이렇게 반납할 책임을 가진 것을 `소유권(Ownership)`이라고 불러요. 📜  

### 0x01 - 4. A Garage Full of Vehicles

10편에서 배운 `다형성`과도 환상의 짝꿍입니다! 여러 종류의 탈것을 차고 하나에 모아볼까요?  

```cpp
#include <iostream>
#include <memory>
#include <vector>

class Vehicle {
public:
	virtual ~Vehicle() = default;
	virtual void honk() const = 0;
};

class Car : public Vehicle {
public:
	void honk() const override {
		std::cout << "빵빵!" << '\n';
	}
};

class Bicycle : public Vehicle {
public:
	void honk() const override {
		std::cout << "따르릉!" << '\n';
	}
};

int main() {
	std::vector<std::unique_ptr<Vehicle>> garage;

	garage.push_back(std::make_unique<Car>());
	garage.push_back(std::make_unique<Bicycle>());

	for (const auto& vehicle : garage) {
		vehicle->honk();
	}
	return 0;
}
```

```
[실행 결과]
빵빵!
따르릉!
```

`vector`에 부모의 **값**을 담으면 09편의 `객체 슬라이싱` 때문에 잘려나갑니다. 그렇다고 평범한 포인터를 담으면 하나하나 `delete`해야 하고요. `unique_ptr`을 담으면 둘 다 해결! `garage`가 사라질 때 안에 있는 탈것들도 전부 반납됩니다. 🎉  

`virtual ~Vehicle()`도 잊지 마세요! 10편에서 배운 것처럼, 부모 포인터로 자식을 반납할 때는 **`virtual` 소멸자**가 꼭 필요합니다. (`= default`는 "내용은 기본으로 만들어줘!"라는 뜻이에요.)  

## 0x02. std::shared_ptr

> 열쇠를 나눠 갖자! 🔑🔑🔑

### 0x02 - 1. Counting the Keys

자동차 한 대를 여러 명이 **같이** 쓰고 싶을 때도 있습니다. 언제 반납해야 할까요? **마지막 사람이 떠날 때**겠죠! `std::shared_ptr`은 열쇠가 몇 개인지 **세고 있다가** 0개가 되는 순간 반납합니다.  

```cpp
#include <iostream>
#include <memory>
#include <string>

class Car {
public:
	Car(const std::string& name) : name(name) {
		std::cout << name << " 빌림" << '\n';
	}
	~Car() {
		std::cout << name << " 반납" << '\n';
	}

	void drive() const {
		std::cout << name << " 부릉부릉~" << '\n';
	}

private:
	std::string name;
};

int main() {
	std::shared_ptr<Car> me = std::make_shared<Car>("Avante");
	std::cout << "열쇠 " << me.use_count() << "개" << '\n';

	{
		std::shared_ptr<Car> friend_key = me;     // 복사해도 OK!
		std::cout << "열쇠 " << me.use_count() << "개" << '\n';
	}                                             // 친구는 여기서 떠남

	std::cout << "열쇠 " << me.use_count() << "개" << '\n';
	return 0;
}
```

```
[실행 결과]
Avante 빌림
열쇠 1개
열쇠 2개
열쇠 1개
Avante 반납
```

복사할 때마다 하나 늘고, 사라질 때마다 하나 줄어듭니다. 이 숫자를 `참조 횟수(Reference Count)`라고 불러요. 🔢  

"그럼 항상 `shared_ptr`을 쓰면 편하지 않나요?" 🤔 편해 보이지만 숫자를 세는 만큼 일이 늘고, 무엇보다 **누가 언제 반납하는지** 알기 어려워집니다. `C++ Core Guidelines`에도 **함께 가질 필요가 없다면 `unique_ptr`을 먼저 쓰라**는 규칙(R.21)이 있어요 [1].  

### 0x02 - 2. We'll Never Let Go

`shared_ptr`에는 유명한 함정이 있습니다. 철수와 영희가 서로를 `shared_ptr`로 붙잡으면 어떻게 될까요?  

```cpp
#include <iostream>
#include <memory>
#include <string>

struct Person {
	std::string name;
	std::shared_ptr<Person> partner;

	Person(const std::string& name) : name(name) {
	}
	~Person() {
		std::cout << name << " 퇴장" << '\n';
	}
};

int main() {
	auto a = std::make_shared<Person>("철수");
	auto b = std::make_shared<Person>("영희");

	a->partner = b;
	b->partner = a;                      // 서로가 서로를 붙잡기

	std::cout << "프로그램 끝!" << '\n';
	return 0;
}
```

```
[실행 결과]
프로그램 끝!
```

"퇴장"이 **한 번도** 출력되지 않았습니다! 😱 소멸자가 안 불렸으니 메모리도 새어버린 거예요. 철수는 "영희가 나를 붙잡고 있으니 못 나가!", 영희도 "철수가 나를 붙잡고 있으니 못 나가!" 이렇게 **영원히** 기다리는 것을 `순환 참조(Circular Reference)`라고 합니다. 💞  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1j_kgdN0exPxfcc8juKsF-eOl3u6eJH2M" alt="shared_cycle"></p>

### 0x02 - 3. std::weak_ptr

이럴 때는 한쪽이 **살짝 놓아주면** 됩니다. `std::weak_ptr`은 열쇠가 아니라 **연락처**예요! 📇 어디 있는지는 알지만, 열쇠 개수에는 들어가지 않습니다.  

`std::shared_ptr<Person> partner;`를 `std::weak_ptr<Person> partner;`로 바꿔볼게요.  

```cpp
#include <iostream>
#include <memory>
#include <string>

struct Person {
	std::string name;
	std::weak_ptr<Person> partner;

	Person(const std::string& name) : name(name) {
	}
	~Person() {
		std::cout << name << " 퇴장" << '\n';
	}
};

int main() {
	auto a = std::make_shared<Person>("철수");
	auto b = std::make_shared<Person>("영희");

	a->partner = b;
	b->partner = a;                      // 이번에는 연락처만 교환

	if (auto partner = a->partner.lock()) {
		std::cout << a->name << "의 짝꿍: " << partner->name << '\n';
	}

	std::cout << "프로그램 끝!" << '\n';
	return 0;
}
```

```
[실행 결과]
철수의 짝꿍: 영희
프로그램 끝!
영희 퇴장
철수 퇴장
```

이제 둘 다 무사히 퇴장했습니다! 👋 연락처만으로는 바로 쓸 수 없고, `lock()`으로 "지금 있어요?" 하고 **먼저 전화를 걸어야** 합니다. 아직 있으면 `shared_ptr`을 주고, 이미 떠났으면 **빈손**을 돌려줘요. 그래서 사라진 것을 실수로 쓰는 일이 없습니다! 📞  

|종류|비유|복사|이럴 때|
|:---|:---|:---|:---|
|`unique_ptr`|하나뿐인 열쇠 🔑|안 됨 (`std::move`로 넘기기)|**기본 선택!**|
|`shared_ptr`|나눠 가진 열쇠 🔑🔑|됨 (개수를 셈)|정말로 같이 가져야 할 때|
|`weak_ptr`|연락처 📇|됨 (개수에 안 들어감)|서로 붙잡는 것을 피할 때|

## 0x03. Not Smart Enough

> 똑똑한 포인터도 못 막는 실수! 🙈

### 0x03 - 1. Two Key Rings, One Car

평범한 포인터 하나를 스마트 포인터 **두 개에 따로따로** 맡기면 어떻게 될까요?  

```cpp
#include <memory>

int main() {
	int* raw = new int(100);

	std::shared_ptr<int> a(raw);
	std::shared_ptr<int> b(raw);         // 같은 것을 따로따로 맡기기
	return 0;
}
```

`a`와 `b`는 서로의 존재를 **모릅니다.** 각자 "열쇠는 나 하나뿐이네!"라고 생각하고 둘 다 반납해요. 결국 또 `Double Free`입니다! 💥 (무슨 일이 일어날지 모르는 코드라 실행 결과는 적지 않았어요.)  

👉 `new`로 빌려서 맡기지 말고 **처음부터 `make_unique`나 `make_shared`** 로 만드세요! 평범한 포인터가 아예 등장하지 않으니 이런 실수를 할 틈이 없습니다. (나눠 가질 때는 `b = a;`처럼 **스마트 포인터끼리** 복사하기!)  

### 0x03 - 2. Peeking Too Long

스마트 포인터에서 평범한 포인터를 꺼내는 `get()`도 조심해야 합니다.  

```cpp
#include <iostream>
#include <memory>

int main() {
	auto score = std::make_unique<int>(100);
	int* peek = score.get();             // 구경용 포인터

	score.reset();                       // 여기서 반납!
	std::cout << *peek << '\n';          // 구경하던 것은 어디로?
	return 0;
}
```

`get()`으로 받은 것은 **구경용**일 뿐이라, 열쇠가 반납되면 아무도 알려주지 않습니다. 이미 반납한 자리를 들여다보고 있으니 `Use-After-Free`예요! 😨  

스마트 포인터를 써도 **평범한 포인터나 참조로 구경하는 코드**는 여전히 많습니다. 그럼 이 문제는 어떻게 막을까요? 크롬이 재미있는 방법을 찾아냈습니다!  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1atk8__3IFKqHd3N3YHJ_gheZIIqIZSK1" alt="miracleptr"></p>

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
C 언어 시리즈 16편에서 크롬의 심각한 보안 버그 중 약 70%가 메모리 안전성 문제였고, 그중 절반이 `Use-After-Free`였다고 했었죠? 구글은 이 문제를 줄이려고 `미라클 포인터(MiraclePtr)`라는 **특별한 스마트 포인터**를 만들었습니다. 이름부터 "기적의 포인터"예요! ✨ <br><br>
원리는 이렇습니다 [2]. <br><br>
1️⃣ 메모리마다 **보고 있는 포인터가 몇 개인지** 몰래 세어둡니다. (`shared_ptr`과 비슷하죠?) <br>
2️⃣ 누가 반납했는데 **아직 보는 포인터가 남아 있으면**, 바로 돌려주지 않고 `격리(Quarantine)`합니다. <br>
3️⃣ 격리한 곳은 **엉뚱한 값으로 덮어버립니다.** 공격자가 그 자리에 원하는 데이터를 채워 넣지 못하게요! <br><br>
구글은 크롬의 코드에서 평범한 포인터 **15,000개 이상**을 이것으로 바꿨습니다 [2]. 결과는 어땠을까요? 2024년에 발표한 자료를 보면, 권한이 높은 프로세스에서 나온 `Use-After-Free` 취약점의 **57%** 를 효과적으로 막아냈다고 합니다. 처음 예상했던 50%보다도 높았어요! 🎯 공짜는 아니어서, 데스크톱에서는 브라우저 프로세스의 메모리 사용량이 5.5~8% 늘었습니다 [3]. <br><br>
반대로 말하면 **43%는 여전히 남아 있다**는 뜻이기도 합니다. 기적의 포인터도 만능은 아닌 거죠. <br><br>
👉 그래서 우리의 원칙은 세 가지! <br>
🔑 빌릴 때는 `make_unique`부터 떠올리기 <br>
👀 구경용 포인터와 참조는 **짧게만** 쓰고, 오래 저장해두지 않기 <br>
🔍 개발할 때 리눅스나 macOS라면 `g++ -fsanitize=address -g main.cpp -o main`으로 검사하기. 위의 `get()` 예제 같은 실수를 `heap-use-after-free`라고 콕 집어 알려줍니다! 🔐

</div>

## 0x04. Conclusion

이번 포스팅에서는 `스마트 포인터`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- 스마트 포인터는 **알아서 반납하는** 열쇠고리! `RAII`의 결정판! 🔑
- 기본은 `unique_ptr`! 복사는 안 되고, `std::move`로 **넘겨주기**!
- 구경만 시켜줄 때는 `*car`를 **참조로** 넘기기!
- 정말로 같이 가져야 할 때만 `shared_ptr`! 마지막 열쇠가 사라질 때 반납된다!
- 서로 붙잡으면 **영원히** 안 놓아준다! 한쪽은 `weak_ptr`로! 📇
- `new`로 빌려서 맡기지 말고, 처음부터 `make_unique` / `make_shared`!
- `get()`으로 꺼낸 포인터는 **구경용**! 오래 들고 있지 않기! (크롬의 57% 잊지 말기 🔐)

C 언어 시리즈의 `malloc()`부터 시작한 메모리 반납과의 긴 싸움, 드디어 끝났습니다! 열쇠를 손에 넣은 우리 모두에게 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅은 드디어 C++ 시리즈의 **마지막 편**입니다! 오늘 살짝 본 `std::move`의 정체와 함께, 요즘 C++를 요즘답게 쓰는 방법인 `모던 C++(Modern C++)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x05. References

<div class="references">

[1] B. Stroustrup and H. Sutter, Eds., "R.21: Prefer unique_ptr over shared_ptr unless you need to share ownership," *C++ Core Guidelines*. [Online]. Available: https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines<br>
[2] A. Taylor, B. Nowierski, and K. Hara, "Use-after-freedom: MiraclePtr," *Google Security Blog*, Sep. 13, 2022. [Online]. Available: https://security.googleblog.com/2022/09/use-after-freedom-miracleptr.html<br>
[3] K. Hattori, S. Glazunov, and B. Nowierski, "MiraclePtr: protecting users from use-after-free vulnerabilities on more platforms," *Google Security Blog*, Jan. 11, 2024. [Online]. Available: https://security.googleblog.com/2024/01/miracleptr-protecting-users-from-use.html

</div>
