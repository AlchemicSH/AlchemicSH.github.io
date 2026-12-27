---
title: "[Automotive] 02. The First Warning"
description: "2010년, 문 닫은 공항의 활주로에서 달리던 자동차의 브레이크가 말을 듣지 않았습니다. CAN이 왜 속이기 쉬운지, 연구팀이 무엇을 해냈는지, 그리고 멀리서 건 전화로 자동차에 들어간 2011년 논문까지. 자동차 업계에 울린 첫 번째 경고 이야기입니다."
date: 2026-12-27
category: Security
subcategory: Automotive
tags: [Automotive, Security, CAN]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
지난 [1편](/blog/automotive-01-cars-became-computers/)에서는 자동차가 컴퓨터로 가득 차고, 바깥세상과 이어지는 과정을 따라가 봤습니다. 그리고 ECU들의 단체 채팅방인 CAN에는 **말한 사람이 누구인지 확인하는 기능이 없다**는 찜찜한 사실도 알게 되었죠. <br>
본 포스팅에서는 그 채팅방에 처음으로 몰래 들어가 본 사람들을 만나보도록 하겠습니다! 🕵️

</div>

<p align="center"><img src="https://lh3.googleusercontent.com/d/1keE4vLePKRIE1U12S92oyWHSHSr6zKFa" alt="series_map"></p>

## 0x01. "I Bet There's Something There"

> 광고를 보다가 떠오른 질문 하나 💡

이야기는 대학교수 두 명의 수다에서 시작됩니다. 미국 캘리포니아대 샌디에이고(UCSD)의 스테판 새비지(Stefan Savage)와 워싱턴대(UW)의 타다요시 코노(Tadayoshi Kohno)는 "앞으로는 어떤 것이 위험해질까?"를 자주 이야기하곤 했습니다. 그러던 중 GM이 1편에서 만난 `온스타(OnStar)`를 광고하는 것을 보고, 새비지 교수는 이렇게 생각했다고 합니다 [1].  

**"저기엔 분명 뭔가 있을 거야."**  

통신이 되는 자동차라면, 해킹도 될 수 있지 않을까? 두 대학은 쉐보레 임팔라(Chevy Impala)를 한 대씩 사서 뜯어보기 시작했습니다 [1]. 🔧  

## 0x02. Why CAN is Easy to Fool

> 채팅방에 이름표가 없다면? 🎭

### 0x02 - 1. No Sender Field

연구팀이 먼저 한 일은 ECU들의 대화를 **엿듣는 것**이었습니다. 1편에서 이야기했듯이 CAN은 단체 채팅방이라서, 채팅방에 들어가기만 하면 모든 대화가 들립니다. 들어가는 문은 운전석 아래의 `OBD-II` 단자였고요. 연구팀은 여기에 노트북을 연결하고, 대화를 엿듣고 끼어드는 프로그램을 직접 만들어 `CarShark`라는 이름을 붙였습니다 [2]. 🦈  

그럼 가짜 메시지를 보내면 어떻게 될까요?  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1uTsMzvQAJEfe2FcmLsKGiSEgD3WqgY93" alt="fake_message"></p>

CAN 메시지에는 `번호(ID)`와 `내용(데이터)`, 그리고 전달 중에 깨졌는지 확인하는 `오류 검사(CRC)` 칸 등이 있습니다. 그런데 정작 **보낸 사람을 적는 칸이 없습니다.** 번호는 "이건 속도 소식이야" 하고 내용의 종류를 알려줄 뿐, 누가 보냈는지는 알려주지 않아요. 그래서 번호와 형식만 똑같이 맞추면, 받는 ECU는 진짜와 가짜를 구별할 수 없습니다. 😨  

(`CRC`는 "글자가 안 깨졌나?"를 보는 장치라서, 처음부터 잘 만든 가짜 메시지는 그냥 통과시킵니다. 도장이 찍혔는지가 아니라, 편지가 찢어졌는지만 보는 거예요!)  

(그림은 원리만 보여주려고 단순하게 그린 것입니다. 실제로는 진짜 ECU도 계속 말하고 있어서, 연구팀은 진짜 속도 메시지를 가로챈 다음 가짜를 보냈습니다 [2].)  

### 0x02 - 2. Four Weak Points

연구팀은 논문에서 CAN의 약한 점을 네 가지로 정리했습니다 [2]. 채팅방에 비유하면 이렇습니다.  

|약한 점|채팅방으로 비유하면|
|:---:|:---:|
|모두에게 들린다 (Broadcast)|귓속말이 없어서, 한 명만 숨어들어도 전부 엿들음|
|방해에 약하다 (DoS)|"내가 먼저!" 하고 계속 끼어들면 아무도 말을 못 함|
|보낸 사람을 모른다|이름표가 없어서 누구든 흉내 낼 수 있음|
|잠금장치가 약하다|중요한 기능의 비밀번호가 너무 짧음|

오해하면 안 되는 것이, CAN을 만든 사람들이 실수한 것이 아닙니다. CAN이 태어난 1980년대에는 채팅방에 **믿을 수 있는 식구들뿐**이었으니까요. 빠르고 튼튼하게 소식을 전하는 것이 목표였고, 그 목표는 지금까지도 훌륭하게 해내고 있습니다. 바뀐 것은 자동차를 둘러싼 세상이었죠. 🌍  

## 0x03. The Runway

> 밟아도 멈추지 않는 브레이크 🛑

### 0x03 - 1. What They Could Do

2010년 5월, 연구팀은 결과를 논문으로 발표했습니다. 제목은 "현대 자동차의 실험적 보안 분석". 이름은 얌전했지만 내용은 그렇지 않았습니다.  

- 계기판의 **속도를 실제보다 낮게** 표시하고, 화면에 마음대로 글자를 띄우기
- **엔진 끄기**, 바퀴를 골라서 브레이크 걸기, 반대로 **브레이크가 듣지 않게 만들기**
- 계기판에 60초 카운트다운을 띄운 뒤, 0이 되면 **엔진을 끄고 문 열림 버튼까지 막아버리기** (연구팀이 붙인 이름은 무려 `자폭(Self-Destruct)`입니다. 물론 진짜로 터지지는 않아요! 💣)

모두 차 안의 채팅방에 들어가서 해낸 일입니다 [2].  

### 0x03 - 2. The Road Test

여기까지는 멈춰 있는 차에서도 할 수 있는 실험입니다. 그런데 정말 달리는 중에도 될까요? 연구팀은 확인하기 위해 문 닫은 공항의 활주로를 빌렸습니다 [2].  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1MRWy7CCLnqXTFlI0nJkun6WJMNiW6I0J" alt="runway_test"></p>

실험하는 차에는 노트북을 OBD-II 단자에 연결해두고, 나란히 난 옆길을 달리는 다른 차에서 무선으로 명령을 보냈습니다. 최고 시속 40마일(약 64km)로 달리는 중에도 공격은 통했습니다. 논문은 그 순간을 이렇게 적었습니다. 브레이크 페달을 **아무리 세게 밟아도** 브레이크가 걸리지 않았다고요 [2].  

운전자에게는 언제든 노트북을 떼어낼 수 있는 안전줄이 있었습니다. 줄을 당기면 차가 몇 초 만에 정상으로 돌아온다는 것도 미리 확인해두었고요. 그런데도 논문에는 운전자에게 **"무서운 경험이었다"** 고 적혀 있습니다 [2]. 안전장치가 있다는 것을 아는 사람도 무서웠다면, 아무것도 모르는 운전자는 어땠을까요? 😱  

### 0x03 - 3. Crossing Between Chat Rooms

1편에서 자동차는 부서마다 채팅방이 따로 있다고 했죠? 이 차에도 채팅방이 두 개 있었습니다. 엔진과 브레이크 같은 중요한 ECU가 있는 **빠른 방**과, 라디오 같은 장치가 있는 **느린 방**입니다.  

그런데 통신을 맡은 장치 하나가 **두 방에 모두 들어가 있었습니다.** 연구팀은 느린 방에서 이 장치의 프로그램을 바꿔치기한 다음, 이 장치가 빠른 방에 대신 메시지를 보내게 했습니다 [2]. 방을 나눠두었지만, 두 방을 오가는 장치가 다리가 되어버린 거예요. 🌉  

## 0x04. "But You Were Inside the Car"

> 노트북을 꽂아야 하는데, 그게 해킹이야? 🙄

### 0x04 - 1. A Fair Question

논문이 나오자 이런 반응이 나왔습니다. "차 안에 노트북을 꽂을 수 있는 사람이면, 그냥 브레이크 선을 자르면 되잖아?"  

꽤 날카로운 지적이죠? 연구팀도 다음 논문에서 이 비판이 **그럴 만하다**고 인정했습니다 [3]. 그리고 말 대신 실험으로 대답합니다.  

### 0x04 - 2. Four Doors, No Laptop

2011년, 같은 연구팀은 **차에 직접 노트북을 꽂지 않고도** 들어가는 방법을 찾아 발표했습니다 [3].  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1bPCw4b9hjUCxkx7QXCPhT2zqwMRKcLm1" alt="four_doors"></p>

- **노래 CD** 🎵 👉 PC에서는 평범하게 재생되는 노래 파일이, 차에서 틀면 CAN 버스에 메시지를 보냈습니다.
- **블루투스** 📱 👉 차와 연결된 스마트폰이 감염되면, 그 스마트폰을 디딤돌 삼아 차까지 들어갈 수 있었습니다.
- **휴대폰 통신** 📞 👉 차에 달린 통신 장치에 **전화를 걸어 특별한 소리를 들려주는 방법**으로 차를 장악했습니다. 본인 확인을 통과하려면 평균 128번쯤 걸어야 했지만, 컴퓨터에게 시키면 되는 일이죠.
- **정비소 장비** 🔧 👉 진단 장비를 먼저 감염시키면, 그 장비를 꽂는 차에도 들어갈 수 있었습니다.

그중에서도 전화가 결정적이었습니다. 차 근처에 갈 필요조차 없으니까요. 연구팀은 이렇게 들어간 차에서 문을 열고 시동을 걸고, 차 안의 마이크로 **대화를 엿듣고**, 차의 위치까지 추적할 수 있다는 것을 보여주었습니다 [3].  

"차 안에 있어야 하잖아?"라는 질문은, 이렇게 1년 만에 답을 얻었습니다.  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
0x02의 표에서 "비밀번호가 너무 짧다"는 약한 점, 얼마나 짧았을까요? ECU의 중요한 기능을 열려면 ECU가 낸 문제(`Seed`)에 맞는 답(`Key`)을 보내야 하는데, 그 길이가 **16비트**였습니다 [2]. 만들 수 있는 답이 65,536개뿐이라는 뜻이에요. <br><br>
10초에 한 번씩만 넣어볼 수 있었지만, 전부 넣어보는 데 걸리는 시간은 길어야 **약 7일 반**이었습니다. 부품을 떼어내서 전원을 껐다 켜는 요령을 쓰면 약 3일 반으로 줄었고요 [2]. 주차된 차 옆에서 누군가 일주일 동안 비밀번호를 돌려볼 수 있다면, 잠긴 문이라고 하기는 어렵겠죠? <br>
👉 비밀번호는 **충분히 길게**, 그리고 틀릴 때마다 **점점 더 오래 기다리게** 만들어야 합니다. 자동차 ECU도, 여러분의 스마트폰도 똑같아요! 🔑

</div>

## 0x05. Was Anyone Listening?

> 경고는 울렸는데... 📢

연구팀은 논문에 차 이름을 적지 않았습니다. 한 회사만의 문제가 아니라, 요즘 자동차의 구조에서 오는 문제라고 보았기 때문입니다 [2]. 대신 업계와 정부의 관계자들에게는 결과를 따로 알렸습니다 [3].  

처음 돌아온 반응은 당황이었습니다. 새비지 교수의 기억에 따르면, GM은 **"브레이크 제어기가 브레이크를 꺼버리게 만드는 방법은 없다"** 고 말했다고 합니다 [1]. 활주로에서 이미 벌어진 일인데도요.  

차가 쉐보레 임팔라였다는 사실은 2015년에야 널리 알려졌습니다. 이때 함께 밝혀진 것이 하나 더 있습니다. 이 약점이 완전히 고쳐지기까지 **길게는 5년**이 걸렸다는 것입니다 [4]. 새비지 교수는 그 이유를, 당시 자동차 업계가 이런 일을 다룰 준비가 되어 있지 않았기 때문이라고 설명했습니다 [4]. 고치기 싫었다기보다, **고치는 방법 자체가 없었던 시절**이었던 셈이죠.  

그래도 경고는 헛되지 않았습니다. 이후 GM은 제품 보안을 책임지는 부사장 자리를 만들었고, 미국 자동차 공학회(SAE)는 첫 자동차 사이버보안 표준을 내놓았습니다. 2012년에는 미국 국방부의 연구 기관인 `DARPA`가 해킹에 강한 시스템을 만드는 연구도 시작했고요 [1]. 2020년, 이 논문은 10년이 지나도 가치가 빛나는 연구에 주는 `Test of Time` 상을 받았습니다 [5]. 🏆  

## 0x06. Conclusion

이번 포스팅에서는 자동차 업계에 울린 첫 번째 경고를 만나보았습니다! 정리해보면 다음과 같습니다.  

- CAN 메시지에는 **보낸 사람을 적는 칸이 없다**! 번호와 형식만 맞으면 누구든 흉내 낼 수 있다! 🎭
- 2010년, 시속 64km로 달리는 차에서 **브레이크가 듣지 않게** 만들었다! 🛑
- 2011년, 노래 CD, 블루투스, 전화, 정비 장비로 **노트북을 꽂지 않고도** 들어갔다! 📞
- 업계는 준비가 되어 있지 않았고, 다 고치는 데 길게는 **5년**이 걸렸다! ⏳

활주로까지 함께 달려주신 여러분, 정말 수고 많으셨습니다. 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

논문은 학자들의 세계를 흔들었지만, 대부분의 운전자는 이 일을 몰랐습니다. 그런데 2015년, 고속도로를 달리던 지프 한 대가 온 세상의 뉴스에 나옵니다. 다음 포스팅에서는 **140만 대 리콜**로 이어진 그날의 이야기를 해보겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x07. References

<div class="references">

[1] University of Washington, "UW and UC San Diego researchers honored for their work discovering that someone could hack a car," *UW News*, Sep. 22, 2021. [Online]. Available: https://www.washington.edu/news/2021/09/22/uw-uc-san-diego-researchers-honored-discovering-someone-could-hack-car/<br>
[2] K. Koscher et al., "Experimental Security Analysis of a Modern Automobile," in *Proc. IEEE Symposium on Security and Privacy*, 2010. [Online]. Available: https://www.autosec.org/pubs/cars-oakland2010.pdf<br>
[3] S. Checkoway et al., "Comprehensive Experimental Analyses of Automotive Attack Surfaces," in *Proc. 20th USENIX Security Symposium*, 2011. [Online]. Available: https://static.usenix.org/event/sec11/tech/full_papers/Checkoway.pdf<br>
[4] K. Thomas, "GM 'spends 5 years' fixing car security vulnerability," *ESET*, Sep. 11, 2015. [Online]. Available: https://www.eset.com/blog/en/miscellaneous/gm-spends-5-years-fixing-car-security-vulnerability/<br>
[5] UC San Diego Center for Networked Systems, "Computer Scientists Win Test of Time Award for Paper that Changed the Auto Industry," 2020. [Online]. Available: https://cns.ucsd.edu/computer-scientists-win-test-of-time-award-for-paper-that-changed-the-auto-industry/

</div>
