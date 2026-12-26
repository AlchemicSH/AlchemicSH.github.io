---
title: "[C++] 04. Function Overloading and Default Argument"
description: "이름은 하나, 함수는 여러 개! 함수 오버로딩의 규칙과 '애매하다'는 에러, cout이 자료형을 알아서 출력하던 비밀, 말 안 하면 알아서 채워지는 기본 인자, 매크로를 대신하는 inline 함수, 그리고 기본값 하나 때문에 HTTPS가 뚫려 있던 파이썬 이야기까지."
date: 2026-12-24
category: Programming
subcategory: C++
tags: [C++, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 이름이 같은 함수를 여러 개 만드는 함수 오버로딩(Function Overloading)과, 매개변수에 기본값을 정해두는 기본 인자(Default Argument)에 대해 알아보도록 하겠습니다!

</div>

```cpp
#include <iostream>

void beep(int count = 1) {
	std::cout << "빵! x " << count << '\n';
}

int main() {
	beep();        // 빵! x 1
	beep(3);       // 빵! x 3
	return 0;
}
```

## 0x01. Function Overloading
------

> 버스도 타고, 커피도 타고, 상도 타고! 🚌☕🏆

### 0x01 - 1. Same Name, Different Functions

우리말 "타다"를 떠올려볼까요? "버스를 타다", "커피를 타다", "상을 타다". 글자는 똑같은데 뜻은 전부 다르죠. 그래도 우리는 헷갈리지 않습니다. **앞에 무엇이 왔는지**를 보고 알아서 구분하니까요!  

C++의 함수도 똑같습니다. C 언어에서는 함수 이름이 겹치면 안 되기 때문에, 정수를 출력하는 함수와 실수를 출력하는 함수를 만들려면 `print_int()`, `print_double()`처럼 이름을 전부 다르게 지어야 했습니다. 하지만 C++에서는 **매개변수만 다르면** 같은 이름을 여러 번 쓸 수 있어요. 이것을 `함수 오버로딩(Function Overloading)`이라고 합니다.  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: G++ (MinGW-w64, MSYS2 UCRT64)
```

```cpp
#include <iostream>
#include <string>

void print(int value) {
	std::cout << "정수: " << value << '\n';
}

void print(double value) {
	std::cout << "실수: " << value << '\n';
}

void print(const std::string& value) {
	std::cout << "문자열: " << value << '\n';
}

int main() {
	print(10);
	print(3.14);
	print("안녕하세요");
	return 0;
}
```

```
[실행 결과]
정수: 10
실수: 3.14
문자열: 안녕하세요
```

부르는 쪽은 전부 `print()`인데, 컴파일러가 **넘겨준 값의 자료형**을 보고 딱 맞는 함수를 골라줬습니다! 😎 (문자열을 받을 때는 03편에서 배운 `const` 참조를 바로 써먹었어요!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1E4znKBEz9523TSzUJczrqfNky6neLRGJ" alt="function_overloading"></p>

자료형뿐만 아니라 **매개변수의 개수**가 달라도 됩니다.  

```cpp
#include <iostream>

int area(int side) {                      // 정사각형: 한 변만!
	return side * side;
}

int area(int width, int height) {         // 직사각형: 가로, 세로!
	return width * height;
}

int main() {
	std::cout << "정사각형: " << area(5) << '\n';
	std::cout << "직사각형: " << area(5, 3) << '\n';
	return 0;
}
```

```
[실행 결과]
정사각형: 25
직사각형: 15
```

### 0x01 - 2. The Secret of cout

02편에서 `std::cout`은 `%d`, `%f` 없이도 자료형을 알아서 보고 출력해준다고 했었죠? 그 비밀도 바로 **오버로딩**입니다! 🎉  

`cout`의 `<<`는 `int`용, `double`용, `char`용 등이 **전부 따로** 만들어져 있어요. 우리가 `print()`를 세 개 만든 것처럼요! 그래서 `std::cout << 60`이라고 쓰면 컴파일러가 `int`용을, `std::cout << 36.5`라고 쓰면 `double`용을 골라주는 것입니다. (`<<` 같은 연산자를 오버로딩하는 방법은 11편 `연산자 오버로딩`에서 직접 만들어볼게요!)  

### 0x01 - 3. When Overloading Fails

편리한 오버로딩에도 규칙이 있습니다. 컴파일러가 **고를 수 없는 상황**을 만들면 안 돼요!  

**첫째, 반환형만 다르게 만들 수는 없습니다.**  

```cpp
int get_speed() {
	return 60;
}

double get_speed() {          // 반환형만 다르게?
	return 60.5;
}

int main() {
	get_speed();              // 둘 중에 누구?
	return 0;
}
```

```
[컴파일 결과]
main.cpp:5:8: error: ambiguating new declaration of 'double get_speed()'
```

`get_speed();`라고만 쓰면 둘 중 누구를 부른 것인지 알 방법이 없겠죠? 그래서 오버로딩은 **매개변수의 자료형이나 개수**로만 구분합니다.  

**둘째, 딱 맞는 함수가 없어서 후보가 비등비등하면 에러가 납니다.**  

```cpp
#include <iostream>

void print(int value) {
	std::cout << "정수: " << value << '\n';
}

void print(double value) {
	std::cout << "실수: " << value << '\n';
}

int main() {
	print(10L);               // long 은 int? double?
	return 0;
}
```

```
[컴파일 결과]
main.cpp:12:14: error: call of overloaded 'print(long int)' is ambiguous
```

02편의 `count` 예제에서 봤던 `ambiguous(애매하다)`가 또 나왔네요! `long`은 `int`로도, `double`로도 바꿀 수 있는데, 컴파일러가 보기에는 둘 중 어느 쪽이 더 낫다고 할 수 없어서 포기한 것입니다. 이럴 때는 `print((int)10L)`처럼 형 변환으로 **직접 콕 집어주거나**, `long`을 받는 `print()`를 하나 더 만들어주면 됩니다. 👍  

### 0x01 - 4. How Does It Work?

그런데 컴퓨터는 이름이 똑같은 함수를 어떻게 구분해서 저장할까요? 🤔 사실 컴파일러가 우리 몰래 **함수 이름을 바꿔둡니다!** 위의 `print()` 세 개를 `g++`로 컴파일한 뒤 안을 들여다보면, 이름이 이렇게 바뀌어 있어요.  

|우리가 쓴 이름|g++가 붙인 이름|
|:---:|:---:|
|`print(int)`|`_Z5printi`|
|`print(double)`|`_Z5printd`|

가운데의 `5print`는 "이름이 5글자인 `print`", 맨 뒤의 `i`와 `d`는 각각 `int`와 `double`을 뜻합니다. 이렇게 매개변수 정보를 이름에 섞어 넣는 것을 `네임 맹글링(Name Mangling)`이라고 해요. 덕분에 겉으로는 같은 이름이어도 속으로는 **전부 다른 이름**이라 섞이지 않습니다. 나중에 C++ 프로그램을 리버싱할 때 이런 이상한 이름을 자주 만나게 될 테니, "아, 매개변수 정보구나!" 하고 알아두면 좋아요. 🕵️  

## 0x02. Default Argument

> "라떼 주세요." "네, 보통 사이즈 한 잔이요!" ☕

### 0x02 - 1. What is Default Argument?

카페에서 "라떼 주세요"라고만 말해도 점원은 알아서 **보통 사이즈 한 잔**을 줍니다. 특별히 원하는 게 있을 때만 "두 잔이요", "큰 걸로요" 하고 덧붙이면 되죠. 이렇게 **말하지 않으면 알아서 채워지는 값**을 함수에도 정해둘 수 있습니다. 바로 `기본 인자(Default Argument)`입니다!  

```cpp
#include <iostream>
#include <string>

void order(const std::string& menu, int count = 1, const std::string& size = "보통") {
	std::cout << menu << " " << count << "잔, 사이즈: " << size << '\n';
}

int main() {
	order("라떼");
	order("라떼", 2);
	order("라떼", 2, "크게");
	return 0;
}
```

```
[실행 결과]
라떼 1잔, 사이즈: 보통
라떼 2잔, 사이즈: 보통
라떼 2잔, 사이즈: 크게
```

매개변수 옆에 `= 1`, `= "보통"`처럼 적어두기만 하면 됩니다. 값을 넘기면 넘긴 값을, 안 넘기면 기본값을 쓰는 것이죠!  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1KBLxy3qG9pzXdhIhazvqPi1-aBwhZ_ro" alt="default_argument"></p>

### 0x02 - 2. Rules of Default Argument

**첫째, 기본값은 오른쪽부터 채워야 합니다.** 넘긴 값은 **왼쪽부터** 차례대로 들어가기 때문에, 가운데만 기본값을 주고 오른쪽을 비워두면 에러가 나요.  

```cpp
#include <string>

void order(const std::string& menu, int count = 1, const std::string& size) {
}

int main() {
	return 0;
}
```

```
[컴파일 결과]
main.cpp:3:71: error: default argument missing for parameter 3 of 'void order(const std::string&, int, const std::string&)'
```

같은 이유로, `order("라떼", , "크게")`처럼 가운데만 건너뛰고 부르는 것도 안 됩니다. 사이즈를 바꾸고 싶으면 앞의 개수도 꼭 적어줘야 해요. 그래서 **자주 바꾸는 매개변수일수록 왼쪽**에 두는 것이 좋습니다!  

**둘째, 함수 원형이 있다면 기본값은 원형에만 적습니다.** C 언어 시리즈 12편에서 `main()` 위에 적어두는 "목차"인 함수 원형을 배웠었죠? 기본값은 이 목차에 **한 번만** 적으면 됩니다. 아래쪽 정의에 또 적으면 에러가 나요.  

```cpp
#include <iostream>

void beep(int count = 1);          // 함수 원형(목차)에만 기본값!

int main() {
	beep();
	beep(3);
	return 0;
}

void beep(int count) {             // 여기에는 다시 쓰지 않기!
	std::cout << "경적 " << count << "번!" << '\n';
}
```

```
[실행 결과]
경적 1번!
경적 3번!
```

### 0x02 - 3. Overloading + Default Argument = Trouble?

오버로딩과 기본 인자를 같이 쓸 때는 조심해야 합니다. 아래의 `beep(3)`은 누구를 부른 걸까요?  

```cpp
#include <iostream>

void beep(int count) {
	std::cout << "경적 " << count << "번" << '\n';
}

void beep(int count, int volume = 5) {
	std::cout << "경적 " << count << "번, 크기 " << volume << '\n';
}

int main() {
	beep(3);                  // 위? 아래?
	return 0;
}
```

```
[컴파일 결과]
main.cpp:12:13: error: call of overloaded 'beep(int)' is ambiguous
```

첫 번째 함수도 딱 맞고, 두 번째 함수도 `volume`을 기본값으로 채우면 딱 맞습니다. 또 **애매하다**는 에러네요! 😅 이럴 때는 보통 첫 번째 함수를 지우고 기본 인자가 있는 함수 **하나만** 남기면 깔끔하게 해결됩니다.  

|이럴 때는|이걸 쓰자!|
|:---|:---:|
|자료형이나 하는 일이 **다를 때**|함수 오버로딩|
|하는 일은 같고, 일부 값만 **생략하고 싶을 때**|기본 인자|

## 0x03. inline Function

> 매크로 함수야, 이제 쉬어도 돼! 👋

C 언어 시리즈 18편에서 `#define SQUARE(x) ((x) * (x))` 같은 매크로 함수의 함정을 배웠습니다. 괄호를 아무리 잘 쳐도, `SQUARE(a++)`는 `((a++) * (a++))`로 바뀌어서 `a`가 **두 번** 증가해버렸죠. 한 줄 안에서 같은 변수를 두 번 바꾸는 이런 코드는 결과조차 장담할 수 없는 `정의되지 않은 동작(Undefined Behavior)`입니다. 😱  

C++에서는 이런 짧은 계산을 `inline` 함수로 만들면 됩니다.  

```cpp
#include <iostream>

inline int square(int x) {
	return x * x;
}

int main() {
	int a = 3;
	int result = square(a++);

	std::cout << "result = " << result << ", a = " << a << '\n';
	return 0;
}
```

```
[실행 결과]
result = 9, a = 4
```

`square()`는 글자 바꿔치기가 아니라 **진짜 함수**라서, `a++`은 딱 한 번만 실행되고 결과도 정확히 `9`가 나왔습니다. 자료형 검사도 제대로 받을 수 있고요!  

원래 `inline`은 "함수를 부르러 왔다 갔다 하는 시간을 아끼게, 함수 내용을 부른 자리에 **바로 끼워 넣어줘**"라는 부탁이었습니다. 그런데 요즘 컴파일러는 똑똑해서, `inline`이 있든 없든 끼워 넣을지 말지를 **스스로** 판단해요. 그래서 지금은 "이 함수는 여러 파일에 똑같이 들어 있어도 괜찮아!"라는 뜻으로 더 많이 쓰입니다. 헤더 파일에 함수를 통째로 적어두고 여러 `.cpp` 파일에서 `#include`하면 원래는 "똑같은 함수가 여러 개 있다(multiple definition)"는 에러가 나는데, `inline`을 붙이면 괜찮아집니다. 😉  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
기본 인자는 "말하지 않으면 알아서 채워지는 값"이라고 했죠? 그런데 그 기본값이 **안전하지 않은 값**이라면 어떻게 될까요? 🤔 <br><br>
`bool connect(const std::string& host, bool verify = false);` <br><br>
`verify`는 "접속한 서버가 진짜인지 확인할까?"라는 뜻인데, 기본값이 `false`입니다. 그러면 `connect("example.com")`이라고 쓴 개발자는 **확인을 건너뛰고 있다는 사실조차 모른 채** 프로그램을 완성하게 돼요. 에러도, 경고도 없이요! 😱 <br><br>
실제로 파이썬(Python)에서 비슷한 일이 있었습니다. 2.7.9와 3.4.3보다 오래된 버전의 표준 라이브러리는 `https://` 주소에 접속할 때 서버의 **인증서를 기본으로 확인하지 않았어요** [1][2]. 통신은 암호화되지만 상대가 진짜 서버인지는 확인하지 않으니, 공격자가 중간에 끼어들어 진짜 서버인 척할 수 있었습니다(`중간자 공격, Man-in-the-Middle`). 이 문제에는 `CVE-2014-9365`라는 번호가 붙었고 [2], 기본값을 바꾸자는 제안서에는 "많은 파이썬 사용자가 이런 확인을 안 한다는 사실을 몰랐다고 말한다"는 내용이 담겨 있습니다 [1]. 결국 2.7.9와 3.4.3부터는 **기본으로 확인하도록** 바뀌었죠. <br><br>
이렇게 안전하지 않은 기본값을 두는 문제는 `CWE-1188`이라는 약점 번호로도 정리되어 있습니다 [3]. <br>
👉 대부분의 사람은 **기본값을 그대로 씁니다.** 그래서 기본값은 항상 **안전한 쪽**(`verify = true`)으로 정하고, 위험한 선택은 꼭 직접 적어야만 할 수 있게 만드세요! 🔐

</div>

## 0x04. Conclusion

이번 포스팅에서는 `함수 오버로딩(Function Overloading)`과 `기본 인자(Default Argument)`, 그리고 `inline` 함수에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- 매개변수의 **자료형이나 개수**가 다르면 같은 이름의 함수를 여러 개 만들 수 있다!
- 반환형만 다른 건 안 된다! 고르기 애매하면 `ambiguous` 에러!
- `cout`이 자료형을 알아서 출력한 비밀도 **오버로딩**! 🎉
- 기본 인자는 말 안 하면 채워지는 값! **오른쪽부터**, 원형이 있으면 **원형에만**! ☕
- 짧은 계산은 매크로 함수 대신 `inline` 함수로!
- 기본값은 언제나 **안전한 쪽**으로! (파이썬 HTTPS 이야기 잊지 말기 🔐)

이제 함수 이름을 짓느라 머리 아플 일이 확 줄었습니다! 이름 하나로 여러 일을 해내는 똑똑한 함수들에게 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 C 언어의 `malloc()`과 `free()`를 대신하는 C++ 스타일의 동적 메모리, `new`와 `delete`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x05. References

<div class="references">

[1] A. Gaynor, "PEP 476 – Enabling certificate verification by default for stdlib http clients," *Python Enhancement Proposals*, Aug. 28, 2014. [Online]. Available: https://peps.python.org/pep-0476/<br>
[2] Canonical, "CVE-2014-9365," *Ubuntu Security*, Dec. 12, 2014. [Online]. Available: https://ubuntu.com/security/CVE-2014-9365<br>
[3] MITRE, "CWE-1188: Initialization of a Resource with an Insecure Default," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/1188.html

</div>
