---
title: "[C++] 14. STL (2) - Containers"
description: "번호 대신 이름표로 찾는 std::map, 중복을 싫어하는 set, 서랍 번호를 계산하는 unordered_map, 기차처럼 이어진 list, 그리고 stack과 queue와 priority_queue까지! 물어보기만 했는데 생겨나는 유령 메뉴, 언제 무엇을 골라야 하는지, 그리고 2MB짜리 데이터 하나로 서버를 44분 동안 붙잡아둔 공격 이야기."
date: 2026-12-25
category: Programming
subcategory: C++
tags: [C++, Programming]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
본 포스팅에서는 STL 도구 상자에서 std::vector를 뺀 나머지 그릇들을 만나보고, 언제 어떤 그릇을 골라야 하는지 알아보도록 하겠습니다! 그릇이 많다고 겁먹지 마세요. 전부 외우는 게 아니라, 구경하고 골라 쓰는 거니까요! 🍱

</div>

```cpp
#include <iostream>
#include <map>
#include <string>
#include <vector>

int main() {
	std::vector<std::string> ballots = {"치킨", "피자", "치킨", "떡볶이", "치킨"};
	std::map<std::string, int> votes;

	for (const std::string& food : ballots) {
		votes[food]++;                   // 이름표로 찾아서 한 표 추가!
	}

	for (const auto& item : votes) {
		std::cout << item.first << ": " << item.second << "표" << '\n';
	}
	return 0;
}
```

```
[실행 결과]
떡볶이: 1표
치킨: 3표
피자: 1표
```

## 0x01. std::map
------

> 번호 대신 이름표로 찾자! 🏷️

### 0x01 - 1. Key and Value

`vector`는 번호로 꺼냅니다. 그런데 카페에서 "2번 메뉴 얼마예요?"보다 "라떼 얼마예요?"가 훨씬 자연스럽잖아요? ☕ 이렇게 **이름표로 값을 찾고 싶을 때** 쓰는 그릇이 `std::map`입니다!  

```
사용하는 IDE: Visual Studio Code (Windows 11)
사용하는 컴파일러: G++ (MinGW-w64, MSYS2 UCRT64)
```

```cpp
#include <iostream>
#include <map>
#include <string>

int main() {
	std::map<std::string, int> menu;

	menu["케이크"] = 6500;
	menu["라떼"] = 5000;
	menu["아메리카노"] = 4500;

	std::cout << "라떼는 " << menu["라떼"] << "원!" << '\n';

	for (const auto& item : menu) {
		std::cout << item.first << " - " << item.second << '\n';
	}
	return 0;
}
```

```
[실행 결과]
라떼는 5000원!
라떼 - 5000
아메리카노 - 4500
케이크 - 6500
```

`std::map<std::string, int>`는 "`std::string` 이름표로 `int`를 찾는 사전"이라고 읽으면 됩니다. 이름표를 `키(Key)`, 거기에 붙은 것을 `값(Value)`이라고 해요. 📖  

- 한 바퀴 돌면서 꺼내면 `first`가 **키**, `second`가 **값**입니다.
- 키는 **겹칠 수 없습니다.** `menu["라떼"] = 5500;`이라고 또 쓰면 라떼가 두 개가 되는 게 아니라 가격이 바뀌어요.
- 케이크를 제일 먼저 넣었는데 라떼부터 나왔죠? `map`은 키를 기준으로 **항상 정렬해두기** 때문입니다!

### 0x01 - 2. The Ghost Menu

`map`에는 유명한 함정이 하나 있습니다. **없는 이름표**를 물어보면 어떻게 될까요?  

```cpp
#include <iostream>
#include <map>
#include <string>

int main() {
	std::map<std::string, int> menu;
	menu["라떼"] = 5000;

	std::cout << "녹차: " << menu["녹차"] << "원" << '\n';     // 메뉴에 없는데?
	std::cout << "메뉴: " << menu.size() << "개" << '\n';
	return 0;
}
```

```
[실행 결과]
녹차: 0원
메뉴: 2개
```

가격을 물어보기만 했는데 녹차가 **0원으로 메뉴에 추가**되어 버렸습니다! 👻 `map`의 `[]`는 이름표가 없으면 **새로 만들어서** 돌려주거든요.  

항상 나쁜 것만은 아니에요. 맨 위의 투표 예제에서 `votes[food]++`가 바로 이 성질을 이용한 것입니다! 처음 나온 음식은 0표로 새로 만들어지고, 거기에 1표가 더해지는 거죠. 하지만 **있는지 확인만** 하고 싶을 때는 절대로 `[]`를 쓰면 안 됩니다. 손님이 공짜 녹차를 주문할지도 몰라요! 🍵  

### 0x01 - 3. Look Before You Take

그럼 어떻게 확인해야 할까요? `find()`를 쓰면 됩니다!  

```cpp
#include <iostream>
#include <map>
#include <string>

void show_price(const std::map<std::string, int>& menu, const std::string& name) {
	auto it = menu.find(name);

	if (it == menu.end()) {
		std::cout << name << ": 그런 메뉴는 없어요!" << '\n';
	} else {
		std::cout << name << ": " << it->second << "원" << '\n';
	}
}

int main() {
	std::map<std::string, int> menu = {{"라떼", 5000}, {"케이크", 6500}};

	show_price(menu, "라떼");
	show_price(menu, "녹차");

	menu.erase("케이크");                // 이름표로 지우기
	std::cout << "메뉴: " << menu.size() << "개" << '\n';
	return 0;
}
```

```
[실행 결과]
라떼: 5000원
녹차: 그런 메뉴는 없어요!
메뉴: 1개
```

`find()`는 찾은 위치를 `반복자(Iterator)`로 돌려주고, 못 찾으면 `end()`를 돌려줍니다. 13편에서 `end()`는 아무것도 없는 자리라고 했었죠? 그래서 **"못 찾았어요!"라는 신호**로 딱 맞는 거예요. 찾았다면 `it->first`가 키, `it->second`가 값입니다.  

재미있는 점이 하나 더 있습니다. `menu`를 `const` 참조로 받은 함수 안에서 `menu["녹차"]`라고 쓰면 아예 **컴파일이 안 됩니다!** `[]`는 메뉴를 추가할 수도 있는 위험한 친구니까 컴파일러가 미리 막아주는 거예요. `const`를 잘 붙이는 것만으로 유령을 막을 수 있습니다. 👮  

|하고 싶은 일|방법|없는 이름표라면?|
|:---|:---|:---|
|넣거나 바꾸기|`menu["라떼"] = 5000;`|새로 만듦|
|찾아서 쓰기|`menu.find("라떼")`|`end()`를 돌려줌|
|있는지만 보기|`menu.count("라떼")`|`0`을 돌려줌|
|꼭 있어야 할 때|`menu.at("라떼")`|예외를 던짐 🚨|
|지우기|`menu.erase("라떼");`|아무 일도 없음|

## 0x02. set and unordered_map

> 이름표만 모으거나, 더 빨리 찾거나! 🔍

### 0x02 - 1. std::set

값은 필요 없고 **이름표만** 모으고 싶을 때도 있습니다. 오늘 카페에 몇 명이 왔는지 세어볼까요? 같은 사람이 두 번 와도 한 명으로 세어야 해요!  

```cpp
#include <iostream>
#include <set>
#include <string>

int main() {
	std::set<std::string> visitors;

	visitors.insert("철수");
	visitors.insert("영희");
	visitors.insert("철수");             // 철수가 또 왔다!

	std::cout << visitors.size() << "명" << '\n';
	for (const std::string& name : visitors) {
		std::cout << name << '\n';
	}

	if (visitors.count("민수") == 0) {
		std::cout << "민수는 아직 안 왔어요!" << '\n';
	}
	return 0;
}
```

```
[실행 결과]
2명
영희
철수
민수는 아직 안 왔어요!
```

철수를 두 번 넣었는데 **2명**입니다. `std::set`은 이미 있는 것을 또 넣으면 조용히 무시하거든요. `map`처럼 **항상 정렬**되어 있어서 영희부터 나왔고요. 중복을 없애고 싶을 때, 또는 "본 적 있나?"를 확인할 때 아주 좋습니다! 👍  

### 0x02 - 2. Two Ways to Find a Name

`vector`에서 이름을 찾으려면 맨 앞부터 하나씩 확인해야 합니다. 100만 명이 있으면 운이 나쁠 때 100만 번이나 비교해야 하죠. 😵 이름표로 찾는 그릇들은 훨씬 똑똑한 방법을 씁니다. 그런데 그 방법이 **두 가지**예요!  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1LUJdcHifLdP7qkSK-2Oc0oMZpR0Q3iUM" alt="tree_vs_hash"></p>

- `std::map`은 **업다운 게임**입니다. "가운데보다 앞이야, 뒤야?"를 물어보면서 후보를 반씩 줄여나가요. 100만 개가 있어도 **20번 정도**만 물어보면 찾습니다. 이 모양이 가지가 갈라지는 나무 같아서 `트리(Tree)`라고 불러요. 🌳
- `std::unordered_map`은 **번호가 적힌 서랍장**입니다. 이름표를 계산기에 넣으면 서랍 번호가 나오고, 그 서랍만 열어보면 끝! 이 계산을 `해시(Hash)`라고 부릅니다. 🗄️

`unordered_map`은 데이터가 아무리 많아도 서랍 하나만 열면 되니까 **보통은 더 빠릅니다.** 대신 이름처럼 **순서가 없어요(unordered).** 한 바퀴 돌았을 때 어떤 순서로 나올지 아무도 약속해주지 않습니다.  

사용법은 `map`과 거의 똑같습니다. C 언어 시리즈 15편에서 봤던 자동차 진단용 `CAN` 메시지에 이름을 붙여볼게요! 🚗  

```cpp
#include <iostream>
#include <string>
#include <unordered_map>

int main() {
	std::unordered_map<int, std::string> messages = {
		{0x7DF, "진단 요청 (모든 ECU에게)"},
		{0x7E8, "진단 응답 (엔진 ECU)"},
	};

	auto it = messages.find(0x7E8);
	if (it != messages.end()) {
		std::cout << it->second << '\n';
	}
	return 0;
}
```

```
[실행 결과]
진단 응답 (엔진 ECU)
```

`set`에도 똑같이 순서를 포기한 `std::unordered_set`이 있습니다. 그리고 `[]`의 유령 함정은 `unordered_map`에도 **그대로** 있으니 조심하세요! 👻  

## 0x03. deque and list

> 앞에서도, 중간에서도! 🚃

### 0x03 - 1. std::deque

13편에서 `vector`는 앞이나 중간에 끼워 넣으면 뒤의 칸들을 **전부 옮겨야** 한다고 했었죠? 맨 앞에 자주 넣고 빼야 한다면 `std::deque`가 있습니다! ("덱"이라고 읽어요.)  

```cpp
#include <deque>
#include <iostream>
#include <string>
#include <vector>

int main() {
	std::vector<std::string> searches = {"날씨", "맛집", "C++", "강아지"};
	std::deque<std::string> recent;

	for (const std::string& word : searches) {
		recent.push_front(word);         // 새 검색어는 맨 앞에!
		if (recent.size() > 3) {
			recent.pop_back();           // 제일 오래된 것은 버리기
		}
	}

	for (const std::string& word : recent) {
		std::cout << word << '\n';
	}
	return 0;
}
```

```
[실행 결과]
강아지
C++
맛집
```

검색창을 누르면 나오는 **최근 검색어 3개**입니다! 새 검색어는 맨 앞에 넣고, 3개가 넘으면 맨 뒤의 오래된 것을 버렸어요. `deque`는 **앞과 뒤 양쪽 모두** 빠르게 넣고 뺄 수 있습니다. `recent[0]`처럼 번호로 꺼내는 것도 되고요! 단, **중간**에 끼워 넣는 것은 `vector`처럼 칸을 옮겨야 합니다.  

### 0x03 - 2. std::list

중간에 끼워 넣어도 아무도 안 움직이는 그릇은 없을까요? 있습니다! `std::list`는 **기차**처럼 생겼어요. 🚃 각 칸이 앞 칸과 뒤 칸의 위치만 기억하고 있어서, 사이의 **고리만 바꿔 끼우면** 됩니다.  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1eqbPesw4pvosDGZKPVusMY3Wpskp5JQ7" alt="vector_vs_list"></p>

```cpp
#include <iostream>
#include <list>
#include <string>

int main() {
	std::list<std::string> train = {"1호차", "2호차", "3호차"};

	auto it = train.begin();
	++it;                                // 2호차를 가리키는 손가락

	train.insert(it, "식당칸");          // 2호차 앞에 끼워 넣기
	std::cout << "손가락: " << *it << '\n';

	for (const std::string& car : train) {
		std::cout << car << ' ';
	}
	std::cout << '\n';
	return 0;
}
```

```
[실행 결과]
손가락: 2호차
1호차 식당칸 2호차 3호차 
```

식당칸을 끼워 넣은 다음에도 손가락은 여전히 **2호차**를 잘 가리키고 있습니다! `vector`였다면 이사를 가거나 칸이 밀려서 더 이상 믿을 수 없었겠죠. `list`에서는 **그 칸을 직접 지우지만 않으면** 반복자도, 참조도 계속 쓸 수 있어요.  

"그럼 `list`가 더 좋은 거 아니에요?" 🤔 그렇게 생각하기 쉽지만, 대가가 있습니다!  

- `train[2]`처럼 **번호로 꺼낼 수 없어요.** 맨 앞이나 맨 뒤부터 한 칸씩 걸어가야 합니다. 그래서 `begin() + 1`도 안 되고 `++it`을 쓴 거예요.
- 칸들이 메모리 **여기저기에 흩어져** 있습니다. 컴퓨터는 옆에 붙어 있는 데이터를 훨씬 빨리 읽기 때문에, 처음부터 끝까지 도는 일은 `vector`가 유리해요.

끼워 넣는 것 자체는 빨라도 **끼워 넣을 자리까지 걸어가는 시간**이 더 걸리는 경우가 많습니다. 그래서 중간에 가끔 넣는 정도라면 그냥 `vector`를 써도 괜찮아요. `list`는 반복자를 오래 들고 있어야 하는 것처럼 **분명한 이유가 있을 때** 고르세요!  

## 0x04. stack, queue, priority_queue

> 꺼내는 순서가 정해져 있다! 🥞

### 0x04 - 1. Who Comes Out First?

이번 그릇들은 조금 특이합니다. 번호로 꺼낼 수도 없고, 한 바퀴 돌 수도 없어요. **다음에 나올 하나**만 볼 수 있습니다!  

<p align="center"><img src="https://lh3.googleusercontent.com/d/16B-VhLFp7a5IYF32URgY9_UawfRKB-h4" alt="stack_queue_pq"></p>

- `std::stack` : **접시 쌓기** 🍽️ 마지막에 올린 접시부터 꺼냅니다. (예: `Ctrl + Z` 되돌리기)
- `std::queue` : **줄 서기** 🧍🧍🧍 먼저 온 사람이 먼저 나갑니다. (예: 프린터 인쇄 순서)
- `std::priority_queue` : **응급실** 🏥 온 순서와 상관없이 **제일 급한 사람**부터! (기본은 큰 값부터)

똑같이 2, 3, 1을 넣고 하나씩 꺼내보겠습니다.  

```cpp
#include <iostream>
#include <queue>
#include <stack>

int main() {
	std::stack<int> s;
	std::queue<int> q;
	std::priority_queue<int> pq;

	for (int n : {2, 3, 1}) {            // 셋 다 2, 3, 1 순서로 넣기
		s.push(n);
		q.push(n);
		pq.push(n);
	}

	std::cout << "stack: ";
	while (!s.empty()) {
		std::cout << s.top() << ' ';
		s.pop();
	}

	std::cout << '\n' << "queue: ";
	while (!q.empty()) {
		std::cout << q.front() << ' ';
		q.pop();
	}

	std::cout << '\n' << "priority_queue: ";
	while (!pq.empty()) {
		std::cout << pq.top() << ' ';
		pq.pop();
	}
	std::cout << '\n';
	return 0;
}
```

```
[실행 결과]
stack: 1 3 2 
queue: 2 3 1 
priority_queue: 3 2 1
```

같은 숫자를 같은 순서로 넣었는데 나오는 순서는 전부 다릅니다! 🎭 쓸 때 기억할 점은 두 가지예요.  

- `pop()`은 **빼기만 하고 값을 알려주지 않습니다.** 그래서 `top()`이나 `front()`로 먼저 보고, 그다음에 `pop()`을 해야 해요.
- **비어 있을 때** `top()`, `front()`, `pop()`을 쓰면 안 됩니다! 항상 `empty()`부터 확인하세요. ⚠️

"할 수 있는 일이 적은데 왜 써요?"라고 물을 수도 있는데, **적어서 좋은 것**입니다! 새치기를 할 방법이 아예 없으니 실수로 순서를 망칠 일도 없거든요. 08편에서 배운 `캡슐화`와 같은 생각이에요. 😎  

### 0x04 - 2. Smallest First

`priority_queue`에서 **작은 값부터** 꺼내고 싶을 때는 이렇게 씁니다. 실제로 이런 규칙을 쓰는 곳이 자동차의 `CAN` 통신이에요! 여러 부품이 동시에 말을 하려고 하면 **ID가 작은 메시지가 우선**입니다. 🚗  

```cpp
#include <functional>
#include <iostream>
#include <queue>
#include <vector>

int main() {
	std::priority_queue<int, std::vector<int>, std::greater<int>> bus;

	bus.push(0x7DF);
	bus.push(0x100);
	bus.push(0x3A0);

	std::cout << std::hex;               // 16진수로 출력하기
	while (!bus.empty()) {
		std::cout << "0x" << bus.top() << '\n';
		bus.pop();
	}
	return 0;
}
```

```
[실행 결과]
0x100
0x3a0
0x7df
```

자료형이 조금 길어졌죠? `std::greater<int>`는 "순서를 반대로 해줘!"라는 뜻이고, 가운데의 `std::vector<int>`는 안에서 데이터를 담아둘 진짜 그릇입니다. 사실 이 세 친구는 새로운 그릇이 아니라 `vector`나 `deque` 같은 그릇에 **뚜껑을 씌운 것**이라서, `컨테이너 어댑터(Container Adaptor)`라고 불러요.  

## 0x05. Which One Should I Pick?

> 그래서 뭘 쓰면 되나요? 🤷

### 0x05 - 1. The Cheat Sheet

고민될 때는 이 표를 보세요!  

|이런 상황이라면|이 그릇!|특징|
|:---|:---|:---|
|잘 모르겠다|`vector`|일단 이걸로 시작!|
|이름표로 값을 찾고, 순서대로 보고 싶다|`map`|항상 정렬|
|이름표로 빨리 찾기만 하면 된다|`unordered_map`|순서 없음|
|중복 없이 모으고 싶다|`set` / `unordered_set`|또 넣으면 무시|
|앞뒤로 넣고 뺀다|`deque`|번호로도 꺼낼 수 있음|
|넣고 빼도 다른 칸의 위치가 그대로여야 한다|`list`|번호로 못 꺼냄|
|마지막에 넣은 것부터|`stack`|접시 쌓기|
|먼저 넣은 것부터|`queue`|줄 서기|
|제일 급한 것부터|`priority_queue`|응급실|

제일 중요한 것은 **첫 번째 줄**입니다! 13편에서 봤던 `C++ Core Guidelines`의 규칙처럼, 특별한 이유가 없다면 `vector`로 시작하세요 [1]. 다른 그릇은 "이래서 필요해!"라고 **이유를 말할 수 있을 때** 고르면 됩니다.  

### 0x05 - 2. Everyone in the Same Drawer

`unordered_map`은 서랍 하나만 열면 돼서 빠르다고 했습니다. 그런데 만약 **모든 이름표가 같은 서랍**에 들어가면 어떻게 될까요?  

```cpp
#include <cstddef>
#include <iostream>
#include <unordered_map>

int main() {
	std::unordered_map<std::size_t, int> locker(10);  // 10개 이상 준비
	std::size_t n = locker.bucket_count();            // 서랍 개수

	for (std::size_t i = 0; i < 5; i++) {
		locker[i * n] = 1;               // 서랍 개수의 배수만!
	}

	std::cout << "0번 서랍: " << locker.bucket_size(0) << "개" << '\n';
	std::cout << "1번 서랍: " << locker.bucket_size(1) << "개" << '\n';
	return 0;
}
```

```
[실행 결과]
0번 서랍: 5개
1번 서랍: 0개
```

서랍이 10개도 넘게 있는데 전부 **0번 서랍**에 들어갔습니다! 😱 G++는 정수를 해시할 때 숫자를 **그대로** 쓰고, 그것을 서랍 개수로 나눈 나머지를 서랍 번호로 정합니다. 그래서 서랍 개수의 배수만 넣으면 나머지가 항상 0이 되는 거예요. (다른 컴파일러에서는 결과가 다를 수 있습니다.)  

이렇게 다른 이름표가 같은 서랍에 들어가는 것을 `해시 충돌(Hash Collision)`이라고 합니다. 우연히 몇 개 겹치는 것은 괜찮지만, 전부 겹치면 결국 **하나씩 뒤져야** 해요. 그런데 이걸 누군가 **일부러** 한다면?  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1_4yD0CtmtDu98PanxTifJOH21S-ntGn3" alt="hash_flooding"></p>

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
2011년 12월, 독일의 해킹 컨퍼런스에 맞춰 두 연구자가 웹 서버를 멈추게 하는 방법을 공개했습니다 [2]. 웹 서버는 사용자가 보낸 데이터를 `이름=값` 모양으로 해시 테이블(서랍장)에 넣어두는데, **같은 서랍에 들어가는 이름만 잔뜩 골라서** 보낸 거예요! <br><br>
하나를 넣을 때마다 서랍 안의 모든 이름과 비교해야 하니, 개수가 10배가 되면 일은 **100배**가 됩니다. 결과는 충격적이었어요. <br><br>
💣 Java로 만든 웹 서버(Tomcat)에 보낸 **2MB짜리 데이터 하나**를 처리하는 데 i7 코어 하나로 **약 44분** [2] <br>
🌍 PHP, Java, Ruby, ASP.NET 등 여러 언어와 플랫폼이 **한꺼번에** 영향을 받음 [2][3] <br><br>
사진 한 장 크기의 데이터로 서버를 붙잡아둘 수 있었던 거죠. 이런 공격을 `해시 플러딩(Hash Flooding)`이라고 부릅니다. 더 놀라운 점은 **2003년에 이미** 논문으로 경고가 나왔다는 거예요 [4]. 8년 동안 많은 곳이 그냥 지나쳤던 것입니다. 😨 <br><br>
그 뒤로 Ruby, Rust 등은 **비밀 숫자를 섞는 해시(SipHash)** 를 사용하고 있습니다 [5]. 공격자가 서랍 번호를 미리 계산할 수 없게 만든 거죠. 반면 G++의 `std::unordered_map`은 방금 본 것처럼 정수를 그대로 쓰기 때문에, 코딩 대회에서 상대방의 프로그램을 일부러 느리게 만드는 데 이용되기도 했습니다 [6]. <br><br>
👉 **남이 보내는 값**을 키로 쓴다면 이렇게 해보세요! <br>
1️⃣ 받을 수 있는 **개수를 제한**하기 <br>
2️⃣ 최악의 경우에도 반씩 줄여나가는 `std::map` 쓰기 <br>
3️⃣ 꼭 `unordered_map`이 필요하다면 비밀 숫자를 섞는 해시를 따로 준비하기 🔐

</div>

## 0x06. Conclusion

이번 포스팅에서는 STL의 여러 그릇들에 대해 배웠습니다! 정리해보면 다음과 같습니다.  

- `map`은 **이름표로 찾는** 그릇! 키는 겹칠 수 없고 항상 정렬되어 있다! 🏷️
- 없는 이름표에 `[]`를 쓰면 **유령 메뉴**가 생긴다! 확인할 때는 `find()`나 `count()`! 👻
- `set`은 **중복 없이** 모으는 그릇!
- `unordered_map`은 보통 더 빠르지만 **순서가 없다!** 🗄️
- `deque`는 **앞뒤로**, `list`는 **중간에** 넣고 빼도 거뜬하다! 단, `list`는 번호로 못 꺼낸다! 🚃
- `stack`은 접시, `queue`는 줄, `priority_queue`는 응급실! `pop()` 전에 `empty()` 확인하기!
- 고민될 때는 일단 `vector`!
- 남이 보내는 값을 키로 쓸 때는 **같은 서랍 공격**을 조심하기! (2MB에 44분 잊지 말기 🔐)

이제 어떤 데이터를 만나도 딱 맞는 그릇을 꺼낼 수 있습니다! 찬장을 가득 채운 우리 모두에게 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

다음 포스팅에서는 이 그릇들에 담긴 데이터를 정렬하고, 찾고, 골라내는 STL의 `알고리즘(Algorithm)`과 이름 없는 함수 `람다(Lambda)`에 대해 알아보도록 하겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x07. References

<div class="references">

[1] B. Stroustrup and H. Sutter, Eds., "SL.con.2: Prefer using STL vector by default unless you have a reason to use a different container," *C++ Core Guidelines*. [Online]. Available: https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines<br>
[2] A. Klink and J. Wälde, "n.runs-SA-2011.004 - web programming languages and platforms - DoS through hash table," *Bugtraq*, Dec. 28, 2011. [Online]. Available: https://seclists.org/bugtraq/2011/Dec/180<br>
[3] J. Allar and D. Warren, "Hash table implementations vulnerable to algorithmic complexity attacks," *CERT/CC Vulnerability Note VU#903934*, Dec. 28, 2011. [Online]. Available: https://kb.cert.org/vuls/id/903934<br>
[4] S. A. Crosby and D. S. Wallach, "Denial of Service via Algorithmic Complexity Attacks," in *Proc. 12th USENIX Security Symp.*, 2003. [Online]. Available: https://www.usenix.org/conference/12th-usenix-security-symposium/denial-service-algorithmic-complexity-attacks<br>
[5] C. Heimes, "PEP 456 - Secure and interchangeable hash algorithm," *Python Enhancement Proposals*, Sep. 27, 2013. [Online]. Available: https://peps.python.org/pep-0456/<br>
[6] neal, "Blowing up unordered_map, and how to stop getting hacked on it," *Codeforces*. [Online]. Available: https://codeforces.com/blog/entry/62393

</div>
