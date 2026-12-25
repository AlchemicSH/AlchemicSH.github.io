---
title: "[C++] 18. Modern C++"
description: "C++ 시리즈의 마지막 편! 짐을 복사하지 않고 통째로 넘기는 이동(Move)과 std::move의 놀라운 정체, noexcept 약속 하나로 달라지는 이사, 구조적 바인딩과 enum class, optional, constexpr까지 요즘 C++를 요즘답게 쓰는 방법. 그리고 01편에서 시작된 '메모리 안전' 논쟁, 지금은 어떻게 됐을까요?"
date: 2026-12-26
category: Programming
subcategory: C++
tags: [C++, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
드디어 C++ 시리즈의 마지막 포스팅입니다! 🏁 본 포스팅에서는 요즘 C++를 요즘답게 쓰는 방법, 모던 C++(Modern C++)에 대해 알아보도록 하겠습니다!

</div>

```cpp
#include <iostream>
#include <string>
#include <vector>

struct Car {
	std::string name;
	int speed;
};

int main() {
	const std::vector<Car> cars = {{"Avante", 60}, {"Ioniq", 100}};

	for (const auto& [name, speed] : cars) {
		std::cout << name << ": " << speed << "km/h" << '\n';
	}
	return 0;
}
```

```
[실행 결과]
Avante: 60km/h
Ioniq: 100km/h
```

## 0x01. Moving, Not Copying
------

> 짐을 새로 사지 말고, 그냥 들고 가자! 📦

### 0x01 - 1. The Cost of a Copy

01편에서 `C++11` 이후의 C++을 `모던 C++`이라고 부른다고 했었죠? 사실 우리는 `auto`, 범위 기반 `for`문, 람다, 스마트 포인터까지 이미 많이 써봤습니다. 이제 남은 가장 큰 조각, `이동(Move)`을 맞춰볼 차례예요! 🧩  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: G++ (MinGW-w64, MSYS2 UCRT64)
```

```cpp
#include <iostream>
#include <utility>
#include <vector>

int main() {
	std::vector<int> a(1000000, 7);          // 짐이 100만 개!

	std::vector<int> b = a;                  // 복사
	std::cout << "복사 후: " << a.size() << ", " << b.size() << '\n';

	std::vector<int> c = std::move(a);       // 이동
	std::cout << "이동 후: " << a.size() << ", " << c.size() << '\n';
	return 0;
}
```

```
[실행 결과]
복사 후: 1000000, 1000000
이동 후: 0, 1000000
```

- `b = a` : **복사**입니다. 메모리를 새로 빌려서 100만 개를 하나하나 똑같이 채워요. 11편에서 배운 `깊은 복사`, 즉 똑같은 집을 한 채 더 짓는 것입니다. 🏠🏠
- `c = std::move(a)` : **이동**입니다. 이미 있는 집의 **열쇠만** 넘겨줘요. 100만 개는 제자리에 그대로 있고, 주인만 `c`로 바뀝니다. 🔑

<p align="center"><img src="https://lh3.googleusercontent.com/d/1oDBqxJdpZL3fcc-lwGSevPP2GzYkOkXm" alt="copy_vs_move"></p>

그래서 이동은 짐이 100만 개든 1억 개든 **거의 똑같이 빠릅니다!** 🚀 대신 `a`는 빈손이 돼요. 앞으로 `a`를 쓸 일이 없을 때 딱 맞는 방법이죠.  

### 0x01 - 2. std::move Doesn't Move

그럼 `std::move`는 어떻게 짐을 옮기는 걸까요? 정답은... **아무것도 옮기지 않습니다!** 🤯  

```cpp
#include <iostream>
#include <string>
#include <utility>

void look(const std::string& s) {
	std::cout << s << ": 구경만 할게요!" << '\n';
}

void look(std::string&& s) {
	std::cout << s << ": 가져가도 되는 거네요?" << '\n';
}

int main() {
	std::string name = "C0D3_S";

	look(name);
	look(std::move(name));
	std::cout << "아직 있나요? " << name << '\n';
	return 0;
}
```

```
[실행 결과]
C0D3_S: 구경만 할게요!
C0D3_S: 가져가도 되는 거네요?
아직 있나요? C0D3_S
```

`std::move(name)`을 했는데도 `name`이 멀쩡히 남아 있습니다! `std::move`가 하는 일은 단 하나, **"이거 가져가도 돼요!"라는 스티커를 붙이는 것**뿐이에요. 🏷️  

그 스티커를 알아보는 것이 `&&`입니다. `std::string&&`는 `오른값 참조(Rvalue Reference)`라고 부르는데, "가져가도 되는 것만 받을게요!"라는 뜻입니다. (곧 사라질 임시 객체도 여기에 해당해요.) 04편에서 배운 `함수 오버로딩` 덕분에, 스티커가 붙어 있으면 `&&` 쪽 함수가 불립니다.  

위의 `look()`은 스티커를 보고도 **실제로 가져가지는 않았기** 때문에 `name`이 그대로 남은 거예요. 진짜로 짐을 옮기는 일은 스티커를 본 **상대방**이 합니다!  

### 0x01 - 3. The Move Constructor

그 상대방이 바로 `이동 생성자(Move Constructor)`입니다. 07편의 `SensorBuffer`에 직접 만들어볼게요!  

```cpp
#include <iostream>
#include <utility>

class SensorBuffer {
public:
	SensorBuffer(int c) : count(c), data(new int[c]()) {
	}
	~SensorBuffer() {
		delete[] data;
	}

	// 복사는 금지
	SensorBuffer(const SensorBuffer&) = delete;
	SensorBuffer& operator=(const SensorBuffer&) = delete;

	// 이동 생성자
	SensorBuffer(SensorBuffer&& other) noexcept
		: count(other.count), data(other.data) {   // 1. 넘겨받고
		other.count = 0;
		other.data = nullptr;      // 2. 원래 주인은 빈손으로!
	}

	int size() const {
		return count;
	}

private:
	int count;
	int* data;
};

int main() {
	SensorBuffer a(3);
	SensorBuffer b = std::move(a);

	std::cout << "a: " << a.size() << "칸, b: " << b.size() << "칸" << '\n';
	return 0;
}
```

```
[실행 결과]
a: 0칸, b: 3칸
```

- `SensorBuffer(SensorBuffer&& other)` : 스티커가 붙은 `SensorBuffer`를 받는 생성자입니다.
- 새로 빌리지 않고 `other`의 주소를 **그대로 넘겨받습니다.**
- `other.data = nullptr` : 가장 중요한 줄이에요! ⚠️ 이걸 빼먹으면 둘이 같은 메모리를 가리키다가 `Double Free`가 납니다. `nullptr`은 `delete[]`를 해도 아무 일이 없어서 안전해요.

17편의 `unique_ptr`이 복사는 안 되는데 넘겨줄 수는 있었던 비밀이 바로 이것입니다. **복사는 막고, 이동만 열어둔** 것이죠! 🔓  

그리고 11편의 `3의 법칙`에 **이동 생성자**와 **이동 대입 연산자**까지 더하면 `5의 법칙(Rule of Five)`이 됩니다. 다섯 개나 언제 다 만드냐고요? 가장 좋은 방법은 **하나도 안 만드는 것**이에요! `std::vector`, `std::string`, `std::unique_ptr`을 멤버로 쓰면 다섯 개가 알아서 준비됩니다. (`unique_ptr`이 있으면 복사는 알아서 막아줘요!) 이것을 `0의 법칙(Rule of Zero)`이라고 부르고, `C++ Core Guidelines`도 "만들지 않아도 된다면 만들지 마라"라고 권합니다 (C.20) [1]. 😎  

### 0x01 - 4. A Promise That Pays Off

이동 생성자에 `noexcept`가 붙어 있었죠? 16편에서 "예외를 절대 던지지 않겠다"는 비장한 약속이라고 배웠습니다. 이 약속을 하면 **상**을 받아요! 🎁  

```cpp
#include <iostream>
#include <vector>

class Promised {
public:
	Promised() {}
	Promised(const Promised&) { std::cout << "복사 "; }
	// 약속함!
	Promised(Promised&&) noexcept { std::cout << "이동 "; }
};

class NotPromised {
public:
	NotPromised() {}
	NotPromised(const NotPromised&) { std::cout << "복사 "; }
	// 약속 안 함
	NotPromised(NotPromised&&) { std::cout << "이동 "; }
};

int main() {
	std::vector<Promised> a(3);
	std::vector<NotPromised> b(3);

	a.reserve(100);                  // 더 큰 집으로 이사!
	std::cout << '\n';
	b.reserve(100);
	std::cout << '\n';
	return 0;
}
```

```
[실행 결과]
이동 이동 이동 
복사 복사 복사 
```

13편에서 `vector`는 자리가 부족하면 더 큰 집으로 **이사**한다고 했었죠? 이사하는 도중에 예외가 터지면 짐이 반은 옛날 집에, 반은 새집에 흩어져 버립니다. 😱 그래서 `vector`는 "절대 사고 안 나요!"라는 **약속이 있을 때만** 이동하고, 약속이 없으면 원본을 남겨두는 안전한 **복사**를 고릅니다.  

`noexcept` 한 단어에 이사 속도가 달라지는 거예요! `C++ Core Guidelines`에도 이동은 `noexcept`로 만들라는 규칙이 있습니다 (C.66) [1].  

### 0x01 - 5. When the Sticker Fails

스티커를 붙였는데 이동이 **안 되는** 경우도 있습니다. 에러도 안 나서 더 무서워요!  

```cpp
#include <iostream>
#include <utility>
#include <vector>

int main() {
	const std::vector<int> a = {1, 2, 3};
	std::vector<int> b = std::move(a);       // 이동했겠지?

	std::cout << a.size() << ", " << b.size() << '\n';
	return 0;
}
```

```
[실행 결과]
3, 3
```

이동했다면 `a`는 0이어야 하는데 3 그대로입니다. `const`는 "절대 바꾸지 않겠다"는 약속이라 **빈손으로 만들 수 없거든요!** 그래서 조용히 복사가 됩니다. 🤫  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1mvCFR2Kg7XL5UzXTkdT6Dg7LrTqTcHNH" alt="move_sticker"></p>

`std::move`를 쓸 때는 이 세 가지만 기억하세요!  

- 넘겨준 다음에는 **쓰지 않기!** 새 값을 넣어준 다음에는 다시 써도 됩니다.
- 나중에 이동할 변수에는 `const`를 붙이지 않기!
- `return std::move(result);`는 쓰지 않기! `return result;`라고만 써도 컴파일러가 알아서 복사를 없애거나 이동해주는데, 오히려 방해가 됩니다 (F.48) [1].

## 0x02. The Modern Toolbox

> 요즘 C++의 편리한 도구들! 🧰

여기부터 나오는 도구들은 대부분 `C++17`에서 들어왔습니다. `GCC 11`부터는 따로 옵션을 붙이지 않아도 바로 쓸 수 있어요!  

### 0x02 - 1. Structured Bindings

맨 위 예제의 `[name, speed]`가 궁금하셨죠? `구조적 바인딩(Structured Binding)`이라고 하는데, 묶여 있는 데이터를 **한 번에 풀어서** 이름을 붙여줍니다! 🎁  

```cpp
#include <iostream>
#include <map>
#include <string>

int main() {
	std::map<std::string, int> menu = {{"김밥", 4000}, {"라면", 5000}};

	for (const auto& [name, price] : menu) {
		std::cout << name << ": " << price << "원" << '\n';
	}

	if (auto it = menu.find("떡볶이"); it != menu.end()) {
		std::cout << it->second << "원" << '\n';
	} else {
		std::cout << "떡볶이는 없어요!" << '\n';
	}
	return 0;
}
```

```
[실행 결과]
김밥: 4000원
라면: 5000원
떡볶이는 없어요!
```

14편에서는 `item.first`, `item.second`라고 썼었죠? 이제 `name`, `price`라고 부르니 훨씬 읽기 좋습니다! 😍  

`if (auto it = ...; 조건)`도 `C++17`의 선물이에요. `it`을 `if`문 **안에서만** 살게 해줍니다. 다 쓴 변수가 밖에 남아 있지 않으니, 실수로 다시 쓸 일도 없겠죠?  

### 0x02 - 2. enum class

C 언어 시리즈 18편에서 기어 단수를 `enum`으로 만들었습니다. 그런데 `enum`은 슬쩍 **숫자로 변신**해버려서, `gear == 3` 같은 코드도 그냥 통과돼요. `enum class`는 다릅니다!  

```cpp
enum class Gear { P, R, N, D };

int main() {
	Gear gear = Gear::D;

	if (gear == 3) {                 // 3이 무슨 기어더라?
		return 1;
	}
	return 0;
}
```

```
[컴파일 결과]
main.cpp:6:18: error: no match for 'operator==' (operand types are 'Gear' and 'int')
```

"기어와 숫자는 비교할 수 없어요!" 하고 막아줍니다. 🛡️ 반드시 `Gear::D`처럼 이름표를 붙여서 써야 하니, 다른 `enum`에 똑같은 `D`가 있어도 부딪히지 않아요.  

### 0x02 - 3. std::optional

"찾았는데 없어요!"는 어떻게 알려줄까요? 16편에서 `-1`을 돌려주면 받은 쪽이 깜빡하고 그냥 써버릴 수 있다고 했습니다. 그렇다고 없을 때마다 비상벨(예외)을 울리기도 부담스럽죠. 이럴 때 `std::optional`을 씁니다!  

```cpp
#include <iostream>
#include <optional>
#include <string>

std::optional<int> find_speed(const std::string& name) {
	if (name == "Avante") {
		return 60;
	}
	return std::nullopt;             // 없어요!
}

int main() {
	if (auto speed = find_speed("Avante")) {
		std::cout << "Avante: " << *speed << "km/h" << '\n';
	}
	std::cout << "Tico: " << find_speed("Tico").value_or(0) << "km/h" << '\n';
	return 0;
}
```

```
[실행 결과]
Avante: 60km/h
Tico: 0km/h
```

`std::optional<int>`는 **비어 있을 수도 있는 상자**입니다. 📦 자료형에 "없을 수도 있어요!"라고 적혀 있으니 확인을 잊기 어렵습니다.  

- `if (auto speed = ...)` : 상자에 뭔가 들어 있을 때만 들어갑니다.
- `value_or(0)` : 비어 있으면 `0`을 대신 줍니다.
- ⚠️ 비어 있는데 `*speed`로 꺼내면 `정의되지 않은 동작`! 꼭 **먼저 확인**하세요.

### 0x02 - 4. constexpr

`#define`으로 만든 상수는 자료형도 없이 글자만 바꿔 넣는 방식이었습니다. 요즘은 `constexpr`을 써요!  

```cpp
#include <array>
#include <iostream>

constexpr int square(int x) {
	return x * x;
}

int main() {
	constexpr int size = square(4);          // 컴파일할 때 이미 16!
	static_assert(size == 16);               // 컴파일할 때 검사!

	std::array<int, size> buffer{};
	std::cout << buffer.size() << "칸" << '\n';
	return 0;
}
```

```
[실행 결과]
16칸
```

`constexpr`은 "이 값은 **컴파일할 때** 미리 계산해줘!"라는 뜻입니다. 함수에도 붙일 수 있어서, `square(4)`는 프로그램을 실행하기도 전에 이미 `16`이 되어 있어요. 그래서 `std::array`의 칸 수로도 쓸 수 있습니다. (`std::array`는 크기가 정해진 배열을 `vector`처럼 편하게 쓰게 해주는 그릇이에요.)  

`static_assert`는 **컴파일할 때** 확인하는 검사관입니다. 조건이 틀리면 아예 프로그램이 만들어지지 않아요! 👮  

### 0x02 - 5. Old Habits, New Habits

지금까지 배운 것을 "예전 습관"과 "요즘 습관"으로 정리해볼까요?  

|예전 습관|요즘 습관|배운 곳|
|:---:|:---:|:---:|
|`char name[20]`|`std::string`|01편|
|`NULL`|`nullptr`|05편|
|크기가 고정된 배열|`std::vector`|13편|
|직접 짠 정렬과 검색|`std::sort`, `std::find`|15편|
|`new` / `delete`|`std::make_unique`|17편|
|`item.first`|`[name, price]`|18편|
|`enum`|`enum class`|18편|
|없으면 `-1`|`std::optional`|18편|
|`#define SIZE 16`|`constexpr int size = 16;`|18편|

## 0x03. Who Was Right?

> 01편에서 시작된 논쟁, 그 뒷이야기! 🥊

01편의 보안 한 스푼을 기억하시나요? NSA는 "가능하면 메모리 안전 언어를 써라"라고 했고, C++을 만든 스트롭스트룹은 "모던 C++을 제대로 쓰면 안전해질 수 있다"라고 반박했습니다. 그 뒤로 어떻게 됐을까요?  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
🔵 **C++은 더 안전해지고 있습니다.** 2026년 3월, 새 표준 `C++26`의 기술 작업이 마무리됐어요 [2]. C 언어 시리즈 05편에서 배운 "초기화하지 않은 변수"를 기억하시죠? 이제 초기화하지 않은 **지역 변수**를 읽어도 `정의되지 않은 동작`이 아닙니다. 코드를 고치지 않고 `C++26`으로 **다시 컴파일만** 하면 돼요 [2]! 13편에서 본 구글의 안전장치도 함께 들어갔습니다 [2]. <br><br>
하지만 여전히 **잘못된 코드**인 것은 마찬가지입니다. 0이 들어 있다는 보장도 없고, `new`로 빌린 메모리에는 적용되지도 않아요 [3]. 그러니 `int score = 0;` 습관은 계속 지켜주세요! <br><br>
🟠 **메모리 안전 언어의 효과도 확인됐습니다.** 구글은 안드로이드에 새로 쓰는 코드를 `Rust`로 옮겨왔는데, 2025년에 전체 취약점 중 메모리 안전성 문제의 비율이 **처음으로 20% 아래**로 내려갔습니다 [4]. 안드로이드의 C/C++ 코드에서는 100만 줄마다 메모리 취약점이 약 1,000개 나왔는데, Rust 코드에서는 약 **0.2개**로 추정된다고 해요 [4]. <br><br>
그럼 C++은 이제 끝일까요? 그렇지 않습니다! 이미 전 세계에서 돌아가고 있는 수많은 C++ 코드는 **누군가 읽고, 고치고, 지켜야** 합니다. 그리고 왜 위험한지 아는 사람만이 제대로 지킬 수 있어요. <br><br>
👉 그래서 이 시리즈의 마지막 원칙은 세 가지! <br>
🧰 직접 관리하지 말고 `vector`, `string`, `unique_ptr`에게 맡기기 <br>
🚨 `-Wall -Wextra`로 컴파일하고, 경고를 무시하지 않기 <br>
🌱 새로 시작하는 프로젝트라면, 메모리 안전 언어도 함께 고민해보기! 🔐

</div>

## 0x04. Conclusion

이번 포스팅에서는 `모던 C++`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- **복사**는 똑같은 집을 한 채 더 짓기, **이동**은 열쇠만 넘기기! 🔑
- `std::move`는 아무것도 옮기지 않는다! "가져가도 돼요" **스티커**일 뿐! 🏷️
- 이동 생성자는 넘겨받고, 원래 주인을 **빈손으로** 만들기! 그리고 `noexcept`!
- `const`에는 스티커가 안 통한다! 조용히 복사된다! 🤫
- 가장 좋은 것은 하나도 안 만드는 `0의 법칙`!
- `[name, price]`, `enum class`, `std::optional`, `constexpr`로 요즘답게!
- 언어도, 도구도, 습관도 **함께** 안전해져야 한다! (C++26과 Rust 이야기 잊지 말기 🔐)

## 0x05. Series Finale

> C++ 시리즈, 완주! 🏁

01편에서 `std::cout << "hello world!"`를 처음 만났던 우리가, 어느새 클래스를 설계하고, 메모리를 알아서 반납하게 만들고, 짐을 복사하지 않고 넘겨주는 데까지 왔습니다. 지금까지 걸어온 길을 한번 돌아볼까요? 🗺️  

<p align="center"><img src="https://lh3.googleusercontent.com/d/11JDLllGHATENncAjwKp6VdFzblGN-1F4" alt="cpp_roadmap"></p>

|편|주제|보안 한 스푼|
|:---:|:---:|:---:|
|[01](/blog/cpp-01-introduction/)|C++ 소개|NSA와 메모리 안전|
|[02](/blog/cpp-02-io-and-namespace/)|입출력과 네임스페이스|`cin`의 버퍼 오버플로우|
|[03](/blog/cpp-03-reference/)|참조|댕글링 참조|
|[04](/blog/cpp-04-function-overloading/)|함수 오버로딩|안전하지 않은 기본값|
|[05](/blog/cpp-05-new-and-delete/)|new와 delete|Stagefright|
|[06](/blog/cpp-06-class-and-object/)|클래스와 객체|사라진 NULL 검사|
|[07](/blog/cpp-07-constructor-and-destructor/)|생성자와 소멸자|Dirty Pipe|
|[08](/blog/cpp-08-encapsulation/)|캡슐화|스마트 계약의 private|
|[09](/blog/cpp-09-inheritance/)|상속|크롬 타입 혼동|
|[10](/blog/cpp-10-polymorphism/)|다형성|vptr 바꿔치기|
|[11](/blog/cpp-11-operator-overloading/)|연산자 오버로딩|타이밍 공격|
|[12](/blog/cpp-12-template/)|템플릿|sizeof와 비밀번호|
|[13](/blog/cpp-13-vector/)|vector|구글의 안전장치|
|[14](/blog/cpp-14-containers/)|여러 가지 컨테이너|해시 충돌 공격|
|[15](/blog/cpp-15-algorithm-and-lambda/)|알고리즘과 람다|잘못된 정렬 규칙|
|[16](/blog/cpp-16-exception-handling/)|예외 처리|아리안 5호|
|[17](/blog/cpp-17-smart-pointer/)|스마트 포인터|MiraclePtr|
|[18](/blog/cpp-18-modern-cpp/)|모던 C++|C++26과 Rust|

C 언어 시리즈 19편과 C++ 시리즈 18편, 모두 합쳐 **37편**입니다! 😭 C 언어 시리즈를 마치면서 "C 언어는 작은 실수를 대신 막아주지 않는다"고 했었죠. C++ 시리즈에서 배운 것은 **그 실수를 막아주는 도구들**이었습니다. 소멸자가 반납을 챙겨주고, `private`이 문을 잠그고, 스마트 포인터가 열쇠를 지켜줬어요. 도구를 믿되, 그 도구가 **어디까지** 지켜주는지 아는 것. 그것이 이 시리즈에서 가장 전하고 싶었던 이야기입니다. 🔐  

여기까지 함께 달려와주신 여러분, 정말 진심으로 대단합니다! 이제 이 튼튼한 기초 위에서 또 재밌는 이야기들로 찾아오겠습니다! 마지막으로 다 함께 박수!!! (짝짝짝!!!) 👏👏👏  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

그동안 C++ 시리즈를 읽어주셔서 정말 감사합니다! 다음에 또 다른 이야기로 만나요! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x06. References

<div class="references">

[1] B. Stroustrup and H. Sutter, Eds., "C.20, C.66, and F.48," *C++ Core Guidelines*. [Online]. Available: https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines<br>
[2] H. Sutter, "C++26 is done! — Trip report: March 2026 ISO C++ standards meeting," *Sutter's Mill*, Mar. 29, 2026. [Online]. Available: https://herbsutter.com/2026/03/29/c26-is-done-trip-report-march-2026-iso-c-standards-meeting-london-croydon-uk/<br>
[3] T. Köppe, "Erroneous behaviour for uninitialized reads," *ISO/IEC JTC1 SC22 WG21*, P2795R5, Mar. 22, 2024. [Online]. Available: https://open-std.org/JTC1/SC22/WG21/docs/papers/2024/p2795r5.html<br>
[4] J. Vander Stoep, "Rust in Android: move fast and fix things," *Google Security Blog*, Nov. 13, 2025. [Online]. Available: https://blog.google/security/rust-in-android-move-fast-fix-things/

</div>
