---
title: "[C++] 15. STL (3) - Algorithm and Lambda"
description: "정렬도 검색도 한 줄이면 끝! std::sort와 find, count_if, 이름 없는 함수 람다(Lambda)와 캡처, 내 마음대로 정하는 정렬 규칙, 지웠는데 안 지워지는 std::remove, 0과 0.0의 엄청난 차이, 그리고 등호 하나 때문에 정렬이 메모리를 망가뜨리는 이야기까지."
date: 2026-12-25
category: Programming
subcategory: C++
tags: [C++, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 그릇에 담긴 데이터를 정렬하고, 찾고, 골라내는 STL의 알고리즘(Algorithm)과, 이름 없는 함수 람다(Lambda)에 대해 알아보도록 하겠습니다! STL 삼총사의 마지막 편입니다! 🎉

</div>

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
	std::vector<int> scores = {80, 95, 70, 100, 85};

	std::sort(scores.begin(), scores.end());     // 정렬 끝!

	for (int score : scores) {
		std::cout << score << ' ';
	}
	std::cout << '\n';
	return 0;
}
```

```
[실행 결과]
70 80 85 95 100
```

## 0x01. Algorithms in One Line
------

> 남이 잘 만들어둔 기능, 감사히 쓰자! 🙏

### 0x01 - 1. std::sort

숫자를 작은 것부터 줄 세우는 `정렬(Sort)`을 직접 만들려면 반복문을 두 번 겹치고, 두 칸을 서로 바꾸고... 생각보다 할 일이 많습니다. 😵 그런데 맨 위의 예제에서는 **딱 한 줄**로 끝났죠?  

`std::sort(시작, 끝)`처럼 **어디부터 어디까지** 정렬할지만 알려주면 됩니다. 13편에서 배운 `begin()`과 `end()`가 바로 그 역할이에요. STL을 "그릇 + 기능 + 둘을 잇는 손가락"이라고 했던 것, 기억나시죠? 👉  

큰 것부터 정렬하고 싶다면 14편의 `priority_queue`에서 만났던 `std::greater`를 마지막에 넣어주세요!  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: G++ (MinGW-w64, MSYS2 UCRT64)
```

```cpp
#include <algorithm>
#include <functional>
#include <iostream>
#include <vector>

int main() {
	std::vector<int> scores = {80, 95, 70, 100, 85};

	std::sort(scores.begin(), scores.end(), std::greater<int>());

	std::cout << "1등: " << scores[0] << "점" << '\n';
	std::cout << "2등: " << scores[1] << "점" << '\n';
	std::cout << "3등: " << scores[2] << "점" << '\n';
	return 0;
}
```

```
[실행 결과]
1등: 100점
2등: 95점
3등: 85점
```

`std::sort`는 칸을 번호로 바로바로 뛰어다닐 수 있는 그릇(`vector`, `deque`, 배열)에서만 쓸 수 있습니다. 한 칸씩 걸어가야 하는 `std::list`는 `train.sort();`처럼 **자기만의 정렬 기능**을 따로 가지고 있어요. 🚃  

### 0x01 - 2. Finding Things

찾는 것도 한 줄이면 됩니다!  

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
	std::vector<int> scores = {80, 95, 70, 100, 85};

	auto it = std::find(scores.begin(), scores.end(), 95);
	if (it != scores.end()) {
		std::cout << *it << "점은 " << it - scores.begin() << "번 칸!" << '\n';
	}

	auto best = std::max_element(scores.begin(), scores.end());
	if (best != scores.end()) {
		std::cout << "최고 점수는 " << *best << "점!" << '\n';
	}
	return 0;
}
```

```
[실행 결과]
95점은 1번 칸!
최고 점수는 100점!
```

- `std::find` : 값을 찾아서 **위치(반복자)** 를 돌려줍니다. 못 찾으면 `end()`!
- `std::max_element` / `std::min_element` : 가장 큰 / 작은 값의 **위치**를 돌려줍니다. 값이 아니라 위치라서 `*`를 붙여서 꺼내야 해요. 그릇이 비어 있으면 이것도 `end()`를 돌려줍니다.

그러니 꺼내기 전에 `end()`인지 확인하는 습관, 꼭 지켜주세요! 🚧  

참고로 `map`과 `set`에서 찾을 때는 14편에서 배운 `menu.find("라떼")`처럼 **그릇에 붙어 있는 `find()`** 를 쓰세요. `std::find`는 앞에서부터 하나씩 확인하지만, 그릇의 `find()`는 업다운 게임이나 서랍 번호를 이용하니까 훨씬 빠릅니다!  

### 0x01 - 3. Zero or Zero Point Zero

전부 더하는 기능도 있습니다. `<numeric>`에 들어 있는 `std::accumulate`예요. 택배 세 개의 무게를 더해볼까요? 📦  

```cpp
#include <iostream>
#include <numeric>
#include <vector>

int main() {
	std::vector<double> weights = {0.5, 0.7, 0.9};     // 택배 무게 (kg)

	std::cout << std::accumulate(weights.begin(), weights.end(), 0) << '\n';
	std::cout << std::accumulate(weights.begin(), weights.end(), 0.0) << '\n';
	return 0;
}
```

```
[실행 결과]
0
2.1
```

똑같은 택배인데 첫 번째 답은 **0kg**입니다! 😱 차이는 마지막에 넣은 `0`과 `0.0`뿐이에요. 이 값은 더하기를 시작하는 **저금통**인데, `0`을 넣으면 저금통이 `int`가 됩니다. 그래서 0.5를 넣자마자 소수점이 잘려서 0이 되고, 0.7도, 0.9도 전부 사라져버린 거예요.  

👉 소수를 더할 때는 꼭 **`0.0`부터** 시작하세요! 컴파일러가 경고도 안 해줘서 찾기 정말 어려운 버그입니다. 🐛  

## 0x02. Lambda

> 이름은 필요 없어! 한 번만 쓸 거니까! 🥷

### 0x02 - 1. A Function Without a Name

이번에는 80점 이상인 사람이 **몇 명**인지 세어보겠습니다. `std::count_if`는 "이 조건에 맞는 것만 세어줘!"라는 기능인데, 조건을 **함수로** 알려줘야 해요.  

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

bool is_pass(int score) {
	return score >= 80;
}

int main() {
	std::vector<int> scores = {80, 95, 70, 100, 65};

	std::cout << std::count_if(scores.begin(), scores.end(), is_pass) << "명 합격!" << '\n';
	return 0;
}
```

```
[실행 결과]
3명 합격!
```

함수를 다른 함수에 **물건처럼 건네준** 것이 보이시나요? `is_pass()`가 아니라 괄호 없이 `is_pass`라고 썼습니다. "실행한 결과"가 아니라 "함수 자체"를 준 거예요!  

그런데 딱 한 번 쓸 조건 때문에 저 위에 함수를 만들고 이름까지 짓는 것은 조금 귀찮습니다. 이럴 때 쓰는 것이 `람다(Lambda)`예요! 필요한 자리에서 **바로 만들어 쓰는 이름 없는 함수**입니다.  

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
	std::vector<int> scores = {80, 95, 70, 100, 65};

	auto passed = std::count_if(scores.begin(), scores.end(),
		[](int score) { return score >= 80; });

	std::cout << passed << "명 합격!" << '\n';
	return 0;
}
```

```
[실행 결과]
3명 합격!
```

처음 보면 외계어 같지만 👽, 자세히 보면 원래 알던 함수에서 이름만 사라지고 앞에 `[]`가 붙은 모양입니다.  

돌려주는 자료형은 컴파일러가 `return`을 보고 **알아서** 정해줍니다. 그래서 따로 적지 않아도 괜찮아요! 😎  

### 0x02 - 2. What's in the Bag?

그럼 맨 앞의 `[]`는 뭘까요? 람다는 바깥에 있는 지역 변수를 **마음대로 쓸 수 없습니다.** 필요한 것은 `[]`라는 **가방**에 챙겨 가야 해요! 🎒 이것을 `캡처(Capture)`라고 부릅니다. 합격 점수를 직접 입력받아 볼게요.  

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
	std::vector<int> scores = {80, 95, 70, 100, 65};
	int cut = 0;

	std::cout << "합격 점수는? ";
	std::cin >> cut;

	auto passed = std::count_if(scores.begin(), scores.end(),
		[cut](int score) { return score >= cut; });     // cut을 챙겨가기!

	std::cout << passed << "명 합격!" << '\n';
	return 0;
}
```

```
[실행 결과]
합격 점수는? 90
2명 합격!
```

이제 람다의 세 부분을 전부 만나봤습니다! 한눈에 정리하면 이렇게 생겼어요.  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1ipoXQ83ItVsKGqpotSJixmrnzlIzcoRJ" alt="lambda_parts"></p>

만약 `[cut]`을 `[]`로 비워두면 "`cut`은 챙겨오지 않았는데요?"라면서 컴파일 에러가 납니다.  

챙기는 방법은 두 가지예요. 이제는 익숙한 그 이야기, **복사냐 별명이냐**입니다!  

```cpp
#include <iostream>

int main() {
	int price = 5000;

	auto copy = [price]() { return price; };      // 지금 값을 복사
	auto alias = [&price]() { return price; };    // 별명을 붙이기

	price = 6000;                                 // 가격 인상!

	std::cout << "복사: " << copy() << '\n';
	std::cout << "별명: " << alias() << '\n';
	return 0;
}
```

```
[실행 결과]
복사: 5000
별명: 6000
```

- `[price]` : 람다를 **만드는 순간**의 값을 복사합니다. 나중에 가격이 올라도 5000 그대로!
- `[&price]` : 별명(참조)을 챙깁니다. 가격이 바뀌면 **같이 바뀌어요.**
- `[=]` / `[&]` : 람다 안에서 쓰는 변수를 **전부 복사** / **전부 별명**으로 챙깁니다.

그리고 람다도 `auto`로 **이름표를 붙여서** 변수에 담아둘 수 있다는 것도 볼 수 있죠? 👍  

별명을 챙길 때는 조심하세요! 03편에서 **사라진 변수의 별명**이 얼마나 위험한지 배웠습니다. 람다를 함수 밖으로 돌려주거나 나중에 쓰려고 저장해뒀는데, 그사이에 원본이 사라지면 똑같은 일이 벌어져요. 😨 그래서 `SEI CERT`의 C++ 코딩 규칙에도 **람다가 별명으로 챙긴 것보다 오래 살아남으면 안 된다**는 규칙(EXP61-CPP)이 있습니다 [1]. 나중에 쓸 람다라면 **복사로** 챙기세요!  

## 0x03. My Own Rules

> 줄 세우는 규칙은 내가 정한다! 👑

### 0x03 - 1. Sorting Students

람다가 가장 빛나는 순간은 **나만의 정렬 규칙**을 만들 때입니다. 학생들을 점수가 높은 순서로 세우고, 동점이면 이름 순서로 세워볼까요?  

```cpp
#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

struct Student {
	std::string name;
	int score;
};

int main() {
	std::vector<Student> students = {{"철수", 85}, {"영희", 95}, {"민수", 95}, {"지영", 70}};

	std::sort(students.begin(), students.end(),
		[](const Student& a, const Student& b) {
			if (a.score != b.score) {
				return a.score > b.score;     // 점수가 높은 사람 먼저
			}
			return a.name < b.name;           // 동점이면 이름 순서
		});

	for (const Student& s : students) {
		std::cout << s.name << ' ' << s.score << '\n';
	}
	return 0;
}
```

```
[실행 결과]
민수 95
영희 95
철수 85
지영 70
```

규칙을 정하는 함수를 `비교 함수(Comparator)`라고 부릅니다. 어렵게 생각하지 말고 이 질문에 대답한다고 생각하세요!  

> "`a`가 `b`보다 **반드시 앞에** 서야 하나요?" 맞으면 `true`, 아니면 `false`!

12편에서 `Car`끼리는 `>`를 쓸 수 없어서 `operator>`를 만들어줬었죠? 람다를 쓰면 클래스는 **손대지 않고** 그때그때 원하는 규칙으로 정렬할 수 있습니다. 오늘은 점수 순서, 내일은 이름 순서! 🔄  

(동점일 때 **원래 순서를 그대로** 지키고 싶다면 `std::stable_sort`를 쓰면 됩니다. `std::sort`는 동점끼리의 순서를 약속해주지 않아요!)  

### 0x03 - 2. Removed, but Still There

13편에서 2를 전부 지우려다가 하나를 놓쳤던 것, 기억나시나요? 🧟 STL에는 `std::remove`라는 기능이 있습니다. 이름만 보면 딱 우리가 찾던 것 같은데요!  

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
	std::vector<int> v = {1, 2, 2, 3};

	auto new_end = std::remove(v.begin(), v.end(), 2);     // 2를 전부 지우자!
	std::cout << "remove 다음: " << v.size() << "개" << '\n';

	v.erase(new_end, v.end());                             // 진짜로 잘라내기
	std::cout << "erase 다음: " << v.size() << "개" << '\n';
	return 0;
}
```

```
[실행 결과]
remove 다음: 4개
erase 다음: 2개
```

`remove`를 했는데 **여전히 4개**입니다! 🤔 사실 `std::remove`는 지우는 기능이 아니라, **남길 것들을 앞으로 모으는** 기능이에요.  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1c7sMafyMxmpb-mb2fT6M0qEEKYuYDCQZ" alt="remove_erase"></p>

왜 이렇게 불편하게 만들었을까요? 알고리즘은 반복자라는 **손가락만** 받았기 때문입니다. 손가락으로 칸의 값을 바꿀 수는 있지만, 그릇의 크기를 줄이는 것은 **그릇 자신**만 할 수 있거든요. 그래서 `remove`는 "여기부터는 필요 없는 칸이에요!" 하고 위치를 알려주고, 진짜로 잘라내는 일은 `erase()`가 합니다.  

두 단계로 나뉘어 있으니 깜빡하기 쉽겠죠? 그래서 `C++20`에서는 13편에서 살짝 소개한 `std::erase`와, **조건으로** 지우는 `std::erase_if`가 생겼습니다! 람다와 함께 쓰면 이렇게 깔끔해져요. ✨  

```cpp
#include <iostream>
#include <vector>

int main() {
	std::vector<int> scores = {80, 95, 70, 100, 65};

	std::erase_if(scores, [](int score) { return score < 80; });

	for (int score : scores) {
		std::cout << score << ' ';
	}
	std::cout << '\n';
	return 0;
}
```

```
[실행 결과]
80 95 100
```

`C++20` 기능이니까 컴파일할 때 `g++ -std=c++20 main.cpp -o main`처럼 옵션을 붙여주세요!  

### 0x03 - 3. The Toolbox at a Glance

STL에는 알고리즘이 정말 많습니다. 자주 쓰는 것만 모아봤어요! (`시작, 끝`은 `v.begin(), v.end()`를 뜻합니다.)  

|하고 싶은 일|이 기능!|
|:---|:---|
|정렬하기|`std::sort(시작, 끝)`|
|값 찾기|`std::find(시작, 끝, 값)`|
|조건에 맞는 첫 번째 찾기|`std::find_if(시작, 끝, 조건)`|
|값의 개수 세기|`std::count(시작, 끝, 값)`|
|조건에 맞는 개수 세기|`std::count_if(시작, 끝, 조건)`|
|전부 조건에 맞는지 확인|`std::all_of(시작, 끝, 조건)`|
|하나라도 조건에 맞는지 확인|`std::any_of(시작, 끝, 조건)`|
|순서 뒤집기|`std::reverse(시작, 끝)`|
|전부 더하기|`std::accumulate(시작, 끝, 0)`|

반복문을 쓰기 전에 "혹시 이미 있지 않을까?" 하고 한 번만 찾아보세요. 직접 만든 것보다 짧고, 이름만 봐도 무슨 일을 하는지 알 수 있습니다! 📖  

## 0x04. The Cost of One Equal Sign

> 등호 하나 붙였을 뿐인데! 😱

80점이 100명 있습니다. 점수가 높은 순서로 정렬해볼게요. 전부 똑같으니 할 일도 없겠죠?  

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
	std::vector<int> scores(100, 80);     // 80점이 100명!

	std::sort(scores.begin(), scores.end(),
		[](int a, int b) { return a >= b; });     // = 하나가 붙었을 뿐인데?

	std::cout << "정렬 끝!" << '\n';
	return 0;
}
```

실행 결과를 일부러 적지 않았습니다. 이 프로그램은 **무슨 일이 일어날지 모르는** 코드거든요! 💥 멀쩡해 보일 수도 있고, 갑자기 죽을 수도 있습니다. `>`에 `=` 하나를 더 붙였을 뿐인데 말이죠.  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1YI8NGJXta3XF141ui30iO-X5BeciMsJS" alt="bad_comparator"></p>

80점인 두 사람에게 "당신이 반드시 앞인가요?"라고 물었더니 **둘 다** "네!"라고 대답합니다. 서로 자기가 먼저라고 우기는 거예요. 😤 `std::sort`는 규칙이 **앞뒤가 맞는다고 믿고** 달리기 때문에, 이런 거짓말을 들으면 멈춰야 할 곳을 지나쳐서 `vector` **바깥의 메모리까지** 건드릴 수 있습니다.  

👉 비교 함수의 철칙! **같은 것끼리는 반드시 `false`** 를 돌려줘야 합니다. `<=`나 `>=`는 쓰지 말고 `<`나 `>`만 쓰세요! `SEI CERT`에도 올바른 순서 규칙을 제공하라는 규칙(CTR57-CPP)이 있습니다 [2].  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
"정렬 규칙을 틀리게 쓰는 사람이 정말 있을까요?" 구글이 `std::sort`를 새 버전으로 바꾸면서 코드를 점검해봤더니, 꽤 심각한 것까지 포함해서 **수백 개의 버그**가 나왔다고 합니다 [3]. 글쓴이는 틀린 비교 함수 때문에 30칸일 때는 멀쩡하다가 **31칸이 되는 순간** 프로그램이 죽는 예시를 보여주면서, 공격에 쓰일 수도 있다고 설명했어요 [3]. <br><br>
C 언어의 정렬 함수 `qsort()`도 마찬가지였습니다. 2024년 1월, 보안 회사 `Qualys`는 리눅스에서 널리 쓰이는 C 라이브러리 `glibc`의 `qsort()`에서 메모리가 망가질 수 있는 문제를 공개했어요 [4]. 최소한 **1992년**에 나온 버전부터 있던 문제였습니다! 앞뒤가 안 맞는 비교 함수에, 메모리 부족까지 겹치면 정렬이 배열 바깥을 건드렸던 거죠. <br><br>
그런데 이 "앞뒤가 안 맞는 비교 함수"가 아주 흔한 모양입니다. <br><br>
`return a - b;` <br><br>
깔끔해 보이죠? 하지만 아주 작은 음수에서 아주 큰 양수를 빼면 C 언어 시리즈 06편에서 배운 `정수 오버플로우`가 일어나서, 작은 쪽이 더 크다는 **엉뚱한 대답**이 나올 수 있습니다. 😨 <br><br>
`glibc` 팀은 규칙을 어긴 비교 함수를 쓴 프로그램 쪽의 문제라고 보았지만, 그래도 `qsort()`가 배열 밖으로 나가지 않도록 **검사를 추가**했습니다 [4]. Qualys도 실제로 뚫리는 프로그램을 찾아본 것은 아니라고 밝혔고요 [4]. <br><br>
👉 비교 함수에서는 빼지 말고 `<`로 **비교**하세요! 그리고 개발할 때 `g++ -D_GLIBCXX_DEBUG main.cpp -o main`처럼 옵션을 붙이면, 위의 `>=` 예제 같은 실수를 G++가 `comparison doesn't meet irreflexive requirements`라면서 바로 잡아줍니다! 🔐

</div>

## 0x05. Conclusion

이번 포스팅에서는 STL의 알고리즘과 람다에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- 정렬은 `std::sort`, 찾기는 `std::find`! 못 찾으면 `end()`가 나온다!
- `map`과 `set`에서 찾을 때는 **그릇에 붙어 있는** `find()`를 쓰기!
- 소수를 더할 때는 `0`이 아니라 **`0.0`부터**! 📦
- 람다는 **이름 없는 함수**! 바깥의 변수는 `[]` 가방에 챙겨 가기! 🎒
- `[x]`는 복사, `[&x]`는 별명! 나중에 쓸 람다라면 복사로!
- `std::remove`는 **앞으로 모으기만** 한다! 진짜로 지우는 것은 `erase()`! 🧟
- 비교 함수는 **같은 것끼리 반드시 `false`**! `<=`, `>=`, `a - b`는 금지! (1992년부터 숨어 있던 문제 잊지 말기 🔐)

이것으로 STL의 그릇, 손가락, 기능을 모두 만나봤습니다! 세 편을 무사히 완주한 우리 모두에게 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 05편부터 계속 울리던 비상벨을 드디어 받아서 처리하는 방법, `예외 처리(Exception Handling)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x06. References

<div class="references">

[1] Carnegie Mellon University SEI, "EXP61-CPP. A lambda object must not outlive any of its reference captured objects," *SEI CERT C++ Coding Standard*. [Online]. Available: https://cmu-sei.github.io/secure-coding-standards/sei-cert-cpp-coding-standard/rules/expressions-exp/exp61-cpp<br>
[2] Carnegie Mellon University SEI, "CTR57-CPP. Provide a valid ordering predicate," *SEI CERT C++ Coding Standard*. [Online]. Available: https://cmu-sei.github.io/secure-coding-standards/sei-cert-cpp-coding-standard/rules/containers-ctr/ctr57-cpp<br>
[3] D. Kutenin, "Changing std::sort at Google's Scale and Beyond," *Experimental chill*, Apr. 20, 2022. [Online]. Available: https://danlark.org/2022/04/20/changing-stdsort-at-googles-scale-and-beyond/<br>
[4] Qualys Threat Research Unit, "Qualys Security Advisory: For the algorithm lovers: Nontransitive comparison functions lead to out-of-bounds read & write in glibc's qsort()," *Qualys*, Jan. 30, 2024. [Online]. Available: https://www.qualys.com/2024/01/30/qsort.txt

</div>
