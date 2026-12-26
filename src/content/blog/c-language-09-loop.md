---
title: "[C Language] 09. Loop in C Programming Language"
description: "for, while, do ~ while 반복문과 break, continue, 이중 반복문(구구단), 그리고 끝나지 않는 무한 루프의 무서움까지."
date: 2026-12-18
category: Programming
subcategory: C
tags: [C, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 C 언어의 반복문(Loop)에 대해 알아보도록 하겠습니다!

</div>

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int i;

	for (i = 1; i <= 5; i++) {
		printf("%d번째 인사: 안녕하세요! \n", i);
	}

	return 0;
}
```

## 0x01. Loop

> printf()를 100번 써야 할까요? (설마요!)

지난 포스팅 마지막에 드렸던 질문 기억나시나요? "1부터 100까지 출력해줘!" 라고 하면 `printf()`를 100번 써야 할까요? 😵  

당연히 아닙니다! 컴퓨터가 사람보다 정말 잘하는 것이 바로 **지치지 않고 똑같은 일을 반복하는 것**이거든요. 사람은 같은 일을 100번 하면 지겨워서 실수를 하지만, 컴퓨터는 100번이든 100만 번이든 정확하게 해냅니다. 😎  

이렇게 **같은 일을 여러 번 반복**시키는 것이 바로 `반복문(Loop)`입니다. 운동할 때 "스쿼트 10회 3세트!" 처럼 횟수를 정해주거나, "숨이 찰 때까지 달려!" 처럼 조건을 정해주면 그만큼 반복하는 것이죠. 🏋️  

C 언어의 반복문은 세 가지가 있습니다.  

|반복문|언제 쓰면 좋을까?|
|:---:|:---:|
|`for`|반복할 **횟수**가 정해져 있을 때 (스쿼트 10회!)|
|`while`|반복할 **조건**만 정해져 있을 때 (숨이 찰 때까지!)|
|`do ~ while`|일단 **한 번은 무조건** 실행하고 싶을 때|

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: GCC (MinGW-w64, MSYS2 UCRT64)
```

## 0x02. for Loop

> 횟수가 정해진 반복!

### 0x02 - 1. for

`for`문의 생김새는 다음과 같습니다.  

```c
for (초기식; 조건식; 증감식) {
	// 반복할 코드
}
```

처음 보면 복잡해 보이지만, 운동 기록장으로 생각하면 쉽습니다! 📒  

- `초기식` : 시작할 때 딱 한 번! "1회부터 시작!" 👉 `i = 1`
- `조건식` : 매번 확인! "5회 이하야? 그럼 계속!" 👉 `i <= 5`
- `증감식` : 한 번 끝날 때마다! "횟수 하나 추가!" 👉 `i++`

그래서 맨 위의 예제 코드는 다음 순서로 실행됩니다.  

1. `i = 1`로 시작
2. `i <= 5`인지 확인 👉 참이니까 `printf()` 실행
3. `i++`로 `i`가 `2`가 됨
4. 다시 `i <= 5`인지 확인 👉 참이니까 `printf()` 실행
5. ... 이렇게 반복하다가 `i`가 `6`이 되면 `i <= 5`가 거짓이 되어 반복 끝!

```
[실행 결과]
1번째 인사: 안녕하세요!
2번째 인사: 안녕하세요!
3번째 인사: 안녕하세요!
4번째 인사: 안녕하세요!
5번째 인사: 안녕하세요!
```

`printf()`는 한 번만 썼는데 다섯 번이나 출력됐죠? 😆 07편에서 배운 `++` 연산자가 여기서 정말 많이 쓰입니다. 그리고 반복을 세는 변수 이름으로는 관습적으로 `i`를 많이 사용합니다 (흔히 `index`의 i라고 이야기해요).  

### 0x02 - 2. Sum from 1 to 100

> 천재 수학자 가우스가 어릴 때 순식간에 풀었다는 일화로 유명한 그 문제!

1부터 100까지 더하면 얼마일까요? 손으로 더하면 한참 걸리겠지만, `for`문이면 순식간입니다!  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int i;
	int sum = 0;

	for (i = 1; i <= 100; i++) {
		sum += i;      // sum = sum + i
	}

	printf("1부터 100까지의 합: %d \n", sum);

	return 0;
}
```

```
[실행 결과]
1부터 100까지의 합: 5050
```

`sum`이라는 저금통을 `0`으로 비워두고(05편에서 배운 초기화! 꼭 해야 합니다!), `i`를 `1`부터 `100`까지 하나씩 늘려가면서 저금통에 계속 넣어주는 것이죠. 💰  

만약 `sum`을 초기화하지 않았다면? 05편 보안 한 스푼에서 배웠듯이 쓰레기 값부터 더하기 시작해서 엉뚱한 결과가 나옵니다! 😱  

## 0x03. while Loop

> 조건이 맞는 동안 계속!

### 0x03 - 1. while

`while`문은 생김새가 더 간단합니다.  

```c
while (조건식) {
	// 조건이 참인 동안 반복할 코드
}
```

08편의 `if`와 생김새가 비슷하죠? 차이점은 `if`는 조건이 참이면 **한 번만** 실행하지만, `while`은 조건이 참인 **동안 계속** 실행한다는 것입니다.  

만 원으로 4,500원짜리 커피를 몇 잔 마실 수 있을까요? ☕  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int money = 10000;
	int count = 0;

	while (money >= 4500) {
		money -= 4500;
		count++;
		printf("%d잔째 커피! 남은 돈: %d원 \n", count, money);
	}

	printf("커피를 총 %d잔 마셨습니다! \n", count);

	return 0;
}
```

```
[실행 결과]
1잔째 커피! 남은 돈: 5500원
2잔째 커피! 남은 돈: 1000원
커피를 총 2잔 마셨습니다!
```

몇 번 반복할지는 모르지만, "돈이 4,500원 이상 있는 동안" 이라는 조건은 확실하죠? 이렇게 **횟수보다 조건이 중요할 때**는 `while`이 잘 어울립니다!  

### 0x03 - 2. do ~ while

> 일단 한 번은 해보고!

`do ~ while`문은 `while`과 비슷하지만, **조건을 나중에** 검사합니다. 그래서 조건이 처음부터 거짓이더라도 **최소 한 번은** 무조건 실행됩니다.  

비밀번호 입력창을 생각해보세요! 🔑 일단 한 번은 입력을 받아야 맞는지 틀린지 확인할 수 있겠죠?  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int password;

	do {
		printf("비밀번호(숫자 4자리)를 입력하세요: ");
		scanf("%d", &password);
	} while (password != 1234);

	printf("로그인 성공! \n");

	return 0;
}
```

```
[실행 결과]
비밀번호(숫자 4자리)를 입력하세요: 1111
비밀번호(숫자 4자리)를 입력하세요: 9999
비밀번호(숫자 4자리)를 입력하세요: 1234
로그인 성공!
```

틀린 비밀번호를 입력하는 동안은 계속 다시 물어보고, `1234`를 입력해야 반복이 끝나는 것을 확인할 수 있습니다. (참고로 `while (조건);` 끝에 붙는 세미콜론 `;`을 빼먹기 쉬우니 조심하세요! 😉)  

## 0x04. break and continue

> 반복 도중에 멈추거나 건너뛰고 싶다면?

반복문 안에서는 두 가지 특별한 명령을 쓸 수 있습니다.  

- `break` : 반복문을 **즉시 탈출!** (08편 `switch`에서 봤던 그 `break`입니다!) 🚪
- `continue` : 이번 차례는 **건너뛰고** 다음 차례로! ⏭️

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int i;

	for (i = 1; i <= 10; i++) {
		if (i % 3 == 0) {
			continue;    // 3의 배수는 건너뛰기!
		}
		if (i > 8) {
			break;       // 8보다 커지면 반복 끝!
		}
		printf("%d ", i);
	}
	printf("\n");

	return 0;
}
```

```
[실행 결과]
1 2 4 5 7 8
```

- `3`, `6`, `9`는 3의 배수라서 `continue`를 만나 `printf()`를 건너뛰었습니다.
- `10`이 되었을 때는 `8`보다 크니까 `break`를 만나 반복문을 아예 빠져나왔습니다. 그래서 원래 `10`까지 반복할 예정이었지만 `10`은 출력되지 않았죠!

## 0x05. Nested Loop

> 반복문 안에 반복문이?!

반복문 안에 또 반복문을 넣을 수도 있습니다. 이것을 `이중 반복문(Nested Loop)`이라고 하는데, 가장 대표적인 예제가 바로 **구구단**입니다! 🧮  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	int dan, n;

	for (dan = 2; dan <= 4; dan++) {
		printf("[%d단] ", dan);
		for (n = 1; n <= 9; n++) {
			printf("%d ", dan * n);
		}
		printf("\n");
	}

	return 0;
}
```

```
[실행 결과]
[2단] 2 4 6 8 10 12 14 16 18
[3단] 3 6 9 12 15 18 21 24 27
[4단] 4 8 12 16 20 24 28 32 36
```

시계를 생각하면 쉽습니다! ⏰ 바깥쪽 반복문(`dan`)이 **시침**이고, 안쪽 반복문(`n`)이 **분침**입니다. 분침이 한 바퀴(1~9)를 다 돌아야 시침이 한 칸(다음 단) 움직이는 것이죠.  

`dan <= 4`를 `dan <= 9`로 바꾸면 2단부터 9단까지 전부 출력됩니다. 한 번 직접 바꿔서 실행해보세요! 😁  

## 0x06. Infinite Loop

> 반복이.. 끝나지 않는다..?! 😱

반복문의 조건이 **영원히 참**이면, 반복문은 절대 끝나지 않습니다. 이것을 `무한 루프(Infinite Loop)`라고 합니다.  

일부러 무한 루프를 만들 때도 있습니다. 예를 들어 게임이나 서버 프로그램은 사용자가 끝낼 때까지 계속 돌아가야 하니까요. 이럴 때는 `while (1)`처럼 쓰고, 안에서 `break`로 빠져나오게 만듭니다.  

그런데 **실수로** 무한 루프가 생기면 큰일입니다! 다음 카운트다운 코드를 볼까요?  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	unsigned int i;

	for (i = 3; i >= 0; i--) {
		printf("카운트다운: %u \n", i);
	}

	printf("발사! \n");

	return 0;
}
```

```
[실행 결과]
카운트다운: 3
카운트다운: 2
카운트다운: 1
카운트다운: 0
카운트다운: 4294967295
카운트다운: 4294967294
... (영원히 끝나지 않음!)
```

3, 2, 1, 0 다음에 발사! 가 나와야 하는데, 갑자기 `4294967295`가 나오더니 끝나지 않습니다! 🚀💥  

06편에서 배운 내용 기억나시나요? `unsigned`는 **음수를 담을 수 없는** 상자입니다. 그래서 `i >= 0`은 **항상 참**이고, `0`에서 1을 빼면 `-1`이 아니라 가장 큰 값인 `4294967295`로 넘어가버립니다. (06편 자동차 주행거리계 이야기의 반대 방향이죠!)  

(혹시 실행했다면 당황하지 말고 터미널에서 `Ctrl + C`를 누르면 프로그램을 강제로 멈출 수 있습니다! 😅)  

참고로 이 실수는 `-Wall`만으로는 경고가 나오지 않고, `-Wextra` 옵션을 더 붙여야 다음과 같이 알려줍니다.  

```
$ gcc -Wall -Wextra -o countdown countdown.c
warning: comparison of unsigned expression in '>= 0' is always true [-Wtype-limits]
```

"부호 없는 값이 `0` 이상인지 비교하는 건 항상 참인데요?!" 라는 뜻입니다. 그래서 저는 `-Wall -Wextra`를 함께 쓰는 걸 추천합니다! 👍  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
무한 루프는 프로그램을 멈추게 만들기 때문에, 공격자가 일부러 무한 루프를 일으키면 `서비스 거부(DoS, Denial of Service)` 공격이 됩니다. 실제로 "특정한 입력값을 보내면 서버가 무한 루프에 빠지는" 취약점이 지금도 꾸준히 발견되고 있고, 이런 약점에는 `CWE-835`라는 번호가 붙어 있어요 [1]. <br><br>
유명한 실제 사례도 있습니다! 2008년 12월 31일, 마이크로소프트의 MP3 플레이어 `Zune`(30GB 모델)이 전 세계에서 동시에 멈춰버린 사건입니다. 날짜를 계산하는 코드가 대략 이런 모양이었습니다 [2]. <br><br>
`while (days > 365) {` <br>
&nbsp;&nbsp;&nbsp;&nbsp;`if (IsLeapYear(year)) {` <br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`if (days > 366) { days -= 366; year += 1; }` <br>
&nbsp;&nbsp;&nbsp;&nbsp;`} else { days -= 365; year += 1; }` <br>
`}` <br><br>
2008년은 윤년(366일)이었는데, 그해 마지막 날인 366번째 날이 되자 `days`가 정확히 `366`이 되었습니다. 그러면 `days > 365`는 참이라서 반복은 계속되는데, 안쪽의 `days > 366`은 거짓이라 `days`가 줄어들지 않죠. 결국 **영원히 같은 자리를 맴도는** 무한 루프에 빠져버린 것입니다! 😨 (그래서 해결 방법도 재밌었는데, 날짜가 2009년 1월 1일로 넘어갈 때까지 배터리가 다 닳도록 기다렸다가 다시 켜는 것이었다고 해요 [3]. 😅) <br>
👉 반복문을 만들 때는 **"이 반복이 반드시 끝나는가?"** 를 꼭 확인하는 습관을 들입시다! 특히 경계값(0, 365, 366처럼 딱 경계에 있는 값)을 넣어서 테스트해보는 것이 중요합니다.

</div>

## 0x07. Conclusion

이번 포스팅에서는 같은 일을 반복시키는 `반복문(Loop)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- `for (초기식; 조건식; 증감식)` : 횟수가 정해져 있을 때!
- `while (조건식)` : 조건이 참인 동안 계속!
- `do { } while (조건식);` : 최소 한 번은 무조건 실행! (끝에 `;` 잊지 말기)
- `break`는 탈출, `continue`는 이번 차례 건너뛰기!
- 반복문 안에 반복문 = 이중 반복문 (구구단은 시침과 분침!)
- 실수로 만든 무한 루프는 위험! `unsigned`와 `>= 0` 조합 조심, 그리고 `-Wall -Wextra`! 🔐

열심히 공부하는 여러분들에게 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

이제 반복문까지 배웠으니, 학생 100명의 점수를 저장하고 평균을 구하는 프로그램도 만들 수 있을까요? 그런데.. 변수를 `score1`, `score2`, ... `score100`까지 100개나 만들어야 할까요? 🤔 (또 설마요!)  

다음 포스팅에서는 같은 종류의 상자를 한 줄로 쭉 이어 붙인 `배열(Array)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x08. References

<div class="references">

[1] MITRE, "CWE-835: Loop with Unreachable Exit Condition ('Infinite Loop')," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/835.html<br>
[2] E. Felten, "Debugging the Zune Blackout," *Freedom to Tinker (Princeton CITP Blog)*, Jan. 12, 2009. [Online]. Available: https://blog.citp.princeton.edu/2009/01/12/debugging-zune-blackout/<br>
[3] PC World, "Microsoft's Official Fix for Failing Zunes," *ABC News*, Jan. 1, 2009. [Online]. Available: https://abcnews.go.com/Technology/PCWorld/story?id=6561472

</div>
