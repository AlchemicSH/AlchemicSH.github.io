---
title: "[C Language] 16. Dynamic Memory Allocation in C Programming Language"
description: "필요한 만큼 메모리를 빌려 쓰고 돌려주는 동적 메모리 할당! malloc, free, calloc, realloc, 구조체 동적 할당, 메모리 누수와 댕글링 포인터, 그리고 크롬 심각한 보안 버그의 절반을 차지한 Use-After-Free까지."
date: 2026-12-20
category: Programming
subcategory: C
tags: [C, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 프로그램이 실행되는 도중에 필요한 만큼 메모리를 빌려 쓰고 돌려주는 동적 메모리 할당(Dynamic Memory Allocation)에 대해 알아보도록 하겠습니다!

</div>

```c
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char* argv[]) {
	int* p = (int*)malloc(sizeof(int));     // 메모리 빌리기!

	if (p != NULL) {
		*p = 27;
		printf("%d \n", *p);
		free(p);                            // 메모리 반납하기!
	}

	return 0;
}
```

## 0x01. Dynamic Memory Allocation
------

> 필요한 만큼 빌리고, 다 쓰면 반납! 🚗

### 0x01 - 1. Why Dynamic Memory?

10편에서 배열을 만들 때는 `int score[5];`처럼 칸 수를 **미리 정해서** 써야 했습니다. 그런데 학생이 몇 명일지 프로그램을 실행해봐야 안다면 어떻게 해야 할까요? 🤔  

- 넉넉하게 `int score[1000];`으로 만들면? 학생이 3명뿐일 때 메모리가 엄청 낭비됩니다.
- 딱 맞게 `int score[30];`으로 만들면? 31번째 학생이 오는 순간 10편의 범위 밖 접근이 일어나죠. 😱

이럴 때 쓰는 것이 바로 `동적 메모리 할당(Dynamic Memory Allocation)`입니다. 프로그램이 **실행되는 도중에** "메모리 이만큼만 빌려줘!" 하고 필요한 만큼 빌려 쓰는 것이죠.  

렌터카를 생각하면 딱입니다. 🚗  

- `malloc()` = 렌터카 **빌리기** (필요한 크기만큼!)
- 빌린 메모리 사용 = 렌터카 **타고 다니기**
- `free()` = 렌터카 **반납하기**

렌터카를 빌렸으면 반드시 반납해야 하듯이, 빌린 메모리도 **반드시 `free()`로 반납**해야 합니다. 이게 오늘의 핵심이에요!  

### 0x01 - 2. malloc() and free()

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: GCC (MinGW-w64, MSYS2 UCRT64)
```

```c
#include <stdio.h>
#include <stdlib.h>     // malloc(), free() 가 들어있는 헤더 파일!

int main(int argc, char* argv[]) {
	int count, i;
	int* score;

	printf("학생 수를 입력하세요: ");
	scanf("%d", &count);

	score = (int*)malloc(sizeof(int) * count);     // int 칸을 count 개만큼 빌려줘!
	if (score == NULL) {
		printf("메모리를 빌리지 못했습니다! \n");
		return 1;
	}

	for (i = 0; i < count; i++) {
		score[i] = 80 + i * 5;      // 빌린 메모리는 배열처럼 사용!
		printf("%d번 학생: %d점 \n", i, score[i]);
	}

	free(score);        // 다 썼으면 반납!
	score = NULL;

	return 0;
}
```

```
[실행 결과]
학생 수를 입력하세요: 5
0번 학생: 80점
1번 학생: 85점
2번 학생: 90점
3번 학생: 95점
4번 학생: 100점
```

한 줄씩 살펴볼게요.  

- `#include <stdlib.h>` : `malloc()`과 `free()`는 `stdlib.h`에 들어있으니 꼭 포함해야 합니다.
- `sizeof(int) * count` : "`int` 한 칸 크기 × 학생 수" 만큼의 **바이트**를 빌려달라는 뜻입니다. `malloc()`은 칸 수가 아니라 **바이트 수**를 받기 때문에, 05편부터 써온 `sizeof`로 크기를 계산해서 넘겨주는 거예요.
- `(int*)` : `malloc()`은 "어떤 자료형으로 쓸지는 모르겠지만 일단 메모리 주소야!" 라는 뜻의 `void*`를 돌려줍니다. 그래서 `int` 칸으로 쓸 거라고 `int*`로 형변환해서 받았어요. (C 언어에서는 생략해도 되지만, 어떤 자료형으로 쓰는지 한눈에 보이도록 적어두었습니다!)
- `score == NULL` : 메모리가 부족하면 `malloc()`은 `NULL`을 돌려줍니다. 렌터카가 다 나갔을 수도 있으니까, 13편에서 배운 대로 **쓰기 전에 꼭 확인!**
- `score[i]` : 빌린 메모리는 14편에서 배운 것처럼 **배열과 똑같이** 사용할 수 있습니다.
- `free(score);` : 다 쓴 메모리를 반납합니다. 그리고 바로 `score = NULL;`로 송장을 지워두었는데, 이 습관이 왜 중요한지는 0x03에서 알려드릴게요!

## 0x02. calloc() and realloc()

> 청소해서 빌리기, 크기 바꿔서 다시 빌리기!

### 0x02 - 1. calloc()

`malloc()`으로 빌린 메모리에는 05편의 변수처럼 **쓰레기 값**이 들어있을 수 있습니다. 앞 사람이 쓰고 반납한 렌터카에 쓰레기가 남아있는 것처럼요. 🗑️  
`calloc()`은 메모리를 빌리면서 **전부 0으로 깨끗하게 청소**까지 해줍니다.  

```c
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char* argv[]) {
	int* b = (int*)calloc(3, sizeof(int));     // int 칸 3개를 빌리면서 0 으로 깨끗하게!
	int i;

	if (b == NULL) {
		return 1;
	}

	for (i = 0; i < 3; i++) {
		printf("b[%d] = %d \n", i, b[i]);
	}

	free(b);
	b = NULL;

	return 0;
}
```

```
[실행 결과]
b[0] = 0
b[1] = 0
b[2] = 0
```

`calloc(칸 수, 한 칸 크기)`처럼 `malloc()`과 다르게 **두 개**로 나눠서 넘겨준다는 점만 기억하면 됩니다. 15편 보안 한 스푼에서 "구조체는 `memset()`으로 먼저 0으로 지우자"고 했었죠? `calloc()`은 빌리는 순간 그걸 알아서 해주는 셈이에요. 😎  

### 0x02 - 2. realloc()

이미 빌린 메모리의 **크기를 바꾸고** 싶을 때는 `realloc()`을 씁니다. 학생 2명으로 시작했는데 전학생이 한 명 왔다고 해볼게요. 🎒  

```c
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char* argv[]) {
	int* score = (int*)malloc(sizeof(int) * 2);
	int* temp;
	int i;

	if (score == NULL) {
		return 1;
	}
	score[0] = 90;
	score[1] = 85;

	temp = (int*)realloc(score, sizeof(int) * 3);  // 2칸 -> 3칸으로 늘려줘!
	if (temp == NULL) {
		free(score);        // 실패해도 원래 메모리는 그대로 남아있으니 반납!
		return 1;
	}
	score = temp;
	score[2] = 77;          // 전학생 도착!

	for (i = 0; i < 3; i++) {
		printf("score[%d] = %d \n", i, score[i]);
	}

	free(score);
	score = NULL;

	return 0;
}
```

```
[실행 결과]
score[0] = 90
score[1] = 85
score[2] = 77
```

`realloc()`은 "2칸짜리를 3칸짜리로 바꿔줘!" 라는 요청입니다. 원래 있던 `90`, `85`는 그대로 유지된 채로 칸만 늘어났죠?  

여기서 중요한 점은 결과를 `score`에 바로 넣지 않고 **`temp`로 먼저 받았다**는 것입니다. `realloc()`이 실패하면 `NULL`을 돌려주는데, 만약 `score = realloc(score, ...);`로 바로 받았다면 `score`에 `NULL`이 덮어씌워져서 원래 빌린 메모리의 주소를 **잃어버리게** 됩니다. 그러면 반납할 방법도 사라지죠! 그래서 `temp`로 받아서 성공했을 때만 `score`에 넣어주는 거예요.  

### 0x02 - 3. Structure with malloc()

15편에서 배운 구조체도 당연히 빌릴 수 있습니다. 구조체 포인터로 받으니까 `->` 연산자로 칸을 꺼내면 돼요!  

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
	char name[20];
	int age;
	int score;
} Student;

int main(int argc, char* argv[]) {
	Student* s = (Student*)malloc(sizeof(Student));

	if (s == NULL) {
		return 1;
	}

	strcpy(s->name, "C0D3_S");
	s->age = 27;
	s->score = 95;

	printf("%s, %d살, %d점 \n", s->name, s->age, s->score);

	free(s);
	s = NULL;

	return 0;
}
```

```
[실행 결과]
C0D3_S, 27살, 95점
```

`sizeof(Student)`로 크기를 계산했기 때문에, 15편에서 배운 **패딩**까지 알아서 포함된 크기로 정확하게 빌릴 수 있습니다. 구조체 크기를 손으로 계산하지 말고 꼭 `sizeof`를 쓰세요! 👍  

## 0x03. Common Mistakes

> 반납 안 하기, 반납하고 또 타기!

동적 메모리는 편리한 만큼, 실수하면 정말 찾기 어려운 버그가 생깁니다. 대표적인 실수 세 가지를 알아볼게요.  

### 0x03 - 1. Memory Leak

```c
void read_sensor(void) {
	int* buffer = (int*)malloc(sizeof(int) * 100);
	// ... buffer 사용 ...
	// free(buffer); 를 깜빡했다!
}
```

이 함수가 끝나면 `buffer`라는 송장은 사라지지만, **빌린 메모리는 반납되지 않은 채** 그대로 남습니다. 렌터카를 주차장에 버려두고 열쇠까지 잃어버린 것이죠. 🔑  

한 번이면 티도 안 나지만, 이 함수가 1초에 한 번씩 불린다면? 메모리가 조금씩 계속 새어나가다가 결국 바닥나버립니다. 이것을 `메모리 누수(Memory Leak)`라고 해요. 며칠, 몇 달씩 꺼지지 않고 돌아가는 서버나 자동차 ECU 같은 프로그램에서는 특히 치명적입니다.  

### 0x03 - 2. Dangling Pointer

```c
free(score);
printf("%d \n", score[0]);      // 반납한 메모리를 또 사용!
```

`free()`로 메모리를 반납해도, `score`에는 **예전 주소가 그대로** 적혀있습니다. 반납한 렌터카의 차 키를 그대로 들고 있는 것과 같아요. 그 차는 이미 다른 손님에게 빌려줬을 수도 있는데 말이죠! 🚗💨  

이렇게 이미 반납한 메모리를 가리키고 있는 포인터를 `댕글링 포인터(Dangling Pointer)`라고 하고, 그 포인터를 다시 사용하는 것을 `Use-After-Free(해제 후 사용)`라고 합니다. 운이 좋으면 예전 값이 그대로 나오고, 운이 나쁘면 프로그램이 멈추고, **아주 운이 나쁘면** 공격자가 그 자리에 심어둔 값을 읽게 됩니다. 😱  

### 0x03 - 3. Double Free

```c
free(score);
free(score);        // 이미 반납한 걸 또 반납!
```

이미 반납한 렌터카를 또 반납하러 가면 렌터카 회사의 장부가 엉망이 되겠죠? 메모리도 마찬가지로, 같은 메모리를 두 번 `free()`하면 메모리 관리 장부가 꼬여서 프로그램이 멈추거나 보안 취약점이 생길 수 있습니다.  

그래서 예제에서 계속 이렇게 쓴 거예요.  

```c
free(score);
score = NULL;       // 반납했으면 송장도 바로 지우기!
```

`score`를 `NULL`로 지워두면, 실수로 다시 사용하려고 해도 13편에서 배운 `NULL` 확인에 걸리고, `free(NULL)`은 **아무 일도 하지 않도록** 약속되어 있어서 두 번 반납해도 안전합니다. `free()` 다음 줄에는 항상 `= NULL;`을 짝꿍처럼 붙여주세요! 👫  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
"반납한 메모리를 또 쓰는" 실수가 얼마나 흔할까요? 크롬(Chrome) 브라우저를 만드는 Chromium 프로젝트가 공개한 자료에 따르면, 2015년부터 분석한 **심각도 높음(High) 이상의 보안 버그 912개** 중 **약 70%** 가 메모리 안전성 문제(C/C++ 포인터 실수)였고, 그중 **절반**이 바로 `Use-After-Free` 버그였습니다 [1]. 😱 <br><br>
01편에서 크롬이 C++로 만들어졌다고 했었죠? 세계 최고 수준의 개발자들이 모인 곳에서도 반납한 메모리를 다시 쓰는 실수는 계속 나온다는 뜻입니다. 공격자는 반납된 메모리 자리에 **자기가 원하는 데이터를 채워 넣은 뒤**, 프로그램이 그 댕글링 포인터를 사용하게 만들어서 원하는 코드를 실행시키기도 합니다. <br><br>
그래서 자동차처럼 안전이 중요한 분야에서는 아예 다른 방법을 씁니다. 06편과 12편에서 소개했던 자동차 소프트웨어 코딩 규칙 `MISRA C`(2012년판)의 **Rule 21.3** 은 `malloc()`, `calloc()`, `realloc()`, `free()` 같은 `stdlib.h`의 메모리 할당/해제 함수를 **아예 사용하지 말라**고 정하고 있어요 [2]. 필요한 메모리는 처음부터 크기를 정해서 준비해두는 거죠. 빌리지 않으면 반납을 잊을 일도, 반납한 걸 또 쓸 일도 없으니까요! 🚗 <br>
👉 동적 메모리를 쓸 때는 **빌렸으면 꼭 `free()`, `free()` 했으면 바로 `= NULL`!** 이 두 가지만 지켜도 수많은 버그와 취약점을 피할 수 있습니다. 🔐

</div>

## 0x04. Conclusion

이번 포스팅에서는 `동적 메모리 할당(Dynamic Memory Allocation)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- 동적 메모리는 **렌터카**! 필요한 만큼 빌리고(`malloc`), 다 쓰면 반납(`free`)! 🚗
- `malloc()`은 **바이트 수**를 받으니까 `sizeof(자료형) * 칸 수`로 계산하기!
- 빌린 다음에는 `NULL`인지 꼭 확인하기!
- `calloc()`은 0으로 청소해서 빌려주고, `realloc()`은 크기를 바꿔준다! (`realloc()` 결과는 `temp`로 받기!)
- 반납 안 하면 **메모리 누수**, 반납하고 또 쓰면 **Use-After-Free**, 두 번 반납하면 **Double Free**!
- `free()` 다음 줄에는 항상 `= NULL;`! (Chromium 보안 버그의 단골손님 잊지 말기 🔐)

여기까지 오셨다면 C 언어의 메모리를 직접 다루는 법까지 배우신 거예요. 포인터부터 동적 메모리까지, 가장 어려운 고개를 전부 넘으셨습니다! 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 프로그램이 꺼져도 데이터가 사라지지 않도록 파일에 저장하고 읽어오는 `파일 입출력(File I/O)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x05. References

<div class="references">

[1] The Chromium Projects, "Memory safety." [Online]. Available: https://www.chromium.org/Home/chromium-security/memory-safety/<br>
[2] MISRA, *MISRA C:2012 – Guidelines for the use of the C language in critical systems*, 3rd ed., Nuneaton, UK: HORIBA MIRA, 2013. [Online]. Available: https://misra.org.uk/ (Rule 21.3)

</div>
