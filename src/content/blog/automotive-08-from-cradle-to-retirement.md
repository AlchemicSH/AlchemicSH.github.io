---
title: "[Automotive] 08. From Cradle to Retirement"
description: "법은 '무엇을' 하라고 말합니다. 그럼 엔지니어는 무엇부터 해야 할까요? 자동차 사이버보안의 작업 안내서 ISO/SAE 21434를 차의 기능 하나가 걷는 일생, 이유를 따라가는 실, 그리고 '그쪽이 하는 줄 알았는데요?'로 쉽게 풀어봅니다."
date: 2026-12-28
category: Security
subcategory: Automotive
tags: [Automotive, Security, Standard, ISO 21434, TARA]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
[지난 7편](/blog/automotive-07-the-update-that-comes-at-night/)까지 우리는 두 개의 규칙, `UN R155`와 `UN R156`을 만났습니다. 규칙은 "무엇을 해야 하는지"를 알려줬지만, 끝에 이런 질문이 남았죠. **"그래서 뭐부터 하면 돼요?"** ☕ <br>
본 포스팅에서는 그 답을 담은 자동차 사이버보안의 작업 안내서, `ISO/SAE 21434`를 알아보도록 하겠습니다! 🧭

</div>

<p align="center"><img src="https://lh3.googleusercontent.com/d/1vxJJkyaN1pW3zAD869cTFdUdLDasqp9A" alt="series_map"></p>

## 0x01. Where Do We Start?

> 법은 읽었는데... 이제 뭐 하지? 😶

### 0x01 - 1. The Law and the Handbook

식당을 떠올려볼까요? 법은 이렇게 말합니다. "음식을 위생적으로 만드세요." 맞는 말이지만, 주방에 처음 들어온 직원에게는 조금 막막합니다. 손은 언제 씻고, 냉장고는 누가 확인하고, 기록은 어디에 남기죠? 그래서 주방에는 **작업 안내서**가 필요합니다. 📒  

자동차 사이버보안에서 그 안내서 역할을 하는 것이 `ISO/SAE 21434`입니다. 정식 이름은 "도로 차량 - 사이버보안 엔지니어링"이고, **2021년 8월 31일**에 나왔습니다 [1].  

|구분|UN R155 (6편)|ISO/SAE 21434|
|:---:|:---:|:---:|
|정체|규정|국제 표준|
|꼭 지켜야 하나?|적용하는 나라에서는 **의무**|그 자체로는 **의무가 아님** [2]|
|주로 말하는 것|무엇을 보여줘야 하는가|어떤 순서와 방법으로 일하는가|
|식당으로 치면|위생법|주방 작업 안내서|

의무가 아닌데 왜 중요할까요? R155의 해설 문서가 ISO/SAE 21434를 `CSMS`(회사의 보안 관리 체계)를 갖추는 **한 가지 방법**으로 소개하기 때문입니다 [3]. "저희는 이 안내서대로 일하고 있습니다"라고 하면, 시험관과 말이 훨씬 잘 통하겠죠? 🤝  

### 0x01 - 2. A Common Language

이 안내서는 하늘에서 뚝 떨어지지 않았습니다. 미국 자동차공학회(SAE)는 지프 해킹 다음 해인 **2016년 1월**에 `J3061`이라는 사이버보안 안내서를 냈습니다 [4]. ISO/SAE 21434는 그 책을 대신하면서, 내용과 구성을 **완전히 새로 짠** 것입니다 [5].  

새로 짜는 일에는 82개 단체에서 **100명이 넘는 전문가**가 함께했습니다 [6]. 왜 이렇게 많은 사람이 필요했을까요? 자동차 한 대에는 수많은 회사의 부품이 들어갑니다. 그런데 "위험", "목표", "확인" 같은 말의 뜻이 회사마다 다르면 대화가 안 되잖아요. 그래서 이 표준은 일하는 방법뿐 아니라 **함께 쓰는 말**도 정해줍니다 [5]. 🗣️  

## 0x02. The Life of a Car Function

> 차의 기능에도 일생이 있다! 👶

잠깐! 따라가기 전에 하나만 짚고 갈게요. ISO/SAE 21434는 무엇을 기준으로 이야기할까요? 차 한 대 전체일까요, 아니면 작은 부품 하나일까요? 🤔  

정답은 **그 사이**입니다! 기준은 `아이템(Item)`, 쉽게 말해 **차가 하는 일 하나**예요. "멈추기", "문 열기"처럼요. 부품 하나일 수도 있고, 여러 부품이 힘을 합칠 수도 있지만, **차 수준에서 하나의 기능을 해내면** 아이템이라고 부릅니다 [1].  

|단위|예시|어디에서 보나|
|:---:|:---:|:---:|
|차량 (차종)|새로 나오는 승용차|`UN R155`의 형식승인 (6편)|
|**아이템 (차의 기능)**|**스마트키로 문 열기**|**ISO/SAE 21434의 기준**|
|컴포넌트 (부품)|신호를 받는 장치, 문을 제어하는 컴퓨터|아이템을 이루는 조각|

차 한 대에는 이런 기능이 아주 많습니다. 기능 하나하나를 꼼꼼히 살핀 결과가 모여서 **차 전체의 안전**이 되는 거예요. 그럼 가상의 차에 들어갈 `스마트키 문 열림 기능`의 일생을 함께 따라가 볼까요? 그림에서 **단계마다 무엇이 나오는지** 눈여겨봐 주세요. 기획 단계에는 아직 차가 없습니다. **문서와 생각**만 있을 뿐이에요! 🔑📄  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1UE4zEGsZ0Fv-99euXKdUKRXkTzqMz9Ae" alt="life_of_a_car_function"></p>

|일생|표준의 장 이름 [5]|이 시기에 하는 일 [1], [7], [8]|이 시리즈에서 떠오르는 장면|
|:---:|:---:|:---:|:---:|
|**프로젝트 시작**|**6장. 프로젝트 종속 사이버보안 관리**|책임자를 정하고, 할 일과 일정을 사이버보안 계획서에 적는다|이번 편: "뭐부터 하면 돼요?"의 답!|
|기획|9장. 컨셉|무엇을 만드는지 정하고, 위험을 찾아 목표를 세운다|4편: 열쇠 신호가 멀리 전달된다면?|
|개발|10장. 제품개발|목표를 이루는 방법을 넣고, 제대로 됐는지 시험한다. 생산부터 지킬 요구사항도 정해 둔다|7편: 디지털 서명을 넣자|
|유효성확인 (실제 차로 확인)|11장. 사이버보안 유효성확인|완성된 차에서 목표가 지켜지는지 본다|2편: 연구팀이 진짜 차로 실험했다|
|**프로젝트 마무리**|**6장. 프로젝트 종속 사이버보안 관리**|안전하다는 근거를 모으고, 다음 단계로 넘겨도 될지 결정한다|이번 편: 아래에서 바로 만나요|
|생산|12장. 생산|**개발후 사이버보안 요구사항**을 적용하고, 만드는 동안 새 약점이 끼어들지 않게 한다|3편: 필요 없는 문은 닫고 내보내자|
|운행|13장. 운영 및 유지보수|사고에 대응하고 업데이트한다|7편: 10일 만에 고친 테슬라|
|은퇴|14장. 사이버보안 지원 종료 및 폐기|지원이 끝남을 알리고, 안전하게 폐기하는 데 필요한 내용을 알려준다|아래 보안 한 스푼에서!|

어? 6장이 **두 번** 나왔죠? 오타가 아니에요! 😆 6장은 프로젝트의 **시작과 끝**을 모두 맡습니다. 계획서로 문을 열고, 유효성확인이 끝나면 다시 6장으로 돌아와 문을 닫아요 [1], [5]. 생산으로 넘어가기 전에 이런 일을 합니다.  

- **사이버보안 케이스(Cybersecurity Case)**: "이 기능은 이래서 안전합니다"라는 주장을 그동안 만든 문서들로 뒷받침해요. 시험이 끝난 뒤 내는 **포트폴리오** 같은 것이죠. 📁
- **사이버보안 평가(Cybersecurity Assessment)**: 개발한 사람과 **독립된 사람**이 정말 충분한지 판단합니다. 늘 하는 것은 아니고, 위험이 얼마나 큰지 등을 보고 할지 말지 정해요. 안 하기로 했다면 그 이유가 있어야 합니다. 🧐
- **개발후 릴리스(Release for Post-development)**: 근거가 설득력 있고, 생산과 운행 때 지킬 일까지 받아들여졌다면 그제야 **다음 단계로 넘어갑니다**. 🚦

릴리스 때 함께 넘어가는 노란 종이도 눈치채셨나요? 바로 `개발후 사이버보안 요구사항(Cybersecurity Requirements for Post-development)`입니다. 개발팀이 "공장에서는, 그리고 그 뒤에는 **이것을 꼭 지켜주세요**" 하고 적어 넘기는 이어달리기 **바통**이에요. 🏃‍♂️💨  

그래서 생산 단계가 할 일은 **두 가지**입니다 [1].  

- **받은 요구사항을 적용하기**: 예를 들어 암호 열쇠를 안전하게 넣고, 개발할 때 쓰던 접속 통로를 닫습니다. 그리고 정말 적용됐는지 **검사**까지 해요. 🔍
- **생산 라인을 보호하기**: 누가 몰래 프로그램을 바꾸지 못하게 막고, 만드는 과정에서 새 약점이 끼어들지 않게 합니다. 🏭

공장만 잘 지킨다고 끝이 아니에요. 개발팀이 아무리 좋은 자물쇠를 설계해도, 공장에서 **잠그는 것을 빼먹으면** 소용이 없으니까요! 바통은 공장에서 멈추지 않습니다. 업데이트할 때도 관련된 내용을 챙겨 보고, 폐기할 때 지킬 내용도 여기에 담겨 전달돼요 [1].  

또 하나 재미있는 점! **지원이 끝나는 것**과 **폐기하는 것**은 다릅니다. 제조사의 보안 지원이 끝나도 차는 멀쩡하게 달릴 수 있거든요. 그래서 "이제 지원이 끝나요"라고 **알려주는 절차**가 꼭 필요합니다 [1]. 📢  

(장 이름은 제가 쉽게 옮긴 우리말이에요. 영어 원문은 그림과 아래 표에 함께 적어두었습니다. 장면 짝짓기는 이해를 돕기 위해 제가 골라본 것이에요. 표준에 이런 사건 이름이 적혀 있는 것은 아닙니다.)  

그림 위아래에 있던 가로줄도 볼까요? 방금 만난 6장을 포함해서, 한 단계에 머물지 않고 **넓게 걸쳐 있는 장**들이에요. 다 비슷해 보여도 **맡는 범위가 서로 달라서**, 표준에서도 장을 따로 나눠 두었습니다 [5].  

|장 이름|범위|하는 일|
|:---:|:---:|:---:|
|5장. 조직 사이버보안 관리<br>(Organizational cybersecurity management)|회사 전체|보안 문화와 규칙을 세운다. 특정 프로젝트가 없어도 필요하다|
|6장. 프로젝트 종속 사이버보안 관리<br>(Project dependent cybersecurity management)|프로젝트 하나하나|책임과 계획을 정하며 시작하고, 릴리스 결정으로 끝낸다|
|7장. 분산 사이버보안 활동<br>(Distributed cybersecurity activities)|회사와 회사 사이|고객사와 공급사가 역할을 나눈다|
|8장. 지속적인 사이버보안 활동<br>(Continual cybersecurity activities)|지원이 끝날 때까지 쭉|새로운 약점이 나오는지 계속 지켜본다|
|15장. 위협 분석 및 위험 평가 방법론<br>(Threat analysis and risk assessment methods)|필요할 때마다|위험을 분석하는 방법을 꺼내 쓴다|

15장에 나오는 위험 분석이 바로 그 유명한 `TARA(Threat Analysis and Risk Assessment)`입니다. 자동차 보안을 이야기할 때 빠지지 않는 단어죠! 10편에서 우리가 **직접 손으로** 해볼 거예요. ✍️  

## 0x03. Follow the Thread

> 이 자물쇠, 왜 달았어요? 🧵

일을 하다 보면 이런 질문을 받을 때가 있습니다. "이 기능, 꼭 있어야 해요? 빼면 원가가 줄어드는데." 이때 "음... 원래 있던 건데요?"라고 답하면 큰일입니다. 😅  

ISO/SAE 21434대로 일하면 모든 자물쇠에 **이유**가 따라다닙니다. 스마트키를 예로 들어볼게요.  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1hrrK-ElPQNZT3q7BwafAQtKzQ8ADKtlA" alt="v_model"></p>

1. **위험**: 가짜 신호로 문이 열릴 수 있다. 😱
2. **목표**: 허락된 열쇠만 문을 열 수 있어야 한다. 🎯
3. **요구사항**: 한 번 쓴 신호는 다시 쓸 수 없게 한다. 📝
4. **만들기**: 그렇게 동작하는 자물쇠를 넣는다. 🔧

여기까지가 **내려가는 길**입니다. 이제 반대로 올라가면서 확인해요. 요구사항대로 만들어졌나? 완성된 차에서 목표가 지켜지나? 그림이 알파벳 V처럼 생겼죠? 그래서 엔지니어들은 이것을 `V 모델`이라고 부릅니다. (표준에 나오는 V 그림은 개발 단계(10장)의 예시예요. 여기서는 이해하기 쉽게 앞뒤로 넓혀 그렸습니다. V가 아닌 다른 개발 방법을 써도 괜찮고요 [1].)  

두 번의 확인은 비슷해 보이지만 다릅니다. 😲  

- **시험 (Verification, 검증)**: 주문서대로 만들었나? 👉 "신호를 다시 쓸 수 없게 했나요?"
- **실제 차로 확인 (Validation, 유효성확인)**: 애초에 바라던 것이 이루어졌나? 👉 "그래서 이제 정말 남의 열쇠로 안 열리나요?"

주문서대로 완벽하게 만들었는데도 두 번째 질문에서 떨어질 수 있습니다. 4편의 **릴레이 공격**을 떠올려보세요. 도둑은 신호를 다시 쓴 것이 아니라, 진짜 신호를 **멀리 전달**했을 뿐이었죠. "다시 쓰기 금지"라는 주문서만으로는 막을 수 없는 공격입니다. 그래서 이 단계에서는 목표를 이뤘는지뿐 아니라, **목표가 애초에 알맞았는지**도 함께 확인합니다 [1]. 모의 해킹이 활약하는 곳도 여기예요! 🔄  

## 0x04. "I Thought You Were Doing It"

> 그쪽이 하는 줄 알았는데요? 🫢

학교 조별 과제를 해보신 분이라면 이 장면을 아실 겁니다. 발표 전날 밤, 단체 채팅방에 올라온 한마디. "어? 발표 자료 네가 만드는 거 아니었어?" 😱  

자동차도 똑같습니다. 자동차 회사와 부품 회사가 서로 "저쪽이 하겠지" 하고 있으면, 중요한 보안 작업이 **틈새로** 떨어집니다.  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1tN07AyosJRV96MSjVS3z6P8v3RlPfd1L" alt="interface_agreement"></p>

그래서 7장에서는 두 가지를 이야기합니다. 먼저 협력사가 보안을 할 수 있는 회사인지 **살펴볼 것**. 그리고 누가 무엇을 맡을지 **미리 문서로 약속할 것** [1], [8]. 이 약속 문서를 `사이버보안 인터페이스 계약(Cybersecurity Interface Agreement)`이라고 부릅니다. 이름은 거창하지만, 결국 **조별 과제 역할 분담표**예요! 📋  

6편에서 R155가 자동차 회사에게 "협력사의 위험까지 어떻게 관리하는지 보여달라"고 했던 것, 기억하시나요? 법이 던진 질문에 안내서가 답을 주는 장면이 바로 여기입니다. 🧩  

## 0x05. What the Handbook Does Not Say

> 안내서만 있으면 완벽할까? 🤔

기대가 너무 커지기 전에 솔직한 이야기도 해볼게요.  

**첫째, 어떤 자물쇠를 살지는 알려주지 않습니다.** ISO/SAE 21434는 특정한 기술이나 제품을 정해주지 않는다고 스스로 밝히고 있어요 [9]. "위험을 찾고, 목표를 세우고, 확인하라"는 **일하는 순서**는 알려주지만, 어떤 암호를 쓸지는 우리가 정해야 합니다. 실제로 쓰이는 자물쇠들은 11편에서 만나볼게요! 🔐  

**둘째, 자동차 밖의 서버는 다루지 않습니다.** 이 표준의 주인공은 **양산차의 기능과 그 부품**이에요. 자동차 회사의 서버 같은 바깥 시스템은 참고해서 생각할 수는 있지만, 표준의 범위에는 들어가지 않습니다 [1]. 그런데 5편에서 뚫린 곳이 어디였죠? 바로 **서버**였습니다! 😱 안내서 한 권을 다 지켰다고 안심할 수 없는 이유예요. 서버에는 서버를 위한 보안이 따로 필요합니다.  

**셋째, 안내서도 나이를 먹습니다.** ISO는 이 표준을 "개정할 예정"으로 표시했고, **2026년 10월 2일**에 2판을 만드는 작업이 정식으로 등록되었습니다 [1], [10]. 아직 첫걸음을 뗀 단계라, 언제 나올지 ISO가 약속한 날짜는 없어요.  

**넷째, 부족한 부분을 채워줄 새 문서가 나올 예정입니다.** 문을 여는 기능과 실내등을 켜는 기능을 **똑같이 깐깐하게** 확인해야 할까요? 위험이 다르면, 확인하는 정도도 달라야겠죠. 이 **깐깐함의 정도를 등급으로 나눈 것**이 `CAL(Cybersecurity Assurance Level, 사이버보안 보증 레벨)`입니다.  

지금의 ISO/SAE 21434에서 CAL은 **부속서에 참고용으로** 소개되어 있습니다 [1]. 이것을 더 자세히 다루는 문서가 `ISO/SAE PAS 8475`이고, **2027년 1월**에 나올 예정이에요 [11]. (2026년 12월 말 기준)  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
ISO/SAE 21434는 **은퇴**하는 순간까지 생각합니다. 그럼 우리 차는 어떨까요? 차를 팔거나 폐차할 때, 차 안에는 생각보다 많은 **내 정보**가 남아 있을 수 있어요. 미국 연방거래위원회(FTC)도 차를 넘기기 전에 정보를 지우라고 안내합니다 [12]. <br><br>
👉 차에 **공장 초기화** 기능이 있다면 실행하고, 남은 것이 없는지 한 번 더 확인하세요. <br>
👉 블루투스로 옮겨진 **연락처**와 내비게이션의 **집, 회사 주소**를 지우세요. <br>
👉 차를 조종하거나 위치를 볼 수 있는 **제조사 앱의 연결**을 끊으세요. <br>
👉 반대로 **중고차를 샀다면**, 전 주인의 앱이 아직 연결되어 있지 않은지 제조사에 확인해보세요! <br><br>
좋은 만남만큼 **좋은 이별**도 중요합니다. 👋🚗

</div>

## 0x06. Conclusion

이번 포스팅에서는 자동차 사이버보안의 작업 안내서, ISO/SAE 21434를 만나보았습니다! 정리해보면 다음과 같습니다.  

- R155가 위생법이라면, ISO/SAE 21434는 **주방 작업 안내서**! 📒
- 기준은 부품도 차 전체도 아닌 **차의 기능(아이템)**! 기획부터 은퇴까지 챙긴다! 👶👴
- 모든 자물쇠에는 **이유**가 있다! 위험에서 목표로, 목표에서 시험으로! 🧵
- 협력사와는 **역할 분담표**를 미리 만든다! "그쪽이 하는 줄 알았는데요" 금지! 📋
- 어떤 기술을 쓸지는 알려주지 않는다! 그건 **우리의 몫**! 💪

계획서부터 은퇴식까지 함께해주신 여러분, 정말 수고 많으셨습니다. 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

이제 규칙과 안내서가 모두 모였습니다! 그런데 이 규칙들, 지금 세계에서는 어디까지 지켜지고 있을까요? 유럽은? 미국은? 중국은? 그리고 **우리나라**는? 다음 포스팅에서는 세계 지도를 펼쳐놓고, 자동차 사이버보안의 **현재 상황**을 한눈에 정리해보겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x07. References

<div class="references">

[1] "ISO/SAE 21434:2021 Road vehicles — Cybersecurity engineering," *ISO*. [Online]. Available: https://www.iso.org/standard/70918.html<br>
[2] G. Costantino, M. De Vincenzi, and I. Matteucci, "A Comparative Analysis of UNECE WP.29 R155 and ISO/SAE 21434," in *Proc. IEEE EuroS&PW*, 2022. [Online]. Available: https://iris.cnr.it/retrieve/8ce973fd-a139-4021-b060-37c2124f8567/prod_474034-doc_193290.pdf<br>
[3] C. Schmittner, "Automotive Cybersecurity – From Standards to Regulations," presented at *IVDS 2022*, Jun. 24, 2022. [Online]. Available: https://ivds.dependability.org/ivds2022/IVDS2022Presentations/SCHMITTNER.pdf<br>
[4] SAE International, "J3061_201601: Cybersecurity Guidebook for Cyber-Physical Vehicle Systems," Jan. 14, 2016. [Online]. Available: https://saemobilus.sae.org/content/J3061_201601/<br>
[5] "ISO/SAE 21434:2021 (preview)," *ANSI Webstore*. [Online]. Available: https://webstore.ansi.org/preview-pages/ISO/preview_ISO%2BSAE%2B21434-2021.pdf<br>
[6] "SAE Standards News," *SAE Mobilus*, 2020. [Online]. Available: https://saemobilus.sae.org/articles/sae-standards-news-20autp03_06<br>
[7] "What Is ISO 21434? Automotive Cybersecurity Engineering Explained," *Jama Software*. [Online]. Available: https://www.jamasoftware.com/requirements-management-guide/automotive-engineering/iso-21434/<br>
[8] "ISO/SAE 21434 Guide: Automotive Cybersecurity Engineering," *NHI Mgmt Group*, Oct. 27, 2026. [Online]. Available: https://nhimg.org/iso-sae-21434-guide<br>
[9] "ISO/SAE 21434:2021 (sample)," *iTeh Standards*. [Online]. Available: https://cdn.standards.iteh.ai/samples/70918/aa7103c3560f406c86ccdbfec4a0d8de/ISO-SAE-21434-2021.pdf<br>
[10] "ISO/SAE AWI 21434 Road vehicles — Cybersecurity engineering," *ISO*. [Online]. Available: https://www.iso.org/standard/95437.html<br>
[11] "ISO/SAE PAS 8475 Road vehicles — Cybersecurity assurance levels (CAL) and targeted attack feasibility (TAF)," *ISO*. [Online]. Available: https://www.iso.org/standard/83187.html<br>
[12] "Selling your car? Clear your personal data first," *FTC Consumer Advice*, Aug. 2018. [Online]. Available: https://consumer.ftc.gov/blog/2018/08/selling-your-car-clear-your-personal-data-first

</div>
