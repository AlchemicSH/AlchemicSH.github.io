---
title: "[C Language] 11. String in C Programming Language"
description: "char 배열로 문장을 저장하는 문자열! 널 문자, 문자열 입력과 출력, string.h 함수들, 그리고 인터넷을 멈춰 세운 gets() 이야기까지."
date: 2026-12-18
category: Programming
subcategory: C
tags: [C, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 C 언어의 문자열(String)에 대해 알아보도록 하겠습니다!

</div>

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	char greet[] = "Hello World!";     // char 상자를 한 줄로 쭉!

	printf("%s \n", greet);

	return 0;
}
```

## 0x01. String

> char 상자에는 문자 하나만 들어가는데, 문장은 어떻게 저장하지?! 🤔

### 0x01 - 1. What is String?

06편에서 `char` 상자에는 `'A'` 같은 문자 **딱 하나만** 담을 수 있다고 배웠습니다. 그리고 지난 10편에서는 같은 종류의 상자를 한 줄로 이어 붙인 `배열`을 배웠죠?  

그럼 이 둘을 합치면? 네! `char` 상자를 한 줄로 쭉 이어 붙이면 문장을 저장할 수 있습니다. 이렇게 **문자들을 줄줄이 이어 놓은 것**을 `문자열(String)`이라고 합니다. 기차 칸마다 글자를 하나씩 태운다고 생각하면 됩니다! 🚂  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: GCC (MinGW-w64, MSYS2 UCRT64)
```

### 0x01 - 2. Null Character

> 문자열의 끝에는 숨겨진 칸이 하나 있다?!

다음 예제를 볼까요?  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	char word[6] = { 'H', 'e', 'l', 'l', 'o', '\0' };
	char greet[] = "Hello";        // 위와 완전히 같은 뜻!
	int i;

	printf("word  : %s \n", word);
	printf("greet : %s \n", greet);
	printf("greet 배열 크기: %zu 바이트 \n", sizeof(greet));

	for (i = 0; i < 6; i++) {
		printf("greet[%d] = '%c' (%d) \n", i, greet[i], greet[i]);
	}

	return 0;
}
```

```
[실행 결과]
word  : Hello
greet : Hello
greet 배열 크기: 6 바이트
greet[0] = 'H' (72)
greet[1] = 'e' (101)
greet[2] = 'l' (108)
greet[3] = 'l' (108)
greet[4] = 'o' (111)
greet[5] = ' ' (0)
```

어라? `Hello`는 다섯 글자인데 배열 크기가 `6 바이트`입니다! 그리고 마지막 `greet[5]`에는 아무것도 안 보이는데 숫자로는 `0`이 들어있네요. 😮  

이 마지막 칸에 들어있는 것이 바로 `널 문자(Null Character)`, `'\0'`입니다. 숫자로는 `0`이고요. C 언어는 문자열이 **어디서 끝나는지**를 이 `'\0'`을 보고 알아냅니다. 문장 끝에 찍는 **마침표** 같은 존재인 거죠! 🛑  

그래서 `printf("%s", ...)`는 첫 글자부터 하나씩 출력하다가 `'\0'`을 만나는 순간 "아, 여기서 끝이구나!" 하고 멈춥니다.  

`"Hello"`처럼 큰따옴표로 문자열을 쓰면 컴파일러가 끝에 `'\0'`을 **자동으로** 붙여줍니다. 그래서 문자열을 담을 배열은 항상 **글자 수 + 1칸**이 필요합니다. 이건 정말 중요하니 꼭 기억해주세요! 만약 이 마침표가 없으면, `printf()`는 끝을 알 수 없어서 `'\0'`을 우연히 만날 때까지 배열 밖의 메모리까지 계속 읽어버립니다. 10편의 하트블리드처럼요! 😨  

참고로 03편에서 `%c`는 작은따옴표(`'A'`), `%s`는 큰따옴표(`"Hello"`)를 쓴다고 배웠었죠? 이제 그 이유를 알 수 있습니다. 작은따옴표는 **문자 하나**, 큰따옴표는 **`'\0'`으로 끝나는 문자열**이기 때문입니다! 😎  

## 0x02. String Input

> 키보드로 문장을 입력받아보자!

### 0x02 - 1. scanf("%s")

`scanf()`로 문자열을 입력받을 때는 `%s`를 사용합니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	char name[20];

	printf("이름을 입력하세요: ");
	scanf("%19s", name);          // 배열 이름 앞에는 & 를 붙이지 않아요!

	printf("반갑습니다, %s님! \n", name);

	return 0;
}
```

```
[실행 결과 1]
이름을 입력하세요: C0D3_S
반갑습니다, C0D3_S님!

[실행 결과 2]
이름을 입력하세요: Hello World I am C0D3_S
반갑습니다, Hello님!
```

여기서 세 가지를 눈여겨봐야 합니다!  

1. **`name` 앞에 `&`가 없습니다!** 04편에서 `scanf()`에는 변수 주소(`&`)를 줘야 한다고 했었죠? 그런데 배열은 **이름 자체가 첫 번째 칸의 주소**라서 `&`를 붙이지 않습니다. (이 신기한 이야기는 13편 포인터에서 자세히 다룹니다!)
2. **`%19s`처럼 최대 글자 수를 적었습니다!** 배열이 20칸이니까 `'\0'` 자리 1칸을 빼고 최대 19글자까지만 받으라는 뜻입니다. 이게 왜 중요한지는 아래 보안 한 스푼에서! 🔐
3. **띄어쓰기에서 멈춥니다!** 실행 결과 2를 보면 `Hello World I am C0D3_S`를 입력했는데 `Hello`까지만 저장됐죠? `scanf("%s")`는 띄어쓰기를 만나면 거기까지만 읽기 때문입니다.

### 0x02 - 2. fgets()

> 띄어쓰기가 있는 문장을 통째로 받고 싶다면?

한 줄을 통째로 입력받고 싶을 때는 `fgets()`를 사용합니다.  

```c
#include <stdio.h>
#include <string.h>

int main(int argc, char* argv[]) {
	char line[50];

	printf("자기소개를 한 줄로 입력하세요: ");
	fgets(line, sizeof(line), stdin);

	line[strcspn(line, "\n")] = '\0';   // 끝에 붙은 엔터(\n) 지우기

	printf("[%s] \n", line);

	return 0;
}
```

```
[실행 결과]
자기소개를 한 줄로 입력하세요: 안녕하세요 저는 C0D3_S 입니다
[안녕하세요 저는 C0D3_S 입니다]
```

`fgets(어디에, 최대 몇 칸까지, 어디서 읽을지)`의 형태입니다. `stdin`은 "키보드(표준 입력)에서 읽어줘!" 라는 뜻이에요. 그리고 두 번째 칸에 **배열의 크기**를 알려주기 때문에, 아무리 긴 문장을 입력해도 배열 크기를 넘어서 저장하지 않습니다. 정말 안전하죠! 👍  

한 가지 주의할 점은 `fgets()`가 마지막에 누른 `Enter`(`'\n'`)까지 같이 저장한다는 것입니다. 그래서 10번 라인에서 `strcspn()`으로 `'\n'`의 위치를 찾아 `'\0'`으로 바꿔줬습니다. 지금은 "엔터 지우는 주문" 정도로만 기억해두세요! 😉  

## 0x03. String Functions

> 문자열을 다루는 편리한 도구 상자, string.h!

### 0x03 - 1. strlen, strcpy, strcat, strcmp

문자열을 다룰 때 자주 쓰는 함수들은 `string.h` 헤더 파일에 들어있습니다.  

|함수|하는 일|비유|
|:---:|:---:|:---:|
|`strlen(s)`|문자열 길이 구하기 (`'\0'` 제외)|기차 칸 세기 🚂|
|`strcpy(a, b)`|`b`를 `a`에 복사하기|복사 붙여넣기 📋|
|`strcat(a, b)`|`a` 뒤에 `b` 이어 붙이기|기차 칸 연결하기 🔗|
|`strcmp(a, b)`|두 문자열 비교하기 (같으면 `0`)|글자 하나하나 대조하기 🔍|

```c
#include <stdio.h>
#include <string.h>

int main(int argc, char* argv[]) {
	char first[20] = "Code";
	char second[20] = "S";
	char full[40];

	printf("first 의 길이: %zu \n", strlen(first));

	strcpy(full, first);       // full = "Code"
	strcat(full, " ");         // full = "Code "
	strcat(full, second);      // full = "Code S"
	printf("full: %s (길이 %zu) \n", full, strlen(full));

	if (strcmp(first, "Code") == 0) {
		printf("first 는 \"Code\" 와 같습니다! \n");
	}

	return 0;
}
```

```
[실행 결과]
first 의 길이: 4
full: Code S (길이 6)
first 는 "Code" 와 같습니다!
```

`strlen()`은 `'\0'`을 빼고 글자 수만 세줍니다. 그래서 배열 크기(`sizeof`)와 문자열 길이(`strlen`)는 다를 수 있어요. `first`는 배열이 `20칸`이지만, 실제 문자열 길이는 `4`인 것처럼요!  

### 0x03 - 2. Why not ==?

> 문자열 비교는 그냥 == 로 하면 안 돼?

07편에서 "같다"는 `==`라고 배웠으니, 문자열도 `==`로 비교하면 될 것 같죠? 한 번 해보겠습니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	char a[] = "abc";
	char b[] = "abc";

	if (a == b) {
		printf("같다! \n");
	}
	else {
		printf("다르다?! \n");
	}

	return 0;
}
```

```
[실행 결과]
다르다?!
```

분명히 둘 다 `"abc"`인데 다르다고 합니다! 😱  

위에서 배열 이름은 **첫 번째 칸의 주소**라고 했었죠? 그래서 `a == b`는 "내용이 같아?"가 아니라 **"두 배열이 같은 장소에 있어?"** 를 비교한 것입니다. 쌍둥이가 똑같이 생겼어도 사는 집 주소는 다른 것처럼, 내용이 같아도 메모리 위치는 다르니까 `다르다`가 나온 것이죠. 🏠🏠  

그래서 문자열의 **내용**을 비교할 때는 꼭 `strcmp()`를 써야 합니다! (`-Wall`을 붙이면 GCC가 `comparison between two arrays` 라고 경고도 해줍니다.)  

### 0x03 - 3. Korean in String

> 한글은 몇 바이트일까?

```c
#include <stdio.h>
#include <string.h>

int main(int argc, char* argv[]) {
	char en[] = "Hi";
	char ko[] = "안녕";

	printf("\"%s\" 의 길이: %zu 바이트 \n", en, strlen(en));
	printf("\"%s\" 의 길이: %zu 바이트 \n", ko, strlen(ko));

	return 0;
}
```

```
[실행 결과]
"Hi" 의 길이: 2 바이트
"안녕" 의 길이: 6 바이트
```

`"안녕"`은 두 글자인데 `6 바이트`가 나왔습니다! 영어는 한 글자에 `1 바이트`지만, `UTF-8` 방식으로 저장된 한글은 한 글자에 `3 바이트`를 사용하기 때문입니다. 06편에서 "`'가'` 같은 한글은 `char` 하나에 들어가지 않는다"고 했던 이유가 바로 이것이에요!  

그래서 `strlen()`은 **글자 수**가 아니라 **바이트 수**를 알려준다는 점, 꼭 기억해두세요! 한글이 들어간 문자열을 다룰 때는 배열 크기도 넉넉하게 잡아야 합니다. 😉  

## 0x04. String Safety

> 문자열을 다룰 때 가장 조심해야 할 것!

문자열 함수들은 정말 편리하지만, 한 가지 큰 약점이 있습니다. `strcpy()`와 `strcat()`은 **복사받을 배열이 충분히 큰지 전혀 확인하지 않습니다.** 10편에서 C 언어는 배열 범위를 검사하지 않는다고 했었죠? 그래서 배열이 작으면 그냥 배열 밖까지 덮어써버립니다! 😨  

그래서 다음 습관을 꼭 들이는 것이 좋습니다.  

- 문자열 배열은 **글자 수 + 1(`'\0'`)** 이상으로 넉넉하게!
- `scanf()`로 문자열을 받을 때는 `%19s`처럼 **최대 글자 수를 꼭 적기!**
- 한 줄을 받을 때는 크기를 알려주는 `fgets()` 사용하기!
- `strcpy()`, `strcat()`을 쓰기 전에 복사받을 배열이 충분히 큰지 확인하기!

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
C 언어에는 원래 한 줄을 입력받는 `gets()`라는 함수가 있었습니다. 그런데 이 함수는 `fgets()`와 달리 **배열의 크기를 전혀 모릅니다.** 그래서 사용자가 배열보다 긴 문장을 입력하면, 그대로 배열 밖까지 덮어써버립니다. 10편에서 배운 `버퍼 오버플로우(Buffer Overflow)`가 그냥 일어나는 것이죠. <br><br>
그리고 1988년, 바로 이 `gets()`가 인터넷 역사상 최초의 대규모 웜(Worm) 사건으로 이어집니다. 일명 **모리스 웜(Morris Worm)** 입니다 [1]. 이 웜은 여러 가지 침투 방법을 사용했는데, 그중 하나가 바로 당시 유닉스 서버의 `finger` 서비스가 `gets()`로 입력을 받는다는 점을 노린 것이었습니다. 일부러 아주 긴 문자열을 보내서 배열 밖의 메모리를 덮어쓰고, 그 자리에 **자기가 원하는 명령을 심어서 실행**시켜버린 것이죠 [2]! 😱 <br><br>
그 결과 당시 인터넷에 연결된 컴퓨터 약 6만 대 중 6천 대 정도(약 10%)가 감염되어 느려지거나 멈춰버렸다고 해요 [1]. 이 사건을 계기로 미국에는 컴퓨터 보안 사고에 대응하는 조직인 `CERT`가 만들어지기도 했습니다 [3]. <br><br>
결국 `gets()`는 너무 위험해서 2011년 C 언어 표준(`C11`)에서 **아예 삭제**되었습니다 [4]. 표준에서 함수를 통째로 지워버린 건 정말 드문 일이에요! <br>
👉 그러니까 여러분은 절대 `gets()`를 쓰지 말고, 크기를 알려주는 `fgets()`나 `%19s`처럼 최대 글자 수를 정한 `scanf()`를 사용하세요! 🔐

</div>

## 0x05. Conclusion

이번 포스팅에서는 `char` 배열로 문장을 저장하는 `문자열(String)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- 문자열은 **`char` 배열**이고, 끝에는 항상 `'\0'`(널 문자)이라는 **마침표**가 있다! 🛑
- 그래서 배열 크기는 항상 **글자 수 + 1칸** 이상!
- `scanf("%19s", name)` : 배열 이름 앞에는 `&` 없이, 최대 글자 수는 꼭 적기! (띄어쓰기에서 멈춤)
- `fgets(line, sizeof(line), stdin)` : 한 줄 통째로, 안전하게!
- `strlen`, `strcpy`, `strcat`, `strcmp`는 `string.h`에! 문자열 비교는 `==`가 아니라 **`strcmp()`**!
- 한글은 UTF-8에서 한 글자에 3바이트!
- `gets()`는 절대 쓰지 말기! (모리스 웜 사건 잊지 말기 🔐)

열심히 공부하는 여러분들에게 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

그런데 지금까지 `printf()`, `scanf()`, `strlen()`처럼 남이 만들어둔 함수만 사용했는데요. 우리가 직접 함수를 만들 수는 없을까요? 🤔  

다음 포스팅에서는 나만의 기능을 만드는 `함수(Function)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x06. References

<div class="references">

[1] Lawrence Livermore National Laboratory, "The 1988 Morris worm, the internet's first cyberattack," *LLNL Science and Technology*. [Online]. Available: https://st.llnl.gov/news/look-back/1988-morris-worm-internets-first-cyberattack<br>
[2] E. H. Spafford, "The Internet Worm Program: An Analysis," Purdue University, Tech. Rep. CSD-TR-823, 1988. [Online]. Available: https://spaf.cerias.purdue.edu/tech-reps/823.pdf<br>
[3] Carnegie Mellon University SEI, "Fostering Growth in Professional Cyber Incident Management," *SEI History of Innovation*. [Online]. Available: https://www.sei.cmu.edu/history-of-innovation/fostering-growth-in-professional-cyber-incident-management/<br>
[4] cppreference.com, "gets, gets_s." [Online]. Available: https://en.cppreference.com/w/c/io/gets

</div>
