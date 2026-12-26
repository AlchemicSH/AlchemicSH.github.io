---
title: "[C Language] 14. Pointer and Array in C Programming Language"
description: "포인터로 배열을 한 칸씩 걸어다니기, 포인터끼리의 뺄셈과 비교, 배열과 포인터의 차이, 문자열과 포인터, 포인터 배열과 main()의 argv, 그리고 == 하나 때문에 인터넷에 비밀번호가 새어나간 Cloudbleed 사건까지."
date: 2026-12-19
category: Programming
subcategory: C
tags: [C, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 지난 13편에서 맛만 봤던 포인터와 배열(Pointer and Array)의 관계를 더 깊이 알아보도록 하겠습니다!

</div>

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int score[3] = { 90, 85, 77 };
	int* p = score;

	printf("%d %d %d \n", *p, *(p + 1), *(p + 2));

	return 0;
}
```

## 0x01. Walking Through Array
------

> 송장 하나 들고 골목길 집집마다 배달 가기! 🚚

### 0x01 - 1. Moving Pointer with ++

13편에서 포인터에 `+ 1`을 하면 "**다음 칸**으로 가!" 라는 뜻이 된다고 배웠습니다. 그렇다면 포인터 자체를 `p++`로 한 칸씩 옮기면서 배열을 처음부터 끝까지 돌아다닐 수도 있겠죠?  

택배 기사님이 골목길 첫 번째 집부터 마지막 집까지 **한 집씩 옆으로 이동하면서** 배달하는 모습을 떠올려보세요. 📦  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: GCC (MinGW-w64, MSYS2 UCRT64)
```

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int score[5] = { 90, 85, 77, 100, 68 };
	int* p;
	int sum = 0;

	for (p = score; p < score + 5; p++) {     // 첫 칸부터 마지막 칸까지 한 칸씩!
		printf("%d ", *p);
		sum += *p;
	}

	printf("\n합계: %d \n", sum);

	return 0;
}
```

```
[실행 결과]
90 85 77 100 68
합계: 420
```

- `p = score` : 송장에 골목길 **첫 번째 집** 주소를 적고 출발!
- `p < score + 5` : 아직 골목길 **끝을 넘지 않았다면** 계속 배달!
- `p++` : 바로 **옆집**으로 이동!

여기서 `score + 5`는 마지막 칸(`score[4]`)의 **바로 다음** 주소, 즉 "골목길이 끝나는 지점"입니다. 그래서 `p`가 그 지점에 도착하는 순간 반복문이 멈추는 것이죠. 10편에서 `i < 5`로 반복했던 것과 똑같은 원리예요! (이 `<` 비교가 왜 중요한지는 마지막 보안 한 스푼에서 알려드릴게요 😉)  

### 0x01 - 2. Pointer Subtraction

포인터끼리는 **뺄셈**도 할 수 있습니다. 같은 배열 안의 두 포인터를 빼면, 그 사이에 **몇 칸**이 있는지 알려줘요.  
배열에서 원하는 값을 찾아서 그 칸의 주소를 돌려주는 `find()` 함수로 확인해보겠습니다.  

```c
#include <stdio.h>

int* find(int* arr, int count, int target) {
	int* p;

	for (p = arr; p < arr + count; p++) {
		if (*p == target) {
			return p;           // 찾았다! 그 칸의 주소를 돌려줌
		}
	}

	return NULL;                // 못 찾으면 빈 송장(NULL)
}

int main(int argc, char* argv[]) {
	int score[5] = { 90, 85, 77, 100, 68 };
	int* found = find(score, 5, 100);

	if (found != NULL) {
		printf("100점은 %td 번 칸에 있습니다! \n", found - score);
	}
	else {
		printf("100점은 없습니다! \n");
	}

	return 0;
}
```

```
[실행 결과]
100점은 3 번 칸에 있습니다!
```

- `find()`는 값을 찾으면 그 칸의 **주소**를, 못 찾으면 13편에서 배운 `NULL`을 돌려줍니다. 함수가 주소를 돌려줄 수도 있는 것이죠!
- `found - score`는 "찾은 칸의 주소 - 첫 번째 칸의 주소"입니다. 13편에서 본 것처럼 주소로는 `12바이트` 차이가 나지만, 포인터 뺄셈의 결과는 바이트가 아니라 **칸 수**인 `3`이 나옵니다.
- 포인터 뺄셈의 결과를 출력할 때는 `%td`를 사용합니다. (`t`는 포인터 차이를 담는 자료형인 `ptrdiff_t`에서 따온 글자예요!)

그리고 `main()`에서 `found != NULL`인지 확인하고 나서 사용했죠? 13편의 교훈, 잊지 않으셨죠? 🔐  

## 0x02. Array vs Pointer

> 비슷해 보이지만, 같지는 않다!

지금까지 보면 배열과 포인터는 거의 똑같아 보입니다. `score[i]`와 `p[i]`, `*(score + i)`와 `*(p + i)`가 다 같은 값이 나왔으니까요. 하지만 결정적인 차이가 두 가지 있습니다.  

첫 번째는 13편에서 본 `sizeof`입니다. 배열 이름에 `sizeof`를 쓰면 **배열 전체 크기**(`20바이트`)가, 포인터에 쓰면 **주소 하나의 크기**(`8바이트`)가 나왔었죠.  

두 번째는 **다른 곳을 가리킬 수 있느냐**입니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int score[5] = { 90, 85, 77, 100, 68 };
	int* p = score;

	p++;          // OK! 포인터 변수는 다른 곳을 가리킬 수 있다
	score++;      // 배열 이름은...?

	return 0;
}
```

```
[컴파일 결과]
main.c: In function 'main':
main.c:8:14: error: lvalue required as increment operand
    8 |         score++;      // 배열 이름은...?
      |              ^~
```

`p++`는 문제없지만, `score++`는 컴파일조차 되지 않습니다!  

- 포인터 `p`는 주소를 적어둔 **송장**이라서, 지우고 다른 주소를 적을 수 있습니다.
- 배열 이름 `score`는 **집 그 자체**의 주소입니다. 집을 들어서 옆 동네로 옮길 수는 없잖아요? 🏠

에러 메시지의 `lvalue`는 쉽게 말해 "값을 넣을 수 있는 자리(변수처럼 `=`의 왼쪽에 올 수 있는 것)"라는 뜻입니다. 배열 이름은 그런 자리가 아니라서 `++`도, `score = p;` 같은 대입도 할 수 없는 것이죠.  

## 0x03. String and Pointer

> 11편 문자열, 포인터로 다시 보기!

### 0x03 - 1. Making strlen()

11편에서 문자열은 `char` 배열이고, 끝에는 항상 `'\0'`이 붙어있다고 배웠습니다. 그렇다면 포인터로 `'\0'`을 만날 때까지 한 칸씩 이동하면, `strlen()`을 우리가 직접 만들 수도 있겠죠?  

```c
#include <stdio.h>

int my_strlen(const char* s) {
	const char* p = s;

	while (*p != '\0') {    // '\0' 을 만날 때까지 한 칸씩 이동!
		p++;
	}

	return p - s;           // 끝 주소 - 시작 주소 = 글자 수
}

int main(int argc, char* argv[]) {
	char name[] = "C0D3_S";

	printf("%s 의 길이: %d \n", name, my_strlen(name));

	return 0;
}
```

```
[실행 결과]
C0D3_S 의 길이: 6
```

0x01에서 배운 두 가지가 다 들어있습니다!  

- `p++` : `'\0'`을 만날 때까지 한 글자씩 옆으로 이동
- `p - s` : 끝 주소에서 시작 주소를 빼면 그 사이의 칸 수 = **글자 수**

그리고 매개변수 앞에 `const`가 붙어있죠? `const char* s`는 "이 주소로 찾아가서 **읽기만** 하고 절대 바꾸지 않을게요!" 라는 약속입니다. 실수로 `*p = 'X';`처럼 값을 바꾸려고 하면 컴파일러가 에러로 막아줘요. (`const`는 18편 상수 편에서 더 자세히 다룰 예정입니다!)  

### 0x03 - 2. char arr[] vs char* ptr

문자열을 만드는 방법은 두 가지가 있는데, 생긴 건 비슷해도 결과는 전혀 다릅니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	char arr[] = "hello";       // 배열: 문자열을 내 상자에 복사
	char* ptr = "hello";        // 포인터: 문자열이 있는 곳의 주소만 저장

	arr[0] = 'J';
	printf("arr: %s \n", arr);

	ptr[0] = 'J';               // 읽기 전용 문자열을 바꾸려고 하면..?
	printf("ptr: %s \n", ptr);

	return 0;
}
```

```
[실행 결과]
arr: Jello
(그리고 "ptr: ..."은 출력되지 않고 프로그램이 비정상 종료됩니다!)
```

- `char arr[] = "hello";` : `"hello"`를 **내 상자(배열)에 복사**해서 만듭니다. 내 상자니까 마음대로 바꿀 수 있어요.
- `char* ptr = "hello";` : 프로그램 안 어딘가에 있는 `"hello"`의 **주소만** 저장합니다. 그런데 큰따옴표로 쓴 문자열(`문자열 리터럴, String Literal`)은 **읽기 전용** 공간에 들어있는 경우가 대부분이라, 바꾸려고 하면 13편에서 본 것처럼 잘못된 메모리 접근으로 프로그램이 멈춰버립니다. 😱

무서운 점은 이 코드가 `-Wall`을 붙여도 **경고 하나 없이** 컴파일된다는 것입니다. 그래서 문자열 리터럴의 주소를 저장할 때는 처음부터 이렇게 쓰는 습관을 들이는 게 좋습니다.  

```c
const char* ptr = "hello";      // 읽기 전용이라고 확실하게 표시!
```

이렇게 해두면 `ptr[0] = 'J';`를 쓰는 순간 컴파일러가 에러로 알려주니까, 실행하기 전에 실수를 잡을 수 있습니다. 👍  

## 0x04. Array of Pointers

> 송장 묶음 들고 다니기!

### 0x04 - 1. Pointer Array

배열에는 `int`나 `char`뿐만 아니라 **포인터**도 담을 수 있습니다. 이것을 `포인터 배열(Array of Pointers)`이라고 해요. 카페 메뉴판을 만들어보겠습니다. ☕  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	const char* menu[] = { "아메리카노", "카페라떼", "바닐라라떼" };
	int count = sizeof(menu) / sizeof(menu[0]);
	int i;

	for (i = 0; i < count; i++) {
		printf("%d. %s \n", i + 1, menu[i]);
	}

	return 0;
}
```

```
[실행 결과]
1. 아메리카노
2. 카페라떼
3. 바닐라라떼
```

`menu`는 문자열 3개를 담은 것이 아니라, 문자열 3개의 **주소(송장) 3장**을 담은 배열입니다.  

- `menu[0]` → `"아메리카노"`가 있는 곳의 주소
- `menu[1]` → `"카페라떼"`가 있는 곳의 주소
- `menu[2]` → `"바닐라라떼"`가 있는 곳의 주소

메뉴 이름이 길든 짧든 각 칸에는 주소 하나(`8바이트`)만 들어가니까, 길이가 제각각인 문자열 여러 개를 다룰 때 아주 편리합니다. 그리고 10편에서 배운 `sizeof(배열) / sizeof(배열[0])`로 메뉴 개수를 구한 것도 보이시죠? 😎  

### 0x04 - 2. Secret of argv

포인터 배열을 배웠으니, 드디어 01편부터 매번 써왔던 그 수수께끼를 풀 수 있습니다!  

```c
int main(int argc, char* argv[])
```

02편에서는 "여러 입력을 받는다" 정도로만 넘어갔었는데, 이제 보니 `char* argv[]`는 방금 배운 **문자열 주소들의 배열**, 즉 포인터 배열이었습니다! 🎉  

- `argc` (argument count) : 프로그램을 실행할 때 함께 넘겨준 단어의 **개수**
- `argv` (argument vector) : 그 단어들(문자열)의 **주소를 담은 배열**

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int i;

	printf("argc = %d \n", argc);

	for (i = 0; i < argc; i++) {
		printf("argv[%d] = %s \n", i, argv[i]);
	}

	return 0;
}
```

이번에는 터미널에서 직접 컴파일하고, 실행할 때 단어 두 개(`hello`, `123`)를 같이 넘겨보겠습니다.  

```
gcc -Wall args.c -o args.exe
.\args.exe hello 123
```

```
[실행 결과]
argc = 3
argv[0] = C:\study\args.exe
argv[1] = hello
argv[2] = 123
```

- `argv[0]`에는 보통 **실행한 프로그램의 이름(경로)** 이 들어갑니다. (어떤 터미널에서 실행했는지에 따라 `.\args.exe`처럼 조금 다르게 보일 수도 있어요!)
- `argv[1]`부터가 우리가 넘겨준 단어들이고, 그래서 `argc`는 `2`가 아니라 `3`입니다.

우리가 평소에 쓰는 `gcc -Wall args.c -o args.exe`도 사실 똑같은 원리예요! `gcc`라는 프로그램의 `main()`이 `argv`로 `-Wall`, `args.c`, `-o`, `args.exe`를 받아서 "아, 경고를 켜고 이 파일을 컴파일해서 이 이름으로 저장하라는 거구나!" 하고 알아듣는 것이죠. 🤓  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
끝을 검사하는 비교 연산자 `==` 하나 때문에 인터넷에 비밀번호가 새어나간 사건이 있습니다. 바로 2017년 2월에 공개된 `클라우드블리드(Cloudbleed)` 사건입니다. 전 세계 수많은 웹사이트를 중간에서 전달해주는 회사 `클라우드플레어(Cloudflare)`의 웹페이지 처리 프로그램에 버그가 있었죠. 😱 <br><br>
회사가 공개한 사고 보고서에 따르면, 문제의 코드는 이렇게 생겼습니다 [1]. <br>
`if ( ++p == pe )` <br>
포인터 `p`를 한 칸씩 옮기다가 끝 지점 `pe`에 **딱 도착했을 때만** 멈추도록 되어 있었는데, 특정한 모양의 깨진 HTML을 만나면 `p`가 `pe`를 **딱 밟지 않고 건너뛰어 버렸습니다.** 그러면 `p == pe`는 영원히 참이 되지 않으니, 포인터는 버퍼 끝을 넘어서 **남의 메모리**까지 계속 읽어버렸죠. 10편의 `Heartbleed`와 비슷한 일이 벌어진 것입니다! <br><br>
그렇게 읽힌 메모리에는 다른 사용자들의 쿠키, 로그인 정보, 비밀번호가 담긴 요청 내용 같은 민감한 데이터가 섞여 있었고, 이 데이터가 웹페이지에 끼어서 그대로 전송됐습니다. 심지어 일부는 검색 엔진에 저장(캐시)되기까지 해서, 회사가 검색 엔진들과 함께 지우는 작업까지 해야 했어요. 보고서에서도 **`==` 대신 `>=`로 검사했다면** 끝을 넘어가는 것을 잡을 수 있었다고 설명하고 있습니다. <br>
👉 포인터로 배열을 돌 때는 0x01의 `p < score + 5`처럼 **"끝을 넘지 않았는가?"** 를 확인하세요. **"끝에 딱 도착했는가?"** 만 확인하면, 한 번 건너뛰는 순간 멈출 방법이 사라집니다! 🔐

</div>

## 0x05. Conclusion

이번 포스팅에서는 `포인터와 배열(Pointer and Array)`의 관계에 대해 더 깊이 배웠습니다! 정리해보면 다음과 같습니다.  

- `p++`로 배열을 한 칸씩 이동할 수 있다! (골목길 배달 🚚)
- 같은 배열 안의 포인터끼리 빼면 **칸 수**가 나온다! (출력은 `%td`)
- 배열 이름은 **집 그 자체**라서 `++`나 대입으로 옮길 수 없다! 포인터는 **송장**이라 가능!
- 문자열도 포인터로 `'\0'`까지 이동하면 `strlen()`을 직접 만들 수 있다!
- 문자열 리터럴은 읽기 전용! 주소를 저장할 때는 `const char*`로!
- `char* argv[]`는 실행할 때 넘겨준 단어들의 **포인터 배열**이었다! 🎉
- 포인터로 반복할 때는 `==` 말고 `<`로 끝을 검사하기! (Cloudbleed 잊지 말기 🔐)

포인터와 배열의 관계까지 이해하셨다면, 이제 C 언어 코드를 읽을 때 무서운 부분이 거의 없어졌을 거예요. 정말 수고 많으셨습니다. 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 이름, 나이, 점수처럼 서로 다른 자료형을 하나로 묶어서 다룰 수 있는 `구조체(Structure)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x06. References

<div class="references">

[1] J. Graham-Cumming, "Incident report on memory leak caused by Cloudflare parser bug," *The Cloudflare Blog*, Feb. 23, 2017. [Online]. Available: https://blog.cloudflare.com/incident-report-on-memory-leak-caused-by-cloudflare-parser-bug/

</div>
