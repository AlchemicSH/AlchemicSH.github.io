---
title: "[C Language] 17. File I/O in C Programming Language"
description: "프로그램이 꺼져도 데이터가 남도록! fopen과 fclose, 파일 모드(r/w/a/b), fprintf와 fscanf, fgets로 한 줄씩 읽기, CAN 로그 파일 만들기, fwrite와 fread로 구조체 저장하기, 그리고 ../ 하나로 엉뚱한 파일을 덮어쓴 Zip Slip까지."
date: 2026-12-20
category: Programming
subcategory: C
tags: [C, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 프로그램이 꺼져도 데이터가 사라지지 않도록 파일에 저장하고 읽어오는 파일 입출력(File I/O)에 대해 알아보도록 하겠습니다!

</div>

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	FILE* fp = fopen("hello.txt", "w");

	if (fp != NULL) {
		fprintf(fp, "Hello, File!\n");
		fclose(fp);
	}

	return 0;
}
```

## 0x01. File I/O
------

> 화이트보드 말고, 노트에 적어두자! 📒

### 0x01 - 1. Why File?

지금까지 만든 프로그램들은 모두 한 가지 공통점이 있습니다. 프로그램을 끄는 순간, 변수에 저장했던 데이터가 **전부 사라진다**는 것이죠. 학생 점수를 열심히 입력해도, 다시 실행하면 처음부터 다시 입력해야 합니다. 😭  

변수가 저장되는 메모리(RAM)는 **화이트보드** 같은 곳이기 때문입니다. 쓰고 지우기는 정말 빠르지만, 수업이 끝나면(프로그램이 끝나면) 깨끗하게 지워지죠. 그래서 오래 남겨야 하는 내용은 **노트**에 옮겨 적어두는데, 컴퓨터에서 그 노트가 바로 하드디스크나 SSD에 저장되는 `파일(File)`입니다. 📒  

파일에 데이터를 쓰고 읽는 것을 `파일 입출력(File Input/Output)`이라고 합니다. 03편과 04편에서 배운 `printf()`, `scanf()`가 **화면과 키보드**를 상대로 했다면, 이번에는 **파일**을 상대로 하는 것이죠!  

### 0x01 - 2. fopen() and fclose()

파일을 다루는 순서는 노트를 쓰는 순서와 똑같습니다.  

1. 노트를 **펼친다** 👉 `fopen()`
2. 노트에 **쓰거나 읽는다** 👉 `fprintf()`, `fscanf()`, `fgets()` ...
3. 노트를 **덮는다** 👉 `fclose()`

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: GCC (MinGW-w64, MSYS2 UCRT64)
```

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	FILE* fp = fopen("score.txt", "w");     // score.txt 를 "쓰기(w)" 모드로 열기!

	if (fp == NULL) {
		printf("파일을 열 수 없습니다!\n");
		return 1;
	}

	fprintf(fp, "Alice 88\n");              // 화면 대신 파일에 printf!
	fprintf(fp, "Bob 95\n");
	fprintf(fp, "Chris 79\n");

	fclose(fp);                              // 다 썼으면 꼭 닫기!
	printf("score.txt 에 저장 완료!\n");

	return 0;
}
```

```
[실행 결과]
score.txt 에 저장 완료!
```

```
[score.txt 파일 내용]
Alice 88
Bob 95
Chris 79
```

실행한 폴더를 열어보면 `score.txt`라는 파일이 새로 생겨 있고, 메모장으로 열어보면 내용이 그대로 들어있습니다! 🎉  

- `FILE* fp` : `fopen()`은 열린 파일을 다룰 수 있는 **손잡이(주소)** 를 돌려줍니다. 13편에서 배운 포인터죠! 앞으로 이 파일에 무언가를 할 때는 항상 이 `fp`를 통해서 합니다. (`FILE`은 `stdio.h`에 미리 만들어져 있는 구조체 자료형이에요.)
- `fp == NULL` : 파일을 열지 못하면 `fopen()`은 `NULL`을 돌려줍니다. 폴더에 쓰기 권한이 없거나, 읽으려는 파일이 없을 수도 있으니까 13편, 16편에서처럼 **쓰기 전에 꼭 확인!**
- `fprintf(fp, ...)` : `printf()`와 사용법이 똑같은데, 맨 앞에 **어느 파일에 쓸지**(`fp`)만 추가됐습니다.
- `fclose(fp)` : 파일을 닫습니다. 이건 0x04에서 자세히 이야기하겠지만, **절대** 빼먹으면 안 됩니다!

### 0x01 - 3. File Modes

`fopen()`의 두 번째 칸에는 파일을 **어떻게** 열지 정하는 `모드(Mode)`를 적습니다.  

|모드|뜻|파일이 없으면?|파일이 있으면?|
|:---:|:---:|:---:|:---:|
|`"r"`|읽기 (read)|`NULL` (실패)|처음부터 읽기|
|`"w"`|쓰기 (write)|새로 만들기|**내용을 싹 지우고** 새로 쓰기|
|`"a"`|이어 쓰기 (append)|새로 만들기|**맨 끝에** 이어서 쓰기|

여기서 `"w"`를 정말 조심해야 합니다! 이미 있는 파일을 `"w"`로 열면, 그 안의 내용은 **경고 없이 전부 지워집니다.** 노트를 펼쳤더니 이전 필기가 싹 지워진 셈이죠. 😱 기존 내용을 지키면서 뒤에 추가하고 싶다면 `"a"`를 써야 합니다.  

## 0x02. Reading Files

> 저장했으면 다시 읽어와야지!

### 0x02 - 1. fscanf()

방금 저장한 `score.txt`를 다시 읽어서 평균을 구해보겠습니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	FILE* fp = fopen("score.txt", "r");     // 이번엔 "읽기(r)" 모드!
	char name[20];
	int score;
	int sum = 0, count = 0;

	if (fp == NULL) {
		printf("파일을 열 수 없습니다! \n");
		return 1;
	}

	while (fscanf(fp, "%19s %d", name, &score) == 2) {     // 2개를 제대로 읽은 동안 반복!
		printf("%s: %d점 \n", name, score);
		sum += score;
		count++;
	}

	fclose(fp);

	if (count > 0) {
		printf("평균: %.1f점 \n", (double)sum / count);
	}

	return 0;
}
```

```
[실행 결과]
Alice: 88점
Bob: 95점
Chris: 79점
평균: 87.3점
```

`fscanf()`도 `scanf()`와 사용법이 똑같고, 맨 앞에 `fp`만 추가됐습니다. 그리고 반복 조건을 잘 보세요!  

04편 보안 한 스푼에서 `scanf()`는 **몇 개의 값을 제대로 읽었는지**를 돌려준다고 했었죠? `fscanf()`도 마찬가지입니다. 한 줄에서 이름과 점수 **2개**를 제대로 읽으면 `2`를 돌려주고, 파일 끝에 도착하거나 이상한 내용을 만나면 `2`가 아닌 값을 돌려줍니다. 그래서 `== 2`인 동안만 반복하면, 파일에 몇 명이 저장되어 있든 끝까지 안전하게 읽을 수 있어요. 😎 (`%19s`로 최대 글자 수를 정해준 것도 11편에서 배운 그대로입니다!)  

### 0x02 - 2. "a" Mode and fgets()

이번에는 06편과 15편에서 다뤘던 CAN 메시지를 파일에 기록하는 **로그 파일**을 만들어보겠습니다. 자동차 보안 분야에서는 차 안에서 오가는 CAN 메시지를 파일로 저장해두고 나중에 분석하는 일이 정말 많거든요. 🚗  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	FILE* fp = fopen("can_log.txt", "a");   // "이어 쓰기(a)" 모드!

	if (fp == NULL) {
		return 1;
	}

	fprintf(fp, "7DF#02010D0000000000\n");   // 차량 속도 요청
	fprintf(fp, "7E8#03410D3C00000000\n");   // 응답: 0x3C = 60 km/h

	fclose(fp);

	return 0;
}
```

이 프로그램을 **두 번** 실행한 다음, 로그 파일을 한 줄씩 읽어보겠습니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	FILE* fp = fopen("can_log.txt", "r");
	char line[64];
	int n = 1;

	if (fp == NULL) {
		printf("로그 파일이 없습니다! \n");
		return 1;
	}

	while (fgets(line, sizeof(line), fp) != NULL) {     // 한 줄씩 끝까지!
		printf("%d: %s", n, line);
		n++;
	}

	fclose(fp);

	return 0;
}
```

```
[실행 결과]
1: 7DF#02010D0000000000
2: 7E8#03410D3C00000000
3: 7DF#02010D0000000000
4: 7E8#03410D3C00000000
```

`"a"` 모드로 열었기 때문에 두 번 실행해도 이전 기록이 지워지지 않고 **뒤에 차곡차곡 쌓였습니다!** 만약 `"w"`로 열었다면 항상 마지막 실행의 두 줄만 남아있었겠죠?  

- `ID#데이터` : CAN ID와 8바이트 데이터를 `#`으로 이어 쓴 형식입니다. 15편에서 본 OBD-II "지금 차 속도 몇이야?" 요청(`7DF`)과, 그에 대한 엔진 ECU의 응답(`7E8`)이에요. 응답의 `41 0D 3C`는 "요청하신 차량 속도(`0D`)는 `0x3C`, 즉 **60 km/h** 입니다!" 라는 뜻입니다.
- `fgets(line, sizeof(line), fp)` : 11편에서 키보드(`stdin`) 입력을 받을 때 썼던 그 `fgets()`입니다! 세 번째 칸에 `fp`를 주면 파일에서 **한 줄씩** 읽어오고, 더 읽을 줄이 없으면 `NULL`을 돌려줍니다.
- 읽어온 `line`에는 줄바꿈(`'\n'`)까지 들어있어서, `printf()`에서 `\n`을 따로 붙이지 않았습니다.

## 0x03. Binary File

> 구조체를 통째로 저장할 수는 없을까?

지금까지는 사람이 메모장으로 읽을 수 있는 `텍스트 파일(Text File)`을 다뤘습니다. 그런데 15편에서 배운 구조체를 저장할 때마다 멤버를 하나씩 `fprintf()`로 쓰기는 번거롭죠? 이럴 때는 메모리에 있는 모습 **그대로** 파일에 복사하는 `바이너리 파일(Binary File)`을 쓸 수 있습니다.  

```c
#include <stdio.h>
#include <string.h>

typedef struct {
	char name[20];
	int age;
	int score;
} Student;

int main(int argc, char* argv[]) {
	Student out, in;
	FILE* fp;

	memset(&out, 0, sizeof(out));           // 15편 보안 한 스푼! 혹시 모를 패딩까지 깨끗하게
	strcpy(out.name, "C0D3_S");
	out.age = 27;
	out.score = 95;

	fp = fopen("student.dat", "wb");         // b = 바이너리(binary) 모드
	if (fp == NULL) {
		return 1;
	}
	fwrite(&out, sizeof(Student), 1, fp);   // 구조체 1개를 통째로 저장!
	fclose(fp);

	fp = fopen("student.dat", "rb");
	if (fp == NULL) {
		return 1;
	}
	if (fread(&in, sizeof(Student), 1, fp) == 1) {     // 1개를 제대로 읽었으면 성공!
		printf("%s, %d살, %d점 \n", in.name, in.age, in.score);
	}
	fclose(fp);

	printf("파일 크기: %zu 바이트 \n", sizeof(Student));

	return 0;
}
```

```
[실행 결과]
C0D3_S, 27살, 95점
파일 크기: 28 바이트
```

- `"wb"`, `"rb"` : 모드 뒤의 `b`는 **바이너리(binary)** 라는 뜻입니다. Windows에서는 텍스트 모드일 때 줄바꿈 문자를 몰래 바꿔서 저장하기 때문에, 구조체처럼 바이트를 그대로 저장할 때는 꼭 `b`를 붙여야 해요.
- `fwrite(주소, 한 개 크기, 개수, fp)` : `out` 구조체가 있는 메모리를 `sizeof(Student)` 바이트만큼 **그대로** 파일에 복사합니다.
- `fread(주소, 한 개 크기, 개수, fp)` : 반대로 파일의 내용을 메모리로 복사해옵니다. 그리고 **몇 개를 제대로 읽었는지** 돌려주니까 `== 1`로 확인했어요.
- `memset()` : 구조체를 파일로 내보내기 전에 0으로 깨끗하게 지웠습니다. 바로 **15편 보안 한 스푼**의 교훈이죠! 바이너리 파일에는 패딩까지 그대로 저장되기 때문에, 지우지 않으면 메모리에 남아있던 흔적이 파일에 같이 저장될 수 있습니다. 🔐

다만 바이너리 파일은 메모장으로 열면 알아볼 수 없는 글자로 보이고, 구조체의 패딩이나 자료형 크기가 다른 컴퓨터(06편의 `long` 이야기 기억나시죠?)에서는 제대로 읽히지 않을 수도 있습니다. 그래서 다른 프로그램이나 다른 컴퓨터와 주고받을 파일이라면 텍스트 파일이 더 안전한 경우가 많아요.  

## 0x04. Don't Forget fclose()!

> 노트를 펼쳐만 두고 덮지 않으면?

`fclose()`를 빼먹으면 두 가지 문제가 생깁니다.  

첫째, **내용이 저장되지 않을 수 있습니다.** `fprintf()`로 쓴 내용은 바로 파일에 써지는 게 아니라, 효율을 위해 메모리의 `버퍼(Buffer)`라는 임시 바구니에 모아뒀다가 한 번에 써집니다. `fclose()`가 그 바구니를 마지막으로 비워주는 역할을 하는데, 이걸 안 하고 프로그램이 비정상적으로 끝나버리면 바구니 속 내용은 파일에 들어가지 못하고 사라질 수 있어요. 🧺  

둘째, 16편의 **메모리 누수**처럼 `파일 핸들 누수`가 생깁니다. 운영체제가 한 프로그램에게 동시에 열어줄 수 있는 파일 개수에는 한계가 있어서, 계속 열기만 하고 닫지 않으면 결국 더 이상 파일을 열 수 없게 됩니다.  

그래서 파일 입출력의 기본 공식은 16편의 `malloc()`/`free()`와 똑같습니다. **열었으면(`fopen`) 꼭 확인하고(`NULL`), 다 썼으면 꼭 닫기(`fclose`)!** 👍  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
파일 이름을 **사용자가 정하게** 하면 어떤 일이 생길까요? 예를 들어 사용자가 입력한 이름으로 `fopen(filename, "w")`를 하는 프로그램이 있다고 해볼게요. 공격자가 파일 이름으로 `../../중요한파일`처럼 입력하면, `..`은 "한 단계 위 폴더"라는 뜻이라서 프로그램이 원래 저장해야 할 폴더 **밖으로 빠져나가** 엉뚱한 파일을 덮어써버릴 수 있습니다. 😱 이런 공격을 `경로 조작(Path Traversal)`이라고 하고, `CWE-22`라는 번호가 붙어 있을 만큼 대표적인 약점입니다 [1]. <br><br>
실제로 2018년, 보안 회사 Snyk는 압축 파일을 풀 때 이 실수가 일어나는 `Zip Slip` 취약점을 공개했습니다 [2]. 압축 파일 안의 파일 이름을 `../../evil.sh`처럼 만들어두면, 압축을 푸는 프로그램이 그 이름을 그대로 믿고 원래 폴더 밖에 파일을 써버리는 것이죠. 공격자는 이를 이용해 실행 파일이나 설정 파일을 덮어써서 **원하는 명령을 실행**시킬 수도 있었습니다. 이 문제는 Java, JavaScript, .NET, Go 등 여러 언어의 수많은 라이브러리와 HP, Amazon, Apache 같은 곳의 **수천 개 프로젝트**에서 발견되었습니다 [2]. <br>
👉 파일 이름처럼 **경로가 되는 입력값**은 절대 그대로 믿지 마세요! `..`이나 `/`, `\` 같은 글자가 들어있는지 확인하고, 정해진 폴더 안의 파일만 열도록 검사하는 것이 중요합니다 [3]. 🔐

</div>

## 0x05. Conclusion

이번 포스팅에서는 프로그램이 꺼져도 데이터를 남길 수 있는 `파일 입출력(File I/O)`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- 메모리는 **화이트보드**, 파일은 **노트**! 오래 남길 데이터는 파일에! 📒
- `fopen()` → 쓰기/읽기 → `fclose()`! 열었으면 `NULL` 확인, 다 썼으면 꼭 닫기!
- `"r"` 읽기, `"w"` 쓰기(**기존 내용 삭제!**), `"a"` 이어 쓰기, `b`를 붙이면 바이너리!
- `fprintf()`, `fscanf()`, `fgets()`는 앞에서 배운 함수에 `fp`만 추가된 것!
- `fscanf()`, `fread()`의 반환값으로 **제대로 읽었는지** 확인하기!
- 구조체는 `fwrite()`/`fread()`로 통째로! 내보내기 전에는 `memset()`!
- 파일 이름도 입력값! `../`로 폴더를 탈출하는 **Path Traversal** 조심! (Zip Slip 잊지 말기 🔐)

이제 여러분의 프로그램도 기억력이 생겼습니다! 점수 관리 프로그램이든 CAN 로그 분석기든, 껐다 켜도 데이터가 남아있는 진짜 프로그램을 만들 수 있어요. 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 02편에서 살짝 맛만 봤던 `#include`의 친구들, `전처리기와 상수(Preprocessor and Constant)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x06. References

<div class="references">

[1] MITRE, "CWE-22: Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal')," *Common Weakness Enumeration*. [Online]. Available: https://cwe.mitre.org/data/definitions/22.html<br>
[2] Snyk, "Zip Slip Vulnerability," *Snyk Security Research*, Jun. 5, 2018. [Online]. Available: https://security.snyk.io/research/zip-slip-vulnerability<br>
[3] Carnegie Mellon University SEI, "FIO02-C. Canonicalize path names originating from tainted sources," *SEI CERT C Coding Standard*. [Online]. Available: https://wiki.sei.cmu.edu/confluence/display/c/FIO02-C.+Canonicalize+path+names+originating+from+tainted+sources

</div>
