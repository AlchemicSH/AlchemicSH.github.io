---
title: "[Python] 04. Operator"
description: "나눗셈이 두 개인 이유, 음수 나눗셈의 함정, 아무 일도 하지 않는 ++speed, 'admin' or 'root'가 언제나 참이 되는 실수, 그리고 괄호 하나 때문에 Ctrl+C로 로그인이 뚫릴 수 있었던 이야기까지."
date: 2026-12-28
category: Programming
subcategory: Python
tags: [Python, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
지난 포스팅에서는 값에 이름표를 붙이고, 자료형을 바꿔봤습니다. <br>
본 포스팅에서는 그 값들로 계산하고, 비교하고, 판단하는 `연산자(Operator)`에 대해 알아보도록 하겠습니다!

</div>

```python
pizza = 7
people = 2
print("한 사람당:", pizza // people, "조각")
print("남는 피자:", pizza % people, "조각")
```

```
[실행 결과]
한 사람당: 3 조각
남는 피자: 1 조각
```

C 언어 시리즈 07편에서 나눠 먹던 그 피자가 돌아왔습니다! 🍕 그런데 나누기 기호가 `//`로 **두 개**네요?  

## 0x01. Arithmetic Operators
------

> 계산기보다 똑똑하게! 🧮

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 Python: Python 3.15
```

### 0x01 - 1. Two Kinds of Division

```python
print(7 + 2, 7 - 2, 7 * 2)
print(7 / 2)
print(7 // 2)
print(7 % 2)
print(7 ** 2)
```

```
[실행 결과]
9 5 14
3.5
3
1
49
```

|연산자|이름|`7 ? 2`의 결과|
|:---:|:---|:---:|
|`+` `-` `*`|더하기, 빼기, 곱하기|`9`, `5`, `14`|
|`/`|나누기 (항상 **실수**)|`3.5`|
|`//`|몫 (피자 나누기의 "한 사람당")|`3`|
|`%`|나머지|`1`|
|`**`|거듭제곱 (7의 2제곱)|`49`|

C 언어에서는 `7 / 2`가 3이었죠? 3.5를 얻으려면 `(double)`을 붙여야 했고요. Python은 **"정확히 나누기"와 "몫 구하기"를 다른 기호로** 나눠놓아서 헷갈릴 일이 없습니다. 참고로 `/`는 나누어떨어져도 항상 실수를 돌려줘요. 그래서 `6 / 2`는 `3`이 아니라 `3.0`입니다!  

`//`와 `%`는 짝꿍처럼 함께 쓰면 정말 유용합니다. 초를 시간, 분, 초로 바꿔볼까요? ⏱️  

```python
total = 3725

hours = total // 3600
minutes = total % 3600 // 60
seconds = total % 60

print(f"{hours}시간 {minutes}분 {seconds}초")
```

```
[실행 결과]
1시간 2분 5초
```

`total % 3600`으로 1시간을 채우고 **남은** 초를 구한 다음, 그것을 60으로 나눈 몫이 분이 되는 거예요.  

### 0x01 - 2. Dividing Negative Numbers

여기서 퀴즈! 🙋 `-7 // 2`는 얼마일까요? -3.5니까 소수점을 버려서 -3일까요?  

```python
print(-7 // 2)
print(-7 % 2)
```

```
[실행 결과]
-4
1
```

정답은 **-4**입니다! 😲 `//`는 소수점 아래를 그냥 자르는 것이 아니라, **더 작은 쪽의 정수로 내려가거든요.** -3.5보다 작은 쪽으로 내려가면 -4가 됩니다.  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1s2Kbm0hs0m0zmNJZ8iCT40q7quMxeA9P" alt="floor_division"></p>

C 언어의 `-7 / 2`는 -3, `-7 % 2`는 -1입니다. 두 언어의 답이 **서로 달라요!** 그래서 C 코드를 Python으로 옮길 때 음수가 나올 수 있다면 꼭 확인해야 합니다. (양수끼리라면 결과가 같으니 안심하세요! 참고로 03편에서 배운 `int()`는 소수점을 그냥 잘라내기 때문에 `int(-3.5)`는 -3이 됩니다.)  

### 0x01 - 3. Dividing by Zero

```python
print(10 / 0)
```

```
[실행 결과]
Traceback (most recent call last):
  File "C:\python\main.py", line 1, in <module>
    print(10 / 0)
          ~~~^~~
ZeroDivisionError: division by zero
```

0으로는 나눌 수 없으니 `ZeroDivisionError`가 납니다. 나누는 수가 사용자의 입력이라면 **0이 들어올 수도 있다**는 것을 항상 기억하세요!  

## 0x02. Assignment Operators

> 값을 바꾸는 가장 짧은 방법! ✏️

### 0x02 - 1. += and Friends

원래 값에 무언가를 더하거나 뺄 때는 C 언어처럼 줄여 쓸 수 있습니다.  

```python
speed = 60
speed += 20
print(speed)

speed -= 30
print(speed)

speed *= 2
print(speed)
```

```
[실행 결과]
80
50
100
```

`speed += 20`은 `speed = speed + 20`과 같은 뜻이에요. `/=`, `//=`, `%=`, `**=`도 전부 같은 방식으로 쓸 수 있습니다.  

### 0x02 - 2. Where is ++?

C 언어에서 정말 많이 썼던 `speed++`는 어떨까요? Python에는 **없습니다!** `speed++`라고 쓰면 `SyntaxError`가 나요. 그런데 더 조심해야 할 것은 바로 이겁니다.  

```python
speed = 60
++speed
print(speed)
```

```
[실행 결과]
60
```

에러도 없이 실행됐는데 값이 **그대로**입니다! 😱 Python은 `++speed`를 "플러스 플러스 speed", 즉 `+(+speed)`로 읽어요. 양수 부호를 두 번 붙인 것뿐이니 아무 일도 일어나지 않는 거죠. Python에서 1을 더할 때는 꼭 `speed += 1`이라고 쓰세요!  

## 0x03. Comparison Operators

> 같은가요? 큰가요? 🔍

### 0x03 - 1. Comparing Values

비교 연산자의 결과는 03편에서 배운 `bool`, 즉 `True` 아니면 `False`입니다.  

```python
speed = 60
print(speed == 60, speed != 60)
print(speed > 100, speed <= 60)
print(10 == 10.0)
print("10" == 10)
```

```
[실행 결과]
True False
False True
True
False
```

- `==` : 같나요? (02편 숫자 맞히기 게임에서 썼던 그 기호예요!) `!=` : 다른가요?
- `=` 하나는 비교가 아니라 이름표 붙이기였죠!
- 정수 `10`과 실수 `10.0`은 값이 같으니 `True`!
- 하지만 글자 `"10"`과 숫자 `10`은 **다릅니다!** `input()`으로 받은 값을 숫자와 `==`로 비교하면 늘 `False`가 나오는 이유예요. `<`나 `>`로 비교하면 아예 `TypeError`가 납니다. 비교하기 전에 `int()`로 바꾸는 것 잊지 마세요.

### 0x03 - 2. Chained Comparison

속도가 0에서 100 사이인지 확인하고 싶을 때, 수학 시간처럼 써도 될까요? 먼저 C 언어입니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int speed = 500;

	printf("%d\n", 0 <= speed <= 100);
	return 0;
}
```

```
[실행 결과]
1
```

500은 100보다 큰데 `1`(참)이 나왔습니다! 😵 C 언어는 `0 <= 500`을 먼저 계산해서 `1`을 얻고, 그 `1`을 가지고 `1 <= 100`을 확인하기 때문이에요. 그럼 Python은 어떨까요?  

```python
speed = 500
print(0 <= speed <= 100)
```

```
[실행 결과]
False
```

우리가 생각한 그대로 `False`입니다! 🎉 Python은 이것을 "`0 <= speed` **그리고** `speed <= 100`"으로 읽어주거든요 [1]. 범위를 확인할 때 정말 편리한 기능이에요.  

### 0x03 - 3. == vs is

Python에는 `==`와 비슷해 보이는 `is`도 있습니다. 03편의 이름표를 떠올리면 쉬워요. 🏷️  

- `a == b` : 두 이름표가 붙은 **값이 같나요?**
- `a is b` : 두 이름표가 **똑같은 하나**에 붙어 있나요?

쌍둥이를 생각해보세요. 얼굴이 똑같아도(`==`) 같은 사람(`is`)은 아니잖아요? 숫자나 글자를 비교할 때 `is`를 쓰면 상황에 따라 결과가 달라질 수 있어서, 값의 비교에는 **항상 `==`** 를 써야 합니다. `is`는 `None`인지 확인할 때 쓴다고 기억해두세요!  

```python
battery = None
print(battery is None)
print(battery is not None)
```

```
[실행 결과]
True
False
```

## 0x04. Logical Operators

> 그리고, 또는, 아니다! 🧠

### 0x04 - 1. and, or, not

C 언어의 `&&`, `||`, `!`가 Python에서는 **영어 단어**입니다. 읽으면 그대로 뜻이 돼요!  

|C 언어|Python|뜻|
|:---:|:---:|:---|
|`&&`|`and`|그리고 (둘 다 참이어야 참)|
|`\|\|`|`or`|또는 (하나라도 참이면 참)|
|`!`|`not`|아니다 (참과 거짓을 뒤집기)|

```python
age = 27
is_weekend = True

print(age >= 20 and age < 30)
print(age < 10 or is_weekend)
print(not is_weekend)
```

```
[실행 결과]
True
True
False
```

### 0x04 - 2. Short-circuit

`and`와 `or`는 꽤 **게으릅니다.** 앞쪽만 보고 답이 정해지면 뒤쪽은 쳐다보지도 않아요! 😴 이것을 `단축 평가(Short-circuit Evaluation)`라고 합니다.  

```python
people = 0
print(people != 0 and 10 / people > 3)
```

```
[실행 결과]
False
```

`10 / people`은 0으로 나누기라서 에러가 나야 할 것 같은데 멀쩡합니다. 앞의 `people != 0`이 이미 거짓이니, `and`의 답은 무조건 거짓이잖아요? 그래서 뒤쪽은 **실행하지 않은** 것입니다. 이렇게 위험한 계산 앞에 **안전 확인**을 먼저 두는 방법은 정말 많이 쓰여요. 단, 순서를 바꾸면 에러가 나니 주의하세요!  

### 0x04 - 3. The "or" Trap

이번에는 사용자가 `admin` 또는 `root`인지 확인해보겠습니다. 영어로 읽으면 완벽해 보이는 코드예요.  

```python
user = "guest"
print(user == "admin" or "root")
```

```
[실행 결과]
root
```

`guest`는 관리자가 아닌데, 결과가 `False`가 아니라 **`root`** 라고 나왔습니다. 이게 대체 뭘까요? 🤔  

Python은 이 코드를 이렇게 읽습니다. "`user`가 `admin`과 같다" **또는** "`root`". 앞쪽이 거짓이면 `or`는 뒤쪽 값을 **그대로** 돌려줘요 [1]. 그런데 03편에서 비어 있지 않은 글자는 `bool()`로 바꾸면 전부 `True`라고 했죠? 그러니 `"root"`는 언제나 **참**으로 취급됩니다. 누가 와도 통과인 거예요! 😱 세 사람을 차례로 문 앞에 세워볼까요?  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1m8ruNwIbO4cEdNwFx6S5wYzrOyEHcMCn" alt="or_trap"></p>

제대로 쓰는 방법은 두 가지입니다.  

```python
user = "guest"
print(user == "admin" or user == "root")
print(user in ("admin", "root"))
```

```
[실행 결과]
False
False
```

`in`은 "이 안에 들어 있나요?"라고 묻는 연산자입니다. 후보가 여러 개일 때는 두 번째 방법이 훨씬 깔끔해요! (괄호로 묶은 `("admin", "root")`의 정체는 10편 `튜플`에서 알려드릴게요.)  

## 0x05. Operator Precedence

> 누가 먼저 계산될까? 🥇

### 0x05 - 1. The Order

곱하기가 더하기보다 먼저인 것처럼, 모든 연산자에는 순서가 있습니다. 자주 쓰는 것만 모아보면 이래요 [1].  

|순서|연산자|
|:---:|:---|
|1|`( )` 괄호|
|2|`**`|
|3|`-x`, `+x` (부호)|
|4|`*` `/` `//` `%`|
|5|`+` `-`|
|6|`==` `!=` `<` `>` `<=` `>=` `is` `in`|
|7|`not`|
|8|`and`|
|9|`or`|

부호보다 `**`가 먼저라서 `-2 ** 2`는 4가 아니라 `-4`라는 점도 재밌죠? 하지만 가장 조심해야 할 것은 **`and`가 `or`보다 먼저**라는 사실입니다. "관리자이거나 주인이면 들어올 수 있다. 단, 차단된 사람은 안 된다!"를 코드로 옮겨볼게요.  

```python
is_admin = True
is_owner = False
is_banned = True

print(is_admin or is_owner and not is_banned)
print((is_admin or is_owner) and not is_banned)
```

```
[실행 결과]
True
False
```

첫 번째 줄은 **차단된 관리자가 통과**해버렸습니다! 😱 `and`가 먼저라서 "관리자이거나, (주인이면서 차단되지 않은 사람)"으로 읽혔기 때문이에요. 괄호를 붙인 두 번째 줄이 우리가 원하던 뜻입니다. 순서를 전부 외우는 것보다 **괄호를 붙이는 습관**이 훨씬 안전합니다!  

### 0x05 - 2. A Note on Bits

C 언어 시리즈 19편에서 배운 비트 연산자 `&`, `|`, `^`, `~`, `<<`, `>>`도 Python에 같은 기호로 있습니다. 지금은 하나만 기억해두세요. 수학에서는 `2^3`이 2의 3제곱이지만, Python의 `2 ^ 3`은 **비트 계산**이라서 8이 아니라 `1`이 나옵니다! 거듭제곱은 `**`예요. 비트 이야기는 32편 `바이트와 이진 데이터`에서 다시 만나요! 👋  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
"괄호 하나쯤이야..." 싶으신가요? 비밀번호를 묻는 화면에서 `Ctrl+C`를 누르는 것만으로 **관리자 권한을 얻을 수도 있었던** 취약점이 있습니다! 😱 <br><br>
2008년, 리눅스에서 데이터베이스에 저장된 정보로 로그인을 확인해주는 `libpam-pgsql`이라는 프로그램에서 `CVE-2008-2516` 취약점이 공개됐습니다. 이 프로그램만 통과하면 로그인이 되도록 설정한 컴퓨터가 위험했어요 [2]. C 언어로 된 코드에서 문제가 된 모양은 이랬어요 [3]. <br><br>
❌ `(x = call(args) == SUCCESS)` <br>
⭕ `((x = call(args)) == SUCCESS)` <br><br>
원래는 "함수의 결과를 `x`에 넣고, 그것이 성공인지 비교해줘!"라는 뜻이었습니다. 하지만 C 언어에서는 `==`가 `=`보다 먼저라서, **비교한 결과**가 `x`에 들어가 버렸죠. `Ctrl+C`로 입력을 끊으면 함수는 실패하고, 비교 결과는 거짓인 `0`이 됩니다. 그런데 하필 이 프로그램에서 `0`은 **"성공"** 을 뜻하는 숫자였어요. 실패가 성공으로 둔갑한 것입니다! <br><br>
Python은 조건을 확인하는 자리에 `=`를 쓰면 `SyntaxError`로 막아줍니다. (값을 붙이면서 비교까지 하는 `:=`라는 기호가 따로 있는데, 이것은 Python에서도 괄호를 빼먹으면 똑같은 실수를 할 수 있어요!) <br><br>
"무엇을 참으로 보느냐"는 문제도 여전합니다. 2026년 10월에는 Python 라이브러리 `Strawberry GraphQL`에서, 특정한 방식으로 만든 권한 검사의 결과가 **아직 나오지 않았는데도** "뭔가 들어 있으니 참!"이라고 보고 통과시키는 취약점(`CVE-2026-107728`)이 공개됐습니다 [4]. `"root"`가 참이 되던 것과 똑 닮았죠? <br><br>
👉 그래서 권한을 확인하는 코드의 원칙은 세 가지! <br>
🧷 `and`와 `or`를 섞어 쓸 때는 **무조건 괄호** 붙이기 <br>
📋 후보가 여러 개면 `or` 대신 `in` 쓰기 <br>
🧪 "되는 경우"만 보지 말고, **막혀야 하는 사람이 막히는지** 꼭 실행해보기! 🔐

</div>

<p align="center"><img src="https://lh3.googleusercontent.com/d/1hpoN7y6RClECFpURM-gEhBjOJHVyyr6Y" alt="one_parenthesis"></p>

## 0x06. Conclusion

이번 포스팅에서는 `연산자(Operator)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- `/`는 정확한 나누기, `//`는 몫, `%`는 나머지, `**`는 거듭제곱!
- `-7 // 2`는 -3이 아니라 **-4**! C 언어와 답이 다르다!
- `++`는 없다! `speed += 1`로 쓰기! (`++speed`는 에러도 없이 아무 일도 안 한다 😱)
- `0 <= speed <= 100`은 생각한 그대로 동작한다!
- 값 비교는 `==`, `None` 확인은 `is None`!
- `user == "admin" or "root"`는 **누구나 통과**! `in`을 쓰자!
- `and`가 `or`보다 먼저! 헷갈리면 **괄호**! (Ctrl+C 로그인 이야기 잊지 말기 🔐)

이제 값을 계산하고 비교해서 참과 거짓을 가려낼 수 있게 됐습니다! 괄호의 소중함을 알게 된 기념으로 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 오늘 만든 참과 거짓으로 프로그램의 **길을 나누는** `조건문(Conditional Statement)`과, Python의 들여쓰기 규칙에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x07. References

<div class="references">

[1] Python Software Foundation, "Expressions," *Python 3 Language Reference*. [Online]. Available: https://docs.python.org/3/reference/expressions.html<br>
[2] Ubuntu, "Bug #242690: &lt;Ctrl+C&gt; might allow to bypass authentication," *Launchpad*, Jun. 2008. [Online]. Available: https://bugs.launchpad.net/debian/+source/pam-pgsql/+bug/242690<br>
[3] MITRE, "CWE-783: Operator Precedence Logic Error," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/783.html<br>
[4] GitLab, "CVE-2026-107728: strawberry-graphql," *GitLab Advisory Database*, Oct. 9, 2026. [Online]. Available: https://advisories.gitlab.com/pypi/strawberry-graphql/CVE-2026-107728/

</div>
