---
title: "[VS Code] Windows 11에서 Visual Studio Code로 C 언어 개발환경 만들기"
description: "VS Code 설치부터 MSYS2(GCC) 설치, 환경 변수 설정, 첫 C 프로그램 실행과 한글 깨짐 해결까지."
date: 2026-12-15
category: Dev
subcategory: Visual Studio Code
tags: [VSCode, C, GCC, MinGW, Windows11]
draft: true
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 `Windows 11`에서 `Visual Studio Code`로 C 언어 개발환경을 만드는 방법을 알려드립니다! <br>
C 언어 포스팅은 [05편 변수](/blog/c-language-05-variable/)부터 이 환경으로 진행하고 있습니다. 😎

</div>

> VS Code만 설치하면 바로 C 언어 코딩할 수 있는 거 아니었어?! 😵

## 0x01. What do we need?

> 준비물부터 챙겨보자!

본격적으로 시작하기 전에 한 가지 꼭 알아둘 점이 있습니다!  

`Visual Studio 2019`는 코드를 쓰는 곳, 컴파일하는 도구, 실행하는 기능까지 전부 한 세트로 들어있는 **종합 선물 세트**였습니다. 그런데 `Visual Studio Code`는 사실 **아주 똑똑한 메모장(코드 에디터)** 입니다. 코드를 예쁘게 쓰게 도와주지만, C 언어를 컴퓨터가 알아듣는 말로 바꿔주는 `컴파일러(Compiler)`는 들어있지 않아요!  

요리로 비유해보면 이렇습니다. 😋  

|요리 🍳|C 언어 개발 👨‍💻|이번에 설치할 것|
|:---:|:---:|:---:|
|레시피 노트|코드 에디터|`Visual Studio Code`|
|오븐 (재료를 요리로 바꿔줌)|컴파일러 (코드를 실행 파일로 바꿔줌)|`GCC` (MSYS2로 설치)|
|노트에 붙이는 편리한 포스트잇|확장 프로그램|`C/C++` 확장|

그래서 이번 포스팅에서는 이 세 가지를 차근차근 설치해보도록 하겠습니다!  

```
운영체제: Windows 11 (64bit)
코드 에디터: Visual Studio Code
컴파일러: GCC (MinGW-w64, MSYS2 UCRT64)
```

## 0x02. Install Visual Studio Code

> 레시피 노트부터 준비하자! 📒

### 0x02 - 1. Download

[Visual Studio Code 공식 홈페이지](https://code.visualstudio.com/)에 접속해서 `Download for Windows` 버튼을 눌러 설치 파일을 받습니다.  

<div class="notice warning">📸 [스샷 01] VS Code 홈페이지의 Download for Windows 버튼</div>

### 0x02 - 2. Installation

다운로드한 설치 파일을 실행하고, 라이선스에 동의한 뒤 `다음`을 눌러 진행합니다.  

중간에 **추가 작업 선택** 화면이 나오는데, 여기서 다음 항목들을 체크해두면 정말 편합니다! 👍  

- `"Code(으)로 열기" 작업을 Windows 탐색기 파일의 상황에 맞는 메뉴에 추가` : 파일에서 우클릭으로 바로 VS Code 열기!
- `"Code(으)로 열기" 작업을 Windows 탐색기 디렉터리의 상황에 맞는 메뉴에 추가` : 폴더에서 우클릭으로 바로 VS Code 열기!
- `PATH에 추가` : 터미널에서 `code .` 명령어로 VS Code 열기! (이건 기본으로 체크되어 있어요)

<div class="notice warning">📸 [스샷 02] 설치 마법사의 "추가 작업 선택" 화면 (체크박스들이 다 보이게)</div>

설치가 끝나고 VS Code를 실행하면 다음과 같은 화면이 나타납니다!  

<div class="notice warning">📸 [스샷 03] VS Code 첫 실행 화면</div>

### 0x02 - 3. Korean Language Pack (Optional)

메뉴가 영어라서 불편하다면 한국어로 바꿀 수 있습니다. 왼쪽의 `확장(Extensions)` 아이콘(블록 네 개 모양 🧩)을 누르고 `Korean`을 검색해서 `Korean Language Pack for Visual Studio Code`를 설치한 뒤, VS Code를 다시 시작하면 됩니다.  

(저는 이번 포스팅에서는 영어 메뉴 그대로 진행하겠습니다! 검색할 때 영어가 더 편하더라구요.. 😅)  

## 0x03. Install Compiler (MSYS2 + GCC)

> 이제 오븐(컴파일러)을 들여놓자! 🔥

Windows에서 `GCC` 컴파일러를 설치하는 방법은 여러 가지가 있지만, VS Code 공식 문서에서도 추천하는 `MSYS2`를 이용해보겠습니다. `MSYS2`는 쉽게 말해 Windows에서 리눅스처럼 프로그램을 설치할 수 있게 해주는 **앱 스토어** 같은 도구입니다.  

### 0x03 - 1. Install MSYS2

[MSYS2 공식 홈페이지](https://www.msys2.org/)에서 설치 파일(`msys2-x86_64-날짜.exe`)을 다운로드하고 실행합니다.  

설치 경로는 기본값인 `C:\msys64` 그대로 두는 것을 추천합니다! (나중에 경로를 입력해야 하는데, 기본값이면 헷갈릴 일이 없거든요 😉)  

설치 마지막 화면에서 `Run MSYS2 now`를 체크하고 `Finish`를 누릅니다.  

<div class="notice warning">📸 [스샷 04] MSYS2 설치 경로 화면 (C:\msys64)</div>

### 0x03 - 2. Install GCC

그러면 까만(?) 터미널 창이 하나 열립니다. 여기에 다음 명령어를 입력합니다.  

```bash
pacman -S --needed base-devel mingw-w64-ucrt-x86_64-toolchain
```

`pacman`은 MSYS2의 앱 스토어 명령어이고, `-S`는 "설치해줘!", `mingw-w64-ucrt-x86_64-toolchain`은 "GCC 컴파일러 세트"라는 뜻입니다.  

설치할 목록이 나오면 그냥 `Enter`를 눌러 전부 선택하고, `Proceed with installation? [Y/n]`이라고 물어보면 `Y`를 입력합니다. 설치가 끝날 때까지 커피 한 잔 ☕ 하고 오시면 됩니다!  

<div class="notice warning">📸 [스샷 05] MSYS2 터미널에서 pacman 명령어 입력 후 Y 물어보는 화면</div>

## 0x04. Environment Variable (PATH)

> 컴퓨터야, 오븐이 어디 있는지 기억해줘!

컴파일러를 설치했지만, 아직 Windows는 `gcc`가 어디 있는지 모릅니다. 그래서 `환경 변수(Environment Variable)`의 `Path`에 GCC가 있는 폴더 주소를 알려줘야 합니다.  

새로 이사 온 친구네 집 주소를 내 휴대폰 연락처에 저장해두는 것과 같습니다! 저장해두면 다음부터는 이름(`gcc`)만 불러도 바로 찾아갈 수 있겠죠? 😁  

1. `Windows 키`를 누르고 `환경 변수`라고 검색합니다.
2. `계정의 환경 변수 편집`을 클릭합니다.
3. 위쪽 `사용자 변수`에서 `Path`를 선택하고 `편집`을 누릅니다.
4. `새로 만들기`를 누르고 `C:\msys64\ucrt64\bin`을 입력합니다.
5. `확인`을 눌러 열린 창을 모두 닫습니다.

<div class="notice warning">📸 [스샷 06] Windows 검색창에 "환경 변수" 검색한 화면</div>

<div class="notice warning">📸 [스샷 07] 환경 변수 편집 창에 C:\msys64\ucrt64\bin 추가된 화면</div>

### 0x04 - 1. Check GCC

제대로 됐는지 확인해볼까요? **새로** 명령 프롬프트(또는 터미널)를 열고 다음 명령어를 입력합니다. (이미 열려있던 창은 바뀐 Path를 모르니까 꼭 새로 열어주세요!)  

```bash
gcc --version
```

다음과 같이 `gcc` 버전 정보가 나오면 성공입니다! 🎉  

<div class="notice warning">📸 [스샷 08] 명령 프롬프트에서 gcc --version 결과 화면</div>

만약 `'gcc'은(는) 내부 또는 외부 명령, 실행할 수 있는 프로그램, 또는 배치 파일이 아닙니다.` 라는 메시지가 나온다면, Path에 입력한 주소에 오타가 없는지 다시 확인해보세요!  

## 0x05. Install C/C++ Extension

> 마지막으로 편리한 포스트잇을 붙여보자! 📝

VS Code로 돌아와서 왼쪽의 `확장(Extensions)` 아이콘을 누르고 `C/C++`을 검색합니다. 그리고 `Microsoft`가 만든 `C/C++` 확장을 설치합니다. (이름이 비슷한 게 많으니까 꼭 만든 곳이 `Microsoft`인지 확인하세요!)  

이 확장을 설치하면 코드 자동 완성, 오류 표시(빨간 밑줄), 디버깅 같은 편리한 기능을 사용할 수 있습니다.  

<div class="notice warning">📸 [스샷 09] 확장 탭에서 Microsoft C/C++ 확장 검색 화면</div>

## 0x06. Hello World!

> 드디어! 첫 번째 프로그램을 만들어보자! 🙌

### 0x06 - 1. Write Code

바탕화면이나 원하는 곳에 `c_study` 같은 폴더를 하나 만들고, VS Code에서 `File` → `Open Folder...`로 그 폴더를 엽니다. 그리고 `hello.c` 파일을 만들어 다음 코드를 입력합니다.  

```c
#include <stdio.h>

int main(int argc, char* argv[]) {
	printf("Hello World!\n");
	printf("안녕하세요! C0D3_S 입니다!\n");

	return 0;
}
```

<div class="notice warning">📸 [스샷 10] VS Code에서 hello.c 작성한 화면</div>

### 0x06 - 2. Compile and Run

VS Code 위쪽 메뉴에서 `Terminal` → `New Terminal`을 누르면 아래쪽에 터미널이 열립니다. 여기에 다음 명령어를 차례대로 입력합니다.  

```powershell
gcc -Wall -o hello hello.c
.\hello.exe
```

- `gcc -Wall -o hello hello.c` : `hello.c`를 컴파일해서 `hello.exe`라는 실행 파일을 만들어줘! (`-Wall`은 경고를 모두 보여달라는 옵션입니다)
- `.\hello.exe` : 만들어진 실행 파일을 실행해줘!

<div class="notice warning">📸 [스샷 11] VS Code 터미널에서 컴파일하고 실행한 결과 화면</div>

`Hello World!`가 출력되면 개발환경 완성입니다!!! 🎉🎉🎉  

### 0x06 - 3. Korean is Broken?!

> 어라?? 한글이 ㄲㅐ져서 나와요!! 😱

혹시 두 번째 줄의 한글이 `?덈뀞?섏꽭??` 처럼 이상하게 나오나요? (F.T.Z 포스팅에서도 한글 때문에 고생했었는데.. 또 만났네요 😂)  

이건 VS Code는 파일을 `UTF-8` 이라는 방식으로 저장하는데, Windows 터미널은 기본적으로 `CP949` 라는 다른 방식으로 글자를 읽어서 생기는 문제입니다. 서로 다른 사전을 보고 번역하니까 글자가 깨지는 것이죠!  

가장 간단한 해결 방법은 실행하기 전에 터미널에 다음 명령어를 한 번 입력해서, 터미널도 `UTF-8` 사전을 보게 만드는 것입니다.  

```powershell
chcp 65001
.\hello.exe
```

<div class="notice warning">📸 [스샷 12] chcp 65001 후 한글이 제대로 나오는 화면</div>

(터미널을 새로 열 때마다 다시 입력해야 하지만, 지금은 이 정도면 충분합니다! 😉)  

## 0x07. Conclusion

이번 포스팅에서는 `Windows 11`에서 `Visual Studio Code`로 C 언어 개발환경을 만들어봤습니다! 정리해보면 다음과 같습니다.  

- `VS Code`는 코드 에디터라서 `컴파일러(GCC)`를 따로 설치해야 한다!
- `MSYS2`로 `GCC`를 설치하고, `Path`에 `C:\msys64\ucrt64\bin`을 추가!
- `Microsoft`의 `C/C++` 확장으로 편리하게 코딩!
- `gcc -Wall -o hello hello.c`로 컴파일, `.\hello.exe`로 실행!
- 한글이 깨지면 `chcp 65001`!

이제 C 언어 공부할 준비 끝! 열심히 따라온 여러분들에게 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

그럼 이 환경으로 [C 언어 05편 변수](/blog/c-language-05-variable/)부터 함께 공부해봐요! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>
