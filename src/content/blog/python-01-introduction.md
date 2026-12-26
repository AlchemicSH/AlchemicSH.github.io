---
title: "[Python] 01. Introduction"
description: "C와 C++ 다음은 Python! 크리스마스 연휴의 취미에서 시작된 Python의 역사, 컴파일러와 인터프리터의 차이, 설치부터 첫 Hello World, 그리고 '메모리 안전 언어'인 Python 속에 숨어 있던 C 코드 취약점 이야기까지."
date: 2026-12-26
category: Programming
subcategory: Python
tags: [Python, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
C 언어와 C++ 시리즈에 이어서, 오늘부터는 새로운 Python 시리즈를 시작합니다! <br>
본 포스팅에서는 Python이 무엇인지, C/C++과 무엇이 다른지 알아보고, 직접 설치해서 첫 프로그램까지 실행해보도록 하겠습니다!

</div>

```python
print("hello world!")
```

네, 이게 **전부**입니다. 😆 `#include`도, `main()`도, 세미콜론(`;`)도 없어요!  

## 0x01. What is Python?
------

> 크리스마스에 심심해서 만든 언어가 세계 1위?! 🎄

### 0x01 - 1. Birth of Python

1989년 12월, 네덜란드의 프로그래머 `귀도 반 로섬(Guido van Rossum)`은 크리스마스 연휴를 앞두고 있었습니다. 연구소는 문을 닫고, 시간은 많고... 그래서 연휴 동안 할 **취미 프로젝트**로 새로운 언어를 만들기 시작했습니다 [1]. 그 언어가 바로 `Python(파이썬)`이에요! 🎅  

그럼 이름은 왜 Python일까요? python은 영어로 비단뱀이라는 뜻이지만, 사실 뱀에서 따온 이름이 아닙니다. 귀도가 좋아하던 영국의 코미디 프로그램 `Monty Python's Flying Circus`에서 가져온 이름이에요 [1][2]. "짧고, 독특하고, 살짝 신비로운 이름"이 필요했다고 합니다 [2]. 😂  

### 0x01 - 2. Python 2 and Python 3

Python이 걸어온 길을 한눈에 정리해보면 이렇습니다!  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1aiJNz3mdAMPvBavXa73bPRb-ABpSSkSz" alt="History_of_Python"></p>

여기서 꼭 기억할 것은 `Python 2`와 `Python 3`의 차이입니다. 2008년에 나온 Python 3은 언어를 깔끔하게 다시 다듬으면서, 일부러 Python 2와 **호환되지 않게** 만들어졌어요 [3]. 그래서 Python 2 코드는 Python 3에서 그대로 실행되지 않을 수 있습니다.  

|구분|Python 2|Python 3|
|:---:|:---:|:---:|
|출력|`print "hello"`|`print("hello")`|
|`7 / 2`의 결과|`3`|`3.5`|
|지원|2020년 1월 1일에 종료 [4]|지금도 계속 발전 중!|

인터넷에서 찾은 예제에 `print "hello"`처럼 **괄호가 없으면** Python 2 시절의 오래된 코드입니다. Python 2는 이제 보안 문제가 발견되어도 고쳐지지 않으니까 [4], 우리는 당연히 Python 3으로 배웁니다! 👍  

### 0x01 - 3. Where is Python Used?

Python은 프로그래밍 언어 인기 순위인 TIOBE 지수에서 2026년 12월 기준 **1위**입니다 [5]. 어디에 쓰이길래 이렇게 인기가 많을까요?  

- 🤖 인공지능과 데이터 분석 (예: PyTorch, pandas)
- 🌐 웹 서버 (예: Django, Flask)
- ⚙️ 반복되는 일을 대신 해주는 업무 자동화
- 🚗 자동차 네트워크 테스트 (예: CAN 메시지를 주고받는 python-can)
- 🔐 그리고 **사이버보안**! 패킷을 만드는 Scapy, CTF에서 많이 쓰는 pwntools처럼 유명한 보안 도구들이 Python으로 만들어졌어요

보안을 공부한다면 Python은 언젠가 꼭 만나게 되는 친구입니다. 😎  

## 0x02. C/C++ vs Python

> 번역가와 통역사의 차이! 🗣️

### 0x02 - 1. Compiler vs Interpreter

C 언어 시리즈 01편에서, 우리가 쓴 코드를 컴퓨터가 읽을 수 있는 말로 바꿔주는 것이 `컴파일러(Compiler)`라고 배웠죠? Python은 `인터프리터(Interpreter)`라는 프로그램이 코드를 읽고 **바로 실행**해줍니다.  

외국어 책에 비유하면 이해하기 쉬워요!  

- 📖 **컴파일러는 번역가** : 책 한 권을 전부 번역해서 새 책(`.exe`)으로 만들어줍니다. 만드는 데 시간이 걸리지만, 한번 만들어두면 빠르게 읽을 수 있어요.
- 🗣️ **인터프리터는 통역사** : 옆에서 한 문장씩 바로바로 통역해줍니다. 기다릴 필요 없이 시작할 수 있지만, 읽을 때마다 통역사가 옆에 있어야 해요.

<p align="center"><img src="https://lh3.googleusercontent.com/d/1flK1_wRcLRpj18tYLdqk_AOPT9SGx1Iy" alt="compiler_vs_interpreter"></p>

(조금 더 정확히 말하면, Python도 실행하기 전에 코드를 `바이트코드(Bytecode)`라는 중간 단계의 언어로 한번 바꾼 다음 [6], 그것을 하나씩 실행합니다. 통역사가 말하기 전에 책을 쓱 훑어보며 자기만의 메모를 만드는 셈이죠! 📝)  

### 0x02 - 2. Pros and Cons

|구분|C / C++|Python|
|:---:|:---|:---|
|실행 방법|컴파일해서 만든 실행 파일을 실행|인터프리터가 코드를 바로 실행|
|실행 속도|빠름 🚀|계산이 많으면 느린 편 🐢|
|개발 속도|준비할 것이 많음|짧은 코드로 금방 만듦 ⚡|
|자료형|`int speed = 60;`처럼 직접 적음|`speed = 60`이면 끝|
|메모리|직접 챙기거나 도구에게 맡김|알아서 정리해줌|
|코드 묶음|중괄호 `{ }`|**들여쓰기**|

"느린데 인공지능에는 어떻게 쓰지?"라는 생각이 들 수 있어요. 비밀은 **역할 나누기**입니다! PyTorch 같은 도구들은 무거운 계산을 C++ 등으로 만들어두고, Python은 "이거 계산해줘!"라고 시키는 역할을 맡거든요. C/C++과 Python은 경쟁자가 아니라 **좋은 팀**입니다. 🤝  

### 0x02 - 3. A Taste of Python

얼마나 짧아지는지 맛보기로 하나 보여드릴게요! 점수의 평균을 구하는 프로그램입니다. 먼저 C 언어 버전이에요.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int score[3] = {80, 95, 77};
	int sum = 0;
	int i;

	for (i = 0; i < 3; i++) {
		sum += score[i];
	}

	printf("평균: %.1f\n", (double)sum / 3);
	return 0;
}
```

```
[실행 결과]
평균: 84.0
```

Python으로 쓰면 이렇게 됩니다.  

```python
scores = [80, 95, 77]
print("평균:", sum(scores) / len(scores))
```

```
[실행 결과]
평균: 84.0
```

단 **두 줄**! 😍 "점수들의 합(`sum`)을 개수(`len`)로 나눠서 출력해줘"라고 영어처럼 읽히죠?  

하나만 더! C++ 시리즈 01편에서 `"C0D3_S 화이팅!"`의 길이가 17바이트로 나왔던 것, 기억나시나요? 한글 한 글자가 3바이트였기 때문이었죠.  

```python
print(len("C0D3_S 화이팅!"))
```

```
[실행 결과]
11
```

Python은 바이트가 아니라 **글자 수**를 세어줍니다. 우리가 눈으로 세는 것과 똑같이 11글자예요! 🎉  

## 0x03. Installing Python

> 이제 직접 설치해보자! 🛠️

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 Python: Python 3.15
```

### 0x03 - 1. Python Install Manager

예전에는 설치 파일(`.exe`)을 받아서 설치했지만, 요즘 Windows에서는 `Python 설치 관리자(Python Install Manager)`를 사용합니다. 기존 방식의 설치 파일은 Python 3.16부터 나오지 않을 예정이에요 [7].  

1️⃣ `Microsoft Store`에서 **Python Install Manager**를 검색해서 설치하거나, 공식 홈페이지 [python.org/downloads](https://www.python.org/downloads/)에서 내려받아 설치합니다. 두 가지는 똑같은 프로그램이에요 [8].  

2️⃣ 터미널(PowerShell)을 **새로 열고** 아래 명령어를 입력합니다.  

```
python --version
```

설치된 Python이 하나도 없으면, 이때 최신 버전을 알아서 설치해줍니다 [8].  

3️⃣ `Python 3.15.3`처럼 버전이 나오면 성공! 🎉 (숫자는 설치한 시기에 따라 조금 다를 수 있어요. 앞의 `3.15`가 같다면 마지막 숫자는 신경 쓰지 않으셔도 됩니다.)  

<div class="notice">

💡 **`python`을 입력했는데 Microsoft Store가 열리거나 명령을 찾을 수 없다고 나온다면?** <br>
시작 메뉴에서 **앱 실행 별칭 관리**(Manage app execution aliases)를 검색해서 열고, `Python (default)` 항목이 켜져 있는지 확인해보세요. 이미 켜져 있다면 껐다가 다시 켜면 됩니다 [8]. <br><br>
🐧 macOS나 Linux에서는 보통 `python` 대신 `python3`이라고 입력합니다!

</div>

### 0x03 - 2. Talking to Python

터미널에 `python`이라고만 입력해볼까요? 그러면 `>>>` 표시가 나타납니다. 여기에 코드를 한 줄 적고 Enter를 누르면 **바로 대답**해줘요!  

```
>>> 1 + 1
2
>>> 2 ** 100
1267650600228229401496703205376
>>> "보안" * 3
'보안보안보안'
>>> exit()
```

이렇게 한 줄씩 대화하는 방식을 `대화형 모드` 또는 `REPL`이라고 합니다. 계산기처럼 쓰기에도 정말 좋아요! 🧮  

`2 ** 100`은 "2를 100번 곱하기"인데, C 언어의 `int`였다면 진작에 넘쳐버렸을 숫자입니다. Python의 정수는 자릿수가 필요한 만큼 **알아서 늘어나기** 때문에 거뜬해요. 이 이야기는 03편에서 자세히 해볼게요!  

## 0x04. Hello World in Python

> Python으로 첫 인사를 해보자! 👋

### 0x04 - 1. Hello World

대화형 모드는 끄면 내용이 사라지기 때문에, 진짜 프로그램은 파일로 저장합니다. Python 파일의 확장자는 `.py`예요.  

1️⃣ VS Code의 확장(Extensions) 메뉴에서 `Python`을 검색하고, **Microsoft**가 만든 것인지 확인한 뒤 설치합니다.  
2️⃣ `main.py` 파일을 만들고 아래 코드를 적습니다.  

```python
print("hello world!")
```

3️⃣ VS Code의 터미널에서 실행합니다.  

```
python main.py
```

```
[실행 결과]
hello world!
```

`g++`로 컴파일하고 `main.exe`를 실행하던 두 단계가, `python main.py` 한 단계로 줄었습니다!  

### 0x04 - 2. What Disappeared?

|C++|Python|
|:---|:---|
|`#include <iostream>`|필요 없음! `print()`는 처음부터 준비되어 있어요|
|`int main() { ... }`|필요 없음! 파일의 **맨 위부터** 차례대로 실행해요|
|`std::cout << "hello world!" << '\n';`|`print("hello world!")`|
|문장 끝의 `;`|필요 없음! **줄이 바뀌면** 문장이 끝나요|
|`// 주석`|`# 주석`|

`print()`는 줄바꿈도 알아서 해줍니다. `\n`을 깜빡할 일이 없어요!  

### 0x04 - 3. When It Goes Wrong

통역사 방식이라 생기는 재밌는 특징이 있습니다. 두 번째 줄에 일부러 오타를 내볼게요. (`print`에서 `i`가 빠졌습니다!)  

```python
print("hello world!")
prnt("bye world!")
```

```
[실행 결과]
hello world!
Traceback (most recent call last):
  File "C:\python\main.py", line 2, in <module>
    prnt("bye world!")
    ^^^^
NameError: name 'prnt' is not defined. Did you mean: 'print'?
```

첫 번째 줄은 **이미 실행됐고**, 두 번째 줄에서 멈췄습니다! C++이었다면 컴파일 에러가 나서 실행 파일조차 만들어지지 않았을 텐데 말이죠.  

에러 메시지는 **맨 아래 줄부터** 읽으면 쉽습니다.  

- `NameError` : 그런 이름은 모르겠어요!
- `Did you mean: 'print'?` : 혹시 `print`를 말한 거예요? (친절하죠? 🥹)
- `line 2` : 두 번째 줄에서 문제가 생겼어요!

다만 괄호를 닫지 않은 것처럼 **문법 자체가** 틀리면 첫 줄도 실행되지 않습니다.  

```python
print("hello world!")
print("bye world!"
```

```
[실행 결과]
  File "C:\python\main.py", line 2
    print("bye world!"
         ^
SyntaxError: '(' was never closed
```

통역사가 말을 시작하기 전에 책을 한번 훑어본다고 했었죠? 그때 문장이 이상하다는 것을 발견했기 때문이에요. 👀  

⚠️ 여기서 중요한 교훈! 이름을 잘못 쓴 것 같은 실수는 **그 줄이 실행될 때까지** 드러나지 않습니다. "실행됐으니까 문제없네!"가 아니라, 모든 부분을 직접 실행해보며 확인하는 습관이 필요해요.  

### 0x04 - 4. Spaces Matter

Python에서는 줄 앞의 **빈칸**도 문법입니다! 아무 이유 없이 띄어 쓰면 에러가 나요.  

```python
print("hello world!")
    print("bye world!")
```

```
[실행 결과]
  File "C:\python\main.py", line 2
    print("bye world!")
IndentationError: unexpected indent
```

C 언어에서는 중괄호 `{ }`로 코드를 묶었지만, Python은 **들여쓰기**로 묶습니다. C 언어 시리즈 08편의 `goto fail` 사건을 기억하시나요? 들여쓰기는 `if` 안에 있는 것처럼 보이는데 실제로는 밖에 있던 코드가 문제였죠. Python에서는 **눈에 보이는 모양이 곧 실제 구조**라서 그런 착각이 생기기 어렵습니다. 자세한 규칙은 05편에서 배워볼게요!  

## 0x05. Is Python Safe?

> 드디어 메모리 걱정은 끝일까? 🤔

C++ 시리즈는 "메모리 안전 언어도 함께 고민해보기!"라는 이야기로 끝났었죠. 미국 CISA와 NSA 등이 2023년에 함께 낸 안내서는 Python을 `메모리 안전 언어`로 소개하고 있습니다 [9]. 배열의 범위를 벗어나면 조용히 옆 메모리를 읽는 대신 에러를 내며 멈추고, `free()`도 직접 할 필요가 없어요.  

그런데 말입니다...  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
우리가 설치한 Python은 무엇으로 만들어졌을까요? 바로 **C 언어**입니다! 😱 python.org에서 받는 이 Python을 `CPython`이라고 불러요 [6]. 통역사 본인이 C 언어 출신인 셈이죠. <br><br>
2021년 1월, CPython에서 `CVE-2021-3177`이라는 취약점이 공개됐습니다 [10]. Python에서 C 언어 코드를 불러 쓰게 해주는 `ctypes`라는 도구가 문제였어요. 소수를 글자로 바꿔 **정해진 크기의 칸**에 적을 때, C 언어의 `sprintf()`를 길이 확인 없이 사용했던 것입니다 [10]. <br><br>
여기에 `1e300`(1 뒤에 0이 300개!)을 넣으면 어떻게 될까요? `%f`로 바꾼 글자가 무려 308자나 되어 칸을 넘쳐버립니다. C 언어 시리즈에서 계속 만났던 바로 그 `버퍼 오버플로우`예요! 믿을 수 없는 곳에서 받은 소수를 이렇게 처리하는 프로그램이라면, 공격자가 원하는 코드를 실행할 가능성까지 있었습니다 [10]. 이 문제는 2021년 2월에 나온 3.9.2, 3.8.8 등에서 고쳐졌어요 [10]. <br><br>
내가 쓴 Python 코드에는 잘못이 없어도, 그 **아래층**에 문제가 있으면 함께 위험해질 수 있다는 것! <br>
👉 그래서 첫 번째 습관 세 가지! <br>
🏠 Python은 **공식 홈페이지나 Microsoft Store**에서만 설치하기 <br>
🔄 지원이 끝난 버전은 쓰지 않고, 업데이트 미루지 않기 <br>
🧱 "안전한 언어"도 어디까지 지켜주는지 알고 쓰기! 🔐

</div>

<p align="center"><img src="https://lh3.googleusercontent.com/d/1Ob4Vn_X7p78CYuTjt6QMieqgE8xerVjM" alt="python_layers"></p>

그리고 메모리가 안전하다고 해서 **모든 것**이 안전한 것도 아닙니다. 비밀번호를 코드에 적어두거나, 사용자의 입력을 그대로 믿는 실수는 어떤 언어에서든 위험하거든요. 이번 시리즈에서도 매 편 보안 한 스푼과 함께 하나씩 알아보겠습니다!  

## 0x06. Roadmap

> 앞으로 이런 것들을 배워요! 🗺️

Python은 정말 많은 곳에 쓰이는 언어라서, 하나하나 자세히 볼 수 있게 **36편**으로 나눴습니다. 크게 일곱 단계예요!  

|단계|배울 내용|
|:---:|:---|
|**🌱 기초 다지기**|01. 소개와 설치 (지금 여기! 📍)<br>02. 입력과 출력<br>03. 변수와 자료형<br>04. 연산자<br>05. 조건문<br>06. 반복문|
|**📦 데이터 담기**|07. 문자열 (1) 인덱싱과 슬라이싱<br>08. 문자열 (2) 메서드와 포매팅<br>09. 리스트<br>10. 튜플<br>11. 딕셔너리<br>12. 집합<br>13. 컴프리헨션|
|**🧩 코드 정리하기**|14. 함수 (1) 만들고 부르기<br>15. 함수 (2) 여러 가지 인자와 변수의 범위<br>16. 람다와 내장 함수<br>17. 모듈과 패키지<br>18. `pip`와 가상 환경|
|**🛠️ 실전 기본기**|19. 파일 다루기<br>20. JSON과 CSV<br>21. 예외 처리<br>22. 날짜, 경로, 운영체제 다루기<br>23. 정규 표현식|
|**🧱 객체 지향**|24. 클래스와 객체<br>25. 상속<br>26. 특별 메서드와 데이터 클래스|
|**🚀 한 단계 더**|27. 제너레이터<br>28. 데코레이터<br>29. 타입 힌트<br>30. 테스트와 디버깅<br>31. 동시에 여러 일 하기 (스레드, `asyncio`)|
|**🔐 보안 실전**|32. 바이트와 이진 데이터<br>33. 해시와 암호화<br>34. 소켓 네트워크 프로그래밍<br>35. 웹 요청 다루기<br>36. 직접 만드는 작은 보안 도구|

C 언어와 C++ 시리즈를 읽으셨다면 비교하면서 더 재밌게 볼 수 있고, Python으로 프로그래밍을 **처음 시작하시는 분**도 따라올 수 있게 차근차근 설명해드릴게요! 😊  

## 0x07. Conclusion

이번 포스팅에서는 Python이 무엇인지, 그리고 어떻게 시작하는지에 대해 알아봤습니다! 정리해보면 다음과 같습니다.  

- Python은 1989년 크리스마스 연휴의 **취미 프로젝트**로 시작됐다! 이름은 뱀이 아니라 코미디 프로그램에서! 🎄
- 지금 배울 것은 `Python 3`! 괄호 없는 `print "hello"`는 옛날 코드!
- 컴파일러는 **번역가**, 인터프리터는 **통역사**! 🗣️
- 파일은 `.py`, 실행은 `python main.py`, 출력은 `print()`!
- 세미콜론도 중괄호도 없다! 대신 **들여쓰기**가 문법!
- 에러 메시지는 **맨 아래 줄부터** 읽기!
- 메모리 안전 언어인 Python도 아래층은 C 언어! 업데이트는 꼭! (`1e300` 이야기 잊지 말기 🔐)

세 번째 언어를 향한 첫걸음을 뗀 여러분, 정말 대단합니다! 새로운 시리즈의 시작을 함께 축하하며 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 `print()`를 더 멋지게 쓰는 방법과, 사용자에게 값을 입력받는 `input()`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x08. References

<div class="references">

[1] G. van Rossum, "Foreword for 'Programming Python' (1st ed.)," *Python.org*, May 1996. [Online]. Available: https://www.python.org/doc/essays/foreword<br>
[2] Python Software Foundation, "General Python FAQ," *Python 3 Documentation*. [Online]. Available: https://docs.python.org/3/faq/general.html<br>
[3] Python Software Foundation, "Python 3.0 Release," *Python.org*, Dec. 3, 2008. [Online]. Available: https://www.python.org/download/releases/3.0/<br>
[4] Python Software Foundation, "Sunsetting Python 2," *Python.org*. [Online]. Available: https://www.python.org/doc/sunset-python-2/<br>
[5] M. Lojo, "December 2026 TIOBE Index: Rust and PHP Return to Top 10," *TechRepublic*, Dec. 7, 2026. [Online]. Available: https://www.techrepublic.com/article/news-tiobe-december-2026-rust-php/<br>
[6] Python Software Foundation, "Glossary: bytecode, CPython," *Python 3 Documentation*. [Online]. Available: https://docs.python.org/3/glossary.html<br>
[7] Python Software Foundation, "Python install manager," *Python.org*. [Online]. Available: https://www.python.org/downloads/latest/pymanager/<br>
[8] Python Software Foundation, "Using Python on Windows," *Python 3 Documentation*. [Online]. Available: https://docs.python.org/3/using/windows.html<br>
[9] CISA, NSA, FBI, et al., "The Case for Memory Safe Roadmaps," Dec. 2023. [Online]. Available: https://media.defense.gov/2023/Dec/06/2003352724/-1/-1/0/THE-CASE-FOR-MEMORY-SAFE-ROADMAPS-TLP-CLEAR.PDF<br>
[10] V. Stinner, "ctypes: Buffer overflow in PyCArg_repr," *Python Security*. [Online]. Available: https://python-security.readthedocs.io/vuln/ctypes-buffer-overflow-pycarg_repr.html

</div>
