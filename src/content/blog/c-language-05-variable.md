---
title: "[C Language] 05. Variable in C Programming Language"
description: "변수의 선언, 대입, 초기화와 이름 짓는 규칙, 그리고 변수가 사는 메모리 주소까지 알아보기."
date: 2026-12-15
category: Programming
subcategory: C
tags: [C, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 C 언어의 변수(Variable)에 대해 알아보도록 하겠습니다!

</div>

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int apple;          // 변수 선언 (Declaration)
	apple = 3;          // 값 대입 (Assignment)

	int banana = 5;     // 선언과 동시에 초기화 (Initialization)

	printf("사과: %d개, 바나나: %d개 \n", apple, banana);

	return 0;
}
```

## 0x01. Variable

> 변수? 수학 시간에 배운 x, y 같은 건가?! 🤔

### 0x01 - 1. What is Variable?

지난 포스팅에서 `scanf()` 함수로 키보드 입력을 받을 때, `int age;` 처럼 무언가를 먼저 써놓고 시작했던 것 기억나시나요? 바로 그게 오늘의 주인공인 `변수(Variable)`입니다! 😆  

`변수`는 쉽게 말해서 **데이터를 담아두는 상자**입니다.  

이사할 때를 한 번 생각해보도록 하겠습니다. 짐을 그냥 바닥에 막 던져두면 나중에 뭐가 어디 있는지 하나도 모르겠죠? 그래서 우리는 상자를 준비하고, 상자 겉면에 `주방용품`, `옷`, `책` 처럼 이름표를 붙인 다음 짐을 넣습니다. 그럼 나중에 "책 어디 있지?" 할 때 `책` 상자만 열어보면 되는 것이죠! ㅎㅎ  

C 언어의 변수도 똑같습니다.  

|이사할 때 📦|C 언어 👨‍💻|
|:---:|:---:|
|상자|메모리 공간|
|상자 이름표 (`책`)|변수 이름 (`apple`)|
|상자 종류 (작은 상자, 큰 상자)|자료형 (`int`, `double` ...)|
|상자 안의 물건|저장된 값 (`3`)|

그리고 이 상자 안의 물건은 언제든지 꺼내고 다른 걸로 바꿔 넣을 수 있습니다. 값이 **변**할 수 있는 **수**, 그래서 이름이 `변수(變數)`인 것이죠! 😎  

### 0x01 - 2. Declaration, Assignment and Initialization

> 상자를 만들고, 물건을 넣어보자!

변수를 사용하려면 먼저 "저 이런 상자 하나 쓸게요!" 라고 컴퓨터에게 알려줘야 합니다. 이것을 `변수 선언(Declaration)`이라고 합니다.  

```c
int apple;
```

`int`는 `정수(integer)`를 담는 상자라는 뜻이고, `apple`은 상자에 붙인 이름표입니다. 즉, "정수를 담을 수 있는 `apple`이라는 이름의 상자를 하나 만들어주세요!" 라는 뜻입니다. (끝에 세미콜론 `;` 잊지 마세요! 😅)  

상자를 만들었으니 이제 물건을 넣어봐야겠죠? 이것을 `대입(Assignment)`이라고 합니다.  

```c
apple = 3;
```

여기서 정말 중요한 점! C 언어에서 `=`는 수학 시간에 배운 **"같다"가 아닙니다!** 🚨  
`=`는 **"오른쪽의 값을 왼쪽 상자에 넣어라!"** 라는 뜻의 `대입 연산자(Assignment Operator)`입니다. 그래서 `apple = 3;`은 "`apple` 상자에 `3`을 넣어라!" 라고 읽으면 됩니다.  

그리고 상자를 만들자마자 바로 물건을 넣을 수도 있습니다. 이것을 `초기화(Initialization)`라고 합니다.  

```c
int banana = 5;
```

그럼 예제 코드로 직접 확인해보도록 하겠습니다!  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: GCC (MinGW-w64, MSYS2 UCRT64)
```

> 앗, 지난 포스팅까지는 `Visual Studio 2019 (Windows 10)`를 사용했는데요! 이번 포스팅부터는 요즘 정말 많이 쓰는 `Visual Studio Code (Windows 11)` 환경으로 바꿔서 진행하겠습니다! 😎 코드는 똑같이 동작하니까 걱정하지 마세요~

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int apple;          // 변수 선언 (Declaration)
	apple = 3;          // 값 대입 (Assignment)

	int banana = 5;     // 선언과 동시에 초기화 (Initialization)

	printf("사과: %d개, 바나나: %d개 \n", apple, banana);

	apple = 10;         // 값 바꾸기!
	printf("사과를 더 사왔다! 사과: %d개 \n", apple);

	return 0;
}
```

```
[실행 결과]
사과: 3개, 바나나: 5개
사과를 더 사왔다! 사과: 10개
```

`apple` 상자에 처음엔 `3`이 들어있었는데, `apple = 10;`을 만나는 순간 `3`은 빠지고 `10`이 들어간 것을 확인할 수 있습니다. 상자 하나에는 값이 딱 하나만 들어갈 수 있어서, 새 값을 넣으면 이전 값은 사라지게 됩니다! 😮  

### 0x01 - 3. Using Variables

> 변수끼리 계산도 할 수 있을까?!

물론입니다! 변수는 숫자처럼 계산에 그대로 사용할 수 있습니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int a = 10, b = 20, c;     // 여러 개를 한 번에 선언!

	c = a + b;                 // 변수끼리 계산해서 다른 변수에 저장
	printf("a + b = %d \n", c);

	a = a + 1;                 // 자기 자신에 1을 더해서 다시 저장
	printf("a = %d \n", a);

	return 0;
}
```

```
[실행 결과]
a + b = 30
a = 11
```

4번 라인처럼 같은 종류의 변수는 쉼표(`,`)로 구분해서 한 줄에 여러 개를 선언할 수 있습니다.  

그리고 9번 라인의 `a = a + 1;`을 보세요! 수학적으로 보면 말이 안 되는 식이죠? (a가 a+1이랑 같다고?! 😵) 하지만 위에서 말씀드렸듯이 `=`는 "같다"가 아니라 "넣어라!" 입니다. 그래서 이 코드는 **"`a` 상자에 있는 값(10)을 꺼내서 1을 더한 다음(11), 다시 `a` 상자에 넣어라!"** 라는 뜻이 됩니다. 프로그래밍에서 정말 자주 쓰는 패턴이니까 꼭 기억해두세요! 😉  

## 0x02. Naming Rules

> 변수 이름은 아무렇게나 지어도 되는 건가?!

아쉽게도(?) 변수 이름에도 지켜야 할 규칙이 있습니다.  

|규칙(Rules)|O 좋은 예|X 나쁜 예|
|:---:|:---:|:---:|
|영문자, 숫자, 언더바(`_`)만 사용 가능|`my_age`, `score1`|`my-age`, `나이`, `score!`|
|숫자로 시작할 수 없음|`player1`|`1player`|
|공백(띄어쓰기) 사용 불가|`total_score`|`total score`|
|대소문자를 구분함|`Age`와 `age`는 **서로 다른** 변수!|-|
|C 언어의 키워드(예약어) 사용 불가|`count`, `number`|`int`, `return`, `if`|

규칙만 지킨다면 어떤 이름이든 상관은 없지만.. `a`, `b`, `aaa` 같은 이름만 쓰다 보면 나중에 내가 짠 코드인데도 "이게 뭐였지..?" 하는 상황이 생깁니다. (저도 많이 겪어봤습니다.. 😅)  

그래서 `age`, `student_count`, `total_price` 처럼 **이름만 봐도 무엇을 담는 상자인지 알 수 있게** 짓는 습관을 들이는 것이 좋습니다! 👍  

## 0x03. Variable and Memory

> 그래서 이 상자는 실제로 어디에 있는 건데?!

### 0x03 - 1. Memory Address

변수를 선언하면, 컴퓨터는 `메모리(Memory, RAM)`의 한 부분을 그 변수를 위해 빌려줍니다. 그리고 메모리의 모든 칸에는 아파트 호수처럼 `주소(Address)`가 붙어 있습니다.  

지난 포스팅에서 `scanf("%d", &a);` 처럼 변수 앞에 `&`를 붙였던 것 기억나시나요? 그때 배달의 민족(!) 이야기를 하면서 `&`는 **변수가 살고 있는 메모리 주소**라고 말씀드렸죠! 😁  

이번에는 그 주소를 직접 눈으로 확인해보도록 하겠습니다!  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int age = 27;

	printf("age 변수에 저장된 값: %d \n", age);
	printf("age 변수의 메모리 주소: %p \n", &age);
	printf("age 변수의 크기: %zu 바이트 \n", sizeof(age));

	return 0;
}
```

```
[실행 결과] (주소는 실행할 때마다, 컴퓨터마다 다르게 나옵니다!)
age 변수에 저장된 값: 27
age 변수의 메모리 주소: 000000F1A27FFB9C
age 변수의 크기: 4 바이트
```

- `%p`는 메모리 주소(포인터, `pointer`)를 출력하는 서식 문자입니다. 주소는 보통 16진수로 표현됩니다.  
- `sizeof()`는 변수가 메모리를 **몇 바이트(Byte)** 차지하는지 알려주는 연산자이고, 그 결과는 `%zu`로 출력합니다.  

즉, `age`라는 상자는 `000000F1A27FFB9C`번지에 있고, 크기는 `4바이트`이며, 안에는 `27`이 들어있다는 뜻입니다! 이렇게 변수 하나에는 **이름, 값, 주소, 크기** 이렇게 네 가지 정보가 함께 있다는 것을 기억해두세요! 😎  

(주소와 `&`, 그리고 무시무시한(?) `포인터(Pointer)`는 13편에서 아주 자세히 다룹니다! 🙋‍♂️)  

### 0x03 - 2. Uninitialized Variable

> 상자를 만들고 아무것도 안 넣으면 어떻게 될까?

새로 이사 간 집에 누가 쓰다 버린 상자가 있다고 생각해보세요. 열어보면 이전 사람이 남긴 정체불명의 물건이 들어있을 수도 있겠죠? 😱  

C 언어의 변수도 마찬가지입니다. 변수를 선언만 하고 값을 넣지 않으면, 그 메모리 공간에 **이전에 누군가 쓰고 남긴 의미 없는 값**이 그대로 남아있을 수 있습니다. 이것을 `쓰레기 값(Garbage Value)`이라고 부릅니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int score;                  // 선언만 하고 값을 넣지 않음!

	printf("score = %d \n", score);   // 무슨 값이 나올까??

	return 0;
}
```

이 코드를 `GCC`로 컴파일할 때 `-Wall` 옵션(경고를 모두 보여줘! 라는 뜻)을 붙이면 다음과 같은 경고가 나타납니다.  

```
$ gcc -Wall -o uninit uninit.c
uninit.c: In function 'main':
uninit.c:6:9: warning: 'score' is used uninitialized [-Wuninitialized]
```

컴파일러가 "`score` 상자에 아무것도 안 넣고 썼는데요?! 이거 위험해요!" 하고 알려주는 것이죠. 하지만 **경고**(warning)는 오류(error)가 아니라서 실행은 그대로 됩니다. 그래서 실행해보면 엉뚱한 숫자가 출력될 수 있습니다. (참고로 `Visual Studio 2019`에서는 C4700 오류로 아예 빌드를 막아버립니다! 😮)  

👉 경고 메시지도 무시하지 말고 꼭 읽어보는 습관을 들입시다! 그래서 저는 컴파일할 때 항상 `-Wall` 옵션을 붙이는 걸 추천합니다. 😉  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
초기화하지 않은 변수는 단순한 버그로 끝나지 않고, 실제로 **보안 취약점**이 되기도 합니다. 이런 약점에는 `CWE-457 (초기화되지 않은 변수 사용, Use of Uninitialized Variable)`이라는 공식 번호까지 붙어 있어요 [1]. 메모리에 남아있던 이전 데이터(비밀번호나 키 같은 민감한 정보일 수도 있어요!)가 의도치 않게 밖으로 새어 나갈 수 있기 때문이죠. 실제로 리눅스 커널에서도 초기화되지 않은 메모리 때문에 커널 메모리 내용이 일반 프로그램에게 새어 나간 취약점이 발견된 적이 있습니다 (15편 보안 한 스푼에서 자세히 다룰 `CVE-2016-4486`) [2]. <br><br>
그래서 보안 코딩 규칙인 `CERT C`에서도 **"초기화되지 않은 메모리를 읽지 마라!"** 고 강조합니다 [3]. <br>
👉 `int score = 0;` 처럼 선언할 때 바로 초기화하는 습관을 들여봅시다!

</div>

## 0x04. Conclusion

이번 포스팅에서는 C 언어에서 데이터를 담는 상자인 `변수(Variable)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- 변수는 **데이터를 담는 이름 붙은 상자**이다! 📦
- `int apple;` 은 `선언`, `apple = 3;` 은 `대입`, `int apple = 3;` 은 `초기화`!
- `=`는 "같다"가 아니라 **"오른쪽 값을 왼쪽에 넣어라!"**
- 변수 이름은 규칙을 지키면서, **이름만 봐도 알 수 있게** 짓자!
- 변수는 메모리 어딘가에 살고 있고, `&`로 주소를, `sizeof()`로 크기를 알 수 있다!
- 변수는 **꼭 초기화하고 쓰자!** (보안을 위해서라도! 🔐)

열심히 공부하는 여러분들에게 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

이번 포스팅에서는 `int` 상자만 사용해봤는데, 사실 상자의 종류는 훨씬 다양합니다. 소수점이 있는 숫자는요? 문자는요? 🤔  

그래서 다음 포스팅에서는 다양한 상자의 종류, 바로 `자료형(Data Type)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x05. References

<div class="references">

[1] MITRE, "CWE-457: Use of Uninitialized Variable," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/457.html<br>
[2] NIST, "CVE-2016-4486 Detail," *National Vulnerability Database*. [Online]. Available: https://nvd.nist.gov/vuln/detail/CVE-2016-4486<br>
[3] Carnegie Mellon University SEI, "EXP33-C. Do not read uninitialized memory," *SEI CERT C Coding Standard*. [Online]. Available: https://wiki.sei.cmu.edu/confluence/display/c/EXP33-C.+Do+not+read+uninitialized+memory

</div>
