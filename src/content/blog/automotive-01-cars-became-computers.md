---
title: "[Automotive] 01. The Day Cars Became Computers"
description: "점화 타이밍 하나를 맡던 컴퓨터가 어떻게 100대 넘게 늘어났을까? ECU, CAN, 게이트웨이를 회사에 비유해서 쉽게 풀고, 문자 메시지 한 통으로 스포츠카의 브레이크를 건드린 2015년 실험까지. 자동차 사이버보안 이야기의 첫 장면입니다."
date: 2026-12-27
category: Security
subcategory: Automotive
tags: [Automotive, Security, CAN, ECU]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
오늘부터 새로운 시리즈를 시작합니다! 자동차 사이버보안이 **왜 생겨났고, 왜 법이 되었고, 지금은 어디쯤 와 있는지**를 한 편의 다큐멘터리처럼 쭉 따라가 보려고 합니다. <br>
첫 번째 이야기는 해커가 등장하기 한참 전, 자동차에 컴퓨터가 처음 들어온 날부터 시작합니다! 🎬

</div>

<p align="center"><img src="https://lh3.googleusercontent.com/d/18UoJtrUDNhrRSYN7r9d1DLvr08Yyf_Ll" alt="series_map"></p>

앞으로 편마다 이 지도로 이야기가 어디까지 왔는지 보여드릴게요. 어려운 용어는 나올 때마다 풀어서 설명할 테니, 자동차나 보안을 몰라도 괜찮습니다! 😆  

## 0x01. The First Computer in a Car

> 자동차에 컴퓨터가 왜 필요했을까? 🤔

### 0x01 - 1. 1968, the "Brain Box"

옛날 자동차는 거의 전부 **기계**였습니다. 엔진에 연료를 얼마나 넣을지도 `카뷰레터(Carburetor)`라는 기계 장치가 공기의 흐름을 이용해서 정했죠. 전자 장치가 고장 날 일은 별로 없었지만, 그때그때 상황에 맞춰 세밀하게 조절하기는 어려웠습니다.  

1968년, 폭스바겐은 `타입 3(Type 3)`에 보쉬가 만든 **전자식 연료 분사 장치**를 넣었습니다. 연료의 양을 전자 회로가 정해주는 방식인데요, 이 회로 상자를 대량 생산된 최초의 자동차용 전자 제어 장치로 보기도 합니다 [1]. 다만 지금의 컴퓨터처럼 프로그램을 돌리는 것이 아니라, 트랜지스터와 저항을 엮어 만든 `아날로그 컴퓨터`였습니다.  

### 0x01 - 2. 1977, a Real Microprocessor

프로그램으로 움직이는 진짜 컴퓨터는 1977년에 들어왔습니다. 미국 GM의 `올즈모빌 토로나도(Oldsmobile Toronado)`에 들어간 이 컴퓨터가 맡은 일은 딱 하나, 엔진에 **불꽃을 튀기는 타이밍**을 정하는 것이었습니다 [2].  

이렇게 자동차의 기능을 맡아 제어하는 작은 컴퓨터를 `ECU(Electronic Control Unit, 전자 제어 장치)`라고 부릅니다. 앞으로 이 시리즈에서 제일 자주 만날 이름이니 꼭 기억해주세요! ⭐  

그리고 불과 4년 뒤인 1981년, GM이 미국에서 만드는 승용차 전체에서 약 5만 줄의 코드가 엔진을 제어하고 있었습니다 [2].  

<p align="center"><img src="https://lh3.googleusercontent.com/d/185rvZgFMBJP3lx_0Ip-NhclEUqLLLSzH" alt="history"></p>

## 0x02. Computers Start Talking

> 우리 이제 대화 좀 하자! 💬

### 0x02 - 1. Too Many Wires

ECU가 하나일 때는 문제가 없었습니다. 그런데 엔진, 변속기, 브레이크, 에어백마다 ECU가 생기자 서로 할 말이 많아졌습니다. 예를 들어 바퀴가 미끄러지면, 브레이크 ECU가 엔진 ECU에게 "힘 좀 빼줘!"라고 말할 수 있어야 하죠. 🛞  

모든 ECU를 둘씩 전선으로 직접 이으면 어떻게 될까요?  

- ECU 6대 👉 연결 **15개**
- ECU 70대 👉 연결 **2,415개** 😱

실제로 모든 ECU가 서로 직접 이어질 일은 없지만, 이 방식으로는 오래 버틸 수 없다는 건 느낌이 오시죠?  

### 0x02 - 2. CAN, the Group Chat

그래서 보쉬는 1983년에 새로운 통신 방식을 개발하기 시작했고, 1986년 미국 디트로이트에서 열린 자동차 공학회(SAE) 행사에서 세상에 공개했습니다 [3]. 바로 `CAN(Controller Area Network)`입니다!  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1eMYQQPig1Z4nnqUdoCnPL1RbBLmYVFsH" alt="can_bus"></p>

CAN은 **단체 채팅방**과 비슷합니다. 위 그림의 오른쪽처럼 ECU들이 같은 길에 다 같이 연결되어 있어서, 한 명(노란색)이 말하면 모두가 듣습니다. 그리고 각자 자기에게 필요한 말만 골라 듣죠. 이렇게 여럿이 함께 쓰는 통신 길을 `버스(Bus)`라고 부릅니다. 🚌  

여기서 재밌는 사실 하나! CAN은 "전선을 줄이려고 만들었다"고 많이 알려져 있는데요, CAN 기술을 관리하는 단체인 `CiA`의 설명은 조금 다릅니다. 진짜 목적은 **새로운 기능을 넣는 것**이었고, 전선이 줄어든 것은 덤이었다고 합니다 [3]. ECU끼리 대화할 수 있으면 혼자서는 못 하던 일을 할 수 있으니까요!  

메르세데스-벤츠가 1991년부터 고급 승용차에 CAN을 쓰기 시작했고, 1993년에는 국제표준(ISO 11898)이 되었습니다 [3]. 그리고 CAN은 30년이 넘은 지금도 현역입니다. 👏  

(CAN 메시지가 실제로 어떻게 생겼는지 궁금하다면 [C 언어 15편](/blog/c-language-15-structure/)과 [19편](/blog/c-language-19-bitwise-operator/)에서 직접 만들고 해석해볼 수 있어요!)  

## 0x03. Inside Today's Car

> 내 차 안에는 컴퓨터가 몇 대? 🚗

### 0x03 - 1. The Numbers

점화 하나를 맡던 컴퓨터 한 대가, 지금은 이만큼 늘어났습니다.  

|언제|무엇이|얼마나|
|:---:|:---:|:---:|
|1977년|올즈모빌 토로나도의 점화 제어 [2]|기능 **1개**|
|2009년|고급차 한 대의 ECU [2]|**70 ~ 100대**|
|2009년|고급차 한 대의 코드 [2]|**약 1억 줄**|
|2021년|BMW 7시리즈의 ECU [4]|**150대 이상**일 수 있음|
|2021년|포드 F-150의 코드 [4]|**약 1억 5천만 줄**|

같은 2009년 기사에 따르면 보잉 787 여객기의 항공 전자 장치와 지원 시스템을 움직이는 코드가 약 650만 줄이었습니다 [2]. 코드의 양만 놓고 보면 자동차가 여객기보다 훨씬 많았던 거예요! ✈️ (세는 방법이 저마다 달라서 정확한 비교라기보다는 "이 정도로 많구나" 하고 봐주시면 됩니다.)  

### 0x03 - 2. The Car as a Company

이렇게 많은 ECU를 채팅방 하나에 다 넣으면 너무 시끄럽겠죠? 그래서 자동차는 **부서가 나뉜 회사**처럼 만들어집니다. 🏢  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1LNs1SIKY_Y3soSqe37t0uLJmusVy_BDR" alt="gateway"></p>

- **달리기 부서** 👉 엔진, 변속기, 브레이크처럼 안전과 바로 연결된 ECU들
- **생활 부서** 👉 문 잠금, 창문, 조명처럼 편의를 맡은 ECU들
- **정보 부서** 👉 내비게이션, 오디오, 후방 카메라, 통신 모뎀처럼 화면과 소리, 바깥과의 통신을 맡은 장치들

부서마다 채팅방이 따로 있고, 그 사이에서 필요한 소식만 전해주는 안내 데스크가 바로 `게이트웨이(Gateway)`입니다. 예를 들어 음악 소리가 속도에 맞춰 커지려면, 달리기 부서의 "지금 시속 80km!"라는 소식이 정보 부서까지 전달되어야 하거든요. 위 그림에서 하얀 점이 움직이는 길이 바로 그 과정입니다! 🎵  

(이해하기 쉽게 단순하게 그린 그림입니다. 실제로 부서를 나누는 방법은 차마다 다르고, CAN 말고 다른 통신 방식도 함께 쓴답니다!)  

그런데 여기서 이런 생각이 들지 않나요? **"안내 데스크가 신분증을 제대로 확인하지 않는다면, 정보 부서로 들어온 손님이 달리기 부서까지 갈 수 있지 않을까?"** 🤨 이 질문은 3편에서 아주 무섭게 돌아옵니다.  

## 0x04. The Doors Open

> 자동차에 문이 네 개만 있는 줄 알았는데..! 🚪

### 0x04 - 1. The Door the Law Asked For

운전석 아래쪽을 보면 작은 단자가 하나 숨어있습니다. 정비소에서 진단기를 꽂는 `OBD-II` 단자예요. 원래는 **배출가스 부품이 고장 났는지** 쉽게 확인하려고 만든 것입니다. 미국에서는 1996년식 승용차부터 의무가 되었고 [5], 2008년식부터는 승용차가 이 단자에서 진단기와 대화할 때 CAN 방식을 쓰도록 정해졌습니다 [6].  

환경과 정비를 위해서는 정말 고마운 규칙입니다. 하지만 보안의 눈으로 보면, **거의 모든 차의 비슷한 자리에, 똑같이 생긴 문이 하나씩 생긴** 셈이기도 합니다. 🔌  

### 0x04 - 2. The Door Without a Wire

같은 1996년, GM은 캐딜락에 `온스타(OnStar)`라는 서비스를 내놓았습니다. 자동차가 통신망으로 상담 센터와 연결되는 서비스였는데요, 에어백이 터지면 센터에 자동으로 알리고 차 문까지 원격으로 열어주는 기능으로 발전했습니다 [7].  

사고가 났을 때 목숨을 구할 수 있는 멋진 기능입니다. 그런데 뒤집어 보면, 이제 **멀리서 보낸 신호가 자동차를 움직일 수 있게 되었다**는 뜻이기도 합니다. 자동차가 드디어 바깥세상과 이어진 거죠. 📡  

## 0x05. Nobody Thought of Hackers

> 믿을 수 있는 사람만 있던 시절의 약속

여기까지의 이야기를 한 줄로 줄이면 이렇습니다.  

**혼자 일하던 컴퓨터가 👉 서로 대화하기 시작했고 👉 바깥세상과 이어졌다.**

문제는 순서였습니다. ECU들의 대화 규칙인 CAN은 1980년대, 그러니까 자동차가 인터넷과 이어질 거라고 상상하기 어려웠던 때에 만들어졌습니다. 차 안에는 자동차 회사가 넣은 ECU만 있으니, "지금 말한 사람이 진짜 브레이크 맞아?" 하고 **확인하는 기능이 CAN 자체에는 없습니다.** 우리 가족만 있는 채팅방에서 신분증을 검사하지 않는 것과 같아요. 👨‍👩‍👧  

그런데 그 채팅방에 낯선 사람이 들어온다면 어떻게 될까요?  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
2015년, 미국 캘리포니아대 샌디에이고(UCSD) 연구팀은 OBD-II 단자에 꽂아두는 작은 통신 장치를 살펴봤습니다. 운전 습관을 기록해서 보험료를 정하는 데 쓰이던 장치였어요 [8]. <br><br>
그런데 이 장치는 **문자 메시지로 명령**을 받을 수 있었고, 업데이트 파일이 진짜인지도 확인하지 않았습니다 [9]. 연구팀은 문자를 보내 2013년형 쉐보레 콜벳의 와이퍼를 움직이고, 저속에서 브레이크를 걸거나 듣지 않게 만들었습니다 [10]. 연구팀이 미리 알린 덕분에 업체는 수정 프로그램을 배포했다고 밝혔습니다 [10]. <br><br>
콜벳을 만든 회사의 부품이 아니라, **나중에 꽂은 작은 장치 하나**가 문을 열어준 것입니다. <br>
👉 OBD-II 단자에 꽂는 기기는 믿을 수 있는 제품만 쓰고, 다 썼으면 뽑아두세요! 🔌

</div>

## 0x06. Conclusion

이번 포스팅에서는 자동차가 컴퓨터가 된 과정을 따라가 보았습니다! 정리해보면 다음과 같습니다.  

- `ECU`는 자동차의 기능을 제어하는 작은 컴퓨터! 1977년에는 점화 하나, 지금은 100대가 넘는 차도 있다!
- `CAN`은 ECU들의 **단체 채팅방**! 한 명이 말하면 모두가 듣는다! 💬
- `게이트웨이`는 부서 사이에서 소식을 전하는 **안내 데스크**! 🏢
- 1996년, OBD-II 단자와 온스타로 자동차에 **바깥으로 통하는 문**이 생겼다! 🚪
- 그런데 CAN에는 말한 사람이 누구인지 확인하는 기능이 없다..! 😨

첫 번째 이야기를 끝까지 함께해주신 여러분, 정말 수고 많으셨습니다. 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

2010년, 한 연구팀이 드디어 그 채팅방에 몰래 들어가 봅니다. 그리고 달리는 자동차의 브레이크가 말을 듣지 않게 되죠. 다음 포스팅에서는 자동차 업계에 울린 **첫 번째 경고**를 만나보겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x07. References

<div class="references">

[1] J. Torchinsky, "The Volkswagen Type 3 Was In One Important Way The First Genuinely Modern Car," *Jalopnik*, Jan. 27, 2020. [Online]. Available: https://jalopnik.com/the-volkswagen-type-3-was-in-one-important-way-the-firs-1841278026<br>
[2] R. N. Charette, "This Car Runs on Code," *IEEE Spectrum*, Feb. 1, 2009. [Online]. Available: https://spectrum.ieee.org/this-car-runs-on-code<br>
[3] CAN in Automation, "History of CAN technology," *CiA*. [Online]. Available: https://www.can-cia.org/can-knowledge/history-of-can-technology<br>
[4] R. N. Charette, "How Software Is Eating the Car," *IEEE Spectrum*, Jun. 7, 2021. [Online]. Available: https://spectrum.ieee.org/cars-that-think/transportation/advanced-cars/software-eating-car<br>
[5] California Air Resources Board, "On-Board Diagnostic II (OBD II) Systems Fact Sheet," *CARB*. [Online]. Available: https://ww2.arb.ca.gov/resources/fact-sheets/board-diagnostic-ii-obd-ii-systems-fact-sheet<br>
[6] U.S. EPA, "On-board diagnostics for vehicles less than or equal to 14,000 pounds GVWR," *Code of Federal Regulations*, Title 40, § 86.1806-05, 2011. [Online]. Available: https://www.govinfo.gov/content/pkg/CFR-2011-title40-vol19/pdf/CFR-2011-title40-vol19-sec86-1806-05.pdf<br>
[7] "OnStar System Puts Telematics On The Map," *Electronic Design*. [Online]. Available: https://www.electronicdesign.com/technologies/communications/article/21772352/onstar-system-puts-telematics-on-the-map<br>
[8] I. Foster, A. Prudhomme, K. Koscher, and S. Savage, "Fast and Vulnerable: A Story of Telematic Failures," in *Proc. 9th USENIX Workshop on Offensive Technologies (WOOT)*, 2015. [Online]. Available: https://www.usenix.org/conference/woot15/workshop-program/presentation/foster<br>
[9] A. Colyer, "Fast and Vulnerable: A Story of Telematic Failures," *the morning paper*, Dec. 3, 2015. [Online]. Available: https://blog.acolyer.org/2015/12/03/fast-and-vulnerable/<br>
[10] R. Millman, "Security researchers hack a Corvette using text message," *ITPro*, Aug. 13, 2015. [Online]. Available: https://www.itpro.com/security/25136/security-researchers-hack-a-corvette-using-text-message

</div>
