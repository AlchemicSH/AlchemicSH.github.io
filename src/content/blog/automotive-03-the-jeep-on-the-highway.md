---
title: "[Automotive] 03. The Jeep on the Highway"
description: "2015년, 시속 110km로 달리던 지프가 고속도로 위에서 힘을 잃었습니다. 해커는 차 안에도, 차 옆에도 없었습니다. 통신망에서 브레이크까지 어떻게 들어갔는지, 그리고 약점을 안 날부터 140만 대 리콜까지 무슨 일이 있었는지 따라가 봅니다."
date: 2026-12-27
category: Security
subcategory: Automotive
tags: [Automotive, Security, CAN, Recall]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
지난 [2편](/blog/automotive-02-the-first-warning/)에서는 2010년과 2011년, 자동차 업계에 울린 첫 번째 경고를 만나봤습니다. 학자들은 놀랐지만, 대부분의 운전자는 모르고 지나갔죠. <br>
본 포스팅에서는 그 경고를 **온 세상이 알게 된 날**, 2015년 지프 해킹 사건을 따라가 보도록 하겠습니다! 🚙

</div>

<p align="center"><img src="https://lh3.googleusercontent.com/d/15RG9ehn9kkF8d8OZlwwVb0bPTpYaiW77" alt="series_map"></p>

## 0x01. 110 km/h on the Highway

> 나는 아무것도 안 만졌는데? 😨

2015년 여름, 미국 세인트루이스의 고속도로. IT 잡지 와이어드(WIRED)의 기자 앤디 그린버그(Andy Greenberg)가 지프 체로키(Jeep Cherokee)를 시속 70마일(약 110km)로 몰고 있었습니다. 그런데 갑자기 이상한 일이 벌어지기 시작합니다 [1].  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1iQtTdVI-PDvL7MGiz_yNjCPXR9KzYuAi" alt="highway"></p>

1. 송풍구에서 **찬 바람**이 최대로 쏟아집니다. 🥶
2. 라디오에서 **음악이 쾅쾅** 울립니다. 손잡이를 돌려도 소리가 줄지 않습니다. 🎵
3. **와이퍼**가 움직이고 세정액이 뿌려져 앞이 잘 보이지 않습니다. 💦
4. 그리고 **가속 페달이 먹통**이 됩니다. 변속기가 끊겨서, 밟아도 차가 나가지 않습니다. 🛑

지프는 금세 속도가 절반으로 떨어지더니 거의 기어가기 시작했습니다. 하필 갓길도 없는 긴 고가도로 위였고, 뒷거울에는 **대형 트럭**이 다가오고 있었습니다 [1]. 😱  

범인은 보안 연구원 찰리 밀러(Charlie Miller)와 크리스 발라섹(Chris Valasek)이었습니다. 두 사람은 차 안에도, 옆 차에도 없었습니다. **몇 마일이나 떨어진 곳**에서 노트북으로 이 일을 해내고 있었죠 [2].  

다행히 기자는 자신이 시연에 참여한다는 것을 미리 알고 있었고, 출구로 빠져나가 시동을 껐다 켜서 차를 되찾았습니다. 다친 사람도 없었습니다 [1]. 하지만 "실제 고속도로에서 이런 시연을 해도 되느냐"는 물음에는, 기자 스스로도 돌이켜보면 그러지 말았어야 했을지 모른다고 답했습니다 [2].  

고속도로가 전부가 아니었습니다. 두 사람은 속도가 낮을 때 **엔진을 완전히 끄거나, 브레이크를 듣지 않게** 만들 수도 있었습니다. 브레이크를 끊는 시연에서는 기자가 페달을 정신없이 밟는데도 차가 그대로 도랑에 빠졌다고 합니다 [3].  

## 0x02. How Did They Get In?

> 통신망에서 브레이크까지, 다섯 걸음 👣

이 해킹이 무서웠던 이유는 하나 더 있습니다. 차에 **아무것도 꽂지 않았고, 아무것도 고치지 않았습니다.** 매장에서 파는 그대로의 차였어요. 보고서 제목도 "**개조하지 않은** 승용차에 대한 원격 공격"입니다 [4].  

어떻게 가능했을까요? 한 걸음씩 따라가 봅시다!  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1oOKAS-u_md6wF1VaFxSD0k_htvULFXMw" alt="attack_chain"></p>

### 0x02 - 1. The Door Nobody Meant to Open

지프에는 `유커넥트(Uconnect)`라는 화면이 달려 있습니다. 음악, 내비게이션, 전화를 맡는 장치인데요, 이동통신망에 연결되어 있었습니다.  

컴퓨터가 통신할 때 쓰는 문을 `포트(Port)`라고 부릅니다. 문마다 번호가 붙어 있죠. 그런데 유커넥트의 **6667번 문**이 바깥 통신망 쪽으로 열려 있었습니다. 원래는 장치 안의 프로그램끼리만 쓰는 문이었는데 말이에요. 더 큰 문제는, 이 문이 **누가 들어오든 신분증을 확인하지 않았다**는 것입니다 [4]. 🚪  

그럼 멀리 있는 차의 문은 어떻게 찾아갔을까요? 당시 유커넥트가 쓰던 통신사의 망 안에서는, 미국 어디에 있든 한 기기가 다른 기기에 말을 걸 수 있었습니다 [4]. 그래서 거리는 아무 의미가 없었습니다. 📡  

### 0x02 - 2. The Interpreter Chip

여기까지 오면 음악 소리를 키우거나 차의 위치를 알아낼 수 있습니다. 하지만 브레이크는 아직입니다. 유커넥트의 메인 칩은 CAN 메시지를 **직접 보낼 수 없었거든요** [4]. 1편에서 이야기한 "부서 나누기"가 어느 정도는 되어 있었던 셈입니다. 👍  

그런데 그 옆에 `V850`이라는 칩이 하나 더 있었습니다. 유커넥트와 CAN 버스 사이에서 말을 전해주는 **통역사** 같은 칩입니다. 이 통역사는 CAN 버스에 말할 수 있었지만, 유커넥트의 부탁은 **미리 정해둔 말만** 전해주었습니다. "브레이크를 끊어!" 같은 말을 마음대로 시킬 수는 없었던 거죠 [4].  

두 사람은 여기서 포기하지 않았습니다. **통역사를 바꿔치기**하기로 한 거예요. V850은 새 프로그램(`펌웨어`)을 받을 때 그것이 진짜 제조사가 만든 것인지 확인하지 않았습니다 [4], [5]. 그래서 "시키는 말은 무엇이든 전하는" 프로그램으로 바꿔 넣자, 통역사는 두 사람이 시키는 대로 CAN 버스에 말하기 시작했습니다. 🎭  

### 0x02 - 3. And Then, CAN

그다음은 2편에서 본 그대로입니다. CAN에는 보낸 사람을 적는 칸이 없으니, 변속기도 엔진도 브레이크도 그 말을 믿었습니다.  

1편에서 했던 질문을 기억하시나요? "안내 데스크가 신분증을 제대로 확인하지 않는다면, 정보 부서로 들어온 손님이 달리기 부서까지 갈 수 있지 않을까?" 그 대답이 바로 이 사건입니다. **음악을 틀어주는 화면으로 들어온 손님이, 브레이크까지 걸어갔습니다.** 😨  

|막을 수 있었던 순간|실제로는|
|:---:|:---:|
|통신망에서 온 접속|포트가 열려 있었음|
|유커넥트에 입장|신분 확인이 없었음|
|통역 칩의 프로그램 교체|진짜인지 확인하지 않았음|
|CAN 메시지 전송|보낸 사람을 알 수 없었음|

네 번의 기회 중 **한 번이라도** 제대로 막았다면 브레이크까지 가기는 훨씬 어려웠을 거예요. 보안에서 문을 여러 겹으로 만드는 이유입니다. 이것을 `심층 방어(Defense in Depth)`라고 부릅니다. 🧅  

## 0x03. The Road to the Recall

> 그런데, 언제부터 알고 있었을까? 📅

<p align="center"><img src="https://lh3.googleusercontent.com/d/1TV4FfqejHrWIxgbYvPHDQY6LaxOjVWTJ" alt="timeline"></p>

제조사인 피아트 크라이슬러(FCA)가 미국 정부에 낸 기록을 보면, 이 약점은 **2014년 1월**, 외부 업체에 맡긴 모의 해킹에서 이미 발견되었습니다 [6]. 그해 7월부터 새로 만드는 2015년식 차에는 문을 닫는 수정이 들어갔습니다 [6]. 밀러와 발라섹이 제조사에 알린 것은 그보다 뒤인 2014년 10월이었고요 [7].  

문제는 **이미 팔린 차**였습니다. 기존 차를 위한 업데이트는 2015년 7월 16일에야 나왔습니다. 그것도 차 주인이 직접 USB에 내려받아 설치하거나, 정비소에 가야 했습니다 [8].  

그리고 7월 21일, 와이어드의 기사가 나갑니다. 그 뒤로는 모든 것이 빨라졌습니다.  

- **7월 21일** 👉 기사 공개. 같은 날 미국 상원에는 자동차 보안 기준을 만들자는 법안이 올라왔고 [2], 미국 도로교통안전국(NHTSA)은 제조사에 정식 리콜을 요청했습니다 [6].
- **7월 23일** 👉 통신사가 전국의 통신망에서 문제의 문을 막았습니다. 차 주인이 아무것도 하지 않아도 되는 조치였죠 [6].
- **7월 23일** 👉 제조사가 리콜을 신고합니다. 대상은 **1,416,903대** [8].

제조사는 실제로 해킹당한 차나 사고는 확인된 적이 없다고 밝혔습니다 [6]. 그리고 법에서 말하는 결함이라고 판단한 것은 아니지만, 고객을 보호하기 위해 리콜한다고 설명했고요 [8].  

부품이 부서지지도, 사고가 나지도 않았습니다. 그런데 **해킹당할 수 있다는 이유**로 140만 대가 리콜된 것입니다. 자동차의 "안전"이라는 말 안에 "보안"이 들어온 순간이었습니다. ⚖️  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
이 사건의 시작은 대단한 기술이 아니라, **쓰지 않는 문 하나를 열어둔 것**이었습니다. 미국 도로교통안전국의 보고서에도 이 포트가 "의도치 않게 열려 있었다"고 적혀 있어요 [9]. <br><br>
중요한 기능인데 신분 확인이 없는 약점은 [CWE 00편](/blog/cwe-00-introduction/)에서 만난 `CWE-306`과 같은 종류입니다. 2026년 가장 위험한 약점 4위에 올랐던 바로 그 번호죠. 10년이 넘게 지났는데도 아직 사라지지 않은 약점이에요. 😥 <br><br>
👉 제품을 만들 때는 **"필요한 문만 열고, 나머지는 전부 닫기"** 를 기본으로! 집에서 쓰는 공유기나 IP 카메라도 쓰지 않는 원격 접속 기능은 꺼두세요. 그리고 내 차에 받지 않은 리콜이 있는지도 가끔 확인해보세요! 🚗

</div>

## 0x04. Conclusion

이번 포스팅에서는 자동차 보안의 역사를 바꾼 지프 해킹 사건을 만나보았습니다! 정리해보면 다음과 같습니다.  

- 2015년, 시속 110km로 달리던 지프가 **몇 마일 밖의 노트북**에 의해 힘을 잃었다! 🚙
- 열린 문 👉 유커넥트 👉 통역 칩 👉 CAN 👉 변속기와 브레이크, **다섯 걸음**이면 충분했다! 👣
- 약점은 2014년 1월에 발견됐지만, 리콜까지 **18개월**이 걸렸다! ⏳
- 약 **140만 대** 리콜! 자동차의 안전에 보안이 들어왔다! ⚖️

고속도로 위에서 함께 식은땀을 흘려주신 여러분, 정말 수고 많으셨습니다. 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

밀러와 발라섹은 위험을 알리려고 차를 해킹했습니다. 하지만 세상에는 **차를 훔치려고** 해킹하는 사람들도 있죠. 다음 포스팅에서는 열쇠도 없이 차가 사라지는 사건들을 추적해보겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x05. References

<div class="references">

[1] "The Ghost In The Car May Be A Hacker," *NPR*, Jul. 21, 2015. [Online]. Available: https://www.npr.org/sections/alltechconsidered/2015/07/21/424988397/the-ghost-in-the-car-may-be-a-hacker<br>
[2] "Hacking researchers kill a car engine on the highway to send a message to automakers," *PBS NewsHour*, Jul. 22, 2015. [Online]. Available: https://www.pbs.org/newshour/show/hacking-researchers-kill-car-engine-highway-send-message-automakers<br>
[3] B. Schneier, "Remotely Hacking a Car While It's Driving," *Schneier on Security*, Jul. 23, 2015. [Online]. Available: https://www.schneier.com/blog/archives/2015/07/remotely_hackin.html<br>
[4] C. Miller and C. Valasek, "Remote Exploitation of an Unaltered Passenger Vehicle," white paper, Aug. 2015. [Online]. Available: https://www.ioactive.com/pdfs/IOActive_Remote_Car_Hacking.pdf<br>
[5] Kaspersky, "Black Hat USA 2015: The full story of how that Jeep was hacked," *Kaspersky Daily*, Aug. 2015. [Online]. Available: https://www.kaspersky.com/blog/blackhat-jeep-cherokee-hack-explained/<br>
[6] FCA US LLC, "Chronology: Select 2013-2015 Vehicles RA3 RA4," *NHTSA Recall 15V-461*, Jul. 23, 2015. [Online]. Available: https://static.nhtsa.gov/odi/rcl/2015/RMISC-15V461-1264.pdf<br>
[7] "Automaker Releases Software Update After Hackers Remotely Hijack Car," *SecurityWeek*, Jul. 21, 2015. [Online]. Available: https://www.securityweek.com/automaker-releases-software-update-after-hackers-remotely-hijack-car/<br>
[8] FCA US LLC, "Part 573 Safety Recall Report 15V-461," *NHTSA*, submitted Jul. 13, 2017. [Online]. Available: https://static.nhtsa.gov/odi/rcl/2015/RCLRPT-15V461-9313.PDF<br>
[9] NHTSA Office of Defects Investigation, "Investigation: RQ 15-004 Close Resume," Jan. 5, 2016. [Online]. Available: https://static.nhtsa.gov/odi/inv/2015/INCLA-RQ15004-9129.PDF

</div>
