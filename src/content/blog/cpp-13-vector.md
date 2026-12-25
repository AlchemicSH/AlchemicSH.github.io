---
title: "[C++] 13. STL (1) - std::vector"
description: "크기가 알아서 늘어나는 마법의 배열 std::vector 드디어 등장! STL이라는 도구 상자의 지도, 이사 다니는 vector와 reserve, 범위 기반 for문과 복사본의 함정, 지우다가 건너뛰는 버그, 0에서 1을 빼면 벌어지는 일, 그리고 구글이 []에 안전장치를 켰더니 버그가 1,000개 넘게 나온 이야기까지."
date: 2026-12-25
category: Programming
subcategory: C++
tags: [C++, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 C++가 미리 만들어둔 도구 상자 STL(Standard Template Library), 그중에서도 가장 많이 쓰는 std::vector에 대해 알아보도록 하겠습니다! 05편부터 계속 예고했던 바로 그 친구입니다! 🎉

</div>

```cpp
#include <iostream>
#include <vector>

int main() {
	std::vector<int> scores = {80, 95, 70};

	scores.push_back(100);               // 한 칸 추가!
	scores.push_back(85);                // 또 추가!

	for (int score : scores) {
		std::cout << score << ' ';
	}
	std::cout << '\n' << scores.size() << "명" << '\n';
	return 0;
}
```

```
[실행 결과]
80 95 70 100 85 
5명
```

## 0x01. Meet std::vector
------

> 크기를 미리 정하지 않아도 되는 배열! 🎒

### 0x01 - 1. What's in the Toolbox?

`STL(Standard Template Library)`은 이름 그대로 12편에서 배운 **템플릿**으로 만든 도구 상자입니다. 크게 세 가지 도구가 들어 있어요. (지금은 전부 C++ 표준 라이브러리에 포함되어 있습니다!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1I51RKLzyajJlPIGpkbtw2Ds4sxXz3M8w" alt="stl_map"></p>

- `컨테이너(Container)` : 데이터를 담는 **그릇** 🍱
- `알고리즘(Algorithm)` : 정렬, 검색처럼 데이터를 다루는 **기능** 🔧
- `반복자(Iterator)` : 그릇과 기능을 이어주는 **손가락** 👉

STL은 책 한 권이 나올 만큼 내용이 많습니다. 그래서 한 번에 욕심내지 않고 **세 편**으로 나눠서 볼게요! 이번 편은 그릇의 대장 `std::vector`, 14편은 나머지 그릇들, 15편은 알고리즘입니다. 😎  

### 0x01 - 2. An Array That Grows

C 언어의 배열은 **크기를 미리** 정해야 했습니다. `new int[5]`로 빌려도 나중에 칸을 늘릴 수는 없었죠. 그런데 현실에서는 몇 개가 필요할지 모르는 경우가 훨씬 많습니다. 장바구니에 물건을 몇 개나 담을지 미리 아는 사람은 없잖아요? 🛒  

그럴 때 쓰는 것이 `std::vector`입니다!  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: G++ (MinGW-w64, MSYS2 UCRT64)
```

```cpp
#include <iostream>
#include <string>
#include <vector>

int main() {
	std::vector<std::string> cart;       // 텅 빈 장바구니

	cart.push_back("우유");
	cart.push_back("빵");
	cart.push_back("계란");
	cart.pop_back();                     // 맨 뒤에 있는 것 빼기

	std::cout << cart.size() << "개" << '\n';
	std::cout << cart[0] << ", " << cart[1] << '\n';

	cart.clear();                        // 전부 비우기
	if (cart.empty()) {
		std::cout << "장바구니가 비었어요!" << '\n';
	}
	return 0;
}
```

```
[실행 결과]
2개
우유, 빵
장바구니가 비었어요!
```

`std::vector<std::string>`은 **클래스 템플릿**입니다. "`std::string`을 담는 vector"라고 읽으면 돼요! 자주 쓰는 기능은 이 정도입니다.  

|기능|하는 일|
|:---|:---|
|`push_back(값)`|맨 뒤에 추가|
|`pop_back()`|맨 뒤의 것을 빼기|
|`size()`|지금 몇 개 들어 있는지|
|`empty()`|비어 있는지 (`true` / `false`)|
|`clear()`|전부 비우기|
|`front()` / `back()`|맨 앞 / 맨 뒤의 값|
|`v[0]`|배열처럼 번호로 꺼내기|

단, **비어 있는** `vector`에 `pop_back()`, `front()`, `back()`을 쓰면 안 됩니다! 없는 것을 빼거나 꺼낼 수는 없으니까요. `empty()`로 먼저 확인하세요. ⚠️  

만들 때 괄호의 모양도 조심하세요! `std::vector<int> a(3);`은 **0이 3개** 들어 있는 vector이고, `std::vector<int> b{3};`은 **숫자 3이 1개** 들어 있는 vector입니다. 괄호 하나로 뜻이 달라져요. 😅  

### 0x01 - 3. Passing to a Function

C 언어 시리즈 13편에서 배열을 함수에 넘기면 주소만 넘어가니까, **칸 개수도 꼭 같이** 넘겨야 한다고 했었죠? `vector`는 자기 크기를 스스로 기억하니까 그럴 필요가 없습니다!  

```cpp
#include <iostream>
#include <vector>

double average(const std::vector<int>& scores) {
	if (scores.empty()) {
		return 0;                        // 0으로 나누기 방지!
	}

	double sum = 0;
	for (int score : scores) {
		sum += score;
	}
	return sum / scores.size();
}

int main() {
	std::cout << average({80, 95, 70}) << '\n';
	std::cout << average({100, 90}) << '\n';
	return 0;
}
```

```
[실행 결과]
81.6667
95
```

`const std::vector<int>&`로 받은 것도 눈여겨보세요. `vector`를 그냥 값으로 받으면 안에 든 것이 **전부 복사**됩니다. 100만 개가 들어 있다면 100만 개를 복사하는 거예요! 😱 그래서 읽기만 할 때는 03편에서 배운 `const` 참조로 받는 것이 좋습니다.  

### 0x01 - 4. Goodbye, Rule of Three

11편에서 `SensorBuffer` 하나를 제대로 복사하려고 소멸자, 복사 생성자, `operator=`까지 **세 개**를 직접 만들었습니다. 그때 "`std::vector`를 쓰면 이 모든 것을 알아서 해준다"고 했었죠? 진짜인지 확인해볼게요!  

```cpp
#include <iostream>
#include <vector>

class SensorBuffer {
public:
	SensorBuffer(int count) : data(count) {     // 0으로 채워진 count칸
	}

	void set(int i, int value) {
		data.at(i) = value;
	}

	int get(int i) const {
		return data.at(i);
	}

private:
	std::vector<int> data;                      // int* 대신 vector!
};

int main() {
	SensorBuffer a(3);
	a.set(0, 100);

	SensorBuffer b = a;                         // 복사해도 괜찮을까?
	b.set(0, 999);

	std::cout << a.get(0) << ' ' << b.get(0) << '\n';
	return 0;
}
```

```
[실행 결과]
100 999
```

세 개 전부 **안 만들었는데** 깊은 복사까지 완벽합니다! 🤩 `vector`가 자기 메모리를 스스로 복사하고 반납할 줄 알기 때문에, 우리 클래스는 아무것도 할 필요가 없어요. 이렇게 셋을 하나도 안 만들어도 되게 설계하는 것을 `0의 법칙(Rule of Zero)`이라고 부릅니다. 3보다 0이 좋은 거예요! ㅎㅎ (`at()`은 `[]`처럼 번호로 꺼내는 기능인데, 둘의 차이는 이 글의 마지막에서 볼게요!)  

`C++ Core Guidelines`에도 특별한 이유가 없다면 **기본으로 `vector`를 쓰라**는 규칙(SL.con.2)이 있습니다 [1].  

## 0x02. A Vector Moves House

> 짐이 늘어나면 이사를 가야지! 🚚

### 0x02 - 1. size() vs capacity()

`vector`는 어떻게 크기를 늘리는 걸까요? `capacity()`를 쓰면 **미리 빌려둔 칸**이 몇 개인지 볼 수 있습니다.  

```cpp
#include <iostream>
#include <vector>

int main() {
	std::vector<int> v;

	for (int i = 1; i <= 5; i++) {
		v.push_back(i);
		std::cout << v.size() << "개 / " << v.capacity() << "칸" << '\n';
	}
	return 0;
}
```

```
[실행 결과]
1개 / 1칸
2개 / 2칸
3개 / 4칸
4개 / 4칸
5개 / 8칸
```

3개를 넣었는데 칸은 4개, 5개를 넣었는데 칸은 8개입니다! 자리가 꽉 차면 `vector`는 **더 큰 집을 새로 빌려서** 짐을 전부 옮기고, 옛날 집은 반납합니다. 매번 이사하면 힘드니까 이사할 때 **넉넉하게** 빌려두는 거예요. (G++는 2배씩 늘리는데, 몇 배로 늘릴지는 컴파일러마다 다를 수 있습니다.)  

### 0x02 - 2. reserve()

그래도 이사는 이사입니다. 1000개를 넣는 동안 이사를 몇 번이나 하는지 세어볼까요?  

```cpp
#include <iostream>
#include <vector>

int count_moves(std::vector<int>& v) {
	int moves = 0;

	for (int i = 0; i < 1000; i++) {
		if (v.size() == v.capacity()) {
			moves++;                     // 꽉 찼으니 이사!
		}
		v.push_back(i);
	}
	return moves;
}

int main() {
	std::vector<int> a;
	std::vector<int> b;
	b.reserve(1000);                     // 1000칸 미리 빌려두기

	std::cout << "그냥: " << count_moves(a) << "번" << '\n';
	std::cout << "reserve: " << count_moves(b) << "번" << '\n';
	return 0;
}
```

```
[실행 결과]
그냥: 11번
reserve: 0번
```

몇 개를 넣을지 **미리 안다면** `reserve()`로 넉넉한 집을 먼저 빌려두세요. 이사를 한 번도 안 가니 그만큼 빨라집니다! 🚀 (맨 처음에 1칸짜리 집을 빌리는 것도 한 번으로 세었어요.)  

여기서 헷갈리기 쉬운 것! `reserve(1000)`은 **빈 칸을 빌려두기만** 하는 것이라 `size()`는 여전히 0입니다. 아직 아무것도 없으니 `b[0]`으로 꺼내면 안 돼요! 진짜로 0이 1000개 들어 있는 vector를 원한다면 `resize(1000)`을 쓰면 됩니다.  

### 0x02 - 3. The Alias Left Behind

이사에는 **함정**이 하나 숨어 있습니다! `참조`로 0번 칸에 별명을 붙여둔 다음, 이사를 가게 만들면 어떻게 될까요?  

```cpp
#include <iostream>
#include <vector>

int main() {
	std::vector<int> scores = {80, 95, 70};
	int& first = scores[0];              // 0번 칸의 별명

	scores.push_back(100);               // 자리가 없어서 이사!
	std::cout << first << '\n';          // 이 별명은 어디를 가리킬까?
	return 0;
}
```

<p align="center"><img src="https://lh3.googleusercontent.com/d/1bhk3GaO6rCtEeJm7eKReecFjJ5uOCEHS" alt="vector_move"></p>

`first`는 아직도 **옛날 집 주소**를 가리키고 있습니다! 😱 이미 반납한 메모리를 쓰는 것이니 C 언어 시리즈 16편의 `Use-After-Free`예요. 80이 나올 수도, 엉뚱한 숫자가 나올 수도 있어서 실행 결과는 일부러 적지 않았습니다.  

👉 `vector`에 무언가를 추가했다면, 그 전에 받아둔 **참조나 포인터는 더 이상 믿지 마세요!** 필요할 때 `scores[0]`으로 다시 꺼내면 됩니다.  

## 0x03. Walking Through

> 처음부터 끝까지, 한 바퀴! 🏃

### 0x03 - 1. Range-based for

맨 위의 예제에 처음 보는 `for`문이 있었습니다. `for (int score : scores)`는 "`scores`에서 **하나씩 꺼내서** `score`에 담아줘!"라는 뜻이에요. `범위 기반 for문(Range-based for)`이라고 부르는데, 번호를 셀 필요가 없으니 **범위를 넘어갈 일도 없습니다!** 👍 (단, 도는 중에 `push_back()`을 하면 안 돼요! 방금 본 것처럼 이사를 가버릴 수 있거든요. 🚚)  

그리고 값을 바꿀 때도 조심해야 해요. 모든 메뉴를 500원씩 올려볼까요?  

```cpp
#include <iostream>
#include <vector>

int main() {
	std::vector<int> prices = {4500, 6500, 3000};

	for (int price : prices) {
		price += 500;                // 복사본만 올라간다!
	}
	std::cout << prices[0] << '\n';

	for (int& price : prices) {
		price += 500;                // 진짜가 올라간다!
	}
	std::cout << prices[0] << '\n';
	return 0;
}
```

```
[실행 결과]
4500
5000
```

`int price`는 꺼낼 때마다 **복사본**을 만들어서, 아무리 올려도 진짜 가격은 그대로입니다. `int& price`처럼 **참조**로 받아야 진짜가 바뀌어요. 03편에서 배운 함수의 매개변수와 똑같은 이야기죠!  

- 읽기만 할 때 👉 `const std::string& name` (큰 물건은 복사하지 않기!)
- 바꿔야 할 때 👉 `int& price`
- `int`처럼 작은 것을 읽기만 할 때 👉 `int price`

### 0x03 - 2. Vector of Vectors

`vector` 안에 `vector`를 넣을 수도 있을까요? 물론입니다! C 언어 시리즈 10편에서 배운 `2차원 배열`처럼 **표 모양**을 만들 수 있어요. 영화관 좌석을 예약해볼까요? 🎬  

```cpp
#include <iostream>
#include <vector>

int main() {
	std::vector<std::vector<int>> seats(2, std::vector<int>(4));     // 2줄, 4칸씩

	seats[1][2] = 1;                     // 1번 줄 2번 자리 예약!

	for (const std::vector<int>& row : seats) {
		for (int seat : row) {
			std::cout << (seat == 1 ? "■ " : "□ ");
		}
		std::cout << '\n';
	}
	return 0;
}
```

```
[실행 결과]
□ □ □ □ 
□ □ ■ □ 
```

`seats`는 "**한 줄(vector)** 을 여러 개 담은 vector"입니다. 만들 때 적은 `(2, std::vector<int>(4))`는 "4칸짜리 줄을 2개 넣어줘!"라는 뜻이고요. 배열과 달리 줄마다 길이가 달라도 됩니다!  

### 0x03 - 3. begin() and end()

이번에는 맨 뒤가 아니라 **중간**에 끼워 넣거나 지워보겠습니다. 이때 위치를 알려주는 것이 바로 `반복자(Iterator)`예요!  

```cpp
#include <iostream>
#include <vector>

int main() {
	std::vector<int> line = {10, 20, 30};

	line.insert(line.begin() + 1, 15);   // 1번 칸 자리에 끼워 넣기
	line.erase(line.begin());            // 맨 앞 칸 지우기

	for (int number : line) {
		std::cout << number << ' ';
	}
	std::cout << '\n';
	return 0;
}
```

```
[실행 결과]
15 20 30
```

`begin()`은 **첫 번째 칸**을, `begin() + 1`은 그다음 칸을 가리킵니다. 포인터처럼 앞에 `*`를 붙이면 그 칸에 있는 값을 꺼낼 수 있어요.  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1NCmVr4TekDHxr74qhWPT_QWgLfj6vBom" alt="begin_end"></p>

꼭 기억할 점! `end()`는 마지막 칸이 아니라 **마지막 칸의 바로 다음**입니다. 거기에는 아무것도 없으니 `*line.end()`처럼 꺼내면 안 돼요! 🙅  

그리고 중간에 끼워 넣거나 지우는 것은 **공짜가 아닙니다.** 줄 서 있는데 누가 중간에 끼어들면 뒷사람들이 전부 한 칸씩 물러나야 하죠? `vector`도 똑같이 뒤에 있는 칸들을 **하나씩 전부 옮겨요.** 그래서 앞이나 중간에 자주 넣고 빼야 한다면 다른 그릇이 더 어울릴 수도 있습니다. 그 이야기는 14편에서! 🚶🚶🚶  

이사를 가거나 칸이 밀리면, 전에 받아둔 **반복자도** 더 이상 믿을 수 없습니다. 참조와 똑같아요! 그래서 위의 예제에서도 `begin()`을 **매번 새로** 불렀습니다. 😉  

### 0x03 - 4. The One That Got Away

지우기에는 초보자도 고수도 한 번쯤 당하는 유명한 버그가 있습니다. 2를 전부 지워볼게요!  

```cpp
#include <iostream>
#include <vector>

int main() {
	std::vector<int> v = {1, 2, 2, 3};

	for (std::size_t i = 0; i < v.size(); i++) {
		if (v[i] == 2) {
			v.erase(v.begin() + i);      // 2를 전부 지우자!
		}
	}

	for (int n : v) {
		std::cout << n << ' ';
	}
	std::cout << '\n';
	return 0;
}
```

```
[실행 결과]
1 2 3
```

전부 지우라고 했는데 2가 **하나 살아남았습니다!** 🧟  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1hvQdF2oE0dvVUMA8C-F50IPP9b5pIEeY" alt="erase_skip"></p>

1번 칸의 2를 지우면 뒤에 있던 두 번째 2가 **앞으로 당겨져서** 1번 칸에 들어옵니다. 그런데 `i`는 `i++` 때문에 2번 칸으로 넘어가 버렸죠. 결국 두 번째 2는 검사도 안 받고 지나간 거예요. 😅  

그래서 지웠을 때는 **제자리에서 한 번 더** 확인해야 합니다. `erase()`는 지운 다음에 "이제 여기를 보면 돼!" 하고 **다음 위치를 돌려주니까**, 그걸 받아서 쓰면 돼요!  

```cpp
#include <iostream>
#include <vector>

int main() {
	std::vector<int> v = {1, 2, 2, 3};

	for (auto it = v.begin(); it != v.end(); ) {
		if (*it == 2) {
			it = v.erase(it);            // 지웠으면 제자리에서 다시 확인
		} else {
			++it;                        // 안 지웠을 때만 다음 칸으로
		}
	}

	for (int n : v) {
		std::cout << n << ' ';
	}
	std::cout << '\n';
	return 0;
}
```

```
[실행 결과]
1 3
```

`auto`는 "자료형은 **컴파일러가 알아서** 정해줘!"라는 뜻입니다. 원래는 `std::vector<int>::iterator`라고 길게 써야 하는데, 한 단어로 끝나니 정말 편하죠? 😎  

(`C++20`부터는 `std::erase(v, 2);` 한 줄이면 됩니다! 이런 편리한 기능들은 15편에서 더 만나볼게요.)  

## 0x04. Staying in Bounds

> 없는 칸은 건드리지 말자! 🚧

### 0x04 - 1. Zero Minus One

"마지막 칸의 번호는 `size() - 1`이다." 맞는 말이죠? 그럼 **비어 있는** `vector`에서는 어떻게 될까요?  

```cpp
#include <iostream>
#include <vector>

int main() {
	std::vector<int> empty;

	std::cout << empty.size() << '\n';
	std::cout << empty.size() - 1 << '\n';     // 0 - 1 은 -1 이겠지?
	return 0;
}
```

```
[실행 결과]
0
18446744073709551615
```

-1이 아니라 **1844경**이 나왔습니다! 🤯 `size()`가 돌려주는 자료형(`std::size_t`)은 "개수가 음수일 리는 없다"면서 **0보다 작은 수를 표현하지 못하거든요.** C 언어 시리즈 06편에서 본 자동차 주행거리계를 기억하시나요? 이번에는 `000000`에서 거꾸로 한 칸 돌려서 `999999`가 된 셈입니다. 🚗 (64비트 프로그램 기준입니다.)  

그래서 `for (std::size_t i = 0; i <= v.size() - 1; i++)`라고 쓰면, 비어 있는 `vector`인데도 반복문이 멈추지 않고 **없는 칸을 계속** 건드리게 됩니다. 😱 **`i < v.size()`** 라고 쓰거나, 아예 범위 기반 `for`문을 쓰는 것이 안전해요! 👍  

### 0x04 - 2. [] vs at()

없는 칸을 꺼내려고 하면 어떻게 될까요? 3칸짜리 `vector`에서 5번 칸을 `at()`으로 꺼내보겠습니다!  

```cpp
#include <iostream>
#include <vector>

int main() {
	std::vector<int> scores = {80, 95, 70};

	std::cout << scores.at(5) << '\n';     // 5번 칸은 없는데?
	return 0;
}
```

```
[실행 결과]
terminate called after throwing an instance of 'std::out_of_range'
  what():  vector::_M_range_check: __n (which is 5) >= this->size() (which is 3)
```

"5번이라고요? 3개밖에 없는데요!" 하고 비상벨을 울리면서 멈췄습니다. 🚨 05편의 `std::bad_alloc`에서 봤던 그 `예외(Exception)`예요. 받아서 처리하는 방법은 16편에서 배웁니다!  

그럼 `scores[5]`라고 쓰면 어떨까요? `[]`는 원래 **번호가 맞는지 확인해줄 의무가 없습니다.** C 언어의 배열처럼 아무 말 없이 엉뚱한 메모리를 읽어버릴 수 있어요. 12편에서 잠깐 말했던 `std::array`와 같은 이야기입니다. 😨  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
"그럼 `[]`도 검사하게 만들면 안 되나요?" 구글이 정말로 그렇게 했습니다! 2024년에 구글은 자기 회사의 C++ 코드 **수억 줄**에 안전장치가 들어간 표준 라이브러리를 적용한 결과를 공개했어요 [2]. `vector`에서 무언가를 꺼낼 때마다 범위 안인지 확인하는 것이죠. 검색, Gmail, 유튜브, 지도 같은 서비스의 핵심 부품에도 들어갔습니다. <br><br>
"매번 검사하면 느려지지 않을까?" 하는 걱정이 들 수 있는데, 성능에 미친 영향은 평균 **0.30%** 였습니다. 대신 얻은 것은 이만큼이에요 [2]. <br><br>
🐛 숨어 있던 버그 **1,000개 이상** 발견 <br>
💥 잘못된 메모리 접근으로 프로그램이 죽는 비율 **30% 감소** <br>
🥷 해커 역할을 맡은 내부 팀(레드팀)의 모의 공격까지 **방해**하는 데 성공 <br><br>
효과가 좋다 보니 이런 안전장치는 `C++26`에도 들어갔습니다 [3][4]. 우리도 지금 바로 쓸 수 있어요! `GCC 15`부터는 최적화 없이 컴파일하면 기본으로 켜져 있습니다 [5]. 그런데 진짜로 배포할 때처럼 `-O2`로 최적화하면 **꺼지고**, 그 이전 버전은 원래 꺼져 있어요. 이럴 때는 옵션을 직접 붙여주면 됩니다! <br><br>
`g++ -O2 -D_GLIBCXX_ASSERTIONS main.cpp -o main` <br><br>
그러면 `scores[5]`도 조용히 넘어가지 않고 `Assertion '__n < this->size()' failed.`라면서 그 자리에서 멈춥니다! <br><br>
👉 사용자가 입력한 번호로 꺼낼 때는 **범위를 먼저 확인**하거나 `at()`을 쓰고, 컴파일할 때는 안전장치도 켜두세요! 🔐

</div>

## 0x05. Conclusion

이번 포스팅에서는 STL 도구 상자의 대장, `std::vector`에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- STL = **그릇**(컨테이너) + **기능**(알고리즘) + 둘을 잇는 **손가락**(반복자)!
- `std::vector`는 **크기가 알아서 늘어나는** 배열! 메모리 반납도 알아서! 🎒
- 함수에 넘길 때는 `const std::vector<int>&`! 개수는 안 넘겨도 된다!
- 추가하다가 **이사**를 갈 수 있으니, 전에 받아둔 참조와 포인터는 믿지 않기! 🚚
- 개수를 미리 안다면 `reserve()`로 이사 횟수 줄이기!
- 범위 기반 `for`문에서 값을 바꾸려면 `&` 붙이기!
- `end()`는 마지막 칸의 **다음**! 지웠으면 **제자리에서 다시** 확인하기! 🧟
- 비어 있을 때 `size() - 1`은 -1이 아니라 **어마어마하게 큰 수**!
- `at()`은 항상 검사하지만, `[]`는 검사해준다는 보장이 없다! (구글의 0.30% 잊지 말기 🔐)

이제 배열의 크기를 걱정하던 시절은 안녕입니다! 가장 든든한 그릇을 손에 넣은 우리 모두에게 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 이름표로 값을 찾는 `std::map`부터 `set`, `list`, `stack`, `queue`까지, STL의 **다른 그릇들**을 만나보고 언제 무엇을 골라야 하는지 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x06. References

<div class="references">

[1] B. Stroustrup and H. Sutter, Eds., "SL.con.2: Prefer using STL vector by default unless you have a reason to use a different container," *C++ Core Guidelines*. [Online]. Available: https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines<br>
[2] A. Rebert, M. Shavrick, and K. Yasuda, "Retrofitting Spatial Safety to hundreds of millions of lines of C++," *Google Security Blog*, Nov. 15, 2024. [Online]. Available: https://security.googleblog.com/2024/11/retrofitting-spatial-safety-to-hundreds.html<br>
[3] K. Varlamov and L. Dionne, "Standard library hardening," *ISO/IEC JTC1/SC22/WG21 P3471R4*, Feb. 14, 2025. [Online]. Available: https://open-std.org/JTC1/SC22/WG21/docs/papers/2025/p3471r4.html<br>
[4] H. Sutter, "C++26 is done! — Trip report: March 2026 ISO C++ standards meeting," *Sutter's Mill*, Mar. 29, 2026. [Online]. Available: https://herbsutter.com/2026/03/29/c26-is-done-trip-report-march-2026-iso-c-standards-meeting-london-croydon-uk/<br>
[5] Free Software Foundation, "Using Macros," *The GNU C++ Library Manual*. [Online]. Available: https://gcc.gnu.org/onlinedocs/libstdc++/manual/using_macros.html

</div>
