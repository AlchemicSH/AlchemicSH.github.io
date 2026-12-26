---
title: "[C++] 02. Input/Output and Namespace"
description: "printf와 scanf 대신 cout과 cin! 서식 지정자 없이 출력하기, endl과 '\\n'의 차이, 한 줄 통째로 읽는 getline, 입력 검사, 이름표를 붙여주는 네임스페이스와 using, 그리고 C++20에서 고쳐진 cin의 버퍼 오버플로우 문제까지."
date: 2026-12-22
category: Programming
subcategory: C++
tags: [C++, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 C++의 입출력 도구인 cout과 cin, 그리고 std::의 정체인 네임스페이스(Namespace)에 대해 알아보도록 하겠습니다!

</div>

```cpp
#include <iostream>

int main() {
	int age;

	std::cin >> age;
	std::cout << "나이: " << age << std::endl;
	return 0;
}
```

## 0x01. std::cout
------

> 서식 지정자는 이제 안녕! 👋

### 0x01 - 1. Output without Format Specifiers

C 언어 시리즈 03편에서 `printf()`로 출력할 때는 `%d`, `%f`, `%c` 같은 `서식 지정자(Format Specifier)`를 자료형에 맞게 골라 써야 했었죠? 그리고 하나라도 잘못 고르면 엉뚱한 값이 나오기도 했습니다. 😵  

C++의 `std::cout`은 이런 걱정이 없습니다. 변수를 `<<`로 흘려보내기만 하면, **자료형을 알아서 보고** 맞게 출력해주거든요!  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: G++ (MinGW-w64, MSYS2 UCRT64)
```

```cpp
#include <iostream>

int main() {
	int speed = 60;
	double temp = 36.5;
	char gear = 'D';

	std::cout << "속도: " << speed << " km/h" << std::endl;
	std::cout << "기어: " << gear << ", 실내 온도: " << temp << "도" << std::endl;
	return 0;
}
```

```
[실행 결과]
속도: 60 km/h
기어: D, 실내 온도: 36.5도
```

- `int`, `double`, `char`가 섞여 있는데도 `%d`, `%f`, `%c` 없이 전부 제대로 출력됐습니다!
- 글자와 변수를 `<<`로 **기차처럼 줄줄이** 이어 붙일 수 있어요. 🚂
- `printf("%f", 36.5)`는 `36.500000`처럼 소수점 6자리까지 출력했지만, `cout`은 `36.5`처럼 깔끔하게 보여줍니다.

데이터가 어느 쪽으로 흘러가는지는 화살표 방향만 보면 됩니다!  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1si6XbvgJPeYjJYwai5UiC3TT70k69Sws" alt="cin_cout_stream"></p>

### 0x01 - 2. std::endl vs '\n'

01편에서 "`std::endl`은 사실 한 가지 일을 더 한다"고 했었죠? 그 비밀을 풀어볼게요! 🔍  

C 언어 시리즈 17편에서 파일에 쓴 내용은 바로 저장되지 않고, `버퍼(Buffer)`라는 **임시 바구니**에 모였다가 한 번에 써진다고 배웠습니다. 화면 출력도 똑같아요. `cout`으로 출력한 글자들은 일단 바구니에 모였다가 화면으로 나갑니다. 🧺  

- `'\n'` : 줄만 바꿉니다. 바구니는 가득 찼을 때나 적당한 때에 알아서 비워져요.
- `std::endl` : 줄을 바꾸고, **바구니도 지금 당장 비웁니다.** (이걸 `플러시(Flush)`라고 해요.)

바구니를 매번 비우면 그만큼 느려지기 때문에, 출력을 아주 많이 하는 프로그램에서는 `'\n'`이 더 빠릅니다. 그래서 보통은 `'\n'`을 쓰고, "이 내용은 **지금 바로** 화면에 보여야 해!" 할 때만 `std::endl`을 쓰는 것이 좋아요. 이 글의 예제들도 앞으로 `'\n'`을 주로 쓸게요! 👍  

## 0x02. std::cin

> 키보드야, 값 좀 줘! ⌨️

### 0x02 - 1. Basic Input

이번에는 키보드로 값을 입력받아 보겠습니다. C 언어의 `scanf()` 자리에 C++에서는 `std::cin`(씨-인)을 씁니다.  

```cpp
#include <iostream>

int main() {
	int a, b;

	std::cout << "숫자 두 개를 입력하세요: ";
	std::cin >> a >> b;

	std::cout << a << " + " << b << " = " << a + b << '\n';
	return 0;
}
```

```
[실행 결과]
숫자 두 개를 입력하세요: 10 20
10 + 20 = 30
```

- `>>` : 이번에는 화살표가 **변수 쪽**을 가리킵니다. 키보드(`cin`)에서 들어온 값이 변수로 흘러 들어가는 것이죠!
- `cout`처럼 `>> a >> b`로 줄줄이 이어서 여러 값을 한 번에 받을 수도 있어요.
- 그리고 가장 반가운 점! C 언어 시리즈 04편에서 `scanf()`를 쓸 때는 변수 앞에 `&`를 꼭 붙여야 했는데, `cin`에는 **`&`가 필요 없습니다.** 😆 (어떻게 `&` 없이 변수의 값을 바꿀 수 있는지는 03편 `참조(Reference)`에서 알려드릴게요!)

### 0x02 - 2. std::getline()

`cin >>`에는 한 가지 특징이 있습니다. **띄어쓰기를 만나면 거기서 멈춘다**는 거예요. 그래서 "Hong Gil Dong"처럼 띄어쓰기가 들어간 이름을 입력하면 `Hong`까지만 읽어옵니다. 띄어쓰기까지 포함해서 **한 줄을 통째로** 읽고 싶을 때는 `std::getline()`을 씁니다.  

```cpp
#include <iostream>
#include <string>

int main() {
	std::string name;
	std::string full_name;

	std::cout << "이름을 입력하세요: ";
	std::cin >> name;                       // 띄어쓰기 전까지만!

	std::cin.ignore(1000, '\n');            // 남은 글자와 엔터는 버리기

	std::cout << "다시 입력하세요: ";
	std::getline(std::cin, full_name);      // 엔터 전까지 한 줄 전부!

	std::cout << "cin >> : [" << name << "]" << '\n';
	std::cout << "getline: [" << full_name << "]" << '\n';
	return 0;
}
```

```
[실행 결과]
이름을 입력하세요: Hong Gil Dong
다시 입력하세요: Hong Gil Dong
cin >> : [Hong]
getline: [Hong Gil Dong]
```

- `std::getline(std::cin, full_name)` : 엔터를 누르기 전까지의 한 줄 전체를 `std::string`에 담아줍니다. C 언어 시리즈 11편의 `fgets()`와 비슷한 역할이에요.
- `std::cin.ignore(1000, '\n')` : `cin >>`은 `Hong`만 가져가고 ` Gil Dong`과 엔터(`'\n'`)는 입력 바구니에 **그대로 남겨둡니다.** 이걸 치우지 않으면 다음 `getline()`이 남은 찌꺼기를 바로 읽어가 버려요. 그래서 "엔터가 나올 때까지 최대 1000글자를 버려줘!" 하고 깨끗하게 비운 것입니다. 🧹 (`cin >>` 다음에 `getline()`을 쓸 때 정말 많이 하는 실수니까 꼭 기억해두세요!)

### 0x02 - 3. Checking Input

C 언어 시리즈 04편의 보안 한 스푼에서 `scanf()`의 반환값으로 **입력이 제대로 됐는지 확인**해야 한다고 했었죠? `cin`도 마찬가지입니다!  

```cpp
#include <iostream>

int main() {
	int age;

	std::cout << "나이를 입력하세요: ";

	if (!(std::cin >> age)) {               // 숫자를 못 읽었다면?
		std::cout << "숫자로 입력해주세요!" << '\n';
		return 1;
	}

	std::cout << "내년에는 " << age + 1 << "살이 되시겠네요!" << '\n';
	return 0;
}
```

```
[실행 결과 1]
나이를 입력하세요: 27
내년에는 28살이 되시겠네요!

[실행 결과 2]
나이를 입력하세요: abc
숫자로 입력해주세요!
```

`std::cin >> age`는 값을 제대로 읽으면 **참**, 숫자 자리에 `abc` 같은 엉뚱한 값이 들어오면 **거짓**으로 판단됩니다. 그래서 `if (!(std::cin >> age))`는 "읽기에 실패했다면!"이라는 뜻이 돼요. 사용자의 입력은 **언제나 틀릴 수 있다**고 생각하고 꼭 확인하는 습관, C++에서도 그대로 가져갑시다! 🛡️  

## 0x03. Namespace

> std::의 정체를 밝혀라! 🕵️

### 0x03 - 1. Why Namespace?

한 학교에 "민수"라는 학생이 두 명 있으면 어떻게 부를까요? 그냥 "민수야!" 하고 부르면 둘 다 뒤돌아보겠죠. 그래서 "1반 민수", "2반 민수"처럼 **소속을 붙여서** 구분합니다.  

프로그램도 똑같습니다. 프로그램이 커지면 여러 사람이 만든 코드를 합치게 되는데, 그러다 보면 **이름이 같은 변수나 함수**가 생기기 마련이에요. 예를 들어 엔진 담당자와 배터리 담당자가 둘 다 `temperature`라는 변수를 만들면, 컴파일러는 어느 쪽인지 알 수가 없어서 에러를 냅니다.  

이럴 때 쓰는 것이 바로 `네임스페이스(Namespace)`, 우리말로 **이름 공간**입니다. 이름에 "몇 반"인지 소속을 붙여주는 것이죠!  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1TGf4hdtyynXHAumaubhxg1VWa3vBfvhO" alt="namespace"></p>

### 0x03 - 2. Making a Namespace

```cpp
#include <iostream>

namespace engine {
	int temperature = 90;

	void print() {
		std::cout << "엔진 온도: " << temperature << "도" << '\n';
	}
}

namespace battery {
	int temperature = 35;

	void print() {
		std::cout << "배터리 온도: " << temperature << "도" << '\n';
	}
}

int main() {
	engine::print();
	battery::print();

	std::cout << "온도 차이: " << engine::temperature - battery::temperature << "도" << '\n';
	return 0;
}
```

```
[실행 결과]
엔진 온도: 90도
배터리 온도: 35도
온도 차이: 55도
```

- `namespace engine { ... }` : 중괄호 안에 있는 모든 변수와 함수에 `engine`이라는 **소속**이 붙습니다.
- `engine::temperature` : `::`는 "~ 안에 있는"이라는 뜻의 `범위 지정 연산자(Scope Resolution Operator)`입니다. "`engine` 반의 `temperature`"라고 읽으면 돼요!
- 그래서 이름이 똑같은 `temperature`와 `print()`가 두 개씩 있어도, 소속이 달라서 전혀 문제가 없습니다. 😎

이제 `std::cout`의 정체가 보이시죠? **`std`라는 이름 공간 안에 있는 `cout`** 이었던 겁니다! `std`는 **st**an**d**ard(표준)의 줄임말로, `cout`, `cin`, `string`, `endl`처럼 C++이 기본으로 제공하는 도구들은 전부 이 `std` 반에 모여 있어요.  

### 0x03 - 3. using

매번 `std::`를 붙이기 귀찮다면, `using`으로 소속을 생략할 수 있습니다.  

```cpp
#include <iostream>

using std::cout;      // cout 만 std:: 없이 쓸게요!

int main() {
	cout << "std:: 없이도 출력 완료!" << std::endl;
	return 0;
}
```

```
[실행 결과]
std:: 없이도 출력 완료!
```

`using std::cout;`은 "`cout`이라고만 쓰면 `std::cout`으로 알아들어줘!"라는 뜻입니다. 그래서 `cout`은 `std::` 없이 썼지만, `endl`은 따로 말해주지 않았으니 여전히 `std::endl`로 써야 해요.  

인터넷의 C++ 예제를 보면 아예 이렇게 쓴 코드도 정말 많이 보일 거예요.  

```cpp
using namespace std;   // std 안의 모든 이름을 std:: 없이 쓰겠다!
```

편하긴 하지만, 이건 `std` 반의 **모든** 이름을 한꺼번에 꺼내버리는 것이라 이름이 겹칠 위험이 커집니다. 예를 들어 `count`라는 변수를 만들면, `std` 안에도 `count`라는 이름의 함수가 있어서 이런 에러가 날 수 있어요.  

```cpp
#include <iostream>
#include <algorithm>
using namespace std;

int count = 0;

int main() {
	count++;
	cout << count << endl;
	return 0;
}
```

```
[컴파일 결과]
main.cpp:8:9: error: reference to 'count' is ambiguous
```

"`count`가 내 변수인지 `std::count`인지 **애매하다(ambiguous)**"는 에러입니다. 1반 민수와 2반 민수를 그냥 "민수야!"라고 부른 상황이죠. 😅 그래서 이 시리즈에서는 `std::`를 꼬박꼬박 붙이는 방법을 쓸게요. 조금 길어도 **어느 소속인지 한눈에 보이는 것**이 더 안전하니까요!  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
`std::string` 대신 C 언어처럼 `char` 배열에 `cin`으로 입력을 받으면 어떻게 될까요? <br><br>
`char name[8];` <br>
`std::cin >> name;` <br><br>
`name`에는 7글자(+ 끝을 알리는 `\0`)까지만 들어갈 수 있는데, 사용자가 `ABCDEFGHIJKLMNOPQRSTUVWXYZ`처럼 26글자를 입력하면? C++17까지의 `cin >>`은 **배열 크기를 전혀 확인하지 않고** 26글자를 전부 쏟아부었습니다. 배열 뒤의 메모리까지 덮어써버리는 `버퍼 오버플로우(Buffer Overflow)`가 일어나는 것이죠 [1]. 😱 실제로 `-std=c++17`로 컴파일해서 실행해보면 26글자가 **전부** 저장되어 출력됩니다. 그 뒤로는 컴파일 설정에 따라 프로그램이 비정상 종료되기도 하고, 아무 일 없다는 듯이 계속 실행되기도 해요. (조용히 넘어가는 쪽이 더 위험합니다!) <br><br>
이 문제는 C++ 표준 위원회에서도 "C 언어의 `gets()`와 같은 문제를 가지고 있다"는 지적을 받았고 [2], 결국 **C++20**에서 고쳐졌습니다. 이제 `cin >>`은 배열의 크기를 알아내서 그 안에 들어갈 만큼만 읽어요 [2][3]. 똑같은 코드를 `-std=c++20`으로 컴파일하면 `ABCDEFG` 7글자까지만 저장됩니다. C 언어 시리즈 11편에서 `gets()`가 C11에서 아예 사라졌던 것과 비슷한 이야기죠! <br>
👉 하지만 어떤 버전으로 컴파일될지 모르는 코드에서 표준이 알아서 막아주길 기대하면 안 되겠죠? 문자열은 크기가 **알아서 늘어나는** `std::string`으로 받는 것이 가장 안전합니다! 🔐

</div>

## 0x04. Conclusion

이번 포스팅에서는 C++의 입출력 도구인 `std::cout`, `std::cin`과 `네임스페이스(Namespace)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- `std::cout <<`은 서식 지정자 없이 **자료형을 알아서** 출력! `<<`로 줄줄이 연결! 🚂
- `std::endl`은 줄바꿈 + **바구니 비우기(Flush)**, 보통은 `'\n'`이 더 빠르다!
- `std::cin >>`은 `&` 없이 입력! 띄어쓰기에서 멈추니까 한 줄 전부는 `std::getline()`으로!
- `cin >>` 다음에 `getline()`을 쓸 때는 `cin.ignore()`로 남은 엔터 치우기! 🧹
- `if (!(std::cin >> x))`로 입력이 제대로 됐는지 꼭 확인하기!
- 네임스페이스는 이름에 붙이는 **소속**! `::`은 "~ 안에 있는", `std`는 C++ 표준 반!
- `using namespace std;`는 이름 충돌 위험! `std::`를 붙이는 습관을!
- 문자열은 `char` 배열 대신 `std::string`으로! (C++20 이전 `cin >>`의 버퍼 오버플로우 잊지 말기 🔐)

이제 C++로 입력도 받고 출력도 할 수 있게 됐습니다! `printf()`와 `scanf()`의 `%d`, `&`와 작별한 기념으로 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 오늘 `cin`이 `&` 없이 변수의 값을 바꿀 수 있었던 비밀, 변수에 붙이는 **별명**인 `참조(Reference)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x05. References

<div class="references">

[1] MITRE, "CWE-120: Buffer Copy without Checking Size of Input ('Classic Buffer Overflow')," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/120.html<br>
[2] Z. Yuan, "Fixing operator>>(basic_istream&, CharT*) (LWG 2499)," *ISO/IEC JTC1/SC22/WG21 P0487R1*, Aug. 23, 2018. [Online]. Available: https://open-std.org/jtc1/sc22/wg21/docs/papers/2018/p0487r1.html<br>
[3] J. Wakely, "libstdc++: Replace operator>>(istream&, char*) [LWG 2499]," *libstdc++ mailing list*, Aug. 5, 2020. [Online]. Available: https://gcc.gnu.org/pipermail/libstdc++/2020-August/050707.html

</div>
