---
title: "[C++] 11. Operator Overloading"
description: "우리가 만든 객체끼리 +, ==, <<를 쓰는 연산자 오버로딩! home + move의 정체, cout에 객체를 바로 출력하기, 07편에서 미뤄둔 operator=과 깊은 복사, 반납 순서의 함정, 그리고 ==이 너무 빨리 끝나서 비밀 값이 새어 나간 타이밍 공격 이야기까지."
date: 2026-12-25
category: Programming
subcategory: C++
tags: [C++, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 우리가 만든 객체끼리도 `+`나 `==` 같은 연산자를 쓸 수 있게 해주는 연산자 오버로딩(Operator Overloading)에 대해 알아보도록 하겠습니다!

</div>

```cpp
#include <iostream>

struct Point {
	int x;
	int y;
};

Point operator+(const Point& a, const Point& b) {
	return {a.x + b.x, a.y + b.y};
}

int main() {
	Point home = {3, 4};
	Point move = {10, 20};
	Point now = home + move;       // 객체끼리 더하기?!

	std::cout << now.x << ", " << now.y << '\n';
	return 0;
}
```

```
[실행 결과]
13, 24
```

## 0x01. Operator Overloading
------

> 더하기의 뜻은 우리가 정한다! ➕

### 0x01 - 1. Operators are Functions

`3 + 4`는 당연히 되는데, 우리가 만든 구조체끼리도 더할 수 있을까요? 일단 그냥 해보겠습니다!  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: G++ (MinGW-w64, MSYS2 UCRT64)
```

```cpp
struct Point {
	int x;
	int y;
};

int main() {
	Point home = {3, 4};
	Point move = {10, 20};
	Point now = home + move;       // 그냥 더해보기

	return now.x;
}
```

```
[컴파일 결과]
main.cpp:9:26: error: no match for 'operator+' (operand types are 'Point' and 'Point')
```

"`Point`와 `Point`를 더하는 `operator+`를 못 찾겠어요!"라는 에러입니다. 컴퓨터 입장에서는 당연해요. `x`끼리 더하라는 건지, 전부 다 더하라는 건지 알 수가 없으니까요. 🤷  

그런데 에러 메시지 속에 힌트가 숨어 있습니다. 바로 `operator+`! C++에서 우리가 만든 자료형에 쓰는 연산자는 사실 **이름이 조금 특이한 함수**예요. 그러니까 맨 위의 예제처럼 그 함수를 만들어주기만 하면 됩니다!  

`home + move` 👉 `operator+(home, move)`  

04편에서 이름이 같은 함수를 여러 개 만드는 `오버로딩`을 배웠었죠? 연산자에도 똑같이 새로운 버전을 추가하는 것이라서, 이것을 `연산자 오버로딩(Operator Overloading)`이라고 부릅니다. 🎉  

클래스라면 **멤버 함수**로 만들 수도 있어요. 이번에는 `==`도 같이 만들어볼게요!  

```cpp
#include <iostream>

class Money {
public:
	Money(int w) : won(w) {
	}

	Money operator+(const Money& other) const {     // 더하기
		return Money(won + other.won);
	}

	bool operator==(const Money& other) const {     // 같은지 비교하기
		return won == other.won;
	}

	void print() const {
		std::cout << won << "원" << '\n';
	}

private:
	int won;
};

int main() {
	Money coffee(4500);
	Money cake(6500);
	Money total = coffee + cake;       // coffee.operator+(cake) 와 같아요!

	total.print();
	if (total == Money(11000)) {
		std::cout << "딱 맞아요!" << '\n';
	}
	return 0;
}
```

```
[실행 결과]
11000원
딱 맞아요!
```

멤버 함수로 만들면 **왼쪽에 있는 객체가 주인**이 됩니다. 그래서 매개변수는 오른쪽 것 하나만 받으면 돼요.  

`coffee + cake` 👉 `coffee.operator+(cake)`  

그리고 `other.won`은 `private`인데도 에러가 나지 않았죠? 08편에서 배운 대로 **같은 클래스끼리는** `private`도 볼 수 있기 때문입니다! 👍  

(참고로 `C++20`부터는 모든 멤버를 하나씩 비교하는 `==`를 `= default`라고만 적어서 컴파일러에게 맡길 수도 있습니다.)  

### 0x01 - 2. What You Can and Can't Do

연산자의 뜻을 정할 수 있다고 해서 **무엇이든** 되는 것은 아닙니다! 규칙이 몇 가지 있어요.  

- **없는 연산자를 새로 만들 수는 없습니다.** `**` 같은 거듭제곱 연산자는 안 돼요!
- **`int`끼리의 `+`는 못 바꿉니다.** 우리가 만든 자료형이 적어도 하나는 들어가야 해요. `3 + 4`가 5가 되면 큰일이니까요! 😅
- **계산 순서(우선순위)는 그대로입니다.** `*`는 여전히 `+`보다 먼저 계산돼요.
- 점(`.`), `::`, `?:` 같은 몇몇 연산자는 아예 오버로딩할 수 없습니다.

### 0x01 - 3. Printing with cout

04편에서 `cout`의 `<<`가 `int`용, `double`용 등으로 전부 따로 만들어져 있다고 했었죠? 그리고 직접 만드는 방법은 11편에서 알려드리겠다고 약속했습니다. 드디어 우리도 **`Money`용 `<<`** 를 만들어볼 시간이에요!  

```cpp
#include <iostream>

class Money {
public:
	Money(int w) : won(w) {
	}

	friend std::ostream& operator<<(std::ostream& os, const Money& m);

private:
	int won;
};

std::ostream& operator<<(std::ostream& os, const Money& m) {
	os << m.won << "원";
	return os;                 // 받은 것을 그대로 돌려주기!
}

int main() {
	Money coffee(4500);
	Money cake(6500);

	std::cout << "커피 " << coffee << ", 케이크 " << cake << '\n';
	return 0;
}
```

```
[실행 결과]
커피 4500원, 케이크 6500원
```

`print()` 없이도 `cout`에 객체를 바로 흘려보낼 수 있게 됐습니다! 하나씩 볼까요?  

- `std::ostream` : `std::cout`의 자료형이라고 생각하면 됩니다. 출력하면서 상태가 바뀌기 때문에 `const` 없이 **참조로** 받아요.
- `friend` : `<<`의 왼쪽 주인은 `cout`이라서, `Money`의 멤버 함수로는 만들 수 없습니다. 그래서 바깥에 만들되, `private`인 `won`을 볼 수 있도록 **허락**해준 거예요. 08편에서 "그런 게 있구나!" 하고 넘어갔던 바로 그 `friend`입니다! 🤝
- `return os;` : 받은 `cout`을 **그대로 돌려줍니다.** 그래야 뒤에 또 `<<`를 이어 붙일 수 있어요!

`std::cout << coffee << cake` 👉 `(std::cout << coffee) << cake`  

괄호 부분이 끝나면 다시 `cout`이 되니까, 02편에서 말한 것처럼 **기차처럼 줄줄이** 이어지는 것이죠! 🚂  

## 0x02. Assignment Operator

> 07편에서 미뤄둔 숙제, 지금 끝내자! 📝

### 0x02 - 1. Birth or Change?

07편에서 `SensorBuffer`의 복사를 막을 때 두 줄을 적었습니다. 하나는 `복사 생성자`, 하나는 `operator=`였죠. 둘 다 "복사"인데 왜 따로 있을까요? 직접 확인해볼게요!  

```cpp
#include <iostream>

class Car {
public:
	Car() {
	}
	Car(const Car&) {
		std::cout << "복사 생성자" << '\n';
	}
	Car& operator=(const Car&) {
		std::cout << "대입 연산자" << '\n';
		return *this;
	}
};

int main() {
	Car a;
	Car b = a;                 // b 가 지금 태어나는 중!
	Car c;

	c = b;                     // c 는 이미 태어나 있었다!
	return 0;
}
```

```
[실행 결과]
복사 생성자
대입 연산자
```

똑같이 `=` 기호를 썼는데 다른 함수가 불렸습니다! 기준은 간단해요.  

- `Car b = a;` : `b`가 **지금 태어나는 중** 👉 `복사 생성자`
- `c = b;` : `c`는 **이미 태어나 있음** 👉 `대입 연산자(operator=)`

이 차이가 왜 중요할까요? 이미 태어난 객체는 **이미 빌려둔 메모리**가 있을 수 있기 때문입니다. 새 값을 받으면서 옛날 것까지 **잊지 않고 정리**해야 하는 거죠! 🧹  

### 0x02 - 2. Deep Copy

07편에서는 복사했다가 `Double Free`가 나는 바람에 복사를 아예 금지했었습니다. 이번에는 **제대로 복사되도록** 만들어볼게요!  

```cpp
#include <iostream>

class SensorBuffer {
public:
	SensorBuffer(int c) : count(c), data(new int[c]()) {
	}
	~SensorBuffer() {
		delete[] data;
	}

	SensorBuffer(const SensorBuffer& other) : count(other.count), data(new int[other.count]) {
		for (int i = 0; i < count; i++) {
			data[i] = other.data[i];
		}
	}

	SensorBuffer& operator=(const SensorBuffer& other) {
		int* new_data = new int[other.count];      // 1. 새 메모리부터 빌리고

		for (int i = 0; i < other.count; i++) {    // 2. 내용을 복사한 다음
			new_data[i] = other.data[i];
		}
		delete[] data;                             // 3. 내 옛날 메모리를 반납하고
		data = new_data;                           // 4. 새 메모리로 갈아타기!
		count = other.count;
		return *this;
	}

	void set(int i, int value) {
		data[i] = value;
	}
	int get(int i) const {
		return data[i];
	}

private:
	int count;
	int* data;
};

int main() {
	SensorBuffer a(3);
	a.set(0, 100);

	SensorBuffer b = a;        // 복사 생성자
	SensorBuffer c(5);
	c = a;                     // 대입 연산자

	b.set(0, 999);             // b 만 바꿔보기
	std::cout << a.get(0) << ' ' << b.get(0) << ' ' << c.get(0) << '\n';
	return 0;
}
```

```
[실행 결과]
100 999 100
```

`b`만 999로 바꿨는데 `a`와 `c`는 100 그대로입니다! 07편처럼 **주소만** 복사하는 것을 `얕은 복사(Shallow Copy)`, 지금처럼 메모리를 새로 빌려서 **내용까지** 복사하는 것을 `깊은 복사(Deep Copy)`라고 해요.  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1YIL6t51ton_WZethA3aFdLEiCU0DzgEe" alt="deep_copy"></p>

집 열쇠를 복사해주는 것(얕은 복사)과, 똑같은 집을 **한 채 더 지어주는 것**(깊은 복사)의 차이입니다! 🏠🏠 이제 각자 자기 메모리를 반납하니 `Double Free`도 일어나지 않아요.  

그리고 `return *this;`는 "나 자신을 돌려줄게!"라는 뜻입니다. 06편에서 배운 `this`가 여기서 또 나오네요! 덕분에 `a = b = c;`처럼 이어서 쓸 수 있습니다.  

### 0x02 - 3. The Order Matters

위의 `operator=`에서 정말 중요한 것은 **순서**입니다. "어차피 버릴 거니까 옛날 메모리부터 반납하면 되지 않나?" 하고 `delete[] data;`를 맨 위로 올리면 어떻게 될까요?  

평소에는 잘 동작하는 것처럼 보입니다. 그런데 누군가 `a = a;`처럼 **자기 자신을 대입하면** 큰일이 나요! 😱 `other`가 바로 나 자신이니까, 복사해야 할 원본을 **내 손으로 먼저 반납**해버린 셈이거든요. C 언어 시리즈 16편에서 배운 `Use-After-Free`입니다!  

"누가 `a = a;`라고 써요?"라고 생각할 수 있지만, `buffers[i] = buffers[j];`에서 `i`와 `j`가 같아지는 일은 충분히 일어날 수 있습니다. 그래서 위의 코드처럼 **새로 빌리고 👉 복사하고 👉 반납하고 👉 갈아타는** 순서로 만들면 안전해요! `C++ Core Guidelines`에도 자기 자신을 대입해도 안전하게 만들라는 규칙(C.62)이 있습니다 [1].  

그리고 하나 더! **소멸자, 복사 생성자, `operator=`** 중에 하나를 직접 만들어야 한다면, 보통 나머지 둘도 필요합니다. 이것을 `3의 법칙(Rule of Three)`이라고 불러요. 셋은 항상 한 세트! 🎁  

(사실 가장 좋은 방법은 이런 코드를 **직접 만들지 않는 것**입니다. 13편의 `std::vector`를 쓰면 이 모든 것을 알아서 해주거든요! 😎)  

## 0x03. Use It Wisely

> 놀라게 하지 말자! 🙀

### 0x03 - 1. Don't Surprise People

연산자 오버로딩은 편리한 만큼 **조심해서** 써야 합니다. 예를 들어 `+`를 만들어놓고 안에서는 빼기를 해도 컴파일러는 아무 말도 하지 않아요. 😨  

- `money1 + money2` : 더한 금액 👉 누가 봐도 자연스러움 ⭕
- `car1 + car2` : 자동차 두 대를 더하면...? 👉 아무도 모름 ❌

`C++ Core Guidelines`에도 연산자는 **사람들이 원래 알고 있는 뜻대로** 만들라는 규칙(C.160)이 있습니다 [1]. 뜻이 조금이라도 헷갈린다면, 그냥 `merge()`나 `connect()`처럼 **이름이 있는 함수**로 만드는 것이 훨씬 친절해요!  

### 0x03 - 2. When == Finishes Too Early

마지막으로 `==`의 속마음을 들여다볼게요. 문자열이 같은지 비교할 때는 보통 앞에서부터 확인하다가, **다른 글자가 나오면 바로 멈춥니다.** 더 볼 필요가 없으니까요! 비밀번호 `4885`를 비교하면서 몇 번이나 확인하는지 세어볼까요?  

```cpp
#include <iostream>
#include <string>

bool is_same(const std::string& a, const std::string& b, int& steps) {
	steps = 0;
	if (a.size() != b.size()) {
		return false;
	}
	for (int i = 0; i < (int)a.size(); i++) {
		steps++;
		if (a[i] != b[i]) {
			return false;      // 다르면 바로 끝!
		}
	}
	return true;
}

int main() {
	std::string secret = "4885";
	std::string guess[3] = {"1234", "4000", "4870"};

	for (int i = 0; i < 3; i++) {
		int steps = 0;

		is_same(secret, guess[i], steps);
		std::cout << guess[i] << ": " << steps << "번 비교" << '\n';
	}
	return 0;
}
```

```
[실행 결과]
1234: 1번 비교
4000: 2번 비교
4870: 3번 비교
```

전부 틀린 비밀번호인데, 앞부분이 **많이 맞을수록 더 오래** 비교합니다. 빠르고 똑똑한 방법이지만... 해커의 눈에는 이게 **힌트**로 보여요! 👀  

<p align="center"><img src="https://lh3.googleusercontent.com/d/17DR8wv5VF0Dk30cEvb-69gPhQ-o22kqN" alt="timing_attack"></p>

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
"조금 더 오래 걸렸네? 그럼 앞 글자는 맞았구나!" 이렇게 걸리는 **시간을 재서** 비밀을 알아내는 공격을 `타이밍 공격(Timing Attack)`이라고 합니다. `CWE-208`이라는 번호도 붙어 있어요 [2]. <br><br>
얼마나 위험할까요? 게임기 `Xbox 360`에서 실제로 쓰인 방법을 볼게요 [3]. 프로그램이 진짜인지 확인하는 **16바이트** 값을 앞에서부터 1바이트씩 비교하고 있었습니다. 원래대로라면 가능한 값이 `256`을 16번 곱한 만큼이라 평생을 써도 못 맞혀요. 그런데 시간을 재면서 **한 칸씩** 맞히면? `256 x 16`, 많아야 **4,096번**이면 끝입니다! 😱 <br><br>
구글이 만든 암호 라이브러리 `Keyczar`도 2009년에 같은 문제가 발견됐습니다 [4]. 파이썬 코드에서 문제가 된 부분은 놀랍게도 평범한 `==` 하나였어요. <br>
`return self.Sign(msg) == sig_bytes` <br><br>
해결 방법은 **중간에 틀려도 멈추지 않고 끝까지** 비교하는 것입니다. 그러면 얼마나 맞았든 같은 시간이 걸리니 힌트가 사라지죠. `OpenSSL`의 `CRYPTO_memcmp()`가 바로 그런 함수예요 [5]. <br><br>
👉 이름이나 점수를 비교할 때는 `==`면 충분합니다! 하지만 **서명이나 인증 토큰 같은 비밀 값**을 비교할 때는 꼭 암호 라이브러리의 **전용 비교 함수**를 쓰세요! 🔐

</div>

## 0x04. Conclusion

이번 포스팅에서는 우리가 만든 자료형에 연산자를 붙여주는 `연산자 오버로딩(Operator Overloading)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- `a + b`의 정체는 `operator+`라는 **함수**!
- `<<`를 만들면 `cout`에 객체를 바로 출력! `return os;` 잊지 말기! 🚂
- 태어나는 중이면 **복사 생성자**, 이미 있으면 **`operator=`**!
- 주소만 복사하면 얕은 복사, 내용까지 복사하면 **깊은 복사**! 🏠🏠
- `operator=`은 **빌리고 → 복사하고 → 반납하고 → 갈아타기** 순서로!
- 소멸자, 복사 생성자, `operator=`은 **한 세트**! 🎁
- 연산자는 사람들이 **예상하는 뜻대로** 만들기!
- 비밀 값은 `==`로 비교하지 않기! (Xbox 360 잊지 말기 🔐)

이제 우리가 만든 객체도 `int`처럼 자연스럽게 더하고, 비교하고, 출력할 수 있습니다! 07편의 숙제까지 끝낸 우리 모두에게 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 자료형만 다르고 내용은 똑같은 함수를 한 번만 만들어서 돌려쓰는 방법, `템플릿(Template)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x05. References

<div class="references">

[1] B. Stroustrup and H. Sutter, Eds., "C.62: Make copy assignment safe for self-assignment" and "C.160: Define operators primarily to mimic conventional usage," *C++ Core Guidelines*. [Online]. Available: https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines<br>
[2] MITRE, "CWE-208: Observable Timing Discrepancy," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/208.html<br>
[3] Free60 Project, "Timing Attack," *Free60 Wiki*. [Online]. Available: https://free60.org/Timing_Attack/<br>
[4] N. Lawson, "Security advisory: timing attack in HMAC verification," *keyczar-discuss*, May 26, 2009. [Online]. Available: https://groups.google.com/g/keyczar-discuss/c/VXHsoJSLKhM<br>
[5] OpenSSL Project, "CRYPTO_memcmp," *OpenSSL Documentation*. [Online]. Available: https://docs.openssl.org/master/man3/CRYPTO_memcmp/

</div>
