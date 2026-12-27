---
title: "[Automotive] 07. The Update That Comes at Night"
description: "자고 일어나면 차가 새로워져 있는 시대. 그런데 그 업데이트가 가짜라면? 진짜인데 실수가 있다면? 2016년 테슬라, 2023년 리비안, 2025년 지프의 이야기로 무선 업데이트의 두 얼굴을 보고, UN R156이 무엇을 요구하는지 쉽게 풀어봅니다."
date: 2026-12-28
category: Security
subcategory: Automotive
tags: [Automotive, Security, Regulation, UN R156, SUMS, OTA]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
[지난 6편](/blog/automotive-06-the-day-it-became-law/)에서는 자동차 사이버보안이 법이 된 순간, `UN R155`를 만나봤습니다. 그날 함께 태어난 **형제 규정**이 하나 더 있었죠? 👬 <br>
본 포스팅에서는 밤사이 조용히 찾아오는 **무선 업데이트**와, 그것을 지키는 규칙 `UN R156`을 알아보도록 하겠습니다! 🌙

</div>

<p align="center"><img src="https://lh3.googleusercontent.com/d/18-r752UDJl6s1F7REtkhi3_tdR5wWa9Q" alt="series_map"></p>

## 0x01. The Night Shift Mechanic

> 자고 일어났더니 차가 달라졌다? 🌙

3편의 지프 주인들을 떠올려볼까요? 약점을 고치려면 직접 USB에 업데이트를 담아 꽂거나 정비소에 가야 했습니다. 바쁘면 미루게 되고, 미루면 약점은 그대로 남죠. 🔌  

2016년에는 전혀 다른 장면이 펼쳐집니다. 중국 텐센트의 보안 연구팀 킨랩(Keen Lab)이 테슬라 `모델 S`를 **원격으로** 뚫는 데 성공했어요. 주차 중일 때도, 달리는 중일 때도 가능했습니다 [1]. 연구팀은 이 사실을 세상에 알리기 전에 회사에 먼저 알렸고, 테슬라는 **약 10일 만에** 고친 소프트웨어를 무선으로 보냈습니다 [1], [2]. 정비소에 갈 필요가 없었어요. 🚀  

이렇게 무선으로 소프트웨어를 바꾸는 것을 `OTA(Over-the-Air)`라고 부릅니다. 휴대폰을 업데이트하는 것과 똑같아요. 마치 밤에 몰래 다녀가는 **야간 정비사** 같죠? 🧰  

그런데 잠깐! 밤에 우리 집 차고에 들어오는 사람이 **진짜 정비사**인지는 어떻게 알 수 있을까요? 😨  

## 0x02. Is This Really from the Factory?

> 정비사님, 신분증 좀 보여주세요! 🪪

### 0x02 - 1. A Checksum Is Not a Signature

방금 그 테슬라 이야기에는 뒷이야기가 있습니다. 킨랩은 차 안의 통신망 사이에서 소식을 전해주는 `게이트웨이`의 소프트웨어를 **자기들이 만든 것으로 바꿔치기**했어요. 1편에서 게이트웨이를 회사의 **안내 데스크**에 비유했죠? 안내 직원을 가짜로 바꿔버린 셈이에요. 😱  

어떻게 가능했을까요? 그때도 차는 업데이트 파일을 이것저것 확인했지만, 핵심은 `CRC` 같은 **확인 번호**였습니다 [1]. CRC는 파일이 오다가 **깨지지 않았는지** 보는 확인 번호예요. 문제는 계산법이 공개되어 있어서, 누구나 자기 파일에 맞는 번호를 만들 수 있다는 점입니다.  

택배로 치면 이렇습니다. 📦  

|확인 방법|비유|알 수 있는 것|속이기|
|:---:|:---:|:---:|:---:|
|`CRC` (확인 번호)|상자에 적힌 무게|오다가 깨졌는지|무게를 다시 재서 적으면 끝|
|`디지털 서명`|보낸 사람만 가진 도장|**누가** 보냈고, **바뀌지 않았는지**|도장이 없으면 매우 어려움|

그래서 테슬라는 약점만 고치고 끝내지 않았습니다. **회사만 가진 비밀 열쇠로 서명한 소프트웨어만** 설치되도록 `코드 서명(Code Signing)`을 넣었어요 [1], [2].  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1o-ymAn2Nt-uTUeyaCm5l8NUyh_mRRAVO" alt="code_signing"></p>

### 0x02 - 2. One Lock Is Not the End

그럼 이제 끝일까요? 다음 해인 2017년, 킨랩은 그 코드 서명까지 **우회**해서 다시 한 번 테슬라를 뚫었습니다. 테슬라는 이번에도 무선으로 고쳤고요 [3].  

도장이 쓸모없다는 뜻이 아닙니다. 아무리 좋은 도장도, 도장을 **확인하는 사람**에게 빈틈이 있으면 소용이 없다는 뜻이에요. 6편에서 배운 말이 여기서 다시 나옵니다. 보안은 한 번 끝내는 숙제가 아니라 **계속하는 습관**이다! 💪  

## 0x03. When the Real Update Goes Wrong

> 진짜 정비사도 실수를 한다 😵

무서운 것은 가짜 업데이트만이 아닙니다. **회사가 보낸 진짜 업데이트**도 사고를 냅니다.  

### 0x03 - 1. The Fat Finger

2023년 11월, 전기차 회사 리비안(Rivian)이 업데이트를 보냈는데 화면이 까맣게 꺼지는 차들이 생겼습니다. 이유가 허무했어요. **잘못된 보안 인증서가 든, 잘못된 파일**을 보낸 것입니다. 리비안 직원은 손가락이 미끄러진 실수, "팻 핑거(fat finger)"였다고 설명했습니다 [4]. 🫣  

그래도 다행인 점이 있습니다. 리비안은 문제를 알고 **90분 안에** 배포를 멈췄고, 피해는 고객의 **약 3%** 에 그쳤습니다. 주행에 꼭 필요한 기능은 따로 떨어져 있어서 차는 계속 달릴 수 있었어요. 그리고 며칠 지나지 않아 이전 상태로 되돌리는 무선 업데이트가 나왔습니다. 다만 정비가 필요한 차도 있을 수 있다고 했어요 [5].  

### 0x03 - 2. The Jeep, Ten Years Later

3편의 주인공 지프가 **10년 만에** 다시 등장합니다. 이번에는 해커가 없어요.  

2025년 10월, 충전도 되고 기름도 넣는 `랭글러 4xe`에 무선 업데이트가 도착했습니다. 고치려던 것은 통신 장치였는데, 업데이트를 받은 차에서 **달리다가 힘을 잃는** 문제가 나타났습니다. 통신 장치와 하이브리드 제어 컴퓨터의 대화가 꼬이면서, 제어 컴퓨터가 도중에 다시 켜질 수 있었던 거예요. 약 2만 4천 대가 리콜 대상이 되었습니다. 제조사는 그때까지 알려진 사고나 부상은 없다고 밝혔고요 [6]. 먼저 나온 해결책은 업데이트를 **되돌리는 것**이었습니다 [7].  

1편의 이야기가 떠오르지 않나요? 차 안의 컴퓨터들은 서로 이어져 있습니다. 그래서 하나를 바꾸면 **전혀 다른 곳**이 아플 수도 있어요. 🩹  

## 0x04. UN R156, the Rule for Updates

> 그래서 규칙이 생겼다! 📜

`UN R156`은 R155와 같은 날 채택되고, 같은 날 효력이 시작됐습니다. 구조도 쌍둥이처럼 닮았어요. **회사 시험**과 **차 시험**, 두 가지입니다 [8].  

### 0x04 - 1. The Company: SUMS

회사는 `SUMS(Software Update Management System, 소프트웨어 업데이트 관리 체계)`를 갖춰야 합니다. 합격하면 받는 인증서는 R155와 똑같이 **길어야 3년**이에요. 회사가 할 줄 알아야 하는 일을 쉽게 옮기면 이렇습니다 [8].  

- 📋 **기록하기**: 어떤 차에 어떤 버전이 들어있는지, 무엇을 왜 바꿨는지 남긴다.
- 🎯 **맞는 차 고르기**: 이 업데이트가 이 차에 맞는지 확인한다.
- 🕸️ **영향 살피기**: 바꾼 것이 다른 장치나 안전에 영향을 주는지 따져본다.
- 🔒 **지키기**: 업데이트 파일과 그것을 보내는 길을 조작으로부터 보호한다.

세 번째 줄을 보세요. 랭글러 이야기에서 꼬였던 부분이 바로 이런 **장치 사이의 영향**이었죠?  

### 0x04 - 2. The Car: Promises for a Safe Update

차도 할 일이 있습니다. 무선 업데이트를 받는 차라면 이런 약속을 지켜야 해요 [8].  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1YyxNsR36XvJCMBO2pDev4ATz9oLOcnZt" alt="five_promises"></p>

|차가 지켜야 할 약속|R156의 번호 (2021년판) [8]|
|:---:|:---:|
|진짜이고 바뀌지 않은 업데이트만 받기|7.2.1.1|
|설치 전에 목적, 바뀌는 점, 걸리는 시간 등을 알리기|7.2.2.2|
|끝낼 만큼 전력이 충분할 때만 설치하기|7.2.2.1.2|
|달리면서 하면 위험한 설치라면, 그동안 운전할 수 없게 하기|7.2.2.3|
|실패하면 이전 버전으로 되돌리거나 **안전한 상태**로 두기|7.2.2.1.1|
|성공했는지 실패했는지 알리기|7.2.2.4|

휴대폰은 업데이트하다 멈추면 짜증이 나고 끝이지만, 자동차는 **고속도로 위**에 있을 수도 있습니다. 그래서 "되돌리기"와 "안전한 상태"가 규칙에 들어있는 거예요. 🛟  

### 0x04 - 3. An ID Number for Software

재미있는 것이 하나 더 있습니다. 차에는 차대번호가 있죠? R156에는 소프트웨어를 위한 번호도 나옵니다. 이름은 `RXSWIN`. 승인받은 기능과 관련된 소프트웨어가 무엇인지 알려주는 **소프트웨어의 주민등록번호**예요. 이 번호를 쓰는 차라면, 적어도 1편에서 만난 `OBD-II` 같은 단자를 통해 읽을 수 있어야 합니다 [8]. 🪪  

왜 필요할까요? 차는 시험을 통과한 **그 모습**으로 승인을 받습니다. 그런데 업데이트로 내용이 바뀌면, 시험 볼 때의 차와 지금의 차가 다를 수 있잖아요. 번호가 있으면 "이 차에 지금 무엇이 들어있는지"를 확인할 수 있습니다.  

규칙도 업데이트됩니다! 2026년 6월 4일에는 R156의 **개정판(01 시리즈)** 이 효력을 시작했어요. 개정판으로 승인받은 차라면, 이미 등록된 뒤에 업데이트할 때 관련된 승인마다 RXSWIN이 있어야 합니다 [9]. 처음에는 쓸 수도 있고 안 쓸 수도 있던 번호가, 이제 업데이트의 **입장권**이 되어가는 셈입니다. 🎫  

(유럽에서 R156이 적용되는 날짜는 차의 종류와 상황에 따라 R155보다 복잡합니다. 나라별 이야기와 함께 9편에서 정리해보겠습니다!)  

## 0x05. What If the Key Is Stolen?

> 도장을 도둑맞으면 어떡하지? 🗝️

여기까지 읽으셨다면 이런 걱정이 들 수 있습니다. "회사의 서버가 통째로 뚫려서, 공격자가 **진짜 도장**을 찍어버리면?" 5편을 보고 나면 충분히 할 만한 걱정이죠!  

그래서 나온 것이 자동차를 위한 업데이트 보안 설계, `업테인(Uptane)`입니다. 생각은 간단해요. **한 곳만 믿지 말자!** 업테인은 업데이트를 책임지는 곳을 둘로 나눕니다 [10].  

- 🏬 **창고(이미지 저장소)**: 어떤 파일이 진짜인지 서명해둔다. 주로 사람이 관리하고 자주 바뀌지 않는다.
- 🧭 **안내소(디렉터 저장소)**: 이 차에 무엇을 설치할지 그때그때 알려준다. 주로 자동으로 움직인다.

<p align="center"><img src="https://lh3.googleusercontent.com/d/129bjIre0nQcVIEvhFrLt3i9ydhjRW4Ck" alt="uptane"></p>

꼼꼼하게 확인하는 컴퓨터는 두 곳의 말이 **서로 맞을 때만** 설치합니다. (힘이 약한 작은 컴퓨터는 더 간단히 확인하기도 해요 [10].) 은행 금고를 열쇠 두 개로 여는 것과 비슷해요. 안내소 한 곳이 뚫려도, 창고에 없는 가짜 파일은 설치할 수 없습니다. 🏦  

업테인이 막으려는 공격 중에는 이런 것도 있습니다. **진짜지만 낡은 업데이트**를 보내는 것! 서명은 진짜인데, 약점이 있던 옛날 버전으로 되돌려놓는 거죠. 이것을 `롤백 공격(Rollback Attack)`이라고 부릅니다. 업테인은 버전 번호를 확인해서, 더 옛날 것이면 거절하도록 합니다 [10]. ⏪  

(어? 아까는 실패하면 이전 버전으로 되돌리라면서요? 맞습니다! **회사가 정한 안전한 되돌리기**와 **공격자가 시키는 되돌리기**는 다릅니다. 이 둘을 구분하는 것이 진짜 실력이에요. 😎)  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
업데이트 알림이 뜨면 "나중에"를 누르고 싶죠? 그런데 업데이트에는 약점을 막는 내용이 들어있는 경우가 많습니다. 미루지 않되, **똑똑하게** 받아보세요! <br><br>
👉 설치 전에 **안내 문구**를 읽어보세요. 얼마나 걸리는지, 그동안 무엇을 못 쓰는지 나와 있어요. <br>
👉 급하게 나가야 할 때 말고, **안전한 곳에 세워두고 여유 있을 때** 설치하세요. <br>
👉 USB로 직접 업데이트한다면 파일은 **제조사 공식 홈페이지**에서만 받으세요. <br>
👉 업데이트한 뒤 차가 이상하면 참지 말고 **제조사에 바로 알리세요**. 나와 같은 차를 타는 사람들도 지킬 수 있습니다. <br><br>
휴대폰, 공유기, 로봇 청소기에도 똑같이 쓸 수 있는 습관이에요! 📱

</div>

## 0x06. Conclusion

이번 포스팅에서는 무선 업데이트의 두 얼굴과 UN R156을 만나보았습니다! 정리해보면 다음과 같습니다.  

- 무선 업데이트 덕분에 약점을 **며칠 만에** 고칠 수도 있다! 🚀
- 확인 번호로는 부족하다! **디지털 서명**이 있어야 누가 보냈는지 알 수 있다! 🪪
- 진짜 업데이트도 사고를 낸다! 그래서 **되돌리기**가 중요하다! ⏪
- UN R156은 회사에 **SUMS**를, 차에는 **안전하게 설치하는 약속**을 요구한다! 📜
- 한 곳만 믿지 말자! 업테인은 **두 곳의 말이 맞을 때만** 설치한다! 🏦

밤늦게까지 업데이트를 함께해주신 여러분, 정말 수고 많으셨습니다. 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

이제 우리는 두 개의 규칙을 알게 되었습니다. 그런데 둘 다 "무엇을 해야 하는지"를 주로 말할 뿐, **"어떻게 하는지"** 는 자세히 알려주지 않아요. 자동차를 만드는 수많은 엔지니어들은 월요일 아침에 출근해서 무엇부터 해야 할까요? 다음 포스팅에서는 그 답을 담은 안내서, 국제 표준 **ISO/SAE 21434**를 만나보겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x07. References

<div class="references">

[1] S. Nie, L. Liu, and Y. Du, "Free-Fall: Hacking Tesla from Wireless to CAN Bus," *Black Hat USA*, 2017. [Online]. Available: https://www.blackhat.com/docs/us-17/thursday/us-17-Nie-Free-Fall-Hacking-Tesla-From-Wireless-To-CAN-Bus-wp.pdf<br>
[2] F. Lambert, "Tesla releases more details on the Chinese hack and the subsequent fix," *Electrek*, Sep. 27, 2016. [Online]. Available: https://electrek.co/2016/09/27/tesla-releases-more-details-on-the-chinese-hack-and-the-subsequent-fix/<br>
[3] Keen Security Lab, "New Car Hacking Research: 2017, Remote Attack Tesla Motors Again," *Tencent*, Jul. 27, 2017. [Online]. Available: https://keenlab.tencent.com/en/2017/07/27/New-Car-Hacking-Research-2017-Remote-Attack-Tesla-Motors-Again/<br>
[4] R. Stumpf, "Rivian's 'Fat Finger' OTA Software Update Soft-Bricks R1T and R1S," *InsideEVs*, Nov. 15, 2023. [Online]. Available: https://insideevs.com/news/696177/rivian-ota-update-softbricks-evs/<br>
[5] B. Halvorson, "Rivian bricks infotainment system, has already rolled out OTA remedy," *Green Car Reports*, Nov. 16, 2023. [Online]. Available: https://www.greencarreports.com/news/1141473_rivian-bricks-infotainment-system-has-already-rolled-out-ota-remedy<br>
[6] FCA US LLC, "Part 573 Safety Recall Report 25V-710," *NHTSA*, Oct. 17, 2025. [Online]. Available: https://static.nhtsa.gov/odi/rcl/2025/RCLRPT-25V710-7238.pdf<br>
[7] B. Hurd, "Jeep Issues Emergency Recall for OTA-Bricked Wrangler 4xes," *The Drive*, Oct. 24, 2025. [Online]. Available: https://www.thedrive.com/news/jeep-issues-emergency-recall-for-ota-bricked-wrangler-4xes<br>
[8] "UN Regulation No 156 – Uniform provisions concerning the approval of vehicles with regards to software update and software updates management system [2021/388]," *Official Journal of the European Union*, L 82, pp. 60–74, Mar. 9, 2021. [Online]. Available: https://eur-lex.europa.eu/eli/reg/2021/388/oj<br>
[9] V. Eliasson, "UN R156 01 series: an RXSWIN for every approval you update," *Diadrom*, Oct. 12, 2026. [Online]. Available: https://diadrom.com/insights/un-r156-01-series-rxswin/<br>
[10] Uptane Alliance, "Uptane Standard," ver. 2.1.0. [Online]. Available: https://uptane.org/docs/2.1.0/standard/uptane-standard

</div>
