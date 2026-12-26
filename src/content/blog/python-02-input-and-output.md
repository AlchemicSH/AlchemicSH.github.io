---
title: "[Python] 02. Input and Output"
description: "print()의 숨은 옵션 sep와 end, 변수를 쏙 끼워 넣는 f-string, 키보드 입력을 받는 input(), 10 + 20이 1020이 되는 함정, 그리고 숫자 맞히기 게임을 단번에 뚫어버리는 eval() 이야기까지."
date: 2026-12-27
category: Programming
subcategory: Python
tags: [Python, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
지난 포스팅에서는 Python을 설치하고 첫 인사를 해봤습니다. <br>
본 포스팅에서는 화면에 출력하는 `print()`와 키보드로 입력받는 `input()`에 대해 알아보도록 하겠습니다!

</div>

```python
name = input("이름을 입력하세요: ")
print(f"반가워요, {name}님!")
```

```
[실행 결과]
이름을 입력하세요: C0D3_S
반가워요, C0D3_S님!
```

단 두 줄로 컴퓨터와 대화를 했습니다! 😆 어떻게 동작하는지 하나씩 살펴볼까요?  

## 0x01. print()
------

> 화면아, 이것 좀 보여줘! 🖥️

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 Python: Python 3.15
```

### 0x01 - 1. Printing Several Values

C 언어의 `printf()`에서는 자료형에 맞춰 `%d`, `%f`를 골라야 했죠? Python의 `print()`는 **쉼표(`,`)로 나열하기만** 하면 됩니다.  

```python
speed = 60
temp = 36.5
print("속도:", speed, "km/h")
print("실내 온도:", temp, "도")
```

```
[실행 결과]
속도: 60 km/h
실내 온도: 36.5 도
```

`speed = 60`은 "60이라는 값에 `speed`라는 이름을 붙여줘!"라는 뜻입니다. 이런 것을 `변수(Variable)`라고 하는데, 다음 편에서 자세히 배울 테니 지금은 **이름표** 정도로 생각해주세요. 🏷️  

그런데 결과를 잘 보면, 우리가 넣지도 않은 **빈칸**이 값 사이마다 들어가 있습니다. `print()`가 알아서 띄어쓰기를 넣어준 거예요. 그래서 `36.5 도`처럼 원하지 않는 곳까지 벌어지기도 합니다. 🤔  

### 0x01 - 2. sep and end

이 빈칸은 우리가 바꿀 수 있습니다! `print()`에는 숨은 옵션이 있거든요.  

- `sep` : 값과 값 **사이**에 넣을 것 (**sep**arator, 구분하는 것). 따로 말하지 않으면 빈칸 한 개!
- `end` : 전부 출력하고 **마지막**에 넣을 것. 따로 말하지 않으면 줄바꿈(`\n`)!

```python
print("2026", "12", "27", sep="-")
print("실내 온도: ", 36.5, "도", sep="")

print("다운로드 중", end="")
print("...", end="")
print("완료!")
```

```
[실행 결과]
2026-12-27
실내 온도: 36.5도
다운로드 중...완료!
```

첫 번째 줄은 값 사이에 `-`를 넣어서 날짜 모양이 됐고, 두 번째 줄은 `sep=""`(아무것도 없음)으로 빈칸을 없앴어요. 그리고 `end=""`를 쓰면 줄이 바뀌지 않아서, `print()`를 세 번 불러도 **한 줄에 이어서** 출력됩니다! 👍  

### 0x01 - 3. Quotes and Backslash

Python에서는 글자를 큰따옴표 `" "`로 감싸도, 작은따옴표 `' '`로 감싸도 **똑같습니다.** C 언어처럼 "작은따옴표는 한 글자용"이라는 구분이 없어요. 그래서 따옴표를 출력하고 싶을 때는 서로 다른 것으로 감싸주면 됩니다.  

```python
print("It's Python!")
print('그가 말했다. "안녕!"')
print("첫 번째 줄\n두 번째 줄")
```

```
[실행 결과]
It's Python!
그가 말했다. "안녕!"
첫 번째 줄
두 번째 줄
```

`\n`은 C 언어에서와 똑같이 **줄바꿈**입니다. 그런데 이것 때문에 Windows에서 자주 겪는 함정이 하나 있어요.  

```python
print("C:\new_folder")
print(r"C:\new_folder")
```

```
[실행 결과]
C:
ew_folder
C:\new_folder
```

첫 번째 줄은 폴더 이름의 `\n`이 줄바꿈으로 바뀌면서 경로가 **두 동강** 났습니다! 😱 두 번째 줄처럼 따옴표 앞에 `r`을 붙이면 "백슬래시를 있는 그대로(**r**aw) 써줘!"라는 뜻이 되어 멀쩡하게 나옵니다. Windows 경로를 적을 때는 `r`을 기억하세요!  

## 0x02. f-string

> 문장 속에 변수를 쏙! 🎯

### 0x02 - 1. Putting Values in a Sentence

글자끼리는 `+`로 이어 붙일 수 있습니다. 그럼 글자와 숫자도 될까요?  

```python
speed = 60
print("속도: " + speed)
```

```
[실행 결과]
Traceback (most recent call last):
  File "C:\python\main.py", line 2, in <module>
    print("속도: " + speed)
          ~~~~~~~~~^~~~~~~
TypeError: can only concatenate str (not "int") to str
```

에러네요! 지난 편에서 배운 대로 **맨 아래 줄부터** 읽어봅시다. "글자(`str`)에는 글자만 이어 붙일 수 있어요. 숫자(`int`)는 안 돼요!"라는 뜻입니다. Python은 글자와 숫자를 멋대로 섞지 않아요.  

이럴 때 쓰는 것이 바로 `f-string`입니다! 따옴표 앞에 `f`를 붙이고, 값을 넣고 싶은 자리에 중괄호 `{ }`로 **구멍**을 뚫어주면 돼요.  

```python
speed = 60
temp = 36.5
print(f"속도: {speed}km/h, 실내 온도: {temp}도")
print(f"10초 동안 같은 속도로 가면 {speed / 3.6 * 10}m")
```

```
[실행 결과]
속도: 60km/h, 실내 온도: 36.5도
10초 동안 같은 속도로 가면 166.66666666666669m
```

문장을 통째로 적고 구멍만 채우니까 훨씬 읽기 쉽죠? 구멍 안에는 `speed / 3.6 * 10`처럼 **계산식**도 넣을 수 있습니다! (km/h를 3.6으로 나누면 1초에 몇 m를 가는지 나와요. 🚗)  

### 0x02 - 2. Making It Pretty

그런데 `166.66666666666669`는 너무 길죠? 😅 구멍 안에 콜론(`:`)을 찍고 **모양**을 정해줄 수 있습니다.  

```python
distance = 166.66666666666669
price = 1234567
speed = 60
print(f"거리: {distance:.1f}m")
print(f"가격: {price:,}원")
print(f"번호: {7:03}")
print(f"{speed=}")
```

```
[실행 결과]
거리: 166.7m
가격: 1,234,567원
번호: 007
speed=60
```

|쓰는 방법|뜻|
|:---:|:---|
|`{distance:.1f}`|소수점 아래 **1자리**까지 (반올림해서 보여줌)|
|`{price:,}`|세 자리마다 쉼표|
|`{7:03}`|**3칸**을 만들고 빈자리는 0으로 채우기|
|`{speed=}`|변수 이름과 값을 **함께** 출력|

`.1f`는 C 언어 `printf()`의 `%.1f`와 닮았죠? 마지막의 `{speed=}`는 "지금 이 변수에 뭐가 들어있지?" 하고 확인할 때 정말 편해요. 더 다양한 꾸미기 방법은 08편에서 모아서 다뤄볼게요! 🎨  

## 0x03. input()

> 키보드야, 값 좀 줘! ⌨️

### 0x03 - 1. Basic Input

이제 입력을 받아볼 차례입니다. C 언어에서는 `scanf("%d", &age)`, C++에서는 `std::cin >> age`였죠. Python은 이렇게 합니다.  

```python
city = input("어느 도시에 사세요? ")
print(f"{city}, 멋진 곳이네요!")
```

```
[실행 결과]
어느 도시에 사세요? New York
New York, 멋진 곳이네요!
```

- `input("질문")` : 질문을 화면에 보여주고, 사용자가 **Enter를 누를 때까지** 기다립니다.
- Enter를 누르면 입력한 **한 줄 전체**를 돌려줘요. `New York`처럼 띄어쓰기가 있어도 문제없습니다! C++의 `cin >>`은 띄어쓰기에서 멈춰서 `getline()`이 따로 필요했었죠?
- 배열의 크기도, `&`도 필요 없습니다. 길게 입력해도 Python이 알아서 공간을 마련해주기 때문에, C++ 시리즈 02편에서 본 **입력이 배열을 넘치는 사고**를 걱정하지 않아도 돼요. 😌

### 0x03 - 2. 10 + 20 = 1020?!

이번에는 숫자 두 개를 더해보겠습니다.  

```python
a = input("첫 번째 숫자: ")
b = input("두 번째 숫자: ")
print(a + b)
```

```
[실행 결과]
첫 번째 숫자: 10
두 번째 숫자: 20
1020
```

30이 아니라 **1020**이 나왔습니다! 😵 Python 초보자라면 한 번쯤 꼭 만나는 함정이에요.  

이유는 간단합니다. `input()`은 무엇을 입력하든 **항상 글자(문자열)** 로 돌려주거든요. 숫자 10이 아니라 글자 `"10"`이 들어왔으니, `"10"`과 `"20"`을 이어 붙인 `"1020"`이 된 거예요.  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1DtJaeOQn63ohfX2M3mxWL8BHZ617a9l4" alt="input_is_string"></p>

숫자로 계산하고 싶다면 `int()`로 감싸서 **숫자로 바꿔주면** 됩니다.  

```python
a = int(input("첫 번째 숫자: "))
b = int(input("두 번째 숫자: "))
print(f"{a} + {b} = {a + b}")
```

```
[실행 결과]
첫 번째 숫자: 10
두 번째 숫자: 20
10 + 20 = 30
```

안쪽부터 읽으면 쉬워요. `input()`이 글자를 받아오고, 그 글자를 `int()`가 정수로 바꿔줍니다. 소수가 필요하면 `int()` 대신 `float()`를 쓰면 돼요!  

### 0x03 - 3. What If It's Not a Number?

나이를 물었는데 사용자가 엉뚱하게 `스물일곱`이라고 입력하면 어떻게 될까요?  

```python
age = int(input("나이를 입력하세요: "))
print(f"내년에는 {age + 1}살이 되시겠네요!")
```

```
[실행 결과 1]
나이를 입력하세요: 27
내년에는 28살이 되시겠네요!

[실행 결과 2]
나이를 입력하세요: 스물일곱
Traceback (most recent call last):
  File "C:\python\main.py", line 1, in <module>
    age = int(input("나이를 입력하세요: "))
          ~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
ValueError: invalid literal for int() with base 10: '스물일곱'
```

`ValueError`, 즉 "숫자로 바꿀 수 없는 **값**이에요!"라는 에러를 내며 멈춥니다. C 언어의 `scanf()`는 입력에 실패해도 조용히 넘어가서 `쓰레기 값`이 남을 수 있었는데, Python은 **큰 소리로** 알려주네요! 📢  

물론 진짜 프로그램이라면 에러를 내고 꺼지는 대신 "숫자로 입력해주세요!"라고 다시 물어봐야겠죠? 그 방법은 21편 `예외 처리`에서 배워보겠습니다.  

### 0x03 - 4. Several Values at Once

한 줄에 여러 값을 받고 싶을 때는 `split()`을 씁니다. 띄어쓰기를 기준으로 글자를 **쪼개주는** 기능이에요. ✂️  

```python
first, last = input("영어 이름을 입력하세요 (예: Gildong Hong): ").split()
print(f"이름은 {first}, 성은 {last}!")
```

```
[실행 결과]
영어 이름을 입력하세요 (예: Gildong Hong): Gildong Hong
이름은 Gildong, 성은 Hong!
```

`split()`이 두 조각으로 나눠주면, `first`와 `last`가 앞에서부터 하나씩 나눠 가집니다. 조각의 수와 변수의 수가 **다르면 에러**가 나니까 주의하세요!  

## 0x04. Mini Program

> 배운 것을 모두 모아서! 🧩

지금까지 배운 것으로 작은 프로그램을 만들어볼까요? 자동차가 달리는 속도를 입력하면, 운전자가 깜짝 놀라 브레이크를 밟기까지 **1초** 동안 차가 얼마나 가버리는지 알려주는 프로그램입니다! 🚗💨  

```python
name = input("운전자 이름: ")
speed = float(input("현재 속도(km/h): "))

distance = speed / 3.6

print("=" * 30)
print(f"{name}님, 지금 {speed:.0f}km/h로 달리고 있어요.")
print(f"1초만 한눈팔아도 {distance:.1f}m를 지나갑니다!")
print("=" * 30)
```

```
[실행 결과]
운전자 이름: C0D3_S
현재 속도(km/h): 100
==============================
C0D3_S님, 지금 100km/h로 달리고 있어요.
1초만 한눈팔아도 27.8m를 지나갑니다!
==============================
```

`"=" * 30`은 `=`를 **30번 반복**하라는 뜻이에요. 01편에서 `"보안" * 3`을 했던 것, 기억나시죠? 숫자를 바꿔가며 직접 실행해보세요. 안전 운전도 잊지 마시고요! 😉  

## 0x05. Never Trust Input

> 숫자 맞히기 게임을 한 방에 이기는 방법?! 🎮

인터넷에서 입력받는 방법을 찾다 보면, `int()` 대신 `eval()`을 쓰는 코드를 가끔 만나게 됩니다. `eval()`은 글자를 **Python 코드로 실행**해서 결과를 돌려주는 기능이에요. 정수든 소수든 알아서 바꿔주니 편해 보이죠. 정말 괜찮을까요?  

```python
answer = 42
guess = eval(input("숫자를 맞혀보세요: "))
print("정답인가요?", guess == answer)
```

```
[실행 결과 1]
숫자를 맞혀보세요: 7
정답인가요? False

[실행 결과 2]
숫자를 맞혀보세요: answer
정답인가요? True
```

숫자 대신 `answer`라고 입력했더니 **정답 처리**됐습니다! 😱 `eval()`이 `answer`를 코드로 실행해서, 숨겨둔 정답 42를 그대로 꺼내줬기 때문이에요. (`==`는 "두 값이 같은가요?"라고 묻는 기호입니다. 04편에서 배워요!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/126f3Ag2wOp4MTeSHdFhhUYsYMAODyH2C" alt="eval_vs_int"></p>

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
게임이라면 웃고 넘어가겠지만, `eval()`에는 **어떤 코드든** 넣을 수 있습니다. 정답을 훔쳐보는 대신 컴퓨터의 파일을 지우는 코드를 입력할 수도 있어요. 이런 약점을 `Eval 인젝션(Eval Injection)`이라고 하고, `CWE-95`라는 번호까지 붙어 있습니다 [1]. Python 공식 문서도 `eval()`은 **어떤 코드든 실행하니** 믿을 수 없는 입력을 넣으면 보안 취약점이 된다고 경고해요 [2]. <br><br>
놀랍게도 예전 `Python 2`의 `input()`은 입력을 **자동으로** `eval()`에 넣었습니다! 글자만 받으려면 `raw_input()`을 따로 써야 했죠. Python 3에서 이 `raw_input()`이 지금의 `input()`이 됐습니다 [3][4]. "항상 글자로 돌려준다"는 불편함이 사실은 **안전장치**였던 거예요. <br><br>
옛날이야기만은 아닙니다. 2025년 3월에는 AI에게 여러 도구를 연결해주는 `Composio`라는 프로그램에서 취약점(`CVE-2024-8953`)이 공개됐어요. **계산기** 기능이 입력받은 식을 `eval()`로 계산하고 있었거든요 [5]. "계산만 해주는 기능"이 "무엇이든 실행해주는 기능"이 되어버린 것이죠. <br><br>
👉 그래서 입력의 원칙은 세 가지! <br>
🔢 숫자가 필요하면 `eval()`이 아니라 `int()`나 `float()`로 바꾸기 <br>
🚫 사용자의 입력을 절대 **코드로 실행하지 않기** <br>
🙈 비밀번호는 `input()`으로 받지 않기 (바로 아래에서!) 🔐

</div>

마지막 원칙이 궁금하시죠? `input()`으로 비밀번호를 받으면 입력한 글자가 화면에 **그대로** 보입니다. 옆 사람이 다 볼 수 있어요! 👀 그럴 때는 Python에 들어있는 `getpass`를 사용하세요.  

```python
from getpass import getpass

password = getpass("비밀번호: ")
print(f"{len(password)}글자를 입력하셨네요!")
```

```
[실행 결과]
비밀번호: 
8글자를 입력하셨네요!
```

8글자를 입력했지만 화면에는 **아무것도 보이지 않습니다.** 고장 난 게 아니니 놀라지 마세요! `*`로 표시하고 싶다면 `getpass("비밀번호: ", echo_char="*")`라고 쓰면 됩니다. (Python 3.14부터 쓸 수 있는 기능이에요 [6].)  

## 0x06. Conclusion

이번 포스팅에서는 `print()`와 `input()`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- `print()`는 쉼표로 나열하면 끝! 사이에는 `sep`, 마지막에는 `end`!
- Windows 경로는 `r"C:\new_folder"`처럼 `r`을 붙이기!
- 글자와 값을 섞을 때는 `f"속도: {speed}km/h"`! 소수점은 `:.1f`, 쉼표는 `:,`!
- `input()`은 **항상 글자**를 돌려준다! 계산하려면 `int()`나 `float()`! (1020 잊지 말기 😵)
- 여러 값은 `split()`으로 쪼개기! ✂️
- 입력을 `eval()`에 넣지 않기! 비밀번호는 `getpass()`로! (숫자 맞히기 게임 잊지 말기 🔐)

이제 Python과 말을 주고받을 수 있게 됐습니다! 첫 대화에 성공한 기념으로 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 오늘 이름표라고 불렀던 `변수(Variable)`와, 글자와 숫자처럼 값의 종류를 나타내는 `자료형(Data Type)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x07. References

<div class="references">

[1] MITRE, "CWE-95: Improper Neutralization of Directives in Dynamically Evaluated Code ('Eval Injection')," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/95.html<br>
[2] Python Software Foundation, "Built-in Functions," *Python 3 Documentation*. [Online]. Available: https://docs.python.org/3/library/functions.html<br>
[3] A. Roberge, "PEP 3111 – Simple input built-in in Python 3000," *Python Enhancement Proposals*, Sep. 13, 2006. [Online]. Available: https://peps.python.org/pep-3111/<br>
[4] G. van Rossum, "What's New In Python 3.0," *Python Documentation*. [Online]. Available: https://docs.python.org/3/whatsnew/3.0.html<br>
[5] Tenable, "CVE-2024-8953," *Tenable CVE Database*, Mar. 20, 2025. [Online]. Available: https://www.tenable.com/cve/CVE-2024-8953<br>
[6] Python Software Foundation, "getpass — Portable password input," *Python 3 Documentation*. [Online]. Available: https://docs.python.org/3/library/getpass.html

</div>
