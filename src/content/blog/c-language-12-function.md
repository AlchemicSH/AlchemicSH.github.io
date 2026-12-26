---
title: "[C Language] 12. Function in C Programming Language"
description: "나만의 기능을 만드는 함수! 함수 정의와 호출, 매개변수와 반환값, 함수 원형, 값에 의한 전달, 재귀 함수, 그리고 자동차 소프트웨어에서 재귀를 금지하는 이유까지."
date: 2026-12-18
category: Programming
subcategory: C
tags: [C, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 C 언어의 함수(Function)에 대해 알아보도록 하겠습니다!

</div>

```c
#include <stdio.h>

int add(int a, int b) {      // 나만의 함수 만들기!
	return a + b;
}

int main(int argc, char* argv[]) {
	printf("3 + 5 = %d \n", add(3, 5));

	return 0;
}
```

## 0x01. Function

> 남이 만든 함수 말고, 내가 직접 만들어보자! 🛠️

### 0x01 - 1. What is Function?

02편에서 함수를 쓰면 많은 코드를 직접 쓰지 않아도 `기능`을 쉽게 사용할 수 있다고 배웠었죠? 함수는 **"무언가를 넣으면, 정해진 일을 해서 결과를 내놓는 상자"** 라고 생각하면 쉽습니다. 그리고 지금까지 `printf()`, `scanf()`, `strlen()`처럼 남이 만들어둔 함수를 정말 많이 써왔습니다.  

이번에는 드디어 **나만의 함수**를 직접 만들어볼 차례입니다! 😆  

함수는 **자판기**와 비슷합니다. 🥤  

- 동전과 버튼 번호를 **넣으면** (입력: `매개변수`)
- 자판기 안에서 정해진 일을 하고 (기능: `함수 본문`)
- 음료수를 **내놓습니다** (출력: `반환값`)

우리는 자판기 안에서 무슨 일이 일어나는지 몰라도, 넣고 누르기만 하면 음료수를 받을 수 있죠? 함수도 한 번 잘 만들어두면, 안을 몰라도 이름만 불러서 몇 번이든 다시 쓸 수 있습니다!  

그럼 함수는 왜 만들까요?  

- **반복을 줄이려고!** 같은 코드를 여러 군데 복사 붙여넣기 하지 않아도 됩니다.
- **읽기 쉽게!** `average(score, 5)`라고 쓰면 코드만 봐도 "평균 구하는구나!" 하고 바로 알 수 있죠.
- **고치기 쉽게!** 문제가 생기면 그 함수 하나만 고치면 됩니다.

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: GCC (MinGW-w64, MSYS2 UCRT64)
```

### 0x01 - 2. Function Definition and Call

함수는 다음과 같이 만듭니다. 이것을 `함수 정의(Function Definition)`라고 합니다.  

```c
반환형 함수이름(매개변수1, 매개변수2, ...) {
	// 함수가 할 일
	return 반환값;
}
```

- `반환형` : 결과로 내놓을 값의 자료형 (`int`, `double` ...)
- `함수이름` : 변수 이름 짓는 규칙(05편)과 똑같아요!
- `매개변수(Parameter)` : 함수에 넣어줄 값을 받는 상자들
- `return` : 결과를 돌려주면서 함수를 끝내기!

그리고 만든 함수를 사용하는 것을 `함수 호출(Function Call)`이라고 합니다. 예제로 확인해보겠습니다!  

```c
#include <stdio.h>

int add(int a, int b) {
	int result = a + b;
	return result;
}

int main(int argc, char* argv[]) {
	int x;

	x = add(3, 5);
	printf("3 + 5 = %d \n", x);

	printf("10 + 20 = %d \n", add(10, 20));

	return 0;
}
```

```
[실행 결과]
3 + 5 = 8
10 + 20 = 30
```

11번 라인의 `add(3, 5)`가 실행되는 순서를 따라가볼게요.  

1. `main()`이 `add()`를 부르면서 `3`과 `5`를 건네줍니다.
2. `add()`의 매개변수 `a`에는 `3`, `b`에는 `5`가 들어갑니다.
3. `a + b`를 계산해서 `result`에 `8`을 넣고,
4. `return result;`로 `8`을 돌려주면서 `add()`는 끝납니다.
5. 다시 `main()`으로 돌아와서, `add(3, 5)` 자리가 `8`로 바뀌어 `x`에 저장됩니다!

14번 라인처럼 함수의 결과를 변수에 넣지 않고 `printf()` 안에서 바로 쓸 수도 있습니다. 😎  

참고로 이제야 02편의 `int main()`이 이해되시죠? `main()`도 `int`를 반환하는 함수였고, 그래서 마지막에 `return 0;`을 써왔던 것입니다!  

### 0x01 - 3. void Function

> 돌려줄 게 없는 함수는?

모든 함수가 결과를 돌려줘야 하는 건 아닙니다. 그냥 무언가를 출력만 하는 함수처럼, 돌려줄 값이 없을 때는 반환형에 `void`(텅 빈)를 씁니다. 그리고 받을 매개변수가 없을 때도 괄호 안에 `void`를 써줍니다.  

```c
#include <stdio.h>

void print_line(void) {
	printf("==============================\n");
}

void greet(char name[]) {
	printf("안녕하세요, %s님! \n", name);
}

int main(int argc, char* argv[]) {
	print_line();
	greet("C0D3_S");
	greet("철수");
	print_line();

	return 0;
}
```

```
[실행 결과]
==============================
안녕하세요, C0D3_S님!
안녕하세요, 철수님!
==============================
```

`greet()`처럼 11편에서 배운 문자열을 매개변수로 넘길 수도 있습니다. 같은 인사를 이름만 바꿔서 몇 번이든 할 수 있죠! 👋  

## 0x02. Function Prototype

> main() 아래에 함수를 만들면 안 될까?

지금까지는 함수를 `main()` **위에** 만들었습니다. 그런데 `main()`이 길어지면 프로그램의 주인공인 `main()`이 저 아래로 밀려나서 찾기가 힘들어집니다. 😅  

그래서 함수를 `main()` **아래에** 만들고 싶을 때가 있는데, C 언어는 코드를 **위에서부터 차례대로** 읽기 때문에 `main()`에서 아직 등장하지 않은 함수를 부르면 "그런 함수 처음 보는데요?" 하고 경고나 오류를 냅니다.  

이럴 때는 맨 위에 "이런 함수가 아래에 있어요!" 라고 **미리 알려주면** 됩니다. 이것을 `함수 원형(Function Prototype)` 또는 `함수 선언`이라고 합니다. 책의 **목차**와 같은 역할이죠! 📖  

```c
#include <stdio.h>

double average(int score[], int count);   // 함수 원형 (미리 알려주기!)

int main(int argc, char* argv[]) {
	int korean[5] = { 90, 85, 77, 100, 68 };
	int english[3] = { 70, 95, 88 };

	printf("국어 평균: %.1f \n", average(korean, 5));
	printf("영어 평균: %.1f \n", average(english, 3));

	return 0;
}

double average(int score[], int count) {   // 함수 정의 (실제 내용)
	int i;
	int sum = 0;

	for (i = 0; i < count; i++) {
		sum += score[i];
	}

	return (double)sum / count;
}
```

```
[실행 결과]
국어 평균: 84.0
영어 평균: 84.3
```

함수 원형은 함수 정의의 첫 줄을 그대로 쓰고 끝에 세미콜론(`;`)만 붙이면 됩니다.  

그리고 이 예제에서 10편의 배열을 함수에 넘겨봤습니다! `average()` 함수 하나로 국어 점수(5개)든 영어 점수(3개)든 평균을 구할 수 있죠? 이게 바로 함수의 힘입니다! 💪 (배열을 넘길 때는 함수가 배열의 크기를 알 수 없어서 `count`처럼 **칸 개수를 꼭 같이** 넘겨줘야 합니다. 이유는 13편 포인터에서!)  

## 0x03. Call by Value

> 함수 안에서 바꾼 값은 밖에서도 바뀔까?

```c
#include <stdio.h>

void change(int num) {
	num = 100;
	printf("change() 안의 num: %d \n", num);
}

int main(int argc, char* argv[]) {
	int num = 5;

	change(num);
	printf("main() 안의 num: %d \n", num);

	return 0;
}
```

```
[실행 결과]
change() 안의 num: 100
main() 안의 num: 5
```

`change()` 안에서 `num`을 `100`으로 바꿨는데, `main()`의 `num`은 그대로 `5`입니다! 😮  

이름이 같아도 두 `num`은 **완전히 다른 상자**이기 때문입니다. 함수를 부를 때 C 언어는 값을 **복사해서** 건네줍니다. 시험지를 친구에게 줄 때 원본이 아니라 **복사본**을 준 것과 같아요. 친구가 복사본에 낙서를 해도 내 원본은 멀쩡하죠! 📄  

이것을 `값에 의한 호출(Call by Value)`이라고 합니다. 그리고 함수 안에서 만든 변수는 그 함수 안에서만 쓸 수 있는데, 이런 변수를 `지역 변수(Local Variable)`라고 합니다. 함수가 끝나면 지역 변수도 함께 사라집니다.  

그럼 함수 안에서 바깥의 변수를 진짜로 바꾸고 싶다면? 복사본이 아니라 **원본이 있는 주소**를 알려주면 됩니다. 바로 다음 13편 `포인터`에서 배울 내용이에요! 🙋‍♂️  

## 0x04. Recursive Function

> 함수가 자기 자신을 부른다고?!

함수 안에서 **자기 자신을 다시 부르는** 함수를 `재귀 함수(Recursive Function)`라고 합니다. 마트료시카 인형처럼, 인형을 열면 더 작은 인형이 나오고, 또 열면 더 작은 인형이 나오다가 마지막 가장 작은 인형에서 끝나는 것과 같아요! 🪆  

수학의 팩토리얼(`5! = 5 × 4 × 3 × 2 × 1`)로 확인해보겠습니다.  

```c
#include <stdio.h>

int factorial(int n) {
	if (n <= 1) {
		return 1;                     // 멈추는 조건!
	}
	return n * factorial(n - 1);      // 나 자신을 다시 부르기!
}

int main(int argc, char* argv[]) {
	printf("5! = %d \n", factorial(5));

	return 0;
}
```

```
[실행 결과]
5! = 120
```

`factorial(5)`는 `5 × factorial(4)`가 되고, `factorial(4)`는 `4 × factorial(3)`이 되고.. 이렇게 계속 작아지다가 `factorial(1)`에서 `1`을 돌려주면서 거꾸로 하나씩 계산이 완성됩니다.  

여기서 가장 중요한 건 4~6번 라인의 **멈추는 조건**입니다. 가장 작은 인형이 없으면 마트료시카는 영원히 열리겠죠? 재귀 함수에 멈추는 조건이 없으면 어떻게 되는지 볼까요?  

```c
#include <stdio.h>

int count_down(int n) {
	return count_down(n - 1);     // 멈추는 조건이 없다!
}

int main(int argc, char* argv[]) {
	printf("시작! \n");
	count_down(10);
	printf("끝! \n");

	return 0;
}
```

```
[실행 결과]
시작!
(그리고 "끝!"은 출력되지 않고 프로그램이 비정상 종료됩니다!)
```

함수를 부를 때마다 컴퓨터는 메모리의 `스택(Stack)`이라는 공간에 **"어디로 돌아가야 하는지"** 와 지역 변수들을 쌓아둡니다. 접시를 한 장씩 쌓듯이요. 🍽️ 그런데 끝없이 자기 자신을 부르면 접시가 끝없이 쌓이다가 결국 스택 공간이 꽉 차서 넘쳐버리고, 프로그램이 죽어버립니다. 이것을 `스택 오버플로우(Stack Overflow)`라고 합니다. (개발자들이 즐겨 찾는 그 유명한 Q&A 사이트 이름도 바로 여기서 따왔어요! 😁)  

다행히 이번에도 `-Wall`을 붙이면 GCC가 `infinite recursion detected`(무한 재귀를 발견했어요!) 라고 경고해줍니다.  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
자동차 소프트웨어의 코딩 규칙인 `MISRA C`에는 **"재귀 함수를 사용하지 말 것"** 이라는 규칙이 있습니다 [1]. 재귀가 몇 번이나 깊어질지 미리 알기 어렵고, 그러면 스택을 얼마나 쓸지도 확실히 알 수 없기 때문이에요. 자동차의 작은 컴퓨터(ECU)는 메모리가 넉넉하지 않아서, 스택이 넘치면 운전 중에 소프트웨어가 멈추거나 엉뚱하게 동작할 수 있습니다. 😨 <br><br>
실제로 2013년 미국에서 열린 토요타(Toyota) 급발진 관련 재판에서, 엔진 제어 소프트웨어를 분석한 전문가가 **"재귀 함수 사용과 스택 오버플로우 가능성"** 을 포함해 여러 문제점과 MISRA C 규칙 위반들을 증언했습니다. 그리고 배심원단은 토요타에 책임이 있다고 평결했죠 [2]. (급발진의 정확한 원인이 무엇이었는지는 지금도 논란이 있지만, 이 사건은 자동차 소프트웨어 안전성의 중요성을 전 세계에 알린 계기가 되었습니다.) <br><br>
스택이 넘치면 프로그램이 죽는 것뿐만 아니라, 다른 중요한 데이터를 덮어써서 공격에 이용될 수도 있습니다. 그래서 자동차, 비행기, 의료기기처럼 **안전이 중요한 시스템**에서는 재귀 대신 09편에서 배운 `반복문`을 사용하는 것이 원칙입니다. <br>
👉 재귀 함수를 쓴다면 **멈추는 조건**을 반드시 확인하고, 얼마나 깊어질 수 있는지 꼭 생각해보세요! 🚗

</div>

## 0x05. Conclusion

이번 포스팅에서는 나만의 기능을 만드는 `함수(Function)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- 함수는 **자판기**! 매개변수를 넣으면 정해진 일을 하고 반환값을 돌려준다! 🥤
- `반환형 함수이름(매개변수) { ... return 값; }`
- 돌려줄 값이 없으면 `void`!
- `main()` 아래에 함수를 만들려면 위에 **함수 원형**(목차)을 적어주기! 📖
- 배열을 넘길 때는 **칸 개수도 같이**!
- 함수에는 값의 **복사본**이 전달된다! (`Call by Value`)
- 재귀 함수는 **멈추는 조건**이 꼭 필요! 없으면 `스택 오버플로우`! 🔐

열심히 공부하는 여러분들에게 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

지난 몇 편 동안 "이건 13편에서!" 라고 정말 여러 번 미뤘죠? 😅 `scanf()`에 붙이던 `&`, 배열 이름이 주소인 이유, 함수 안에서 바깥 변수를 바꾸는 방법까지. 이 모든 궁금증이 한 번에 풀리는 C 언어의 꽃! 🌸  

다음 포스팅에서는 드디어 `포인터(Pointer)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x06. References

<div class="references">

[1] MISRA, *MISRA C:2012 – Guidelines for the use of the C language in critical systems*, 3rd ed., Nuneaton, UK: HORIBA MIRA, 2013. [Online]. Available: https://misra.org.uk/ (Rule 17.2)<br>
[2] M. Dunn, "Toyota's killer firmware: Bad design and its consequences," *EDN*, Oct. 28, 2013. [Online]. Available (reprint): https://autosafety.org/toyotas-killer-firmware-bad-design-and-its-consequences-102813

</div>
