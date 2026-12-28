---
title: "[Python] 03. Variable and Data Type"
description: "상자가 아니라 이름표! Python의 변수와 다섯 가지 기본 자료형, 0.1 + 0.2가 0.3이 아닌 이유, 'False'가 참이 되는 함정, 그리고 긴 숫자로 서버를 느려지게 만들던 취약점 이야기까지."
date: 2026-12-28
category: Programming
subcategory: Python
tags: [Python, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
지난 포스팅에서는 `print()`와 `input()`으로 Python과 대화를 해봤습니다. <br>
본 포스팅에서는 값에 이름을 붙이는 `변수(Variable)`와 값의 종류인 `자료형(Data Type)`에 대해 알아보도록 하겠습니다!

</div>

```python
name = "C0D3_S"
speed = 60
temp = 36.5
is_open = True
print(name, speed, temp, is_open)
```

```
[실행 결과]
C0D3_S 60 36.5 True
```

C 언어라면 `char`, `int`, `double`을 하나하나 적어줬을 텐데, Python은 **아무것도 적지 않았습니다.** 그래도 되는 걸까요? 🤔  

## 0x01. Variable
------

> 상자가 아니라 이름표! 🏷️

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 Python: Python 3.15
```

### 0x01 - 1. Making a Variable

Python에서 변수를 만드는 방법은 정말 간단합니다. `이름 = 값`이라고 쓰면 끝이에요!  

```python
speed = 60
print(speed)

speed = 100
print(speed)
```

```
[실행 결과]
60
100
```

여기서 `=`는 수학의 "같다"가 아니라, "오른쪽 값에 왼쪽 이름을 붙여줘!"라는 뜻입니다. C 언어의 `int speed;`처럼 미리 `선언`할 필요가 없고, 처음 값을 넣는 순간 변수가 만들어져요.  

그래서 값이 없는 변수는 **존재할 수가 없습니다.** C 언어 시리즈 05편에서 초기화하지 않은 변수에 `쓰레기 값`이 들어있던 문제, 기억하시죠? Python에서는 아직 만들지 않은 이름을 쓰면 `NameError`를 내며 바로 멈춥니다. 👍  

### 0x01 - 2. Name Tags, Not Boxes

C 언어 시리즈에서는 변수를 **상자** 📦라고 배웠습니다. `int`라는 크기가 정해진 상자를 만들고, 그 안에 값을 넣었죠. Python의 변수는 조금 다릅니다. 값이 따로 있고, 변수는 거기에 붙이는 **이름표** 🏷️예요!  

```python
a = 10
b = a
a = 20
print(a, b)
```

```
[실행 결과]
20 10
```

- `b = a` : `a`가 붙어 있는 값 10에 `b`라는 이름표를 **하나 더** 붙입니다.
- `a = 20` : `a` 이름표를 떼서 20에 **옮겨 붙입니다.** 10에는 여전히 `b`가 붙어 있어요!

<p align="center"><img src="https://lh3.googleusercontent.com/d/1iGCucJKbYzcJF4lkokCcXvjZqv748rSq" alt="name_tag"></p>

지금은 "상자든 이름표든 결과는 똑같은데?"라고 느끼실 수 있어요. 맞습니다! 숫자나 글자에서는 차이가 보이지 않아요. 하지만 09편에서 배울 `리스트`에서는 이 차이 때문에 깜짝 놀랄 일이 생기니, **이름표**라는 것만 꼭 기억해주세요! 😉  

### 0x01 - 3. Several Variables at Once

이름표를 붙이는 일은 한 번에 여러 개도 할 수 있습니다.  

```python
x, y = 1, 2
print(x, y)

x, y = y, x
print(x, y)
```

```
[실행 결과]
1 2
2 1
```

`x, y = y, x` 한 줄로 두 값이 **서로 바뀌었습니다!** 😲 C 언어 시리즈 13편에서는 이걸 하려고 포인터를 쓰는 `swap()` 함수까지 만들었는데 말이죠. Python은 오른쪽의 값 두 개를 먼저 준비한 다음, 이름표를 바꿔 붙이기만 하면 됩니다.  

### 0x01 - 4. Naming Rules

변수 이름의 규칙은 C 언어와 거의 같아요.  

|규칙|O 좋은 예|X 나쁜 예|
|:---:|:---:|:---:|
|글자, 숫자, 언더바(`_`)만 사용|`my_age`|`my-age`, `my age`|
|숫자로 시작할 수 없음|`player1`|`1player`|
|대소문자를 구분함|`Age`와 `age`는 **다른** 변수!|-|
|Python의 키워드(예약어) 사용 불가|`count`|`if`, `for`, `class`|

사실 Python은 `나이 = 27`처럼 한글 이름도 쓸 수 있습니다. 하지만 다른 사람과 함께 볼 코드라면 영어 이름이 편해요. 그리고 여러 단어를 이을 때는 `total_price`처럼 **소문자와 언더바**를 쓰는 것이 Python의 관습입니다 [1].  

규칙에는 맞지만 조심해야 하는 이름도 있습니다. 바로 Python이 이미 쓰고 있는 이름들이에요!  

```python
sum = 10
print(sum([1, 2, 3]))
```

```
[실행 결과]
Traceback (most recent call last):
  File "C:\python\main.py", line 2, in <module>
    print(sum([1, 2, 3]))
          ~~~^^^^^^^^^^^
TypeError: 'int' object is not callable
```

`sum`은 원래 합계를 구해주는 기능의 이름이었는데, 우리가 그 이름표를 숫자 10에 **옮겨 붙여버린** 것입니다. 😱 `print`, `input`, `sum`, `list`, `str` 같은 이름은 변수로 쓰지 마세요!  

### 0x01 - 5. Beware of Typos

선언이 없어서 편하지만, 그만큼 조심할 점도 있습니다. 아래 코드에서 이상한 점을 찾아보세요. 🔍  

```python
speed = 60
speeed = 100
print("현재 속도:", speed)
```

```
[실행 결과]
현재 속도: 60
```

속도를 100으로 바꾸려다 `speeed`라고 **오타**를 냈습니다. C 언어였다면 "그런 변수는 선언한 적이 없어요!"라고 컴파일 에러가 났겠지만, Python은 "새 변수를 만드는구나!" 하고 조용히 넘어가요. 그래서 이름은 직접 다 치기보다 VS Code의 **자동 완성**을 쓰는 것이 안전합니다.  

## 0x02. Data Type

> 값에도 종류가 있다! 🗂️

### 0x02 - 1. Five Basic Types

변수에 종류를 적지 않았다고 해서 자료형이 없는 것은 아닙니다! 이름표가 아니라 **값**이 자료형을 가지고 있어요. `type()`을 쓰면 확인할 수 있습니다.  

```python
print(type(60))
print(type(36.5))
print(type("C0D3_S"))
print(type(True))
print(type(None))
```

```
[실행 결과]
<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
<class 'NoneType'>
```

|자료형|이름|예시|한 줄 설명|
|:---:|:---:|:---:|:---|
|`int`|정수|`60`, `-5`|소수점이 없는 숫자|
|`float`|실수|`36.5`, `3.0`|소수점이 있는 숫자|
|`str`|문자열|`"C0D3_S"`|따옴표로 감싼 글자들|
|`bool`|불|`True`, `False`|참 또는 거짓|
|`NoneType`|없음|`None`|"값이 없음"을 나타내는 특별한 값|

C 언어에는 `short`, `int`, `long`, `long long`처럼 크기별로 정수형이 여러 개였는데, Python은 `int` **하나**뿐입니다. `float`도 하나인데, 이름은 `float`이지만 보통 C 언어의 `double`만큼 정밀해요.  

### 0x02 - 2. int: No Overflow!

C 언어 시리즈 06편에서 숫자가 상자를 넘쳐버리는 `오버플로우(Overflow)`를 배웠습니다. 보통 `int`는 약 21억까지만 담을 수 있었죠. Python은 어떨까요?  

```python
population = 8_000_000_000
print(population)
print(2 ** 100)
print(type(2 ** 100))
```

```
[실행 결과]
8000000000
1267650600228229401496703205376
<class 'int'>
```

80억도, 31자리 숫자도 거뜬합니다! 01편에서 약속드렸던 비밀을 풀어볼게요. C 언어의 `int`는 크기가 고정된 상자지만, Python의 `int`는 숫자가 커지면 **메모리를 더 써서** 자리를 늘립니다. 그래서 정수가 넘칠 걱정이 없어요. 🎉  

`8_000_000_000`의 언더바는 큰 숫자를 읽기 쉽게 끊어주는 **쉼표 역할**입니다. 값에는 아무 영향이 없어요!  

### 0x02 - 3. float: 0.1 + 0.2

이번에는 초등학생도 아는 덧셈입니다.  

```python
total = 0.1 + 0.2
print(total)
print(total == 0.3)
print(round(total, 2))
```

```
[실행 결과]
0.30000000000000004
False
0.3
```

0.1 + 0.2가 **0.3이 아니라니요?!** 😵 Python이 고장 난 것이 아닙니다. C 언어 시리즈 06편에서 본 것처럼, 컴퓨터는 0.1을 2진수로 딱 떨어지게 저장할 수 없어서 아주 작은 오차가 생겨요 [2]. C 언어에서도, JavaScript에서도 똑같이 일어나는 일입니다.  

- 소수끼리 `==`로 **똑같은지 비교하지 않기!**
- 화면에 보여줄 때는 `round(total, 2)`나 02편의 `f"{total:.2f}"`로 다듬기!
- 돈 계산처럼 오차가 있으면 안 되는 곳에서는 정수(원 단위)로 계산하거나, 정확한 소수 계산용 도구인 `decimal`을 쓰기!

### 0x02 - 4. bool and None

`bool`은 `True`(참)와 `False`(거짓) 딱 두 가지 값만 있습니다. 첫 글자가 **대문자**라는 점에 주의하세요!  

```python
is_locked = True
battery = None
print("문이 잠겼나요?", is_locked)
print("배터리 정보:", battery)
```

```
[실행 결과]
문이 잠겼나요? True
배터리 정보: None
```

`None`은 "아직 모름" 또는 "없음"을 뜻합니다. 배터리가 `0`인 것과 배터리 정보가 **없는** 것은 다르잖아요? 0%라면 충전을 해야 하고, 정보가 없다면 센서를 확인해야 하죠. 이 둘을 구분하게 해주는 값이 바로 `None`입니다. 🔋  

## 0x03. Changing Types

> 자료형을 바꿔보자! 🔄

### 0x03 - 1. int(), float(), str()

02편에서 `input()`이 돌려준 글자를 `int()`로 바꿨던 것, 기억나시죠? 자료형의 이름을 **함수처럼** 쓰면 그 자료형으로 바꿔줍니다.  

```python
print(int("27") + 1)
print(float("36.5") + 1)
print(str(27) + "살")
print(int(3.9))
```

```
[실행 결과]
28
37.5
27살
3
```

마지막 줄을 잘 보세요. `int(3.9)`는 4가 아니라 **3**입니다! 반올림이 아니라 소수점 아래를 **싹둑 잘라내거든요.** ✂️ 반올림을 하고 싶다면 `round(3.9)`를 쓰면 됩니다.  

### 0x03 - 2. The bool Trap

그럼 `"False"`라는 글자를 `bool()`로 바꾸면 어떻게 될까요?  

```python
print(bool(0), bool(1))
print(bool(""), bool("안녕"))
print(bool("False"))
```

```
[실행 결과]
False True
False True
True
```

`bool("False")`가 **True**가 나왔습니다! 😱  

`bool()`은 글자의 **뜻**을 읽지 않습니다. "비어 있나요?"만 확인해요. `0`이나 빈 글자 `""`, `None`처럼 **비어 있는 것**은 `False`, 나머지는 전부 `True`예요 [3]. `"False"`는 5글자나 들어있으니 비어 있지 않은 것이죠.  

이건 진짜 사고로 이어질 수 있는 실수입니다. "관리자인가요?"라는 설정을 글자 `"False"`로 받아서 `bool()`로 바꿔버리면, **모두가 관리자**가 되어버리니까요! 글자의 뜻을 확인하고 싶다면 이렇게 직접 비교하세요.  

```python
answer = "False"
is_admin = answer == "True"
print(is_admin)
```

```
[실행 결과]
False
```

<p align="center"><img src="https://lh3.googleusercontent.com/d/1qX7Lxc7WW70qPO-Mdd22kEU6r7zSv3S2" alt="bool_trap"></p>

`answer`가 정확히 `"True"`일 때만 참이 됩니다. 확실하지 않으면 **거짓**이 되니까 훨씬 안전하죠! 🛡️  

## 0x04. Dynamic Typing

> 이름표는 어디든 붙일 수 있다!

자료형은 값에 있고 변수는 이름표일 뿐이라서, 같은 이름표를 다른 자료형에 옮겨 붙일 수도 있습니다.  

```python
speed = 60
print(type(speed))

speed = "빠름"
print(type(speed))
```

```
[실행 결과]
<class 'int'>
<class 'str'>
```

이렇게 자료형이 **실행할 때** 정해지는 방식을 `동적 타이핑(Dynamic Typing)`이라고 합니다. C 언어처럼 컴파일할 때 정해지는 방식은 `정적 타이핑(Static Typing)`이고요.  

|구분|정적 타이핑 (C/C++)|동적 타이핑 (Python)|
|:---:|:---|:---|
|자료형을 정하는 때|컴파일할 때|실행할 때|
|장점|실수를 **미리** 찾아줌|코드가 짧고 유연함|
|주의할 점|적을 것이 많음|그 줄이 실행될 때까지 실수를 **모름**|

된다고 해서 `speed`에 숫자를 넣었다가 글자를 넣었다가 하면, 나중에 `speed + 10`에서 갑자기 에러가 날 수 있어요. **이름표 하나에는 한 종류의 값만!** 이 습관 하나로 많은 실수를 막을 수 있습니다. (자료형을 미리 적어두고 검사받는 `타입 힌트`는 29편에서 배워봅시다!)  

## 0x05. When Numbers Get Too Long

> 숫자가 넘치지 않으면 안전한 걸까? 🤔

Python의 정수는 넘치지 않는다고 했죠? 그럼 `9`가 5,000개 이어진 글자를 숫자로 바꿔볼까요?  

```python
number = int("9" * 5000)
print("변환 성공!")
```

```
[실행 결과]
Traceback (most recent call last):
  File "C:\python\main.py", line 1, in <module>
    number = int("9" * 5000)
ValueError: Exceeds the limit (4300 digits) for integer string conversion: value has 5000 digits; use sys.set_int_max_str_digits() to increase the limit
```

"4,300자리가 한계예요!"라며 거절당했습니다. 넘치지 않는다면서 왜 제한이 있을까요? 여기에는 **보안 문제**가 숨어 있습니다!  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
글자로 된 10진수를 진짜 숫자로 바꾸는 일은 생각보다 힘든 계산입니다. 예전 방식에서는 자릿수가 **2배** 길어지면 시간이 **약 4배** 걸렸어요. 10만 자리는 0.05초면 끝나지만, 100만 자리는 5초나 걸릴 수 있었다고 합니다 [6]. <br><br>
공격자가 이것을 노리면 어떻게 될까요? 웹 서버에 `나이: 9999999...`처럼 엄청나게 긴 숫자를 보내면, 서버는 `int()` 한 줄을 처리하느라 바빠져서 다른 손님을 제때 받지 못할 수 있어요. 😵 이렇게 서비스를 못 쓰게 만드는 공격을 `서비스 거부(Denial of Service, DoS)` 공격이라고 하고, 이 문제에는 `CVE-2020-10735`라는 번호가 붙었습니다 [4][5]. <br><br>
그래서 2022년 9월에 나온 Python 3.10.7, 3.9.14 등부터 10진수 글자와 정수를 서로 바꿀 때 **기본 4,300자리**라는 제한이 생겼습니다 [4][5]. 방금 본 에러가 바로 이 안전장치예요! 큰 정수로 **계산**하는 것은 여전히 자유롭지만, 10진수 글자로 바꾸는 `print(10 ** 5000)`은 똑같이 거절당합니다. <br><br>
C 언어의 정수는 **넘쳐서** 위험했고, Python의 정수는 **끝없이 커질 수 있어서** 위험했던 거예요. <br>
👉 그래서 오늘의 원칙은 세 가지! <br>
📏 밖에서 들어온 값은 바꾸기 전에 **길이부터** 확인하기 (나이라면 3글자면 충분!) <br>
🚧 에러가 귀찮다고 안전장치의 제한을 함부로 늘리지 않기 <br>
⚖️ `bool("False")`처럼 뜻이 바뀌는 변환 조심하기! 🔐

</div>

제한이 생기기 전 버전인 Python 3.10.6으로 직접 시간을 재보면 이렇습니다.  

<p align="center"><img src="https://lh3.googleusercontent.com/d/11K8xxlaMH7FViciSq_EeoeP60TKmSJXN" alt="int_conversion_time"></p>

숫자는 **8배** 길어졌을 뿐인데, 시간은 약 **60배**나 늘어났습니다! (정확한 시간은 컴퓨터마다 달라요.) 이런 숫자를 한꺼번에 여러 개 보낸다면... 서버가 왜 힘들어하는지 느껴지시죠? 😅  

## 0x06. Conclusion

이번 포스팅에서는 `변수`와 `자료형`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- Python의 변수는 상자가 아니라 **이름표**! 🏷️ 선언 없이 `이름 = 값`이면 끝!
- 두 값 바꾸기는 `x, y = y, x` 한 줄로!
- `sum`, `input`, `list`처럼 이미 있는 이름은 변수로 쓰지 않기!
- 기본 자료형은 `int`, `float`, `str`, `bool`, 그리고 `None`! 확인은 `type()`!
- `int`는 넘치지 않는다! `float`는 아주 작은 오차가 있다! (0.1 + 0.2 잊지 말기 😵)
- `int(3.9)`는 3, `bool("False")`는 True!
- 밖에서 들어온 숫자는 **길이부터** 확인! (4,300자리 이야기 잊지 말기 🔐)

이제 어떤 값이든 이름을 붙이고, 원하는 종류로 바꿀 수 있게 됐습니다! 이름표 달인이 된 기념으로 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 이 값들로 계산하고 비교하는 `연산자(Operator)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x07. References

<div class="references">

[1] G. van Rossum, B. Warsaw, and A. Coghlan, "PEP 8 – Style Guide for Python Code," *Python Enhancement Proposals*, Jul. 5, 2001. [Online]. Available: https://peps.python.org/pep-0008/<br>
[2] Python Software Foundation, "Floating-Point Arithmetic: Issues and Limitations," *Python 3 Documentation*. [Online]. Available: https://docs.python.org/3/tutorial/floatingpoint.html<br>
[3] Python Software Foundation, "Built-in Types," *Python 3 Documentation*. [Online]. Available: https://docs.python.org/3/library/stdtypes.html<br>
[4] J. Edge, "A Python security fix breaks (some) bignums," *LWN.net*, Sep. 14, 2022. [Online]. Available: https://lwn.net/Articles/907572/<br>
[5] Python Software Foundation, "What's New In Python 3.11," *Python 3 Documentation*. [Online]. Available: https://docs.python.org/3/whatsnew/3.11.html<br>
[6] Canonical, "CVE-2020-10735," *Ubuntu Security*. [Online]. Available: https://ubuntu.com/security/CVE-2020-10735

</div>
