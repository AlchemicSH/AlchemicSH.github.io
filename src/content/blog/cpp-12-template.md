---
title: "[C++] 12. Template"
description: "자료형만 다른 똑같은 함수, 이제 한 번만 만들자! 붕어빵 틀로 이해하는 함수 템플릿과 클래스 템플릿, 길고 무서운 에러 메시지 읽는 법, 배열의 크기까지 기억하는 템플릿, 그리고 sizeof를 잘못 써서 비밀번호를 앞 네 글자만 확인하는 이야기까지."
date: 2026-12-25
category: Programming
subcategory: C++
tags: [C++, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 자료형만 다르고 내용은 똑같은 함수를 한 번만 만들어서 돌려쓰는 방법, 템플릿(Template)에 대해 알아보도록 하겠습니다!

</div>

```cpp
#include <iostream>
#include <string>

template <typename T>
T bigger(T a, T b) {
	return a > b ? a : b;
}

int main() {
	std::string kim = "Kim";
	std::string lee = "Lee";

	std::cout << bigger(3, 7) << '\n';         // int
	std::cout << bigger(3.5, 1.2) << '\n';     // double
	std::cout << bigger(kim, lee) << '\n';     // std::string 도 된다?!
	return 0;
}
```

```
[실행 결과]
7
3.5
Lee
```

## 0x01. Function Template
------

> 붕어빵 틀은 하나, 속재료는 마음대로! 🐟

### 0x01 - 1. The Copy-Paste Problem

둘 중에 더 큰 값을 골라주는 함수를 만들어볼게요. `int`도 비교하고 싶고, `double`도 비교하고 싶습니다. 04편에서 배운 `함수 오버로딩`을 쓰면 되겠죠?  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: G++ (MinGW-w64, MSYS2 UCRT64)
```

```cpp
#include <iostream>

int bigger(int a, int b) {
	return a > b ? a : b;
}

double bigger(double a, double b) {
	return a > b ? a : b;
}

int main() {
	std::cout << bigger(3, 7) << '\n';
	std::cout << bigger(3.5, 1.2) << '\n';
	return 0;
}
```

```
[실행 결과]
7
3.5
```

잘 됩니다! 그런데 두 함수를 자세히 보세요. `int`와 `double`이라는 **자료형만 다르고** 나머지는 글자 하나까지 똑같습니다. 🤔  

여기에 `long`도 추가하고, `std::string`도 추가하고... 그러다 버그라도 하나 발견되면? 복사해둔 함수를 **전부 찾아서** 고쳐야 합니다. 하나라도 빼먹으면 큰일이에요! 😱  

### 0x01 - 2. One Mold, Many Functions

그래서 나온 것이 `템플릿(Template)`입니다. 맨 위 예제의 이 부분이에요!  

`template <typename T>` <br>
`T bigger(T a, T b)`  

- `template` : "지금부터 만드는 건 함수가 아니라 함수를 찍어내는 **틀**이야!"
- `typename T` : 자료형이 들어갈 **빈칸**의 이름을 `T`라고 정합니다. `T`는 Type의 첫 글자인데, 다른 이름을 써도 돼요.

`typename` 대신 `class`라고 쓴 코드도 자주 보일 거예요. 여기서는 둘이 **똑같은 뜻**이니 당황하지 마세요! 👍  

이제 `bigger(3, 7)`이라고 부르면, 컴파일러가 `3`과 `7`을 보고 "아하, `T`는 `int`구나!" 하고 알아맞힌 다음 **`int`용 함수를 대신 만들어줍니다.** `bigger(3.5, 1.2)`를 만나면 `double`용도 찍어내고요. `std::string`도 마찬가지예요! (`std::string`끼리 비교하면 **사전에서 뒤에 나오는 쪽**이 더 큽니다. 그래서 `Kim`과 `Lee` 중에는 `Lee`가 나온 거예요.)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/132nCwKtmGCFkkXBIHfBOAcRgguz-D95Q" alt="template_mold"></p>

붕어빵 틀에 팥을 넣으면 팥 붕어빵, 슈크림을 넣으면 슈크림 붕어빵이 나오는 것과 같습니다! 🐟 틀 자체는 붕어빵이 아니라서 먹을 수 없듯이, 템플릿도 **그 자체로는 함수가 아니에요.** 누군가 불러줘야 비로소 진짜 함수가 만들어집니다.  

여기서 중요한 점! 이 일은 프로그램이 실행될 때가 아니라 **컴파일할 때** 전부 끝납니다. 그래서 우리가 손으로 직접 `int`용, `double`용을 만든 것과 비교해도 실행 속도에서 손해 볼 것이 없어요. 🚀  

### 0x01 - 3. When the Compiler Can't Guess

그런데 `int`와 `double`을 섞어서 넣으면 어떻게 될까요?  

```cpp
#include <iostream>

template <typename T>
T bigger(T a, T b) {
	return a > b ? a : b;
}

int main() {
	std::cout << bigger(3, 4.5) << '\n';       // int 와 double 을 섞으면?
	return 0;
}
```

```
[컴파일 결과]
main.cpp:9:28: error: no matching function for call to 'bigger(int, double)'
```

`3`을 보면 `T`는 `int`인데, `4.5`를 보면 `T`는 `double`입니다. 빈칸은 하나인데 답이 두 개라서 컴파일러가 포기했어요. 🤷 이럴 때는 꺾쇠괄호로 **직접 알려주면** 됩니다!  

`bigger<double>(3, 4.5)` 👉 "`T`는 `double`이야!" 👉 `4.5`  

그리고 조심할 것이 하나 더 있습니다. 맨 위의 예제에서 `bigger("Kim", "Lee")`라고 바로 쓰지 않고, 굳이 `std::string` 변수를 만들어서 넘긴 이유가 뭘까요?  

따옴표로 쓴 `"Kim"`은 `std::string`이 아니라 **C 스타일 문자열**이기 때문입니다. 이대로 넘기면 `T`가 `const char*`, 즉 **포인터**가 되어버려요. 그러면 글자가 아니라 **메모리 주소**를 비교하게 됩니다! 에러도 안 나고 엉뚱한 답이 나올 수 있으니 꼭 기억해두세요. 😨  

## 0x02. Class Template

> 틀로 클래스도 찍어낼 수 있다! 📦

### 0x02 - 1. A Box for Anything

함수만 되는 게 아닙니다. 클래스도 틀로 만들 수 있어요! 무엇이든 하나 담을 수 있는 상자를 만들어볼까요?  

```cpp
#include <iostream>
#include <string>

template <typename T>
class Box {
public:
	Box(const T& v) : value(v) {
	}

	const T& get() const {
		return value;
	}

private:
	T value;
};

int main() {
	Box<int> score(95);
	Box<std::string> name("C0D3_S");

	std::cout << name.get() << ": " << score.get() << "점" << '\n';
	return 0;
}
```

```
[실행 결과]
C0D3_S: 95점
```

상자의 틀은 하나인데, `int`를 담는 상자와 `std::string`을 담는 상자가 만들어졌습니다! 06편에서 클래스를 객체를 만드는 **설계도**라고 했었죠? 클래스 템플릿은 그 **설계도를 찍어내는 틀**인 셈이에요. 📐  

`Box<int>`와 `Box<std::string>`은 같은 틀에서 나왔지만 **완전히 다른 자료형**입니다. 그래서 `score`에 `name`을 대입하려고 하면 에러가 나요. 팥 붕어빵이 갑자기 슈크림 붕어빵이 될 수는 없으니까요! ㅎㅎ  

(참고로 `C++17`부터는 `Box score(95);`처럼 `<int>`를 생략해도 컴파일러가 알아맞혀 줍니다.)  

사실 우리는 이미 템플릿을 쓰고 있었습니다. `std::string`의 정체가 바로 `std::basic_string<char>`, 그러니까 "글자를 담는 문자열 틀"에 `char`를 넣어서 만든 클래스거든요! 😲  

### 0x02 - 2. Reading Scary Errors

템플릿은 에러 메시지가 **길고 무섭기로** 유명합니다. 일부러 한번 만나볼게요! 자동차 두 대 중에 "더 큰" 것을 골라달라고 해봤습니다.  

```cpp
template <typename T>
T bigger(T a, T b) {
	return a > b ? a : b;
}

struct Car {
	int speed;
};

int main() {
	Car a = {60};
	Car b = {100};

	bigger(a, b);                  // 자동차 두 대 중에 더 큰 것은?
	return 0;
}
```

```
[컴파일 결과]
main.cpp:3:18: error: no match for 'operator>' (operand types are 'Car' and 'Car')
```

이상하죠? 실수는 `main()`에서 했는데 에러는 **3번째 줄, 템플릿 안**에서 났습니다. 컴파일러가 `T`에 `Car`를 넣고 함수를 찍어내다가, `a > b`에서 "자동차끼리는 어떻게 비교하지?" 하고 막힌 거예요.  

실제 화면에는 이 줄의 앞뒤로 설명이 더 붙어 나오는데, 겁먹지 말고 두 가지만 찾으면 됩니다! 🔍  

- `error:`가 적힌 줄 👉 **무엇이** 문제인지 (`>`가 없음)
- `required from here`가 적힌 줄 👉 **내 코드 어디에서** 불렀는지

원인을 알았으니 고치는 건 쉽습니다. 11편에서 배운 `연산자 오버로딩`으로 `>`를 만들어주면 되겠죠?  

```cpp
#include <iostream>

template <typename T>
T bigger(T a, T b) {
	return a > b ? a : b;
}

struct Car {
	int speed;
};

bool operator>(const Car& a, const Car& b) {
	return a.speed > b.speed;      // 자동차는 속도로 비교하자!
}

int main() {
	Car a = {60};
	Car b = {100};

	std::cout << bigger(a, b).speed << " km/h" << '\n';
	return 0;
}
```

```
[실행 결과]
100 km/h
```

템플릿은 한 글자도 고치지 않았는데 이제 자동차도 비교해줍니다! 🚗 템플릿은 "`>`만 할 수 있으면 **누구든** 환영!"이라고 생각하면 돼요.  

(`C++20`부터는 `콘셉트(Concepts)`라는 기능으로 "비교할 수 있는 자료형만 들어오세요!"라는 조건을 템플릿에 직접 적을 수도 있습니다.)  

### 0x02 - 3. Keep It in the Header

프로그램이 커져서 파일을 나누게 되면 꼭 한 번은 만나는 에러가 있습니다. 보통 함수는 원형만 헤더(`.h`) 파일에 적고, 내용은 `.cpp` 파일에 따로 적거든요. 그런데 템플릿을 그렇게 나누면 이런 에러가 나요.  

```
undefined reference to `int bigger<int>(int, int)'
```

"`int`용 `bigger`를 못 찾겠어요!"라는 뜻입니다. 컴파일러는 `.cpp` 파일을 **하나씩 따로** 컴파일합니다. `main.cpp`를 볼 때는 틀의 내용이 안 보여서 못 찍어내고, `bigger.cpp`를 볼 때는 누가 `int`용을 원하는지 몰라서 안 찍어낸 거예요. 😅  

해결 방법은 간단합니다. **템플릿은 내용까지 전부 헤더 파일에 적는다!** 틀을 통째로 들고 다녀야 어디서든 붕어빵을 구울 수 있으니까요. 🐟  

## 0x03. Templates Can Hold Numbers

> 빈칸에 숫자도 들어간다고? 🔢

### 0x03 - 1. Size as a Parameter

템플릿의 빈칸에는 자료형뿐만 아니라 **숫자**도 넣을 수 있습니다! 칸의 개수를 스스로 기억하는 배열을 만들어볼게요.  

```cpp
#include <iostream>

template <typename T, int N>
class SafeArray {
public:
	int size() const {
		return N;
	}

	void set(int i, const T& value) {
		if (i < 0 || i >= N) {
			std::cout << i << "번 칸은 없어요!" << '\n';
			return;
		}
		data[i] = value;
	}

private:
	T data[N] = {};
};

int main() {
	SafeArray<int, 3> scores;

	std::cout << "크기: " << scores.size() << '\n';
	scores.set(0, 95);
	scores.set(3, 100);                        // 0, 1, 2번 칸까지만 있는데?
	return 0;
}
```

```
[실행 결과]
크기: 3
3번 칸은 없어요!
```

C 언어의 배열은 범위를 벗어나도 아무 말이 없었는데, `SafeArray`는 자기 크기(`N`)를 알고 있으니 **문 앞에서 막아줍니다!** 🛡️  

단, 이 숫자는 **컴파일할 때 이미 정해져 있어야** 합니다. 사용자에게 입력받은 값은 넣을 수 없어요. 틀은 컴파일할 때 찍어내니까요!  

(C++에는 이런 배열이 이미 `std::array`라는 이름으로 준비되어 있습니다. 다만 `[]`로 꺼낼 때는 보통 범위를 검사하지 않고, `.at()`을 써야 검사해준다는 점은 기억해두세요!)  

### 0x03 - 2. The Array That Forgets Its Size

C 언어 시리즈 13편에서 배열을 함수에 넘기면 **첫 번째 칸의 주소만** 넘어간다고 배웠습니다. 그래서 함수 안에서는 배열의 크기를 알 수가 없었죠. 😢 템플릿이라면 어떨까요?  

```cpp
#include <iostream>

void show_size(char buffer[]) {
	std::cout << "함수 안: " << sizeof(buffer) << " 바이트" << '\n';
}

template <int N>
void show_real_size(char (&buffer)[N]) {
	std::cout << "템플릿: " << N << " 바이트" << '\n';
}

int main() {
	char name[20] = "C0D3_S";

	std::cout << "main: " << sizeof(name) << " 바이트" << '\n';
	show_size(name);
	show_real_size(name);
	return 0;
}
```

```
[실행 결과]
main: 20 바이트
함수 안: 8 바이트
템플릿: 20 바이트
```

`show_size()`는 20바이트짜리 배열을 받아놓고 `8`이라고 대답했습니다. 배열이 아니라 **포인터의 크기**를 잰 거예요. (64비트 프로그램 기준입니다. 이 예제를 컴파일하면 G++도 여기가 수상하다고 경고해줍니다!)  

반면에 `show_real_size()`는 정확히 `20`을 맞혔습니다! `char (&buffer)[N]`은 "**`N`칸짜리 배열 그 자체**에 대한 참조"라는 뜻이에요. 03편에서 배운 `참조`는 별명일 뿐이니 크기 정보가 사라지지 않고, 컴파일러가 `N`이 20이라는 것까지 알아맞혀 줍니다. 👏  

이 문법, 모양이 조금 어렵죠? 외우지 않아도 괜찮아요! "템플릿은 배열의 **크기까지** 알아낼 수 있다"는 것만 기억하면 충분합니다.  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
크기를 잘못 재는 실수가 얼마나 위험할까요? 이 실수에는 `CWE-467`이라는 번호가 붙어 있고, MITRE는 **비밀번호를 확인하는 코드**를 예로 듭니다 [1]. 핵심만 줄이면 이런 모양이에요. <br><br>
`strncmp(pass, inPass, sizeof(pass))` <br><br>
"비밀번호 길이만큼 비교해줘!"라는 의도였지만, `pass`는 배열이 아니라 **포인터**입니다. 포인터가 4바이트인 32비트 프로그램이라면? 앞의 **네 글자만** 비교하고 끝나버려요! 진짜 비밀번호가 `password`인데 `pass5`나 `passWORD`를 넣어도 문이 열립니다. 😱

<p align="center"><img src="https://lh3.googleusercontent.com/d/10lN5IxlvkPRv41I1iCqcusehevvl8-AS" alt="sizeof_pointer"></p>

그래서 크기를 사람이 직접 적지 않고 **템플릿이 알아내게** 하는 방법이 실제로 쓰이고 있습니다! 🛡️ <br><br>
02편에서 `C++20`부터 `cin >>`이 `char` 배열의 크기를 알아내서 그만큼만 읽게 됐다고 했었죠? 그 비결이 바로 방금 배운 이 문법이에요. 포인터(`charT*`)로 받던 것을 `charT (&s)[N]`으로 바꾼 것입니다 [2]. <br><br>
마이크로소프트의 컴파일러에도 비슷한 기능이 있습니다. 설정을 켜면, 10칸짜리 배열 `buf`에 `strcpy(buf, "test")`라고 써도 템플릿이 배열의 크기를 알아내서, 크기를 검사하는 `strcpy_s(buf, 10, "test")`로 **자동으로** 바꿔줘요 [3]. 오래된 코드를 덜 고치고도 안전하게 만드는 방법이죠! <br><br>
👉 단, `new`나 `malloc()`으로 빌린 메모리는 포인터라서 템플릿도 크기를 알아낼 수 없습니다. 가장 좋은 방법은 크기를 **스스로 기억하는** `std::string`이나 13편에서 배울 `std::vector`를 쓰는 거예요! 🔐

</div>

## 0x04. Conclusion

이번 포스팅에서는 자료형을 빈칸으로 비워두는 `템플릿(Template)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- 템플릿은 함수와 클래스를 찍어내는 **틀**! 🐟
- 자료형은 컴파일러가 **알아맞히고**, 헷갈려하면 `bigger<double>`처럼 직접 알려주기!
- 따옴표 문자열을 그대로 넘기면 글자가 아니라 **주소**를 비교할 수 있으니 조심!
- 클래스 템플릿은 `Box<int>`처럼! `Box<int>`와 `Box<std::string>`은 **다른 자료형**!
- 에러가 길어도 `error:`와 `required from here`부터 찾기! 🔍
- 템플릿은 내용까지 **헤더 파일**에!
- 빈칸에는 **숫자**도 들어간다! 배열의 크기도 알아낼 수 있다!
- 포인터에 `sizeof`를 쓰면 배열의 크기가 아니다! (`pass5` 잊지 말기 🔐)

이제 똑같은 코드를 복사해서 붙여넣던 시절은 안녕입니다! 틀 하나로 무엇이든 찍어낼 수 있게 된 우리 모두에게 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 이 템플릿으로 만들어진 C++의 도구 상자, `STL(Standard Template Library)`에 대해 알아보도록 하겠습니다! 계속 약속했던 `std::vector`도 드디어 나옵니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x05. References

<div class="references">

[1] MITRE, "CWE-467: Use of sizeof() on a Pointer Type," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/467.html<br>
[2] Z. Yuan, "Fixing operator>>(basic_istream&, CharT*) (LWG 2499)," *ISO/IEC JTC1/SC22/WG21 P0487R1*, Aug. 23, 2018. [Online]. Available: https://open-std.org/jtc1/sc22/wg21/docs/papers/2018/p0487r1.html<br>
[3] Microsoft, "Secure Template Overloads," *Microsoft Learn*. [Online]. Available: https://learn.microsoft.com/en-us/cpp/c-runtime-library/secure-template-overloads

</div>
