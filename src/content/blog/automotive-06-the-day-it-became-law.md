---
title: "[Automotive] 06. The Day It Became Law"
description: "자동차 회사가 알아서 잘하기만을 바라면 될까요? 2020년 6월, 유엔의 자동차 회의장에서 사이버보안 규칙이 태어났습니다. UN R155가 어떻게 태어났고, 회사와 차가 치러야 하는 두 가지 시험이 무엇인지 쉽게 풀어봅니다."
date: 2026-12-27
category: Security
subcategory: Automotive
tags: [Automotive, Security, Regulation, UN R155, CSMS]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
연구실, 고속도로, 주차장, 그리고 인터넷까지. [5편](/blog/automotive-05-the-door-on-the-internet/)까지 우리는 자동차가 뚫리는 모습을 계속 지켜봤습니다. 이제 이야기의 방향이 바뀝니다. 지금부터는 **막으려는 사람들**의 이야기예요! 🛡️ <br>
본 포스팅에서는 자동차 사이버보안이 **법이 된 순간**을 따라가 보도록 하겠습니다! ⚖️

</div>

<p align="center"><img src="https://lh3.googleusercontent.com/d/1AGn5D_OKUWy_luNmce2JpZbQYWgJnew4" alt="series_map"></p>

## 0x01. "A Take-Home Exam for Failing Students"

> 알아서 잘해주세요... 로 될까? 🤔

3편에서 지프 기사가 나온 날, 미국 상원에 자동차 보안 법안이 올라왔던 것을 기억하시나요? 그런데 그 뒤로 일이 시원하게 풀리지는 않았습니다. 두 의원은 2017년에 법안을 **다시 발의**해야 했습니다 [1].  

그사이 2016년, 미국 교통부는 자동차 회사들을 위한 사이버보안 **지침**을 내놓습니다. 지침은 지키면 좋지만, 꼭 지켜야 하는 것은 아니에요. 법안을 냈던 두 의원은 이렇게 꼬집었습니다 [2].  

> "낙제생들에게 양심에 맡기는 **집에서 보는 시험**을 내주는 것과 같다."

2편에서 어떤 약점은 고치는 데 길게는 5년이 걸렸고, 3편에서는 발견부터 리콜까지 18개월이 걸렸습니다. **꼭 해야 하는 일**이 아니면 뒤로 밀리기 쉽습니다. 방학 숙제를 떠올려보면 금방 이해가 되죠? 😅 두 의원의 말도 결국 같은 뜻이었습니다. "권장"이 아니라 "의무"가 필요하다! 📢  

## 0x02. A Meeting Room in Geneva

> 자동차 규칙을 유엔에서 정한다고? 🌍

### 0x02 - 1. One Exam, Many Countries

뜻밖에도 답은 스위스 제네바에서 나왔습니다. 유엔에는 자동차 안전 규칙을 함께 정하는 회의가 있어요. 이름은 `WP.29`, 우리말로 풀면 "자동차 규정 조화를 위한 세계 포럼"입니다. 브레이크나 전조등 같은 부품의 규칙도 여기서 만들어집니다.  

왜 유엔까지 가야 했을까요? 자동차는 **국경을 넘어 팔리는 물건**이기 때문입니다. 나라마다 시험이 다르면 같은 차로 시험을 몇 번이고 다시 봐야 하잖아요. 그래서 1958년에 맺은 협정에서 이렇게 약속했습니다 [3].  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1V6F6RI6WhBxe8p9MgUDIEZWzy3f8Hg9A" alt="mutual_recognition"></p>

**같은 규정을 쓰는 나라끼리는, 한 나라에서 받은 승인을 서로 인정해주자!** 🤝  

다만 모든 나라가 이 약속에 참여하는 것은 아닙니다. 대표적으로 미국은 1958년 협정의 참여국 명단에 없어요 [3]. 나라마다 다른 이야기는 9편에서 자세히 만나보겠습니다!  

### 0x02 - 2. The Timeline

사이버보안을 다루는 전담팀은 2016년 말에 꾸려졌습니다 [4]. 그리고 4년 뒤, 규정이 태어납니다.  

|언제|무슨 일이|
|:---:|:---:|
|2016년 말|유엔에 사이버보안 전담팀이 생김 [4]|
|**2020년 6월 24일**|`UN R155` 채택 [5]|
|2021년 1월 22일|규정의 효력이 시작됨 [6]|
|2022년 7월|유럽 연합(EU), **새로 승인받는 차종**에 의무 [7]|
|2024년 7월|유럽 연합(EU), **새로 등록하는 모든 새 차**에 의무 [7], [8]|

여기서 헷갈리기 쉬운 점 하나! 2024년 7월부터 **도로 위의 모든 차**에 적용된 것은 아닙니다. 법에 적힌 것은 기준에 맞지 않는 차의 **등록과 판매를 막는 날짜**예요 [8]. 그 전에 이미 등록해서 타고 다니던 차까지 새로 승인을 받아야 하는 것은 아닙니다. 🚗  

이 규정은 연결된 자동차의 사이버보안에 대한 **첫 번째 구속력 있는 국제 규칙**으로 소개되었습니다 [5]. 같은 날 채택된 형제 규정 `UN R156`은 소프트웨어 업데이트를 다루는데, 다음 편의 주인공입니다! 🎬  

(R155는 처음에 주로 승용차, 승합차, 트럭, 버스를 대상으로 출발했고 [7], 지금은 **오토바이**까지 넓어졌습니다 [9]. 유엔의 조약 기록에는 59곳이 참여하고 있다고 나와 있어요 [6]. 2026년 12월 기준입니다.)  

## 0x03. Two Exams

> 회사도 시험 보고, 차도 시험 보고 📝

R155의 핵심은 시험이 **두 개**라는 점입니다. 식당에 비유해볼게요. 맛있는 요리 한 접시만 보고 합격을 주는 것이 아니라, **주방이 늘 깨끗하게 관리되는지**부터 확인하는 방식입니다. 🍳  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1ag5CtC33IMa9n7UiSn5UzuSNm6cAXCeI" alt="two_exams"></p>

### 0x03 - 1. Exam One: The Company

첫 번째 시험은 차가 아니라 **회사**가 봅니다. 회사가 사이버보안을 꾸준히 관리할 줄 아는지 보는 거예요. 이 관리 체계를 `CSMS(Cyber Security Management System, 사이버보안 관리 체계)`라고 부릅니다. 이름은 어렵지만 하는 일은 네 가지로 줄일 수 있습니다 [10].  

1. 🔎 **찾기**: 어떤 위험이 있는지 미리 찾아본다.
2. 🧱 **막기**: 위험의 크기를 따져서 막고, 정말 막히는지 시험한다.
3. 👀 **지켜보기**: 새로운 공격과 약점이 나오는지 계속 살핀다.
4. 🚒 **대응하기**: 문제가 생기면 적당한 시간 안에 해결한다.

여기서 정말 중요한 점! 이 일을 **개발할 때, 생산할 때, 그리고 판매한 뒤까지** 해야 합니다 [10]. 예전에는 차를 팔면 끝이라고 생각하기 쉬웠습니다. 이제는 이미 도로를 달리는 차도 계속 지켜봐야 해요. 그리고 부품을 만드는 **협력사**에서 생기는 위험까지 어떻게 관리하는지 보여줘야 합니다 [10].  

합격하면 인증서를 받는데, **길어야 3년**짜리입니다. 게다가 적어도 1년에 한 번은 "지난 1년 동안 이런 공격이 있었고, 이렇게 막고 있습니다" 하고 보고해야 합니다. 제대로 하지 않으면 인증서를 잃을 수도 있고요 [10]. 😮  

### 0x03 - 2. Exam Two: The Car

회사가 합격했다고 모든 차가 합격은 아닙니다. 차종마다 두 번째 시험을 봐야 해요. 이것을 `형식승인(Type Approval)`이라고 부릅니다. 여기서는 이런 것들을 확인합니다 [10].  

- 이 차종의 위험을 **빠짐없이** 찾아봤는가?
- 찾은 위험을 막을 방법을 차에 넣었는가?
- 그 방법이 잘 듣는지 **충분히 시험**했는가?
- 공격을 알아채고, 나중에 조사할 수 있는 기능이 있는가?

준비가 부족하면 승인 기관은 **승인을 거절해야 합니다** [10]. 규정이 의무인 곳에서 승인을 받지 못하면? 그 차는 팔 수 없습니다. "하면 좋은 일"이 **"안 하면 장사를 못 하는 일"** 로 바뀐 순간입니다. ⚖️  

## 0x04. A Rulebook That Reads Like Our Story

> 어? 이거 다 본 건데? 👀

R155에는 부속서 5라는 긴 목록이 붙어 있습니다. 자동차 회사가 위험을 찾을 때 **빠뜨리면 안 되는 위협과 약점**을 모아둔 것이에요. 그런데 이 시리즈를 따라오신 분이라면, 목록을 읽다가 깜짝 놀라실 겁니다.  

<p align="center"><img src="https://lh3.googleusercontent.com/d/15iIlSrmXZj8z5pOGmlSMARNnPyNXBi63" alt="annex_5"></p>

|우리가 만난 이야기|부속서 5에서 가장 가까운 번호 [10]|
|:---:|:---:|
|1편: OBD-II에 꽂은 작은 장치|18.3|
|2편: 이름표 없는 가짜 메시지|4.1|
|2편: 노래 CD에 숨긴 공격|18.2 (악성 코드에 감염된 저장 매체)|
|3편: 열려 있던 6667번 문|29.1 (필요 없이 열어둔 인터넷 포트)|
|4편: 스마트키 신호 조작|16.1|
|5편: 뚫린 회사 서버|1.2|

지금까지 우리가 하나씩 만난 이야기들이 규칙의 목록 안에 나란히 앉아 있습니다. (번호는 제가 가장 가까운 항목과 짝지어 본 것이에요.) 특히 29.1번을 읽으면 3편의 지프가 떠오르지 않나요? 🚙  

(솔직하게 덧붙이면, 이번에 확인한 유엔 자료에는 "지프 사건 때문에 이 규정을 만들었다"는 말은 없었습니다. 그리고 5편의 사건들은 2016년 닛산 이야기를 빼면 대부분 규정이 나온 **뒤에** 공개된 것이고요. 다만 이런 약점들이 이미 널리 알려져 있었다는 것은 이 목록만 봐도 알 수 있습니다.)  

부속서 5에는 막는 방법도 함께 적혀 있습니다. 예를 들어 가짜 메시지에는 "차는 받은 메시지가 **진짜인지, 바뀌지 않았는지** 확인해야 한다"고 되어 있어요 [10]. 2편에서 CAN에 없다고 했던 바로 그 기능입니다!  

## 0x05. When the Law Meets the Market

> 법 때문에 단종된 차가 있다고? 🏁

2024년 7월이 다가오자, 유럽에서는 뜻밖의 소식이 이어졌습니다. 포르쉐가 엔진으로 달리는 `마칸(Macan)`과 `718 박스터/카이맨`을 유럽에서 예정보다 일찍 단종하기로 한 것입니다. 새 규정에 맞추려면 **전기 장치의 구조를 다시 개발**해야 하는데, 비용과 시간이 너무 많이 든다는 이유였습니다. 적은 수만 만드는 일부 고성능 모델은 예외였고, 유럽 밖에서는 한동안 더 판매하기로 했어요 [11]. 폭스바겐의 소형차 `업(Up)`과 승합차 `트랜스포터 T6.1`도 비슷한 길을 걸었습니다. 새 규정에 맞추려면 전자 장치의 구조를 완전히 새로 짜야 하고, 차종마다 큰돈이 든다는 이유였습니다 [12].  

집으로 치면, 벽지를 바꾸는 정도가 아니라 **배관부터 다시** 깔아야 했던 셈입니다. 보안은 다 만든 다음에 덧붙이기 어렵고, 처음부터 설계에 넣어야 한다는 말을 이보다 잘 보여주는 사례가 또 있을까요? 🏗️  

그런데 R155를 읽다 보면 이런 의문이 생깁니다. "위험을 빠짐없이 찾아라, 알맞게 막아라." 좋은 말인데, **구체적으로 어떻게?** R155는 "무엇을" 해야 하는지는 말하지만, "어떻게" 하는지는 자세히 알려주지 않습니다. 그 빈칸을 채워주는 것이 8편에서 만날 국제 표준 `ISO/SAE 21434`입니다. 🧩  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
R155가 자동차 회사에 가르쳐준 가장 큰 교훈은 이것입니다. **보안은 한 번 끝내는 숙제가 아니라, 계속하는 습관이다!** <br><br>
우리도 물건을 고를 때 이 눈으로 볼 수 있어요. 휴대폰이든, 공유기든, 자동차든 사기 전에 이 세 가지를 물어보세요! <br><br>
👉 **언제까지** 보안 업데이트를 해주나요? <br>
👉 약점이 발견되면 **어디에 알리고, 어디서 소식을 볼 수 있나요?** <br>
👉 지금까지 문제가 생겼을 때 **얼마나 빨리** 고쳤나요? <br><br>
가격표에는 적혀 있지 않지만, 오래 쓸 물건일수록 중요한 질문들입니다. 🏷️

</div>

## 0x06. Conclusion

이번 포스팅에서는 자동차 사이버보안이 법이 된 순간을 만나보았습니다! 정리해보면 다음과 같습니다.  

- 권장만으로는 부족했다! 2020년 6월, 유엔에서 **UN R155**가 채택됐다! ⚖️
- 같은 규정을 쓰는 나라끼리는 **서로의 승인을 인정**한다! 🤝
- 시험은 두 개! 회사는 **CSMS 인증**, 차종은 **형식승인**! 📝
- 보안은 차를 판 **뒤에도** 계속된다! 인증서는 길어야 3년, 보고는 적어도 1년에 한 번! 👀

딱딱한 규정 이야기를 끝까지 함께해주신 여러분, 정말 수고 많으셨습니다. 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

3편의 지프 주인들은 약점을 고치려고 USB를 꽂거나 정비소에 가야 했습니다. 요즘 차는 자고 일어나면 업데이트가 되어 있기도 하죠. 편리하지만, 그 업데이트가 **가짜**라면 어떻게 될까요? 다음 포스팅에서는 R155의 형제, **UN R156과 무선 업데이트** 이야기를 만나보겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x07. References

<div class="references">

[1] K. Hall-Geisler, "Senators reintroduce a bill to improve cybersecurity in cars," *TechCrunch*, Mar. 23, 2017. [Online]. Available: https://techcrunch.com/2017/03/23/senators-reintroduce-a-bill-to-improve-cybersecurity-in-cars/<br>
[2] Office of Senator E. J. Markey, "Markey, Blumenthal on New Transportation Dept. Auto Cybersecurity Guidance: It's A Take-Home Exam for Failing Students," Oct. 24, 2016. [Online]. Available: https://www.markey.senate.gov/news/press-releases/markey-blumenthal-on-new-transportation-dept-auto-cybersecurity-guidance_its-a-take-home-exam-for-failing-students<br>
[3] UNECE, *World Forum for Harmonization of Vehicle Regulations (WP.29): How It Works, How to Join It*, 4th ed., 2019. [Online]. Available: https://digitallibrary.un.org/record/3824138/files/WP29-BlueBook-4thEdition2019-Web.pdf<br>
[4] T. Niikuni and H. Himeno, "Summary of Discussions on Vehicle Cybersecurity and Software Updates," *New Breeze*, ITU Association of Japan, Summer 2019. [Online]. Available: https://www.ituaj.jp/wp-content/uploads/2019/07/nb31-3_web-5_Special-ConnectedCars-WP.29.pdf<br>
[5] "UN Takes the Driver's Seat for International Regulations on Connected and Autonomous Vehicles' Cybersecurity and Software Updates," *Inside Global Tech*, Jul. 30, 2020. [Online]. Available: https://www.insideglobaltech.com/2020/07/30/iot-update-un-takes-the-drivers-seat-for-international-regulations-on-connected-and-autonomous-vehicles-cybersecurity-and-software-updates/<br>
[6] "UN Regulation No. 155," *United Nations Treaty Collection*, ch. XI-B-16-155. [Online]. Available: https://treaties.un.org/doc/Publication/MTDSG/Volume%20I/Chapter%20XI/XI-B-16-155.en.pdf<br>
[7] "UN Regulations on Cybersecurity Pave Way for Connected Vehicles," *Forensic*, Jul. 20, 2020. [Online]. Available: https://www.forensicmag.com/566412-UN-Regulations-on-Cybersecurity-Pave-Way-for-Connected-Vehicles<br>
[8] European Union, "Regulation (EU) 2019/2144, Annex II," 2019. [Online]. Available: https://legislation.gov.uk/eur/2019/2144/annexes/data.pdf<br>
[9] F. E. Guichard, "Latest regulatory updates in CAV security," presented at an ITU workshop, Sep. 2026. [Online]. Available: https://www.itu.int/en/ITU-T/Workshops-and-Seminars/2026/0907/Documents/session1-1%20Fran%c3%a7ois%20E.%20Guichard.pdf<br>
[10] "UN Regulation No 155 – Uniform provisions concerning the approval of vehicles with regards to cyber security and cyber security management system [2025/5]," *Official Journal of the European Union*, Jan. 10, 2025. [Online]. Available: https://eur-lex.europa.eu/eli/reg/2025/5/oj/eng/pdf<br>
[11] "Cybersecurity laws kill some petrol Porsche models in EU," *Business Day*, Mar. 26, 2024. [Online]. Available: https://www.businessday.co.za/bd/life/motoring/2024-03-26-cybersecurity-laws-kill-some-petrol-porsche-models-in-eu/<br>
[12] dpa, "New EU rules make popular cars disappear," *All About Industries*, Apr. 5, 2024. [Online]. Available: https://www.all-about-industries.com/german-vehicle-manufacturers-have-to-withdraw-models-from-the-market-a-2cfefe6be380d115437b6f05eb1f2fc7

</div>
