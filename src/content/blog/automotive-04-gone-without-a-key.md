---
title: "[Automotive] 04. Gone Without a Key"
description: "열쇠는 집에 있는데 차가 사라졌습니다. 스마트키의 신호를 길게 늘리는 릴레이 공격, 헤드라이트 뒤 전선으로 거짓말을 흘려 넣는 CAN 인젝션. 도둑들은 어떻게 최신 차를 훔쳤고, 자동차는 어떻게 막아내고 있는지 추적해봅니다."
date: 2026-12-27
category: Security
subcategory: Automotive
tags: [Automotive, Security, CAN, Keyless]
---

<div class="notice">

안녕하세요! 🙋‍♂️ C0D3_S 입니다! <br>
지난 [3편](/blog/automotive-03-the-jeep-on-the-highway/)의 주인공들은 위험을 알리려고 차를 해킹했습니다. 하지만 이번 주인공들은 다릅니다. 이들의 목표는 딱 하나, **여러분의 차**입니다. 🥷 <br>
본 포스팅에서는 열쇠도 없이 차가 사라지는 사건들을 추적해보도록 하겠습니다! 이제 2부, "퍼져나간 위협"의 시작입니다! 🔍

</div>

<p align="center"><img src="https://lh3.googleusercontent.com/d/1vNduKT1lCt63W36jzKhXkf1osHNBSeuD" alt="series_map"></p>

## 0x01. The Expert Whose Car Was Stolen

> 하필 이 사람 차를 훔치다니... 😏

2022년 4월, 영국의 이안 테이버(Ian Tabor)는 자기 차를 보고 화가 났습니다. 누군가 **헤드라이트 쪽을 뜯고 전선을 뽑아**놓았거든요. 동네 불량배의 장난이라고 생각했습니다 [1].  

세 달 뒤, 똑같은 일이 또 일어납니다. 이번에는 범퍼까지 벌어져 있었고, 헤드라이트 전선이 다시 뽑혀 있었습니다. 그리고 이틀쯤 뒤, 차가 **통째로 사라졌습니다.** 토요타 RAV4였습니다. 얼마 뒤에는 이웃의 랜드크루저도 사라졌고요 [1]. 😱  

그런데 도둑이 몰랐던 사실이 하나 있습니다. 이안의 직업이 바로 **자동차 사이버보안 연구원**이었다는 것입니다 [2]. 😎  

이안은 차가 남긴 고장 기록부터 뒤지기 시작했습니다. 도대체 헤드라이트와 도난이 무슨 상관이 있을까요? 답을 알려면, 먼저 도둑들이 쓰던 **옛날 수법**부터 봐야 합니다.  

## 0x02. Trick One: Stretching the Key

> 열쇠는 식탁 위에 있는데, 차는 문을 열었다 🔑

### 0x02 - 1. How a Smart Key Works

요즘 차는 열쇠를 꺼낼 필요가 없습니다. 주머니에 넣고 다가가면 문이 열리고, 버튼만 누르면 시동이 걸리죠. 이때 차와 열쇠는 이런 대화를 나눕니다.  

1. 🚗 차: "열쇠야, 근처에 있니? 이 문제를 풀어봐!"
2. 🔑 열쇠: "응, 나 여기 있어! 정답은 이거야!"
3. 🚗 차: "정답! 주인님 오셨네요!" (문 열림)

문제와 정답은 암호로 되어 있어서, 가짜 열쇠는 답을 맞힐 수 없습니다. 여기까지는 아주 튼튼해요. 👍  

중요한 것은 **두 목소리의 크기가 다르다**는 점입니다. 차가 부르는 소리는 아주 작아서, 보통 1~2미터쯤에서 사라집니다. 반대로 열쇠의 대답은 10미터에서 100미터까지도 닿습니다 [3]. 그래서 차는 이렇게 생각합니다.  

> "내 작은 목소리를 들었다고? 그럼 바로 옆에 있겠네!" 🤔

바로 이 생각이 함정이었습니다.  

### 0x02 - 2. Two Thieves and a Radio

<p align="center"><img src="https://lh3.googleusercontent.com/d/1_ky6KUYh0lm7llLHDCkHC_e6t10Z82vo" alt="relay_attack"></p>

도둑 한 명은 차 옆에, 다른 한 명은 집 앞에 섭니다. 그리고 차의 작은 목소리를 받아서 집 앞까지 **그대로 전달**합니다. 식탁 위의 진짜 열쇠는 차가 옆에 있는 줄 알고 성실하게 대답하죠. 이것을 `릴레이 공격(Relay Attack)`이라고 부릅니다. 릴레이 경주에서 바통을 넘기듯 신호를 넘겨주는 거예요. 🏃  

이 공격이 무서운 이유는, 도둑이 **암호를 풀지 않는다**는 데 있습니다. 문제도 진짜, 정답도 진짜입니다. 도둑은 내용을 몰라도 됩니다. 그저 옮기기만 하면 되니까요. 그래서 암호를 아무리 튼튼하게 만들어도 소용이 없습니다 [3].  

이 수법이 요즘 차에도 정말 통한다는 것을 보여준 것은 스위스 취리히 연방 공과대학교(ETH Zürich)의 연구팀입니다. 2011년에 발표한 논문에서 **제조사 8곳, 10개 모델**을 조사했는데, 케이블로 신호를 옮기는 공격은 **시험할 수 있었던 차에서 전부 성공**했습니다 [3].  

|연구팀이 확인한 것|결과|
|:---:|:---:|
|조사한 모델|10개 (1개는 따로 다는 시스템)|
|열쇠를 깨울 수 있는 거리|안테나에서 최대 8m|
|차와 열쇠 사이의 거리|사이가 가려져 있어도 50m까지 성공|
|장비 가격|100 ~ 1,000달러|

집 안 창가에 둔 열쇠라면, 창문 밖에서도 깨울 수 있다는 이야기입니다. 😨  

여기서 이런 질문이 나올 수 있어요. "달리다 보면 열쇠와 멀어지니까 시동이 꺼지지 않나요?" 논문에서 확인한 차 중에 그런 차는 **한 대도 없었습니다** [3]. 달리는 중에 열쇠 배터리가 다 됐다고 시동이 꺼진다면 그게 더 위험하겠죠? 안전을 위한 선택이 도둑에게는 선물이 된 셈입니다. 🎁  

이 수법은 논문 속에만 머물지 않았습니다. 영국 정부의 발표에 따르면, 2022~2023년 잉글랜드와 웨일스에서 일어난 차량 절도의 **40%** 에서 범인이 원격 잠금장치의 신호를 조작했습니다 [4]. 릴레이 공격만 센 숫자는 아니지만, 전파를 노린 절도가 얼마나 흔해졌는지 알 수 있습니다.  

## 0x03. Trick Two: Through the Headlight

> 열쇠를 속일 수 없다면, 차를 속이면 되지! 💡

사람들도 가만히 있지 않았습니다. 열쇠를 전파가 통하지 않는 **금속 상자**에 넣어두기 시작했고, 움직임이 없으면 잠드는 열쇠도 나왔습니다. 릴레이 공격이 점점 어려워지자, 도둑들은 새로운 길을 찾아냅니다 [1].  

다시 이안의 사건으로 돌아가 볼까요? 차가 남긴 고장 기록에는 CAN 통신에 문제가 생겼다는 흔적이 잔뜩 있었습니다. 이안은 도둑들이 쓰는 장치를 찾아냈고, 하나를 구해 동료 연구자 켄 틴델(Ken Tindell)과 함께 뜯어보았습니다 [1].  

장치는 **블루투스 스피커** 속에 숨어 있었습니다. 경찰이 물어봐도 "스피커인데요?" 하면 그만이죠. 부품값은 10달러 정도인데, 이런 도난 장치를 파는 사이트에는 최대 5,000유로짜리까지 올라와 있었습니다 [1]. 💸  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1XCnR-uPO1SbN39gs21ypP2krvbNsLKQK" alt="can_injection"></p>

헤드라이트가 표적이 된 이유는 간단합니다. 요즘 헤드라이트는 스스로 방향을 바꾸고 고장도 알리는 똑똑한 장치라서 **CAN 버스에 연결**되어 있습니다. 그런데 차 밖에서 손이 닿기도 쉽죠. 도둑에게 필요한 것은 헤드라이트가 아니라, 그 뒤에 있는 **전선**이었습니다 [1].  

장치가 하는 일은 결국 거짓말입니다.  

> "저는 스마트키 수신기예요. **진짜 열쇠를 확인했어요!**" 🤥

이 시리즈를 따라오셨다면 다음 장면이 보이실 거예요.  

1. 2편에서 본 것처럼, CAN에는 **보낸 사람을 적는 칸이 없습니다.** 가짜 메시지인지 알아볼 방법이 없죠.
2. 1편에서 만난 안내 데스크, `게이트웨이`도 의심하지 않습니다. 원래 전달해야 하는 메시지니까 **평소처럼** 엔진 쪽으로 넘겨줍니다. 엔진은 시동을 허락합니다.
3. 이어서 "문도 열어주세요!"라는 가짜 메시지를 보내면, 문 ECU가 문을 열어줍니다 [1].

진짜 열쇠는 **한 번도 등장하지 않았습니다.**  

이것을 `CAN 인젝션(CAN Injection)`이라고 부릅니다. 가짜 메시지를 CAN에 주사기처럼 찔러 넣는다는 뜻이에요. 💉 이 문제에는 `CVE-2023-29389`라는 번호도 붙었습니다. "2021년식 RAV4가 CAN 버스에 있는 다른 ECU의 메시지를 자동으로 믿는다"는 내용이죠 [5].  

다만 한 회사만의 문제는 아닙니다. 연구자들은 비슷한 도난 장치가 **여러 제조사의 많은 차종**을 노리고 팔리고 있다고 설명했습니다 [1], [2].  

두 수법을 나란히 놓으면 차이가 잘 보입니다.  

||릴레이 공격|CAN 인젝션|
|:---:|:---:|:---:|
|속이는 상대|열쇠와 차 사이의 거리|차 안의 ECU들|
|진짜 열쇠|필요함 (멀리 있어도 됨)|필요 없음|
|들어가는 길|전파|헤드라이트 뒤의 전선|
|열쇠를 금속 상자에 넣으면|전파가 완전히 막히면 막을 수 있음|**막을 수 없음**|

현관문에 최고급 자물쇠를 달았더니, 도둑이 벽 속의 전선을 만져서 문을 연 셈입니다. 무선 구간은 암호로 튼튼하게 지켰지만, **차 안의 대화는 아무 보호 없이** 오가고 있었던 거예요 [6].  

## 0x04. The Counterattack

> 그럼 어떻게 막을까? 🛡️

### 0x04 - 1. Measure Time, Not Strength

릴레이 공격은 "신호가 들리면 가까이 있다"는 생각을 노렸습니다. 그렇다면 **진짜 거리**를 재면 되지 않을까요?  

<p align="center"><img src="https://lh3.googleusercontent.com/d/10UAQpzFamdLhBUUwci1-qRJR8kFPhjDh" alt="distance_check"></p>

전파는 1나노초(10억분의 1초)에 약 30cm를 달립니다. 열쇠가 2미터 앞에 있으면 전파가 갔다 오는 데 약 13나노초, 30미터 밖에 있으면 약 200나노초가 걸려요. 도둑이 신호를 아무리 크게 키워도 **빛보다 빨리 보낼 수는 없습니다.** 신호를 그저 전달하기만 해서는 가까이 있는 척할 수 없게 되는 거죠. ⚡ (다만 다른 방법으로 이 기술까지 속여 본 연구도 있습니다. 10편에서 만나보겠습니다!)  

이렇게 시간을 재는 기술이 `UWB(Ultra-Wideband, 초광대역)`입니다 [7]. 2018년식 재규어 랜드로버를 시작으로 여러 회사가 쓰고 있어요. 독일 자동차 클럽 ADAC가 10년 동안 **850대**를 시험한 결과, 2026년 8월 기준으로 약 70%가 예전보다 잘 보호되고 있습니다. 뒤집어 보면 **약 30%는 아직** 부족하다는 뜻입니다 [8].  

### 0x04 - 2. Don't Trust the Wire

CAN 인젝션은 거리를 재는 것으로 막을 수 없습니다. 연구자들이 내놓은 방법은 두 가지예요 [1].  

- **빠른 처방** 👉 최근에 CAN 버스에서 수상한 오류가 있었다면 "열쇠 확인" 메시지를 무시하기. 하지만 도둑이 다시 우회할 수 있는 임시방편입니다.
- **제대로 된 처방** 👉 CAN 메시지에 **암호로 만든 도장**을 찍기. 도장이 없으면 믿지 않습니다.

두 번째 방법이 11편에서 만나볼 `SecOC` 같은 기술의 바탕이 되는 생각입니다. 안에서 온 말이라고 무조건 믿지 않는 것, 이것을 `제로 트러스트(Zero Trust)`라고 부릅니다. 🔏  

### 0x04 - 3. The Law Steps In

기술만으로는 부족했는지, 법도 움직였습니다. 영국은 2026년 4월 제정된 법에서 차량 절도용 전자 장치를 정당한 이유 없이 **만들거나, 팔거나, 가지고 있는 것**까지 범죄로 정했습니다. 최대 징역 5년에 벌금은 상한이 없습니다 [9]. ⚖️  

<div class="notice warning">

🔐 **보안 한 스푼!** <br>
내 차가 스마트키를 쓴다면, 오늘 바로 할 수 있는 일들입니다! <br><br>
👉 **열쇠를 현관문이나 창가에 두지 않기.** 벽 너머에서 깨울 수 있는 거리를 줄여줍니다 [8]. <br>
👉 **전파 차단 주머니나 금속 상자에 넣기.** 넣은 채로 차 옆에 가서 **문이 정말 안 열리는지** 꼭 시험해보세요 [10]. 여분의 열쇠도 잊지 마시고요! <br>
👉 **설명서에서 "키리스 끄기" 찾아보기.** 기능을 끌 수 있는 차도 있습니다 [8]. <br>
👉 **핸들 잠금장치 쓰기.** CAN 인젝션에는 금속 상자가 소용없습니다. 이럴 때는 손으로 채우는 자물쇠가 시간을 벌어줍니다. <br>
👉 **헤드라이트나 범퍼가 이유 없이 뜯겨 있다면?** 장난으로 넘기지 마세요. 이안의 차는 **그 이틀쯤 뒤에** 사라졌습니다! 🚨

</div>

## 0x05. Conclusion

이번 포스팅에서는 열쇠 없이 차를 훔치는 두 가지 수법을 추적해보았습니다! 정리해보면 다음과 같습니다.  

- **릴레이 공격**은 암호를 풀지 않는다! 진짜 열쇠의 대답을 멀리서 옮겨올 뿐! 🏃
- **CAN 인젝션**은 열쇠조차 필요 없다! 헤드라이트 뒤 전선으로 거짓말을 흘려 넣으면 끝! 💡
- 거리는 신호의 세기가 아니라 **시간**으로 재야 훨씬 속이기 어렵다! ⚡
- 차 안에서 온 말이라고 **무조건 믿으면 안 된다!** 🔏

도둑의 수법까지 파헤치며 함께 추적해주신 여러분, 정말 수고 많으셨습니다. 박수!!! (짝짝짝!!!)  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1wMdECl2epQkAKn7VmYlB0OcRTdWkh4CX" alt="clapping_01"></p>

그런데 이번 도둑들은 적어도 차 옆까지는 와야 했습니다. 만약 **차 근처에 오지도 않고**, 자동차 회사의 웹사이트에서 남의 차 문을 열 수 있다면 어떨까요? 다음 포스팅에서는 번호판 하나로 남의 차를 조종할 수 있었던, 서버와 앱의 이야기를 만나보겠습니다! ╰(*°▽°*)╯  

<p align="center"><img src="https://lh3.googleusercontent.com/d/1gm2wHCGtNm8CJTbpoF77oRdeRsgutonj" alt="bye_bye_01"></p>

## 0x06. References

<div class="references">

[1] K. Tindell, "CAN Injection: keyless car theft," *Canis Automotive Labs CTO blog*, Apr. 3, 2023. [Online]. Available: https://kentindell.github.io/2023/04/03/can-injection/<br>
[2] E. Kovacs, "Thieves Use CAN Injection Hack to Steal Cars," *SecurityWeek*, Apr. 6, 2023. [Online]. Available: https://www.securityweek.com/thieves-use-can-injection-hack-to-steal-cars/<br>
[3] A. Francillon, B. Danev, and S. Capkun, "Relay Attacks on Passive Keyless Entry and Start Systems in Modern Cars," in *Proc. NDSS*, 2011. [Online]. Available: https://www.s3.eurecom.fr/docs/ndss11_francillon.pdf<br>
[4] UK Home Office, "Vehicle theft equipment to be banned under new government law," *GOV.UK*, Feb. 24, 2025. [Online]. Available: https://www.gov.uk/government/news/vehicle-theft-equipment-to-be-banned-under-new-government-law<br>
[5] "CVE-2023-29389," *CVE Details*, 2023. [Online]. Available: https://www.cvedetails.com/cve/CVE-2023-29389/<br>
[6] K. Tindell, "The CAN Injection attack," *CAN Newsletter*, no. 2, Jun. 2023. [Online]. Available: https://old.can-cia.org/fileadmin/resources/documents/publications/cnlm_issues/june_2023/cnlm_23-2_p20_the_can_injection_attack_ken_tindel_canis_automotive_labs.pdf<br>
[7] "No more keyless car thefts: Ultra-wideband technology improves vehicle security," *CSEM Annual Report*, 2022. [Online]. Available: https://www.csem.ch/en/annual-report/2022/3db-access-ultra-wideband-technology-improves-vehicle-security/<br>
[8] ADAC, "Zehn Jahre Keyless-Systeme im Test: Endlich sicher?," Aug. 18, 2026. [Online]. Available: https://www.adac.de/infotestrat/technik-und-zubehoer/fahrerassistenzsysteme/keyless/default.aspx<br>
[9] "Keyless car theft devices outlawed at last, as police get new powers to track stolen vehicles," *Auto Express*, Apr. 29, 2026. [Online]. Available: https://www.autoexpress.co.uk/news/365984/keyless-car-theft-devices-outlawed-last-police-get-new-powers-track-stolen-vehicles<br>
[10] "Keyless car theft: why aren't car manufacturers doing more?," *Which?*, May 2020. [Online]. Available: https://www.which.co.uk/news/2020/05/keyless-car-theft-why-arent-car-manufacturers-doing-more/

</div>
