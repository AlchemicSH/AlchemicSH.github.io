---
title: "[C++] 16. Exception Handling"
description: "05편부터 계속 울리던 비상벨, 드디어 받아봅시다! try와 catch, throw로 직접 예외 던지기, 함수를 뛰어넘어 날아가는 예외와 알아서 반납되는 메모리, 나만의 예외 만들기, 문이 열린 채로 고장 나는 위험한 코드, 그리고 처리하지 않은 예외 하나 때문에 37초 만에 부서진 로켓 이야기까지."
date: 2026-12-25
category: Programming
subcategory: C++
tags: [C++, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 프로그램이 울리는 비상벨을 받아서 처리하는 방법, 예외 처리(Exception Handling)에 대해 알아보도록 하겠습니다! 05편부터 울리던 그 벨, 이제 우리가 받을 차례입니다! 🚨

</div>

```cpp
#include <iostream>
#include <stdexcept>
#include <vector>

int main() {
	std::vector<int> scores = {80, 95, 70};

	try {
		std::cout << scores.at(5) << '\n';     // 5번 칸은 없는데?
	} catch (const std::out_of_range& e) {
		std::cout << "그런 칸은 없어요!" << '\n';
	}

	std::cout << "프로그램은 계속됩니다!" << '\n';
	return 0;
}
```

```
[실행 결과]
그런 칸은 없어요!
프로그램은 계속됩니다!
```

## 0x01. Answering the Alarm
------

> 비상벨이 울리면 받아야지! 📞

### 0x01 - 1. try and catch

지금까지 비상벨을 두 번 만났습니다. 05편에서는 메모리를 못 빌려서 `std::bad_alloc`이, 13편에서는 없는 칸을 꺼내려다 `std::out_of_range`가 울렸죠. 두 번 다 `terminate called after...`라는 무서운 말과 함께 프로그램이 **그대로 죽어버렸습니다.** 💀  

벨을 받아줄 사람이 **아무도 없었기 때문**이에요! 맨 위의 예제는 13편과 똑같은 실수를 했는데도 죽지 않고 끝까지 실행됐죠?  

- `try` : "여기서 문제가 생길 수도 있어요. **일단 해볼게요!**"
- `catch` : "문제가 생기면 **제가 받을게요!**"

`catch` 옆의 괄호에는 **어떤 벨을** 받을지 적습니다. 문제가 없으면 `catch`는 그냥 건너뛰고요.  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: G++ (MinGW-w64, MSYS2 UCRT64)
```

### 0x01 - 2. throw

벨을 **직접 울릴 수도** 있습니다! 사탕을 친구들에게 똑같이 나눠주는 함수를 만들어볼게요. 친구가 0명이면 나눌 수가 없겠죠? 🍬  

```cpp
#include <iostream>
#include <stdexcept>

int divide(int candies, int friends) {
	if (friends == 0) {
		throw std::invalid_argument("나눠줄 친구가 없어요!");
	}
	return candies / friends;
}

int main() {
	try {
		std::cout << divide(10, 2) << "개씩!" << '\n';
		std::cout << divide(10, 0) << "개씩!" << '\n';
		std::cout << "이 줄은 실행될까요?" << '\n';
	} catch (const std::invalid_argument& e) {
		std::cout << "문제 발생: " << e.what() << '\n';
	}
	return 0;
}
```

```
[실행 결과]
5개씩!
문제 발생: 나눠줄 친구가 없어요!
```

`throw`는 말 그대로 예외를 **던지는** 것입니다. ⚾ 던지면 그 순간 하던 일을 전부 멈추고, 받아줄 `catch`를 찾아 떠나요. 그래서 `"이 줄은 실행될까요?"`는 끝내 출력되지 않았습니다. 던질 때 적어둔 설명은 `e.what()`으로 꺼내 볼 수 있고요!  

"그냥 `-1`을 돌려주면 안 되나요?" 🤔 C 언어에서는 그렇게 많이 합니다. 그런데 돌려받은 쪽이 **확인을 깜빡하면** `-1개씩!`이라고 출력하면서 태연하게 넘어가 버려요. 예외는 다릅니다. 아무도 안 받으면 프로그램이 멈추니까, **못 본 척할 수가 없습니다!**  

### 0x01 - 3. Flying Through Functions

예외를 꼭 **바로 옆에서** 받을 필요는 없습니다. 받아줄 사람이 나올 때까지 함수를 거슬러 올라가거든요!  

```cpp
#include <iostream>
#include <stdexcept>

void read_sensor() {
	throw std::runtime_error("센서가 대답하지 않아요!");
}

void check_engine() {
	read_sensor();                       // try도 catch도 없음
	std::cout << "엔진 정상!" << '\n';
}

int main() {
	try {
		check_engine();
	} catch (const std::runtime_error& e) {
		std::cout << "main이 받음: " << e.what() << '\n';
	}
	return 0;
}
```

```
[실행 결과]
main이 받음: 센서가 대답하지 않아요!
```

<p align="center"><img src="https://lh3.googleusercontent.com/d/1FnOR4c_UIvMyLSj3CEPuWO4Wp_lKUzE-" alt="exception_flight"></p>

`check_engine()`에는 `try`도 `catch`도 없으니, 예외는 그냥 통과해서 `main()`까지 날아갔습니다. "엔진 정상!"은 출력되지 않았고요. 센서를 못 읽었는데 정상이라고 하면 큰일이니까, **딱 맞는 동작**입니다! 👍  

덕분에 문제를 **발견하는 곳**과 **해결하는 곳**을 나눌 수 있습니다. 센서는 "나 고장 났어요!"라고 외치기만 하고, 화면에 경고등을 켤지 차를 세울지는 위에서 결정하는 거죠. 🚗  

## 0x02. Cleaning Up on the Way Out

> 나갈 때는 정리하고 나가자! 🧹

### 0x02 - 1. RAII to the Rescue

함수 중간에 갑자기 날아가 버리면, 빌려둔 것들은 어떻게 될까요? 05편에서는 중간에 `return`만 해도 메모리 누수가 생겼었죠. 😨  

```cpp
#include <iostream>
#include <stdexcept>
#include <string>

class Rental {
public:
	Rental(const std::string& name) : name(name) {
		std::cout << name << " 빌림" << '\n';
	}
	~Rental() {
		std::cout << name << " 반납" << '\n';
	}

	Rental(const Rental&) = delete;
	Rental& operator=(const Rental&) = delete;

private:
	std::string name;
};

void drive() {
	Rental car("Avante");
	Rental navi("내비게이션");

	throw std::runtime_error("타이어 펑크!");
}

int main() {
	try {
		drive();
	} catch (const std::exception& e) {
		std::cout << "사고 접수: " << e.what() << '\n';
	}
	return 0;
}
```

```
[실행 결과]
Avante 빌림
내비게이션 빌림
내비게이션 반납
Avante 반납
사고 접수: 타이어 펑크!
```

걱정 마세요! 예외가 함수를 떠나기 전에, 그 안에 있던 객체들의 **소멸자가 전부 불립니다.** 07편에서 배운 대로 **태어난 순서의 반대**로 깔끔하게 반납되고, 그다음에야 `catch`가 실행됐어요. 이 과정을 `스택 되감기(Stack Unwinding)`라고 부릅니다. 📼  

단, 이 마법은 **객체에게 맡긴 것**에만 통합니다! `new`로 빌려서 그냥 포인터로 들고 있었다면, `delete`까지 가지 못하고 날아가서 메모리가 새어버려요. 07편에서 "빌린 것은 객체에게 맡기자!"라고 했던 `RAII`가 C++에서 그렇게 중요한 이유가 바로 이것입니다.  

### 0x02 - 2. Promise Not to Throw

"이 함수는 **절대로** 예외를 던지지 않아요!"라고 약속할 수도 있습니다. 괄호 뒤에 `noexcept`를 붙이면 돼요. 그런데 약속을 어기면...?  

```cpp
#include <iostream>
#include <stdexcept>

void beep() noexcept {
	throw std::runtime_error("삐빅?!");
}

int main() {
	try {
		beep();
	} catch (const std::exception& e) {
		std::cout << "잡았다!" << '\n';
	}
	return 0;
}
```

```
[실행 결과]
terminate called after throwing an instance of 'std::runtime_error'
  what():  삐빅?!
```

`catch`가 있는데도 받지 못하고 **프로그램이 죽었습니다!** 💀 `noexcept`는 "만약 던지면 나를 죽여도 좋다"는 비장한 약속인 셈이에요. 그러니 정말로 확실할 때만 붙이세요!  

그리고 **소멸자**는 아무 말을 안 해도 보통 `noexcept`입니다. 정리하러 온 소멸자가 또 사고를 치면 곤란하니까, 소멸자 안에서는 예외를 밖으로 던지지 마세요! 🙅  

## 0x03. Catching the Right Way

> 받는 데도 요령이 있다! 🧤

### 0x03 - 1. The Exception Family

사용자가 입력한 글자를 숫자로 바꿔주는 `std::stoi`로 여러 가지 문제를 만나보겠습니다.  

```cpp
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>

int main() {
	std::vector<std::string> inputs = {"27", "스물일곱", "99999999999"};

	for (const std::string& input : inputs) {
		try {
			int age = std::stoi(input);
			std::cout << age << "살이시군요!" << '\n';
		} catch (const std::invalid_argument& e) {
			std::cout << "숫자로 적어주세요!" << '\n';
		} catch (const std::exception& e) {
			std::cout << "다른 문제가 생겼어요: " << e.what() << '\n';
		}
	}
	return 0;
}
```

```
[실행 결과]
27살이시군요!
숫자로 적어주세요!
다른 문제가 생겼어요: stoi
```

`catch`는 여러 개를 이어 붙일 수 있고, **위에서부터** 차례로 맞는지 확인합니다. 마지막 `99999999999`는 숫자가 맞지만 `int`에 담기에는 너무 커서 `std::out_of_range`가 날아왔어요. 그런데 `std::exception`이 받았죠?  

09편에서 배운 `상속` 덕분입니다! 표준 라이브러리의 예외들은 모두 `std::exception`의 **자식**이라서, 부모로 받으면 전부 받을 수 있어요. 👨‍👩‍👧‍👦  

|예외|언제 울릴까?|
|:---|:---|
|`std::out_of_range`|없는 칸이나 이름표를 `at()`으로 꺼낼 때|
|`std::invalid_argument`|말이 안 되는 값을 받았을 때|
|`std::bad_alloc`|`new`가 메모리를 빌리지 못했을 때|
|`std::runtime_error`|실행하다가 생긴 그 밖의 문제 (직접 던질 때 자주 써요!)|
|`std::exception`|**모두의 부모님**|

그래서 순서가 중요합니다! 부모인 `std::exception`을 맨 위에 적으면 혼자서 다 받아버려서, 아래의 자식들은 **일할 기회가 없어요.** 👉 **자세한 것(자식)부터, 넓은 것(부모)은 나중에!**  

(참고로 `std::stoi("27살")`은 앞의 `27`만 읽고 **예외 없이** 통과합니다. 입력을 꼼꼼하게 검사해야 한다면 주의하세요! ⚠️)  

### 0x03 - 2. Always Catch by Reference

지금까지 `catch`에 계속 `const ...&`를 붙였습니다. 빼먹으면 어떻게 될까요?  

```cpp
#include <iostream>
#include <stdexcept>

int main() {
	try {
		throw std::runtime_error("센서 고장!");
	} catch (std::exception e) {               // & 를 깜빡!
		std::cout << "값으로: " << e.what() << '\n';
	}

	try {
		throw std::runtime_error("센서 고장!");
	} catch (const std::exception& e) {
		std::cout << "참조로: " << e.what() << '\n';
	}
	return 0;
}
```

```
[실행 결과]
값으로: std::exception
참조로: 센서 고장!
```

"센서 고장!"이라는 설명이 **사라졌습니다!** ✂️ 어디서 본 것 같죠? 09편의 `객체 슬라이싱`입니다! 자식(`runtime_error`)을 부모의 **값**으로 받으니 자식 부분이 싹둑 잘려나간 거예요. `SEI CERT`에도 예외는 **참조로 받으라**는 규칙(ERR61-CPP)이 있습니다 [1]. `-Wall`을 켜면 G++도 경고해주고요!  

### 0x03 - 3. My Own Exception

상속을 이용하면 **나만의 예외**도 만들 수 있습니다. 설명뿐만 아니라 **몇 번 센서**에서 문제가 생겼는지도 같이 담아볼게요!  

```cpp
#include <iostream>
#include <stdexcept>
#include <string>

class SensorError : public std::runtime_error {
public:
	SensorError(const std::string& message, int id)
		: std::runtime_error(message), id(id) {
	}

	int get_id() const {
		return id;
	}

private:
	int id;
};

int main() {
	try {
		throw SensorError("값이 이상해요!", 3);
	} catch (const SensorError& e) {
		std::cout << e.get_id() << "번 센서: " << e.what() << '\n';
	}
	return 0;
}
```

```
[실행 결과]
3번 센서: 값이 이상해요!
```

`std::runtime_error`를 물려받아서 `what()`은 공짜로 얻고, `get_id()`만 추가했습니다. 이름만 봐도 무슨 문제인지 알 수 있으니 받는 쪽에서도 훨씬 편하겠죠? 😎  

### 0x03 - 4. When Not to Throw

예외는 이름 그대로 **예외적인 일**에만 쓰세요! 14편의 `menu.find()`는 없는 메뉴를 찾아도 예외를 던지지 않고 `end()`를 돌려줬습니다. 손님이 없는 메뉴를 물어보는 것은 **늘 있는 일**이니까요. ☕  

- 늘 있는 일 👉 `if`로 확인하고 돌려주는 값으로 알리기
- 함수가 **맡은 일을 해낼 수 없을 때** 👉 예외 던지기

아예 예외를 쓰지 않기로 정한 곳도 있습니다. 구글의 C++ 스타일 가이드에는 **"우리는 C++ 예외를 쓰지 않는다"** 고 적혀 있어요 [2]. 예외가 나빠서가 아니라, 이미 있는 코드가 예외를 고려하지 않고 만들어졌기 때문이라고 합니다. 처음부터 다시 만든다면 아마 달랐을 거라고도 하고요 [2]. 회사나 프로젝트에 들어가면 **그곳의 규칙**부터 확인하세요!  

## 0x04. Failing Safely

> 고장 나더라도 안전하게! 🔒

### 0x04 - 1. The Door That Fails Open

이 코드에는 아주 위험한 문제가 숨어 있습니다. 찾아보세요! 🕵️  

```cpp
#include <iostream>
#include <stdexcept>

bool check_password() {
	throw std::runtime_error("서버에 연결할 수 없어요!");
}

int main() {
	bool allowed = true;                 // 일단 통과시켜 놓고...

	try {
		allowed = check_password();
	} catch (const std::exception& e) {
		// 나중에 처리해야지~
	}

	std::cout << (allowed ? "어서 오세요!" : "들어올 수 없어요!") << '\n';
	return 0;
}
```

```
[실행 결과]
어서 오세요!
```

비밀번호를 확인하는 서버가 고장 났는데 **문이 활짝 열렸습니다!** 😱 범인은 두 명이에요.  

- `bool allowed = true;` : **일단 통과**로 시작해서, 확인하다가 예외가 나면 `true`가 그대로 남습니다.
- 텅 빈 `catch` : 비상벨을 받아놓고 **조용히 꺼버렸습니다.** 문제가 있었다는 사실조차 아무도 몰라요!

<p align="center"><img src="https://lh3.googleusercontent.com/d/1-G5tbytP6nYTyHRWx_MWIpN6Sw5LbgMl" alt="fail_open_closed"></p>

고장 났을 때 문이 열리는 것을 `페일 오픈(Fail Open)`, 잠기는 것을 `페일 클로즈드(Fail Closed)`라고 합니다. 고치는 방법은 간단해요! `false`로 시작하고, `catch`에서는 **기록이라도 남기는 것**입니다.  

(물론 불이 났을 때의 비상구처럼 **열려야 안전한** 문도 있습니다. 중요한 것은 고장 났을 때 어떻게 될지를 **미리 정해두는 것**이에요! 🚪)  

### 0x04 - 2. Thirty-Seven Seconds

1996년 6월 4일, 유럽의 새 로켓 `아리안 5(Ariane 5)`가 첫 비행을 떠났습니다. 그리고 약 **37초** 뒤, 갑자기 방향을 틀더니 하늘에서 부서지고 말았어요 [3]. 원인은 놀랍게도 **처리하지 않은 예외 하나**였습니다. 🚀  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1lRrur-SntSMpodV--7sEYg-WoJJlbLS5" alt="ariane5"></p>

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
사고 조사 보고서에 적힌 내용을 따라가 볼까요 [3]? <br><br>
1️⃣ 로켓의 자세를 재는 장치가 **64비트 실수를 16비트 정수로** 바꾸려고 했습니다. 그런데 값이 너무 커서 들어가지 않았어요. (C 언어 시리즈 06편에서 배운 자료형의 범위 이야기입니다!) <br>
2️⃣ 예외가 발생했지만 **받아줄 코드가 없었습니다.** 위험할 수 있는 변수 7개 중 3개는 보호하지 않은 채로 두었거든요. <br>
3️⃣ 장치가 멈췄습니다. 똑같은 예비 장치가 있었지만, **똑같은 프로그램**이라 똑같은 이유로 먼저 멈춰 있었어요. <br>
4️⃣ 멈춘 장치가 내보낸 **고장 정보**를 로켓의 컴퓨터가 **진짜 비행 데이터로 착각**했고, 로켓은 급하게 방향을 틀다가 부서졌습니다. <br><br>
더 안타까운 점은, 문제의 계산이 **발사한 뒤에는 필요도 없는** 기능이었다는 것입니다 [3]. 이전 로켓인 `아리안 4`에서 쓰던 것과 거의 같은 장치를 가져온 것이었어요. "예전에 잘 됐으니까 괜찮겠지!"가 얼마나 위험한지 보여주는 이야기입니다. 😢 <br><br>
보안에서도 마찬가지예요! 웹 보안 위험 순위로 유명한 `OWASP Top 10`은 2025년 판에 **"예외적인 상황을 잘못 처리하는 것"** 을 새로운 항목으로 넣었습니다 [4]. 방금 본 `페일 오픈`(CWE-636)도 여기에 들어 있고, 데이터베이스 에러 메시지를 사용자에게 **그대로 보여줘서** 공격의 힌트를 주는 경우도 예시로 나옵니다. <br><br>
👉 기억할 것 세 가지! <br>
🚪 확인이 **끝나기 전까지는 거절**하기 (`false`로 시작!) <br>
📝 `catch`를 **비워두지 않기**. 자세한 내용은 개발자가 보는 기록에만! <br>
🙊 사용자에게는 `e.what()`을 그대로 보여주지 말고 "잠시 후 다시 시도해주세요" 정도만! 🔐

</div>

## 0x05. Conclusion

이번 포스팅에서는 C++의 `예외 처리`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- `try`는 일단 해보기, `throw`는 던지기, `catch`는 받기! ⚾
- 예외는 받아줄 `catch`를 찾을 때까지 **함수를 거슬러** 올라간다!
- 날아가는 길에 객체들의 **소멸자가 전부** 불린다! 그러니 빌린 것은 객체에게 맡기기! 🧹
- `noexcept`는 비장한 약속! 어기면 프로그램이 죽는다! 💀
- 받을 때는 **`const` 참조**로, **자식부터 부모 순서로**!
- 늘 있는 일은 `if`로, **맡은 일을 못 해낼 때만** 예외로!
- 고장 나면 **잠기게** 만들고, `catch`는 비워두지 않기! (로켓의 37초 잊지 말기 🔐)

이제 비상벨이 울려도 당황하지 않습니다! 침착하게 벨을 받아낸 우리 모두에게 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 `delete`를 깜빡할 걱정을 영원히 없애주는 똑똑한 포인터, `스마트 포인터(Smart Pointer)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x06. References

<div class="references">

[1] Carnegie Mellon University SEI, "ERR61-CPP. Catch exceptions by lvalue reference," *SEI CERT C++ Coding Standard*. [Online]. Available: https://wiki.sei.cmu.edu/confluence/spaces/cplusplus/pages/88046409/ERR61-CPP.+Catch+exceptions+by+lvalue+reference<br>
[2] Google, "Exceptions," *Google C++ Style Guide*. [Online]. Available: https://google.github.io/styleguide/cppguide<br>
[3] J. L. Lions et al., "ARIANE 5: Flight 501 Failure," *Report by the Inquiry Board*, Paris, Jul. 19, 1996. [Online]. Available: https://www-users.cse.umn.edu/~arnold/disasters/ariane5rep.html<br>
[4] OWASP Foundation, "A10:2025 Mishandling of Exceptional Conditions," *OWASP Top 10:2025*. [Online]. Available: https://owasp.org/Top10/2025/A10_2025-Mishandling_of_Exceptional_Conditions/

</div>
