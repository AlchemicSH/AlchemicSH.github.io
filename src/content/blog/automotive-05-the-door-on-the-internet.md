---
title: "[Automotive] 05. The Door on the Internet"
description: "차 옆에 갈 필요도, 전선을 만질 필요도 없습니다. 번호판 하나로 남의 차 문을 열 수 있었던 약점은 자동차가 아니라 자동차 회사의 웹사이트에 있었습니다. 서버와 앱으로 옮겨간 자동차 해킹 이야기를 따라가 봅니다."
date: 2026-12-27
category: Security
subcategory: Automotive
tags: [Automotive, Security, API, Privacy]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
지난 [4편](/blog/automotive-04-gone-without-a-key/)의 도둑들은 적어도 차 옆까지는 와야 했습니다. 이번에는 그럴 필요조차 없습니다. 소파에 앉아 **웹 브라우저**만 켜면 되니까요. 🛋️ <br>
본 포스팅에서는 자동차 밖으로 옮겨간 해킹, **서버와 앱**의 이야기를 만나보도록 하겠습니다! 🌐

</div>

<p align="center"><img src="https://lh3.googleusercontent.com/d/1TFDnF04gwYOhabA2JrgYEtOyz-IGkqI1" alt="series_map"></p>

## 0x01. Thirty Seconds and a License Plate

> 번호판은 누구나 볼 수 있는데...? 😨

2024년 6월, 보안 연구원 샘 커리(Sam Curry)와 동료들은 기아의 웹사이트에서 약점을 찾아냅니다. 할 수 있는 일은 이랬습니다 [1].  

- 필요한 것은 **번호판 번호 하나**
- 걸리는 시간은 **약 30초**
- 결과는 차의 위치 확인, 문 열기와 잠그기, 원격 시동, 경적과 라이트 켜기 (차종마다 다름)

2014년식부터 2025년식까지 연식별로 표를 만들어 정리해야 할 만큼 대상이 많았습니다. 게다가 주인의 이름, 전화번호, 이메일, 집 주소까지 볼 수 있었고요 [1]. 😱  

먼저 안심부터 하고 갈까요? 이 약점은 **이미 고쳐졌습니다.** 연구원들은 만든 도구를 공개하지 않았고, 제조사는 이 약점이 실제로 악용된 적은 없다고 확인했습니다 [1].  

그런데 이상하지 않나요? 이 연구원들은 차에 손도 대지 않았습니다. CAN도, 스마트키도, 헤드라이트도 나오지 않아요. **뚫린 것은 자동차가 아니었습니다.**  

## 0x02. The Car Trusts the Server

> 내 휴대폰은 어떻게 차 문을 열까? 📱

### 0x02 - 1. How the App Works

휴대폰 앱으로 차 문을 여는 과정을 따라가 보면 이렇습니다.  

1. 📱 앱: "내 차 문 열어줘!"
2. 🏢 자동차 회사의 서버: "음, 주인이 맞네. 전달할게!"
3. 🚗 차: "서버가 시키는 일이네? 열어야지!" (문 열림)

휴대폰이 차에 직접 말하는 것이 아니라, 중간에 있는 **서버**가 대신 말해주는 구조입니다. 이렇게 앱이 서버에 부탁하는 창구를 `API`라고 부릅니다. 은행 창구처럼, 정해진 양식대로 요청하면 일을 처리해주는 곳이에요. 🏦  

차는 서버의 말을 믿습니다. 그래야 앱이 동작하니까요. 하지만 뒤집어 보면, **서버만 속이면 차는 저절로 따라옵니다.** 1편에서 멀리서 보낸 신호가 자동차를 움직일 수 있게 되었다고 했죠? 그 신호가 출발하는 곳에도 문이 있었던 겁니다. 🚪  

### 0x02 - 2. The Early Sign

경고는 일찍부터 있었습니다. 2016년, 보안 전문가 트로이 헌트(Troy Hunt)는 닛산의 전기차 리프(Leaf) 앱에서 놀라운 사실을 알립니다. 서버가 **아무것도 확인하지 않았던** 것입니다. 차마다 붙어 있는 고유 번호인 `차대번호(VIN)`만 알면, 누구든 남의 차 에어컨을 켜고 주행 기록을 볼 수 있었습니다 [2].  

문제는 차대번호가 비밀이 아니라는 점이에요. 차 앞 유리에 적혀 있는 경우도 많거든요. 다행히 이 차에는 원격으로 문을 열거나 시동을 거는 기능이 없었습니다 [2]. 닛산은 글이 공개되고 하루쯤 뒤 앱을 중단했습니다. 처음 알린 지 한 달이 넘은 때였죠 [3].  

## 0x03. Three Servers, Three Mistakes

> 같은 실수, 다른 얼굴 🎭

### 0x03 - 1. Kia: "I'm a Dealer"

다시 기아로 돌아와 볼까요?  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1ysKCmiazkhUzr4-zthv2OaziKaMf5YD0" alt="kia_flow"></p>

자동차 회사에는 고객용 사이트 말고도 **딜러(판매점) 전용 사이트**가 있습니다. 새 차를 판 딜러가 고객의 차를 등록해주는 곳이죠. 그런데 이 사이트에는 딜러가 아닌 사람도 **딜러 계정을 만들 수 있었습니다** [4]. 연구원들이 직접 해냈거든요.  

딜러 자격을 얻은 다음에는 일이 쉬웠습니다. 번호판으로 차를 찾고, 주인의 정보를 확인하고, 자기 자신을 그 차의 사용자로 등록합니다. 그러면 서버가 보기에 해커는 정당한 사용자예요. 문을 열라고 하면 열어줍니다 [5].  

제일 오싹한 부분은 따로 있습니다. 이 모든 일이 벌어지는 동안 차 주인에게는 **알림이 하나도 가지 않았습니다** [5]. 🔕  

### 0x03 - 2. Subaru: A Year of Your Life

같은 해 11월, 샘 커리는 동료 슈밤 샤(Shubham Shah)와 함께 이번에는 스바루의 **직원용 사이트**를 들여다봅니다. 약점은 두 개였습니다 [6].  

- 직원의 비밀번호를 바꿀 때, **본인이 맞는지 확인하지 않았습니다.**
- 로그인할 때 한 번 더 확인하는 `2단계 인증`이 있긴 했는데, **화면만 가리고** 있었습니다. 가림막을 치우니 그냥 지나갈 수 있었어요. 🙈

이렇게 들어간 직원용 화면에서는 미국, 캐나다, 일본의 모든 차와 고객 계정에 접근할 수 있었습니다. 원격 시동과 문 열기도 가능했고요. 그런데 샘 커리를 정말 놀라게 한 것은 따로 있었습니다. 자신이 어머니께 사드린 차를 조회하자, **지난 1년 동안의 위치 기록**이 쏟아져 나온 것입니다. 시동을 걸거나 원격 기능을 쓸 때마다 위치가 남아 있었어요 [6].  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1YsO4QvyO8PMwOamsmqFmOF1QAAr9s1FK" alt="location_trail"></p>

약 1,600개의 점, 오차는 5미터 이내 [6]. 점 하나는 그냥 위치지만, 1년 치가 모이면 어디에 살고, 어느 병원에 다니고, 누구를 만나는지가 보입니다. **일기장**이나 다름없죠. 📔  

스바루의 대응은 빨랐습니다. 미국 중부 시간으로 밤 11시 54분에 신고가 들어갔는데, 다음 날 오후 4시에는 수정이 끝나 있었습니다. 악용된 흔적은 없었다고 합니다 [6].  

### 0x03 - 3. Two Unnamed Brands: admin / admin

가장 최근 이야기는 바로 지난달, 2026년 11월에 공개되었습니다. 같은 두 사람이 이번에는 자동차 회사 **두 곳**의 로그인 서버를 뚫었습니다. 회사의 요청으로 이름은 공개되지 않았어요 [7].  

두 회사는 모두 `ForgeRock`이라는 로그인 관리 제품을 쓰고 있었습니다. 그 안에 숨어 있던 관리자 화면의 아이디와 비밀번호가 무엇이었을까요? **admin / admin**, 제품이 처음 나올 때의 값 그대로였습니다 [7]. 🤦  

바깥에서 관리자 화면으로 오는 길은 막아두었습니다. 하지만 막는 장치와 서버가 같은 주소를 **서로 다르게 읽는** 틈이 있었고, 연구원들은 그 틈으로 들어갔습니다. 막아뒀으니 괜찮다고 생각한 문 뒤에, 비밀번호가 그대로 남아 있었던 거예요 [7].  

그 결과는 앞의 두 사건과 같습니다. 주인의 앱과 똑같이 위치를 보고, 문을 열고, 시동을 걸 수 있었습니다. 두 회사는 신고를 받고 **약 2시간 만에** 고쳤습니다 [7].  

## 0x04. Two Questions a Server Must Ask

> 누구세요? 그리고, 그래도 되는 분인가요? 🤔

사건은 달라 보여도 뿌리는 비슷합니다. 서버는 부탁을 받을 때마다 **두 가지 질문**을 해야 해요.  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1i9bzsmuM84H8HWumxv6_QgMo170sc1lC" alt="two_questions"></p>

- **"당신은 누구죠?"** 👉 `인증(Authentication)`. 로그인이 바로 이것입니다.
- **"이 일을 해도 되는 분인가요?"** 👉 `인가(Authorization)`. 로그인한 사람이라도, 이 차의 주인이 맞는지 다시 확인하는 것입니다.

호텔에 비유하면 쉽습니다. 투숙객이라고 확인된 사람도 **자기 방 문만** 열 수 있어야 하잖아요? 투숙객이기만 하면 모든 방이 열리는 호텔에는 아무도 묵고 싶지 않을 거예요. 🏨  

|사건|빠뜨린 확인|
|:---:|:---:|
|닛산 (2016)|누구인지 묻지 않음|
|기아 (2024)|진짜 딜러인지 확인하지 않음|
|스바루 (2024)|비밀번호를 바꾸는 사람이 본인인지 확인하지 않음|
|이름이 공개되지 않은 두 회사 (2026)|관리자 비밀번호가 처음 값 그대로|

마지막 사건처럼 꽤 정교한 기술이 함께 쓰인 경우도 있지만, 결정적인 순간에는 늘 **기본적인 확인 하나**가 빠져 있었습니다. 웹사이트를 만드는 사람들이 오래전부터 알던 실수들이죠. 자동차가 인터넷에 연결되면서, **인터넷의 오래된 문제들까지 함께 이어받은** 셈입니다.  

## 0x05. One Server, Millions of Cars

> 양날의 검 ⚔️

### 0x05 - 1. The Bad News

4편의 도둑은 한 번에 차 한 대를 노렸습니다. 서버는 다릅니다. 약점 하나가 그 서버에 연결된 **모든 차**의 문제가 됩니다.  

꼭 해커가 들어와야만 문제가 되는 것도 아닙니다. 2024년 말에는 폭스바겐 그룹의 전기차 **약 80만 대**의 이동 데이터가 클라우드에서 노출되어 있었다는 사실이 알려졌습니다. 그중 약 46만 대는 생활이 드러날 만큼 자세한 위치 기록이었고요. 원인은 **설정 실수**였습니다 [8].  

자동차 보안 회사 업스트림(Upstream)이 2025년에 공개된 자동차와 모빌리티 분야의 보안 사건 494건을 분석한 결과도 비슷한 이야기를 합니다. **92%가 원격**으로 이루어졌고, **67%에서 통신 서비스와 클라우드**가 공격 경로로 쓰였습니다 [9].  

### 0x05 - 2. The Good News

반대로 좋은 점도 있습니다. 서버의 약점은 **한 곳만 고치면** 모든 차가 한꺼번에 안전해져요. 지금까지 이 시리즈에서 만난 사건들을 나란히 놓아보겠습니다.  

|사건|고치는 데 걸린 시간|
|:---:|:---:|
|2010년 쉐보레 임팔라 (2편)|길게는 **5년**|
|2015년 지프 (3편)|발견부터 리콜까지 **18개월**|
|2024년 기아|신고부터 수정 확인까지 **약 두 달** [5]|
|2024년 스바루|**약 16시간** [6]|
|2026년 이름 없는 두 회사|**약 2시간** [7]|

약점의 종류가 서로 달라서 공정한 시합은 아닙니다. 그래도 한 가지는 분명해요. 이제 자동차 회사에는 신고를 받고, 확인하고, 재빨리 고치는 **사람과 절차**가 있어야 한다는 것입니다. 5년이 걸렸던 시절에는 그것이 없었습니다. 🏃  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
차 앱을 쓰고 있다면, 지금 바로 확인해볼 수 있는 것들입니다! <br><br>
👉 **등록된 사용자 목록 보기.** 모르는 사람이 내 차에 등록되어 있지는 않나요? <br>
👉 **중고차를 샀다면** 이전 주인의 계정이 지워졌는지 확인하고, **팔 때는** 내 계정과 집 주소, 휴대폰 연결을 꼭 지워주세요! <br>
👉 **차 앱의 비밀번호는 다른 곳과 다르게.** 이제 그 비밀번호는 차 열쇠나 마찬가지입니다. 🔑 <br><br>
만드는 분들께는 이 한마디를 드리고 싶어요. **화면에서 숨기는 것은 막는 것이 아닙니다.** 확인은 언제나 서버에서, 요청이 올 때마다! 🙈

</div>

## 0x06. Conclusion

이번 포스팅에서는 자동차 밖으로 옮겨간 해킹을 만나보았습니다! 정리해보면 다음과 같습니다.  

- 차는 **서버의 말을 믿는다**! 서버를 속이면 차에 손대지 않고도 문을 열 수 있다! 🌐
- 로그인(인증)만으로는 부족하다! **"해도 되는 사람인지"(인가)** 까지 물어야 한다! 🏨
- 새어나가는 것은 차만이 아니다! 1년 치 위치 기록은 **일기장**이다! 📔
- 서버의 약점은 한 번에 많은 차를 위험하게 하지만, **한 번에 고칠 수도 있다**! ⚔️

이것으로 2부가 끝났습니다! 소파에 앉아 함께 달려주신 여러분, 정말 수고 많으셨습니다. 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

연구실의 경고에서 시작해 고속도로, 주차장, 그리고 인터넷까지. 위협은 계속 퍼져나갔습니다. 이제 이런 질문이 남습니다. **"자동차 회사가 알아서 잘하기만을 바라면 될까?"** 세계 여러 나라의 대답은 "아니요"였습니다. 다음 포스팅에서는 드디어 3부, 자동차 사이버보안이 **법이 된 순간**을 만나보겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x07. References

<div class="references">

[1] S. Curry, "Hacking Kia: Remotely Controlling Cars With Just a License Plate," *samcurry.net*, Sep. 20, 2024. [Online]. Available: https://samcurry.net/hacking-kia<br>
[2] T. Hunt, "Controlling vehicle features of Nissan LEAFs across the globe via vulnerable APIs," *troyhunt.com*, Feb. 24, 2016. [Online]. Available: https://www.troyhunt.com/controlling-vehicle-features-of-nissan/<br>
[3] "Nissan Disables App That Let You (And Everyone Else) Remotely Access Leafs," *IEEE Spectrum*, Feb. 29, 2016. [Online]. Available: https://spectrum.ieee.org/nissan-disables-app-that-let-you-and-everyone-else-remotely-access-leafs<br>
[4] "Kia dealer portal flaw could let attackers hack millions of cars," *BleepingComputer*, Sep. 26, 2024. [Online]. Available: https://www.bleepingcomputer.com/news/security/kia-dealer-portal-flaw-could-let-attackers-hack-millions-of-cars/<br>
[5] "Hackers Could Have Remotely Controlled Kia Cars Using Only License Plates," *The Hacker News*, Sep. 26, 2024. [Online]. Available: https://thehackernews.com/2024/09/hackers-could-have-remotely-controlled.html<br>
[6] S. Curry, "Hacking Subaru: Tracking and Controlling Cars via the STARLINK Admin Panel," *samcurry.net*, Jan. 23, 2025. [Online]. Available: https://samcurry.net/hacking-subaru<br>
[7] "Hacking Two Automakers: ForgeRock Path Confusion, RCE, and Remote Vehicle Access," *samcurry.net*, Nov. 7, 2026. [Online]. Available: https://samcurry.net/forgerock<br>
[8] "Stored in the cloud: Terabytes of movement data from VW electric cars found," *heise online*, Dec. 2024. [Online]. Available: https://heise.de/-10220700<br>
[9] Upstream Security, "Ransomware Attacks on Automotive and Smart Mobility More Than Doubled in 2025, According to New Research by Upstream Security," *PR Newswire*, Feb. 18, 2026. [Online]. Available: https://www.prnewswire.com/il/news-releases/ransomware-attacks-on-automotive-and-smart-mobility-more-than-doubled-in-2025-according-to-new-research-by-upstream-security-302691468.html

</div>
