---
title: "[C++] 08. Encapsulation"
description: "드디어 밝혀지는 public:의 비밀! 자동차 속도가 -500km/h가 되는 사고, public과 private, 검사하고 넣는 setter와 보여주기만 하는 getter, 숨겨둔 변수가 새어 나가는 함정, 그리고 private이라고 써도 누구나 볼 수 있는 스마트 계약 이야기까지."
date: 2026-12-25
category: Programming
subcategory: C++
tags: [C++, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 중요한 데이터는 안에 숨기고, 꼭 필요한 기능만 밖에 내놓는 방법, 캡슐화(Encapsulation)에 대해 알아보도록 하겠습니다!

</div>

```cpp
#include <iostream>

class Car {
public:
	void set_speed(int s) {
		if (s < 0 || s > 180) {
			std::cout << s << "km/h? 그런 속도는 없어요!" << '\n';
			return;
		}
		speed = s;
	}
	int get_speed() const {
		return speed;
	}

private:
	int speed = 0;             // 바깥에서는 못 만져요!
};

int main() {
	Car my_car;

	my_car.set_speed(60);
	my_car.set_speed(-500);
	std::cout << "현재 속도: " << my_car.get_speed() << "km/h" << '\n';
	return 0;
}
```

```
[실행 결과]
-500km/h? 그런 속도는 없어요!
현재 속도: 60km/h
```

## 0x01. Access Specifier
------

> 엔진은 보닛 속에, 페달은 발밑에! 🚗

### 0x01 - 1. What If Everything is Public?

06편부터 클래스를 만들 때마다 "일단 붙여주세요!"라고 했던 `public:`, 드디어 그 비밀을 풀 시간입니다! 🎉  

먼저 지금까지처럼 모든 것을 `public:`으로 열어두면 무슨 일이 생기는지 볼게요.  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: G++ (MinGW-w64, MSYS2 UCRT64)
```

```cpp
#include <iostream>
#include <string>

class Car {
public:
	std::string name;
	int speed;

	Car(const std::string& n, int s) : name(n), speed(s) {
	}

	void print() const {
		std::cout << name << ": " << speed << "km/h" << '\n';
	}
};

int main() {
	Car my_car("Avante", 60);

	my_car.speed = -500;                   // 아무나 아무 값이나!
	my_car.print();
	return 0;
}
```

```
[실행 결과]
Avante: -500km/h
```

시속 **-500km**로 달리는 아반떼가 탄생했습니다. 😱 07편에서 배운 생성자로 태어날 때 준비를 아무리 잘해줘도, 그 뒤에 **아무나 아무 값이나** 넣을 수 있으면 소용이 없는 거예요.  

더 큰 문제는 **범인을 찾기 어렵다**는 것입니다. 코드가 10,000줄이고 그중 100군데에서 `speed`를 바꾸고 있다면, 이상한 값을 넣은 곳을 찾으려고 100군데를 전부 뒤져야 하니까요. 🔍  

### 0x01 - 2. public and private

진짜 자동차를 떠올려볼까요? 운전할 때 우리는 **페달, 핸들, 계기판**만 씁니다. 엔진은 **보닛 속에** 숨겨져 있고요. 달리는 중에 엔진을 손으로 직접 만질 수 있다면 정말 위험하겠죠? 🔥  

클래스도 똑같이 만들 수 있습니다. 밖에 내놓을 것과 안에 숨길 것을 나눠주는 표시가 바로 `접근 지정자(Access Specifier)`예요!  

|접근 지정자|누가 쓸 수 있나?|자동차로 치면?|
|:---:|:---:|:---:|
|`public:`|**누구나**|페달, 핸들, 계기판|
|`private:`|**그 클래스 안에서만**|보닛 속 엔진|
|`protected:`|그 클래스와 **물려받은 클래스**|09편에서 만나요!|

<p align="center"><img src="https://lh3.googleusercontent.com/d/163NArXBINm060Ph1b9WaGbDY5R8K89vp" alt="public_and_private"></p>

그럼 `name`과 `speed`를 보닛 속에 넣어보겠습니다.  

```cpp
#include <iostream>
#include <string>

class Car {
public:                                    // 여기부터는 누구나!
	Car(const std::string& n, int s) : name(n), speed(s) {
	}

	void print() const {
		std::cout << name << ": " << speed << "km/h" << '\n';
	}

private:                                   // 여기부터는 Car 안에서만!
	std::string name;
	int speed;
};

int main() {
	Car my_car("Avante", 60);

	my_car.print();                        // OK! 공개된 함수니까
	my_car.speed = -500;                   // 에러! 숨겨진 변수니까
	return 0;
}
```

```
[컴파일 결과]
main.cpp:22:16: error: 'int Car::speed' is private within this context
```

06편에서 봤던 바로 그 에러입니다! 그때는 `public:`을 **깜빡해서** 만난 실수였지만, 이번에는 우리가 **일부러** 막은 거예요. `speed`를 함부로 바꾸는 코드는 이제 컴파일조차 되지 않습니다. 🛡️  

반면 `print()`는 `Car` 안에 있는 함수니까 숨겨진 `name`과 `speed`를 마음껏 쓸 수 있습니다. 그리고 접근 지정자는 **다음 접근 지정자가 나올 때까지** 쭉 적용돼요. 순서는 상관없지만, 쓰는 사람이 궁금해하는 `public:`을 위에 적는 경우가 많습니다.  

### 0x01 - 3. Private for the Class

여기서 많이들 헷갈리는 것이 하나 있어요. `private`은 "**나만** 볼 수 있다"가 아니라 "**같은 클래스끼리는** 볼 수 있다"입니다!  

```cpp
#include <iostream>
#include <string>

class Car {
public:
	Car(const std::string& n, int s) : name(n), speed(s) {
	}

	bool is_faster_than(const Car& other) const {
		return speed > other.speed;        // 남의 차 speed 도 보인다?!
	}

private:
	std::string name;
	int speed;
};

int main() {
	Car my_car("Avante", 60);
	Car dad_car("Sonata", 100);

	if (dad_car.is_faster_than(my_car)) {
		std::cout << "아빠 차가 더 빨라요!" << '\n';
	}
	return 0;
}
```

```
[실행 결과]
아빠 차가 더 빨라요!
```

`dad_car`의 함수 안에서 **다른 객체**인 `my_car`의 `speed`를 들여다봤는데도 에러가 나지 않습니다. 둘 다 같은 `Car` 클래스니까요. 자동차 정비사가 아반떼 보닛도, 쏘나타 보닛도 열 수 있는 것과 비슷합니다. 🔧  

(예외도 있습니다! 클래스가 `friend`라고 직접 허락해준 함수나 클래스는 `private`도 볼 수 있어요. 지금은 "그런 게 있구나!" 정도만 알아두면 됩니다.)  

## 0x02. Encapsulation

> 들어오는 문은 하나! 그 앞에는 경비원! 💂

### 0x02 - 1. Getter and Setter

`speed`를 숨기고 나니 새로운 고민이 생깁니다. 속도를 바꾸거나 확인하고 싶을 때는 어떻게 하죠? 🤔 이럴 때 **공개된 함수**를 통해서만 만질 수 있게 해주면 됩니다!  

- `setter` : 값을 **검사한 다음에** 넣어주는 함수 (경비원 💂)
- `getter` : 값을 **보여주기만** 하는 함수 (계기판 📟)

```cpp
#include <iostream>
#include <string>

class Car {
public:
	Car(const std::string& n, int s) : name(n) {
		set_speed(s);                      // 태어날 때도 똑같이 검사!
	}

	void set_speed(int s) {                // setter: 검사하고 넣기
		if (s < 0 || s > 180) {
			std::cout << s << "km/h? 그런 속도는 없어요!" << '\n';
			return;
		}
		speed = s;
	}

	int get_speed() const {                // getter: 값을 보여주기만
		return speed;
	}

private:
	std::string name;
	int speed = 0;
};

int main() {
	Car my_car("Avante", 60);

	my_car.set_speed(-500);
	std::cout << "현재 속도: " << my_car.get_speed() << "km/h" << '\n';

	my_car.set_speed(100);
	std::cout << "현재 속도: " << my_car.get_speed() << "km/h" << '\n';
	return 0;
}
```

```
[실행 결과]
-500km/h? 그런 속도는 없어요!
현재 속도: 60km/h
현재 속도: 100km/h
```

- `set_speed()` : 0부터 180까지만 통과! 이상한 값이 오면 돌려보내고 `speed`는 **그대로** 둡니다.
- `get_speed()` : 값을 보여주기만 하니까, 06편에서 배운 대로 괄호 뒤에 `const`를 붙였습니다.
- 생성자에서도 `set_speed(s);`를 불러서 **태어날 때부터** 똑같이 검사합니다. 만약 검사에 걸리더라도 `int speed = 0;`으로 적어둔 기본값 덕분에 `speed`는 0으로 안전하게 남아요!

<p align="center"><img src="https://lh3.googleusercontent.com/d/1Xeda0d2c4_ql1oLvJjaKJeqdwmxHYzY0" alt="setter_guard"></p>

이렇게 데이터와 함수를 한 덩어리로 묶고, 안쪽은 숨긴 채 **정해진 문으로만** 드나들게 하는 것을 `캡슐화(Encapsulation)`라고 합니다. 가루약을 캡슐 안에 담아두는 것처럼요! 💊 `speed`가 이상하다면 이제 100군데를 뒤질 필요 없이 `Car` **클래스 안쪽만** 살펴보면 됩니다.  

### 0x02 - 2. Change Inside, Keep Outside

캡슐화의 좋은 점은 하나 더 있습니다. 안쪽을 바꿔도 **바깥쪽 코드는 그대로** 둘 수 있다는 거예요! 예를 들어 "지금까지의 최고 속도도 기록해주세요!"라는 요청이 들어왔다고 해볼까요?  

```cpp
#include <iostream>

class Car {
public:
	void set_speed(int s) {
		if (s < 0 || s > 180) {
			return;
		}
		speed = s;
		if (speed > best) {                // 여기만 추가!
			best = speed;
		}
	}
	int get_speed() const {
		return speed;
	}
	int get_best() const {
		return best;
	}

private:
	int speed = 0;
	int best = 0;                          // 최고 기록
};

int main() {
	Car my_car;

	my_car.set_speed(60);
	my_car.set_speed(120);
	my_car.set_speed(80);
	std::cout << "현재 " << my_car.get_speed() << "km/h, 최고 기록 " << my_car.get_best() << "km/h" << '\n';
	return 0;
}
```

```
[실행 결과]
현재 80km/h, 최고 기록 120km/h
```

속도를 바꾸는 길이 `set_speed()` **하나뿐**이라서, 기록할 변수를 만들고 그 안에 딱 몇 줄만 추가하면 끝입니다! 원래 `set_speed()`를 부르던 코드는 **한 글자도** 고칠 필요가 없어요. 만약 `speed`가 `public`이었다면? `speed`를 바꾸는 100군데마다 전부 기록하는 코드를 넣어야 했겠죠. 🤯  

C 언어 시리즈 12편에서 함수를 `자판기`에 비유하면서, 안에서 무슨 일이 일어나는지 몰라도 쓸 수 있다고 했었죠? 클래스도 마찬가지입니다. 🥤  

### 0x02 - 3. Do We Always Need Getters and Setters?

그렇다고 모든 멤버 변수에 getter와 setter를 **기계적으로** 붙일 필요는 없습니다!  

```cpp
class Point {
public:
	int get_x() const { return x; }
	void set_x(int value) { x = value; }   // 검사도 없이 그냥 넣기?
	int get_y() const { return y; }
	void set_y(int value) { y = value; }

private:
	int x = 0;
	int y = 0;
};
```

아무 검사도 하지 않는 경비원이라면 없는 것과 같겠죠? 😅 `C++ Core Guidelines`도 이런 의미 없는 getter와 setter는 **피하라**고 합니다(C.131). 대신 이렇게 기준을 잡아주고 있어요(C.2) [1].  

- **지켜야 할 규칙이 있다면** (예: 속도는 0~180) 👉 `class`로 만들고 숨기기
- **아무 값이나 들어가도 괜찮다면** (예: 좌표 `x`, `y`) 👉 그냥 `struct`로 만들고 공개하기

06편에서 `struct`는 "단순히 데이터만 묶을 때", `class`는 "데이터와 동작을 함께 묶을 때" 쓴다고 했던 것과도 잘 통하는 기준이죠!  

## 0x03. Common Traps

> 문은 잠갔는데, 열쇠를 밖에 두고 왔다?! 🔑

### 0x03 - 1. The Leaky Getter

`private`으로 잘 숨겨두고도 실수로 문을 활짝 열어주는 경우가 있습니다. 아래 코드에서 이상한 점을 찾아보세요!  

```cpp
#include <iostream>

class Car {
public:
	int& get_speed() {                     // & 가 붙었다!
		return speed;
	}

private:
	int speed = 60;
};

int main() {
	Car my_car;

	my_car.get_speed() = -500;             // 함수 호출에 대입을?!
	std::cout << "현재 속도: " << my_car.get_speed() << "km/h" << '\n';
	return 0;
}
```

```
[실행 결과]
현재 속도: -500km/h
```

getter의 반환형이 `int`가 아니라 `int&`입니다! 03편에서 배웠듯이 참조는 **별명**이죠. 그러니까 이 함수는 속도를 "보여준" 것이 아니라, 숨겨둔 `speed`의 **별명을 통째로 밖에 넘겨준** 셈이에요. 별명에 값을 넣으면 진짜 `speed`가 바뀝니다. 경비원이 지키는 정문 옆에 뒷문을 활짝 열어둔 것이죠. 🚪  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1fKJbGnvAMY9hw0dFtRZLkEn4r-uRRIa7" alt="leaky_getter"></p>

03편의 보안 한 스푼에서도 `int& get_speed()`가 문제였던 것, 기억나시나요? 그때는 **사라진** 지역 변수의 별명을 돌려줘서 문제였고, 이번에는 **살아있지만 숨겨둔** 변수의 별명을 돌려줘서 문제입니다. 이런 실수에도 `CWE-495`라는 번호가 붙어 있을 정도예요 [2]. 해결 방법은 간단합니다!  

- 작은 값은 그냥 **값으로** 돌려주기 : `int get_speed() const`
- 큰 데이터는 **`const` 참조로** 돌려주기 : `const std::string& get_name() const`

### 0x03 - 2. Is private a Safe?

마지막으로 정말 중요한 질문! 비밀번호를 `private`에 넣어두면 안전할까요?  

```cpp
#include <iostream>

class DoorLock {
public:
	DoorLock(int p) : pin(p) {
	}

private:
	int pin;                               // private 이니까 안전하겠지?
};

int main() {
	DoorLock my_lock(4885);
	int* p = (int*)&my_lock;               // 객체의 주소를 int* 로 바꿔서

	std::cout << "비밀번호: " << *p << '\n';
	return 0;
}
```

```
[실행 결과]
비밀번호: 4885
```

`private`인데 그대로 읽혔습니다! 😱 `my_lock.pin`이라고 쓰면 컴파일러가 막아주지만, 메모리 속의 `pin`은 **평범한 숫자**일 뿐이거든요. `DoorLock`의 멤버 변수는 `pin` 하나뿐이라 객체가 시작하는 주소에 `pin`이 있고, 그 주소를 C 언어 시리즈 07편에서 배운 `강제 형 변환`을 써서 `int*`로 바꿔 읽으면 값이 그대로 보입니다.  

`private`은 튼튼한 **금고**가 아니라, 컴파일할 때 확인하는 **"관계자 외 출입금지" 표지판**에 가깝습니다. 🚧 동료의(그리고 미래의 나의!) **실수**를 막아주는 도구이지, **해커**를 막아주는 도구가 아니에요!  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
"`private`이니까 아무도 못 보겠지?"라는 착각은 실제 보안 문제로 이어지기도 합니다. 대표적인 곳이 블록체인 위에서 돌아가는 프로그램인 `스마트 계약(Smart Contract)`이에요. <br><br>
스마트 계약을 만들 때 쓰는 언어 `솔리디티(Solidity)`에도 `private`이 있습니다. 하지만 공식 문서는 이렇게 못을 박아요. **스마트 계약에서 사용하는 모든 것은 공개되어 있다. `private`이라고 표시한 변수까지도!** [3] 😨 블록체인의 데이터는 누구나 들여다볼 수 있기 때문입니다. <br><br>
스마트 계약의 약점을 정리한 목록에는 `SWC-136`이라는 번호로 **홀짝 게임** 예제가 실려 있습니다 [4]. 두 사람이 숫자를 하나씩 내고, 더한 값이 짝수면 첫 번째 사람이, 홀수면 두 번째 사람이 돈을 모두 가져가는 게임이에요. 낸 숫자는 `private` 변수에 저장되고요. <br><br>
그런데 두 번째 사람이 첫 번째 사람의 숫자를 **미리 훔쳐볼 수 있다면?** 더해서 홀수가 되는 숫자만 골라 내면 되니, 이길 수밖에 없습니다! 🎲 <br><br>
👉 `private`은 **실수를 막는 도구**이지, **비밀을 지키는 도구**가 아닙니다! 비밀번호나 열쇠 같은 진짜 비밀은 코드에 직접 적지 말고, 꼭 저장해야 한다면 제대로 **암호화**하거나 안전한 곳에 따로 보관하세요! 🔐

</div>

## 0x04. Conclusion

이번 포스팅에서는 중요한 것은 숨기고 필요한 것만 내놓는 `캡슐화(Encapsulation)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- `public:`은 **누구나**, `private:`은 **그 클래스 안에서만**!
- `private`이어도 **같은 클래스끼리는** 볼 수 있다!
- `setter`는 **검사하고** 넣기, `getter`는 **보여주기만** 하기! 💂
- 캡슐화를 하면 안쪽을 바꿔도 **바깥쪽 코드는 그대로**!
- 지킬 규칙이 없다면 getter/setter 대신 그냥 `struct`!
- 숨겨둔 변수의 **참조를 그대로 돌려주지 않기**! 🚪
- `private`은 금고가 아니라 **출입금지 표지판**! (홀짝 게임 잊지 말기 🔐)

이제 우리의 아반떼는 시속 -500km로 달릴 일이 없습니다! 보닛을 꼭 닫아준 우리 모두에게 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 이미 만든 클래스를 물려받아 새로운 클래스를 만드는 방법, `상속(Inheritance)`에 대해 알아보도록 하겠습니다! 표에서 살짝 미뤄둔 `protected`의 정체도 그때 밝혀집니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x05. References

<div class="references">

[1] B. Stroustrup and H. Sutter, Eds., "C: Classes and class hierarchies," *C++ Core Guidelines*. [Online]. Available: https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#s-class<br>
[2] MITRE, "CWE-495: Private Data Structure Returned From A Public Method," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/495.html<br>
[3] Solidity Team, "Security Considerations," *Solidity Documentation*. [Online]. Available: https://docs.soliditylang.org/en/latest/security-considerations.html<br>
[4] SWC Registry, "SWC-136: Unencrypted Private Data On-Chain," *Smart Contract Weakness Classification*. [Online]. Available: https://swcregistry.io/docs/SWC-136

</div>
