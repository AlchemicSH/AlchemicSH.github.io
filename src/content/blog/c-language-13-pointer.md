---
title: "[C Language] 13. Pointer in C Programming Language"
description: "C 언어의 꽃, 포인터! 주소를 담는 변수, & 와 * 연산자, 함수로 원본 바꾸기, 배열과 포인터의 관계, NULL 포인터, 그리고 전 세계 컴퓨터를 멈춰 세운 잘못된 메모리 접근까지."
date: 2026-12-18
category: Programming
subcategory: C
tags: [C, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 C 언어의 꽃, 포인터(Pointer)에 대해 알아보도록 하겠습니다!

</div>

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int age = 27;
	int* p = &age;      // p 에 age 의 주소를 저장!

	printf("p 가 가리키는 값: %d \n", *p);

	return 0;
}
```

## 0x01. Pointer

> 드디어 왔다! C 언어의 꽃이자, 많은 사람들이 C 언어를 포기하는 그곳..! 😱

### 0x01 - 1. What is Pointer?

겁먹을 필요 하나도 없습니다! 사실 우리는 이미 포인터의 절반을 알고 있거든요. 😎  

04편에서 `scanf("%d", &a);`의 `&`는 **변수가 살고 있는 메모리 주소**라고 배웠고, 배달의 민족(!) 이야기를 하면서 "음식(데이터)을 우리집 주소로 배달받는 것과 같다"고 했었죠? 그리고 05편에서는 `%p`로 그 주소를 직접 출력해보기도 했습니다.  

`포인터(Pointer)`는 바로 그 **주소를 담는 변수**입니다. 그게 전부예요!  

택배로 비유해볼게요. 📦  

- `age` 변수 = **집** (안에 `27`이라는 물건이 들어있음)
- `&age` = 그 집의 **주소** (`서울시 OO구 OO동 27번지`)
- 포인터 `p` = 그 주소를 적어둔 **택배 송장**

택배 기사님은 물건을 직접 들고 다니지 않아도, 송장에 적힌 주소만 보고 그 집을 찾아갈 수 있죠? 포인터도 마찬가지로 **주소만 알고 있으면** 그 변수를 찾아가서 값을 보거나 바꿀 수 있습니다!  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: GCC (MinGW-w64, MSYS2 UCRT64)
```

### 0x01 - 2. & and * Operators

포인터를 다룰 때는 두 가지 기호만 알면 됩니다.  

|기호|이름|뜻|택배 비유|
|:---:|:---:|:---:|:---:|
|`&변수`|주소 연산자|"이 변수의 주소는?"|집 주소 알아내기 🏠|
|`*포인터`|간접 참조 연산자|"이 주소에 가서 값을 봐!"|송장 주소로 찾아가기 🚚|

그리고 포인터 변수는 자료형 뒤에 `*`를 붙여서 선언합니다.  

```c
int* p;      // int 상자의 주소를 담는 포인터 p
```

"`int`가 들어있는 집의 주소를 적는 송장" 이라는 뜻입니다. (`int *p;`처럼 `*`를 이름 쪽에 붙여 써도 똑같은 뜻이에요!)  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int age = 27;
	int* p = &age;      // p 에 age 의 주소를 저장!

	printf("age 의 값       : %d \n", age);
	printf("age 의 주소     : %p \n", &age);
	printf("p 에 든 값      : %p \n", p);
	printf("p 가 가리키는 값: %d \n", *p);

	return 0;
}
```

```
[실행 결과] (주소는 실행할 때마다, 컴퓨터마다 다르게 나옵니다!)
age 의 값       : 27
age 의 주소     : 000000A1B27FF9DC
p 에 든 값      : 000000A1B27FF9DC
p 가 가리키는 값: 27
```

- `&age`와 `p`의 값이 똑같죠? `p`에는 `age`의 **주소**가 들어있기 때문입니다.
- `*p`는 "`p`에 적힌 주소로 찾아가서 안에 든 값을 꺼내줘!" 라는 뜻이라서 `27`이 나옵니다.

이렇게 `p`가 `age`의 주소를 가지고 있을 때, **"`p`가 `age`를 가리킨다"** 라고 말합니다. 그래서 이름이 `포인터(Pointer, 가리키는 것)`인 것이죠! 👉  

(참고로 `*`는 07편에서 배운 곱하기 기호와 모양이 같지만, 포인터 앞에 붙으면 완전히 다른 뜻이 됩니다. 처음엔 헷갈려도 금방 익숙해져요!)  

### 0x01 - 3. Changing Value with Pointer

`*p`로 값을 꺼낼 수 있다면, 값을 **넣을 수도** 있겠죠?  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int age = 27;
	int* p = &age;

	*p = 30;            // p 가 가리키는 곳(age)에 30 을 넣어라!

	printf("age = %d \n", age);

	return 0;
}
```

```
[실행 결과]
age = 30
```

`age`라는 이름은 한 번도 쓰지 않고 `*p = 30;`만 했는데 `age`가 `30`으로 바뀌었습니다! 택배 기사님이 송장 주소로 찾아가서 물건을 바꿔놓고 온 것이죠. 📦 이게 바로 포인터의 힘입니다!  

## 0x02. Pointer and Function

> 12편에서 못 했던 그것!

12편에서 함수에는 값의 **복사본**이 전달되기 때문에, 함수 안에서 바깥의 변수를 바꿀 수 없다고 배웠습니다. 그런데 이제 우리에겐 포인터가 있죠! 복사본 대신 **주소**를 넘겨주면 됩니다.  

두 변수의 값을 서로 바꾸는 `swap` 함수로 확인해보겠습니다.  

```c
#include <stdio.h>

void swap_fail(int a, int b) {
	int temp = a;
	a = b;
	b = temp;
}

void swap(int* a, int* b) {
	int temp = *a;
	*a = *b;
	*b = temp;
}

int main(int argc, char* argv[]) {
	int x = 1, y = 2;

	swap_fail(x, y);
	printf("swap_fail 후: x = %d, y = %d \n", x, y);

	swap(&x, &y);
	printf("swap 후     : x = %d, y = %d \n", x, y);

	return 0;
}
```

```
[실행 결과]
swap_fail 후: x = 1, y = 2
swap 후     : x = 2, y = 1
```

- `swap_fail()`은 `x`, `y`의 **복사본**을 받아서 복사본끼리 바꿨기 때문에 원본은 그대로입니다.
- `swap()`은 `x`, `y`의 **주소**(`&x`, `&y`)를 받아서, 그 주소로 찾아가 **원본**을 직접 바꿨습니다!

12편 시험지 비유로 다시 말하면, 복사본을 주는 대신 "내 시험지는 내 책상 서랍에 있어!" 라고 **위치**를 알려준 것이죠. 그럼 친구가 진짜 내 시험지를 고칠 수 있습니다. 📄  

그리고 이제 드디어 04편부터 궁금했던 수수께끼가 풀립니다! `scanf("%d", &a);`에 `&`를 붙였던 이유는, `scanf()`가 입력받은 값을 `a`에 **직접 넣어주려면** `a`의 주소를 알아야 했기 때문입니다. `swap(&x, &y)`와 완전히 같은 원리였던 것이죠! 🎉  

## 0x03. Pointer and Array

> 배열 이름이 주소라고?!

### 0x03 - 1. Array Name is Address

11편에서 "배열은 **이름 자체가 첫 번째 칸의 주소**라서 `scanf()`에 `&`를 붙이지 않는다"고 했었죠? 직접 확인해보겠습니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int score[3] = { 90, 85, 77 };
	int* p = score;     // 배열 이름 = 첫 번째 칸의 주소!
	int i;

	printf("score     : %p \n", score);
	printf("&score[0] : %p \n", &score[0]);

	for (i = 0; i < 3; i++) {
		printf("p + %d = %p, *(p + %d) = %d, p[%d] = %d \n", i, p + i, i, *(p + i), i, p[i]);
	}

	return 0;
}
```

```
[실행 결과] (주소는 실행할 때마다, 컴퓨터마다 다르게 나옵니다!)
score     : 000000C8E15FFA30
&score[0] : 000000C8E15FFA30
p + 0 = 000000C8E15FFA30, *(p + 0) = 90, p[0] = 90
p + 1 = 000000C8E15FFA34, *(p + 1) = 85, p[1] = 85
p + 2 = 000000C8E15FFA38, *(p + 2) = 77, p[2] = 77
```

`score`와 `&score[0]`이 정확히 같은 주소입니다! 그래서 `int* p = score;`처럼 `&` 없이 바로 포인터에 넣을 수 있는 것이죠.  

### 0x03 - 2. Pointer Arithmetic

그런데 재밌는 점이 하나 있습니다. `p + 1`을 했더니 주소가 `1`이 아니라 `4`만큼 늘어났어요! (`...A30` → `...A34` → `...A38`)  

포인터에 `1`을 더하면 "**다음 칸**으로 가!" 라는 뜻이 되기 때문입니다. `int` 포인터는 `int` 한 칸이 `4바이트`라는 걸 알고 있으니까, 알아서 `4바이트`를 건너뛰는 것이죠. 10편에서 배열의 칸들이 **빈틈없이 딱 붙어서** 저장된다고 했던 것 기억나시죠? 그래서 이게 가능한 겁니다! 아파트 `101호`에서 옆집으로 가면 `102호`인 것처럼요. 🏢  

그리고 결과를 보면 `*(p + i)`와 `p[i]`가 같은 값이죠? 사실 C 언어에서 `배열[i]`는 `*(배열 + i)`를 편하게 쓴 것입니다. "시작 주소에서 `i`칸 옆으로 가서 값을 꺼내!" 라는 뜻이었던 것이죠. 😮  

### 0x03 - 3. Why Functions Need Array Size

12편에서 "배열을 함수에 넘길 때는 칸 개수를 꼭 같이 넘겨줘야 한다, 이유는 13편에서!" 라고 했던 것, 드디어 풀어보겠습니다.  

```c
#include <stdio.h>

void print_size(int arr[]) {
	printf("함수 안 sizeof(arr)   : %zu 바이트 \n", sizeof(arr));
}

int main(int argc, char* argv[]) {
	int score[5] = { 90, 85, 77, 100, 68 };

	printf("main 안 sizeof(score) : %zu 바이트 \n", sizeof(score));
	print_size(score);

	return 0;
}
```

```
[실행 결과]
main 안 sizeof(score) : 20 바이트
함수 안 sizeof(arr)   : 8 바이트
```

`main()`에서는 배열 전체 크기(`4바이트 × 5칸 = 20바이트`)가 나오는데, 함수 안에서는 `8바이트`가 나왔습니다!  

배열을 함수에 넘길 때는 배열 전체가 복사되는 게 아니라, **첫 번째 칸의 주소만** 넘어가기 때문입니다. 함수 입장에서는 `int arr[]`라고 써 있어도 사실은 `int* arr`, 즉 **포인터**를 받은 것이에요. 그래서 `sizeof(arr)`는 배열 크기가 아니라 **포인터(주소) 하나의 크기**인 `8바이트`가 나온 것이죠. (64비트 컴퓨터에서는 주소가 `8바이트`예요!)  

송장에는 주소만 적혀있지, 그 집이 몇 평인지는 안 적혀있잖아요? 그래서 함수는 배열이 몇 칸인지 알 방법이 없고, 우리가 `count`처럼 **따로 알려줘야** 하는 것입니다! (`-Wall`을 붙이면 GCC도 `will return size of 'int *'` 라고 친절하게 알려줍니다.)  

## 0x04. NULL Pointer

> 아무것도 가리키지 않는 포인터?

포인터를 만들었는데 아직 가리킬 곳이 없다면, `NULL`을 넣어두는 것이 좋습니다. `NULL`은 **"아무것도 가리키지 않음"** 을 뜻하는 특별한 값이에요. 빈 송장이라고 생각하면 됩니다.  

05편에서 초기화하지 않은 변수에는 쓰레기 값이 들어있다고 했었죠? 포인터도 마찬가지라서, 초기화하지 않으면 **엉뚱한 아무 주소**가 들어있을 수 있습니다. 그런 포인터로 값을 바꾸면 어디를 망가뜨릴지 아무도 모르죠! 😱 그래서 포인터는 항상 `NULL`로 초기화하고, 쓰기 전에 `NULL`인지 확인하는 습관이 중요합니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int* p = NULL;      // 아직 아무것도 가리키지 않아요!

	if (p != NULL) {
		printf("값: %d \n", *p);
	}
	else {
		printf("p 는 아무것도 가리키지 않습니다! \n");
	}

	return 0;
}
```

```
[실행 결과]
p 는 아무것도 가리키지 않습니다!
```

그럼 확인하지 않고 `NULL` 포인터가 가리키는 곳을 그냥 열어보면 어떻게 될까요?  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int* p = NULL;

	printf("시작! \n");
	printf("값: %d \n", *p);     // 아무것도 없는 곳을 열어본다면..?
	printf("끝! \n");

	return 0;
}
```

```
[실행 결과]
시작!
(그리고 "끝!"은 출력되지 않고 프로그램이 비정상 종료됩니다!)
```

빈 송장을 들고 배달을 나간 택배 기사님처럼, 프로그램이 갈 곳을 잃고 그대로 멈춰버립니다. 운영체제가 "거기는 접근하면 안 되는 곳이야!" 하고 프로그램을 강제로 끝내버리는 것이죠. 이렇게 잘못된 주소에 접근하는 것을 `잘못된 메모리 접근`이라고 하고, 리눅스에서는 이때 그 유명한 `Segmentation fault` 라는 메시지를 볼 수 있습니다.  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
잘못된 주소에 접근하는 실수가 **전 세계를 멈춰 세운** 사건이 있습니다. 2024년 7월 19일, 보안 회사 `크라우드스트라이크(CrowdStrike)`의 보안 프로그램 업데이트 하나 때문에 전 세계 약 850만 대의 Windows 컴퓨터가 파란 화면(BSOD)을 띄우며 멈춰버렸습니다 [1]. 공항의 비행기가 멈추고, 은행과 병원, 방송국까지 마비되었죠. 😱 <br><br>
회사가 발표한 원인 분석에 따르면, 새로 배포된 설정 파일은 **21개**의 값을 사용하도록 되어 있었는데, 실제 프로그램은 **20개**의 값만 넘겨주고 있었습니다. 그래서 프로그램이 존재하지도 않는 21번째 값을 읽으려다 **허용되지 않은 메모리 영역**에 접근해버린 것입니다 [2]. 10편의 `score[5]`처럼 범위를 벗어난 접근이었던 것이죠! <br><br>
게다가 이 프로그램은 Windows의 가장 깊은 곳(커널, Kernel)에서 동작하고 있었습니다. 일반 프로그램이라면 그 프로그램 하나만 꺼지고 끝났을 텐데, 커널에서 잘못된 메모리 접근이 일어나면 운영체제 전체가 멈출 수밖에 없습니다. 심지어 컴퓨터를 다시 켜도 같은 일이 반복되어서 복구에 며칠이 걸린 곳도 많았어요. <br>
👉 포인터를 사용하기 전에는 **"이 주소가 정말 유효한가?"**, 배열에 접근하기 전에는 **"이 번호가 정말 범위 안에 있는가?"** 를 꼭 확인하세요. 포인터는 강력한 만큼, 단 한 번의 실수가 수백만 대의 컴퓨터를 멈출 수도 있습니다! 🔐

</div>

## 0x05. Conclusion

이번 포스팅에서는 C 언어의 꽃, `포인터(Pointer)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- 포인터는 **주소를 담는 변수**! (택배 송장 📦)
- `&변수` = 주소 알아내기, `*포인터` = 그 주소로 찾아가서 값 보기/바꾸기!
- 함수에 **주소**를 넘기면 원본을 바꿀 수 있다! (`swap`, 그리고 `scanf()`의 `&`!)
- 배열 이름 = 첫 번째 칸의 주소! `배열[i]`는 사실 `*(배열 + i)`!
- 포인터 `+ 1`은 주소 `+ 1`이 아니라 **다음 칸으로 이동**!
- 배열을 함수에 넘기면 주소만 넘어가니까, **칸 개수도 꼭 같이**!
- 포인터는 `NULL`로 초기화하고, 쓰기 전에 확인하기! (크라우드스트라이크 사건 잊지 말기 🔐)

여기까지 따라오신 여러분, 정말 대단합니다! 포인터까지 왔다면 C 언어의 가장 큰 산을 넘은 거예요. 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 오늘 맛만 본 포인터와 배열의 관계를 더 깊이 파헤쳐보는 `포인터와 배열(Pointer and Array)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x06. References

<div class="references">

[1] D. Weston, "Helping our customers through the CrowdStrike outage," *Official Microsoft Blog*, Jul. 20, 2024. [Online]. Available: https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/<br>
[2] CrowdStrike, "External Technical Root Cause Analysis — Channel File 291," Aug. 6, 2024. [Online]. Available: https://www.crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf

</div>
