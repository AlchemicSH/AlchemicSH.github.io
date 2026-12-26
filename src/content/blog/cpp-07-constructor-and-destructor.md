---
title: "[C++] 07. Constructor and Destructor"
description: "객체가 태어날 때 자동으로 불리는 생성자, 사라질 때 자동으로 불리는 소멸자! 초기화 리스트, 사라지는 순서, 반납을 절대 까먹지 않는 RAII, 무심코 복사했다가 두 번 반납하는 함정, 그리고 멤버 하나를 초기화하지 않아서 뚫린 리눅스 Dirty Pipe까지."
date: 2026-12-25
category: Programming
subcategory: C++
tags: [C++, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 객체가 태어날 때와 사라질 때 자동으로 불리는 함수, 생성자(Constructor)와 소멸자(Destructor)에 대해 알아보도록 하겠습니다!

</div>

```cpp
#include <iostream>

class Car {
public:
	Car() {
		std::cout << "부릉! 태어났어요" << '\n';
	}
	~Car() {
		std::cout << "안녕! 사라져요" << '\n';
	}
};

int main() {
	Car my_car;

	std::cout << "신나게 달리는 중..." << '\n';
	return 0;
}
```

```
[실행 결과]
부릉! 태어났어요
신나게 달리는 중...
안녕! 사라져요
```

## 0x01. Constructor
------

> 공장에서 나올 때부터 준비 완료! 🏭🚗

### 0x01 - 1. What is Constructor?

맨 위의 예제를 다시 볼까요? `main()`에서는 `Car my_car;`로 차를 만들고 한 줄을 출력했을 뿐인데, 앞뒤로 두 줄이 더 출력됐습니다. 우리가 부르지도 않은 함수가 **알아서** 불린 거예요! 👻  

객체가 만들어지는 순간 자동으로 불리는 함수를 `생성자(Constructor)`라고 합니다. 자동차 공장으로 치면 "이름표 붙이고, 속도계를 0으로 맞추고, 출고!" 하는 **마지막 준비 과정**이에요.  

이게 왜 필요할까요? C 언어 시리즈 05편에서 배웠듯이, 변수를 만들기만 하고 값을 넣지 않으면 `쓰레기 값`이 남아있을 수 있습니다. 객체의 멤버 변수도 마찬가지예요. 06편의 `Car`를 `Car my_car;`라고만 만들면 `speed`에 무엇이 들어있을지 아무도 모릅니다. 😱 생성자가 있으면 객체를 만들 때마다 준비 과정이 **자동으로** 실행돼요!  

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

	Car(const std::string& n, int s) {     // 생성자!
		name = n;
		speed = s;
		std::cout << name << " 출고!" << '\n';
	}

	void print() const {
		std::cout << name << ": " << speed << "km/h" << '\n';
	}
};

int main() {
	Car my_car("Avante", 60);              // 만드는 순간 생성자가 불려요!

	my_car.print();
	return 0;
}
```

```
[실행 결과]
Avante 출고!
Avante: 60km/h
```

생성자를 만드는 규칙은 딱 두 가지입니다.  

- 이름이 **클래스 이름과 똑같아야** 합니다. (`Car`의 생성자는 `Car()`)
- **반환형을 쓰지 않습니다.** `void`도 쓰면 안 돼요!

그리고 `Car my_car("Avante", 60);`처럼 괄호 안에 값을 적으면, 그 값이 생성자의 매개변수로 전달됩니다.  

### 0x01 - 2. Constructor Overloading

생성자도 함수니까, 04편에서 배운 **오버로딩**이 됩니다! 상황에 따라 여러 가지 방법으로 태어날 수 있는 것이죠.  

```cpp
#include <iostream>
#include <string>

class Car {
public:
	std::string name;
	int speed;

	Car() {                                // 아무것도 안 넘기면
		name = "이름 없음";
		speed = 0;
	}

	Car(const std::string& n, int s) {     // 이름과 속도를 넘기면
		name = n;
		speed = s;
	}

	void print() const {
		std::cout << name << ": " << speed << "km/h" << '\n';
	}
};

int main() {
	Car a;
	Car b("Sonata", 100);

	a.print();
	b.print();
	return 0;
}
```

```
[실행 결과]
이름 없음: 0km/h
Sonata: 100km/h
```

아무것도 넘기지 않아도 되는 생성자를 `기본 생성자(Default Constructor)`라고 합니다. 그런데 여기서 많이들 겪는 함정이 하나 있어요. 기본 생성자를 지우고 이름과 속도를 받는 생성자**만** 남겨두면 어떻게 될까요?  

```cpp
#include <string>

class Car {
public:
	std::string name;
	int speed;

	Car(const std::string& n, int s) {
		name = n;
		speed = s;
	}
};

int main() {
	Car my_car;                // 아무것도 안 넘겼다!
	return 0;
}
```

```
[컴파일 결과]
main.cpp:15:13: error: no matching function for call to 'Car::Car()'
```

"아무것도 안 받는 생성자는 없는데요?"라는 에러입니다. 생성자를 **하나도** 만들지 않으면 컴파일러가 기본 생성자를 대신 만들어주지만, 우리가 **하나라도** 만들면 "직접 하시겠다는 거죠?" 하고 더 이상 만들어주지 않거든요. 😅  

불편해 보이지만 사실은 좋은 점도 있습니다. "이름과 속도 없이는 차를 만들 수 없다!"는 규칙을 **컴파일러가 대신 지켜주는** 셈이니까요! 👍  

### 0x01 - 3. Member Initializer List

지금까지는 생성자의 중괄호 안에서 `speed = s;`처럼 값을 넣었습니다. C++에는 더 좋은 방법이 있어요. 괄호 뒤에 콜론(`:`)을 찍고 적는 `멤버 초기화 리스트(Member Initializer List)`입니다!  

```cpp
#include <iostream>
#include <string>

class Car {
public:
	std::string name;
	int speed;
	const int max_speed;                   // 한 번 정하면 못 바꾸는 값!

	Car(const std::string& n, int s) : name(n), speed(s), max_speed(180) {
	}

	void print() const {
		std::cout << name << ": " << speed << "km/h (최고 " << max_speed << "km/h)" << '\n';
	}
};

int main() {
	Car my_car("Avante", 60);

	my_car.print();
	return 0;
}
```

```
[실행 결과]
Avante: 60km/h (최고 180km/h)
```

`name(n)`은 "`name`을 `n`으로 채워서 만들어줘!"라는 뜻입니다. 중괄호 안에서 넣는 것과 무엇이 다를까요?  

- 중괄호 안에서 넣기 : 일단 상자를 **만든 다음에** 값을 넣기 (`대입`)
- 초기화 리스트 : 상자를 만들 때 **처음부터** 값을 채우기 (`초기화`)

그래서 `max_speed`처럼 한 번 정하면 못 바꾸는 `const` 멤버나, 03편에서 "만들 때 바로 누구의 별명인지 정해야 한다"고 배운 `참조` 멤버는 중괄호 안에서 값을 넣을 수 없습니다. 초기화 리스트처럼 **처음부터 채우는 방법**을 써야 해요. 이런 멤버가 없더라도 보통은 초기화 리스트를 쓰는 것이 좋아요!  

(한 가지 주의! 초기화되는 순서는 리스트에 적은 순서가 아니라 **클래스 안에 선언한 순서**입니다. 헷갈리지 않게 두 순서를 똑같이 맞춰주세요. 다르게 적으면 `-Wall`을 붙였을 때 `[-Wreorder]` 경고로 알려줍니다!)  

## 0x02. Destructor

> 떠날 때는 뒷정리까지 깔끔하게! 🧹

### 0x02 - 1. What is Destructor?

생성자와 반대로, 객체가 **사라지는 순간** 자동으로 불리는 함수가 `소멸자(Destructor)`입니다. 클래스 이름 앞에 물결표(`~`)를 붙여서 `~Car()`라고 적어요. 매개변수를 받을 수 없어서 **딱 하나만** 만들 수 있습니다.  

그럼 객체는 언제 사라질까요? 함수 안에서 만든 객체는 **자기를 감싼 중괄호가 끝날 때** 사라집니다. 직접 확인해볼게요!  

```cpp
#include <iostream>
#include <string>

class Car {
public:
	std::string name;

	Car(const std::string& n) : name(n) {
		std::cout << name << " 태어남" << '\n';
	}
	~Car() {
		std::cout << name << " 사라짐" << '\n';
	}
};

int main() {
	Car a("Avante");
	Car b("Sonata");

	{
		Car c("Morning");                  // 이 중괄호 안에서만 살아요!
	}

	std::cout << "main 끝!" << '\n';
	return 0;
}
```

```
[실행 결과]
Avante 태어남
Sonata 태어남
Morning 태어남
Morning 사라짐
main 끝!
Sonata 사라짐
Avante 사라짐
```

- `Morning`은 안쪽 중괄호가 끝나자마자 사라졌습니다. "main 끝!"보다 먼저죠?
- 나머지는 **태어난 순서의 반대로** 사라졌습니다. `Avante`가 먼저 태어났는데 사라질 때는 `Sonata`가 먼저예요!

<p align="center"><img src="https://lh3.googleusercontent.com/d/1Uzs5v5L1T__e485JxCDwhepSeE8Fh4-h" alt="destruction_order"></p>

C 언어 시리즈 12편에서 지역 변수는 `스택(Stack)`에 **접시를 한 장씩 쌓듯이** 쌓인다고 했었죠? 🍽️ 쌓아둔 접시는 **맨 위에 있는 것부터** 치워야 하니까, 나중에 만든 객체가 먼저 사라지는 것이라고 생각하면 쉽습니다!  

### 0x02 - 2. new and delete Again

05편에서 `malloc()`은 땅만 빌려주지만 `new`는 **쓸 수 있게 준비까지** 해준다고 했었죠? 그 "준비"가 바로 생성자, `delete`가 해주는 "정리"가 바로 소멸자였습니다! 🎉 (클래스는 위와 똑같으니 `main()`만 볼게요!)  

```cpp
int main() {
	Car* rental = new Car("Porter");       // 메모리를 빌리고 + 생성자!

	std::cout << "운전 중..." << '\n';

	delete rental;                         // 소멸자! + 메모리를 반납
	rental = nullptr;
	return 0;
}
```

```
[실행 결과]
Porter 태어남
운전 중...
Porter 사라짐
```

- `new Car("Porter")` = 메모리 빌리기 + **생성자** 부르기
- `delete rental` = **소멸자** 부르기 + 메모리 반납하기

다만 `new`로 만든 객체는 중괄호가 끝나도 **알아서 사라지지 않습니다.** `delete`를 깜빡하면 소멸자도 불리지 않아요. 그럼 이 `delete`까지 자동으로 하게 만들 수는 없을까요? 🤔  

## 0x03. RAII

> 반납은 제가 알아서 할게요! 🤖

### 0x03 - 1. Never Forget to Return

05편에서 봤던 `read_sensor()`, 기억나시나요? 아래쪽에 `delete[]`를 분명히 적어두었는데도, 중간에 `return`으로 나가버리면 **메모리 누수**가 생겼었죠. 이제 그 문제를 해결할 수 있습니다. **빌리는 일은 생성자에게, 반납하는 일은 소멸자에게** 맡기는 거예요!  

```cpp
#include <iostream>

class SensorBuffer {
public:
	int* data;

	SensorBuffer(int count) : data(new int[count]()) {
		std::cout << "메모리를 빌렸어요" << '\n';
	}
	~SensorBuffer() {
		delete[] data;
		std::cout << "메모리를 반납했어요" << '\n';
	}
};

void read_sensor(bool error) {
	SensorBuffer buffer(100);

	if (error) {
		std::cout << "에러! 먼저 나갑니다" << '\n';
		return;                            // delete[] 를 안 적었는데?!
	}

	std::cout << "센서 값을 읽었습니다" << '\n';
}

int main() {
	read_sensor(false);
	std::cout << "-----" << '\n';
	read_sensor(true);
	return 0;
}
```

```
[실행 결과]
메모리를 빌렸어요
센서 값을 읽었습니다
메모리를 반납했어요
-----
메모리를 빌렸어요
에러! 먼저 나갑니다
메모리를 반납했어요
```

`read_sensor()` 안에는 `delete[]`가 **한 번도** 나오지 않는데, 중간에 나가든 끝까지 가든 빠짐없이 반납됐습니다! 함수에서 나가는 순간 `buffer`가 사라지고, 사라질 때는 소멸자가 불리니까요. 😎  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1UlYqS2Aeq1kXetEDXQVji4JrbmHonfHo" alt="raii"></p>

이 방법을 `RAII(Resource Acquisition Is Initialization)`라고 부릅니다. 이름은 무시무시하지만 뜻은 간단해요. **"빌린 것은 객체에게 맡기고, 객체가 사라질 때 같이 반납하자!"** 메모리뿐만 아니라 C 언어 시리즈 17편의 파일처럼 **열었으면 꼭 닫아야 하는 것**에도 똑같이 쓸 수 있습니다.  

`C++ Core Guidelines`에도 "자원은 RAII로 자동 관리하자"는 규칙(R.1)이 있을 만큼 [1] C++에서 정말 중요한 습관이에요. 앞으로 배울 `std::vector`(13편)와 `스마트 포인터`(17편)도 전부 이 원리로 만들어졌습니다!  

### 0x03 - 2. The Copy Trap

그런데 `SensorBuffer`에는 무서운 함정이 하나 숨어 있습니다. 무심코 **복사**하면 어떻게 될까요?  

```cpp
class SensorBuffer {
public:
	int* data;

	SensorBuffer(int count) : data(new int[count]()) {
	}
	~SensorBuffer() {
		delete[] data;
	}
};

int main() {
	SensorBuffer a(100);
	SensorBuffer b = a;        // 복사?!
	return 0;
}
```

에러 없이 컴파일되지만, 실행하면 **프로그램이 갑자기 죽어버릴 수 있습니다!** 😱  

따로 정해주지 않으면 C++은 객체를 복사할 때 멤버 변수의 값을 **그대로** 옮겨 적습니다. 그런데 `data`에 들어있는 값은 메모리의 **주소**죠? 결국 메모리는 하나인데, `a`와 `b`가 **같은 주소**를 들고 있게 됩니다. 그리고 `main()`이 끝날 때 `b`가 반납하고, `a`도 **또** 반납해요. C 언어 시리즈 16편에서 배운 `Double Free`입니다!  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1bdI7ApsbU8FksUgaengJ5H49d4hQPTid" alt="copy_trap"></p>

가장 간단한 해결책은 **아예 복사를 못 하게** 막는 것입니다. `= delete`를 붙이면 "이 기능은 사용 금지!"라는 뜻이 돼요. (메모리를 반납하는 `delete`와는 다른 뜻입니다!)  

```cpp
class SensorBuffer {
public:
	int* data;

	SensorBuffer(int count) : data(new int[count]()) {
	}
	~SensorBuffer() {
		delete[] data;
	}

	SensorBuffer(const SensorBuffer&) = delete;              // 복사해서 만들기 금지!
	SensorBuffer& operator=(const SensorBuffer&) = delete;   // 대입으로 복사하기 금지!
};

int main() {
	SensorBuffer a(100);
	SensorBuffer b = a;        // 이제 컴파일러가 막아줘요!
	return 0;
}
```

```
[컴파일 결과]
main.cpp:17:26: error: use of deleted function 'SensorBuffer::SensorBuffer(const SensorBuffer&)'
```

실행하다가 죽는 버그가 **컴파일 에러**로 바뀌었습니다! 훨씬 안전하죠? 🛡️ `SensorBuffer(const SensorBuffer&)`는 복사해서 만들 때 불리는 `복사 생성자(Copy Constructor)`이고, `operator=`는 11편 `연산자 오버로딩`에서 자세히 배울 거예요. 지금은 **"소멸자에서 무언가를 반납한다면, 복사도 꼭 신경 쓰자!"** 만 기억하면 됩니다.  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
생성자는 객체를 "준비"해주는 함수라고 했죠? 그런데 준비를 **딱 하나** 깜빡해서 큰일이 난 사건이 있습니다. 2022년에 공개된 리눅스 커널 취약점 `Dirty Pipe(CVE-2022-0847)`예요 [2]. <br><br>
리눅스 커널은 C 언어로 만들어서 생성자가 없습니다. 그래서 새 구조체를 준비할 때 멤버를 **하나하나 직접** 채워야 하는데, 데이터를 옮기는 통로인 `파이프(Pipe)`에서 쓰는 `pipe_buffer` 구조체를 준비하면서 `flags`라는 멤버를 **초기화하지 않은** 함수가 두 개 있었습니다 [3]. <br><br>
그 자리에는 예전에 쓰던 값이 그대로 남아있을 수 있겠죠? 공격자가 일부러 "이어서 써도 됨!"이라는 표시를 남겨두면, 커널은 그 표시를 그대로 믿어버립니다. 그 결과 평범한 사용자가 **읽기만 할 수 있는 파일의 내용을 덮어쓰고**, 관리자(root) 권한까지 얻을 수 있었어요 [2]. 😱 <br><br>
고친 방법은? 두 함수에 `buf->flags = 0;`을 **한 줄씩** 추가한 것이 전부였습니다 [4]. <br>
👉 생성자를 만들 때는 **모든 멤버 변수**를 빠짐없이 초기화하세요! `int speed = 0;`처럼 클래스 안에 선언하면서 기본값을 적어두면, 생성자에서 깜빡해도 그 값으로 채워지니 더 안전합니다! 🔐

</div>

## 0x04. Conclusion

이번 포스팅에서는 `생성자(Constructor)`와 `소멸자(Destructor)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- 생성자는 **태어날 때**, 소멸자는 **사라질 때** 자동으로 불린다!
- 생성자는 이름이 클래스와 똑같고, 반환형이 없다! 오버로딩도 된다!
- 멤버 변수는 `초기화 리스트`로 처음부터 채우기!
- 객체는 중괄호가 끝나면 **태어난 순서의 반대로** 사라진다! 🍽️
- `new`는 메모리 + 생성자, `delete`는 소멸자 + 반납!
- 빌리는 건 생성자, 반납은 소멸자! 이것이 **RAII**! 🤖
- 소멸자에서 반납한다면 **복사**를 조심하기!
- 멤버 변수는 **하나도 빠짐없이** 초기화! (Dirty Pipe 잊지 말기 🔐)

이제 우리가 만든 객체는 태어날 때부터 준비되어 있고, 떠날 때는 뒷정리까지 하고 갑니다! 정말 기특한 객체들에게 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 06편부터 "일단 붙여주세요!"라고 했던 `public:`의 비밀, 중요한 데이터를 안전하게 숨기는 `캡슐화(Encapsulation)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x05. References

<div class="references">

[1] B. Stroustrup and H. Sutter, Eds., "R.1: Manage resources automatically using resource handles and RAII," *C++ Core Guidelines*. [Online]. Available: https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#rr-raii<br>
[2] M. Kellermann, "The Dirty Pipe Vulnerability," *CM4all*, Mar. 7, 2022. [Online]. Available: https://dirtypipe.cm4all.com/<br>
[3] Red Hat, "Bug 2060795 (CVE-2022-0847)," *Red Hat Bugzilla*, 2022. [Online]. Available: https://bugzilla.redhat.com/show_bug.cgi?id=2060795<br>
[4] M. Kellermann, "[PATCH] lib/iov_iter: initialize "flags" in new pipe_buffer," *Linux Kernel Mailing List*, Feb. 21, 2022. [Online]. Available: https://lore.kernel.org/lkml/20220221100313.1504449-1-max.kellermann@ionos.com/

</div>
