// CRA Pathfinder: EU Cyber Resilience Act (Regulation (EU) 2024/2847) guide
// © 2026 Se-Han Lee. All rights reserved.
// 무단 수정, 복제 및 재배포를 금지합니다. / Unauthorised modification, copying or redistribution is prohibited.
// EU legal texts: © European Union (EUR-Lex)
import lawData from '../data/cra-pathfinder/law.json';
import lawKo from '../data/cra-pathfinder/law-ko.json';
import refTexts from '../data/cra-pathfinder/ref-texts.json';

{
const LKEY='cra-pf-lang';
let LG='en';try{const l=localStorage.getItem(LKEY);if(l==='en'||l==='ko')LG=l}catch(e){}
const t=(ko,en)=>LG==='en'?en:ko;
const copyRaw=tx=>new Promise((ok,no)=>{const a=document.createElement('textarea');a.value=tx;a.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(a);a.select();let r=false;try{r=document.execCommand('copy')}catch(_){}a.remove();r?ok():no()});
const copyTx=tx=>navigator.clipboard?navigator.clipboard.writeText(tx).catch(()=>copyRaw(tx)):copyRaw(tx);
const noNext=x=>x.replace(/\s*(다음 단계에서 RDPS와 등급을 확인하십시오\.|Check RDPS and the product class in the next steps\.)/,'');
const STEPS=()=>[
 {id:'scope',n:1,t:t('적용 대상','Scope')},
 {id:'rdps',n:2,t:'RDPS'},
 {id:'core',n:3,t:t('핵심 기능','Core functionality')},
 {id:'conformity',n:4,t:t('적합성 평가','Conformity assessment')},
 {id:'docs',n:5,t:t('기술문서','Technical documentation')},
 {id:'result',n:6,t:t('결과 요약','Summary')}];
const STEP_IDS=['scope','rdps','core','conformity','docs','result'];
const CALC=()=>[{id:'calc-report',t:t('신고 기한 (제14조)','Reporting deadlines (Art. 14)')},{id:'calc-support',t:t('지원 기간, 보관 기한 (제13조)','Support and retention periods (Art. 13)')},{id:'calc-change',t:t('실질적 변경 판정 (제3조 30호)','Substantial modification (Art. 3(30))')},{id:'calc-cvss',t:t('CVSS 점수','CVSS score')}];
const CALC_IDS=['calc-report','calc-support','calc-change','calc-cvss'];

const addY=(d,y)=>{const x=new Date(d+'T00:00:00');if(isNaN(x))return null;const m=x.getMonth();x.setFullYear(x.getFullYear()+y);if(x.getMonth()!==m)x.setDate(0);return x};
const dayBefore=x=>{const z=new Date(x);z.setDate(z.getDate()-1);return z};
const fD=x=>x?(LG==='en'?x.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}):`${x.getFullYear()}년 ${x.getMonth()+1}월 ${x.getDate()}일`):'';
const fM=x=>x?(LG==='en'?x.toLocaleDateString('en-GB',{month:'long',year:'numeric'}):`${x.getFullYear()}년 ${x.getMonth()+1}월`):'';
const maxD=(a,b)=>!a?b:!b?a:(a>b?a:b);
function supCalc(){const u=S.sup||{},st=u.start,exp=+u.exp||0,sp=+u.sp||0;if(!st||!sp)return null;
 const end=dayBefore(addY(st,sp));if(!end||isNaN(end))return null;const lastP=u.last||st;
 const keep=maxD(addY(lastP,10),end);
 return{end,keep,upd:addY(`${end.getFullYear()}-${String(end.getMonth()+1).padStart(2,'0')}-${String(end.getDate()).padStart(2,'0')}`,10),lastGiven:!!u.last,exp,sp}}
function supVerdict(){const u=S.sup||{},exp=+u.exp||0,sp=+u.sp||0;
 if(!exp||!sp)return vbox({v:'wait',h:t('예상 사용 기간과 지원 기간을 넣어 주십시오','Enter the expected use time and the support period'),p:''});
 if(exp>=5&&sp<5)return vbox({v:'no',h:t('지원 기간이 너무 짧습니다','The support period is too short'),p:t('예상 사용 기간이 5년 이상이면 지원 기간은 최소 5년이어야 합니다(제13조 8항).','If the expected use time is five years or more, the support period must be at least five years (Art. 13(8)).')});
 if(sp<exp)return vbox({v:'warn',h:t('지원 기간이 예상 사용 기간보다 짧습니다','The support period is shorter than the expected use time'),p:exp<5?t('예상 사용 기간이 5년 미만이면 지원 기간은 그 기간과 같아야 합니다(제13조 8항).','If the expected use time is under five years, the support period must correspond to it (Art. 13(8)).'):t('지원 기간은 제품이 쓰일 것으로 예상되는 기간을 반영해야 합니다. 5년은 최소한의 안전장치일 뿐 기본값이 아닙니다(제13조 8항, 가이던스 126).','The support period must reflect how long the product is expected to be in use. Five years is only a safeguard, not the default (Art. 13(8), guidance point 126).')});
 return vbox({v:'ok',h:t('지원 기간이 예상 사용 기간을 반영합니다','The support period reflects the expected use time'),p:t('지원 기간을 정할 때 고려한 정보(사용자 기대, 제품 특성, 비슷한 제품의 지원 기간, 핵심 부품의 지원 기간 등)는 기술문서에 남겨야 합니다(제13조 8항, 부속서 VII).','Record the information used to set the support period (user expectations, nature of the product, support periods of similar products and of core components, etc.) in the technical documentation (Art. 13(8), Annex VII).')})}
function supRows(){const r=supCalc();if(!r)return null;return[
 {k:t('지원 기간','Support period'),v:`${fD(new Date(S.sup.start+'T00:00:00'))}${t(' ~ ',' to ')}${fD(r.end)} (${r.sp}${t('년',' years')})`,ref:t('제13조 8항','Art. 13(8)'),b:t('이 기간 동안 부속서 I 제2부에 따라 취약점을 처리합니다.','Handle vulnerabilities in line with Annex I Part II during this period.')},
 {k:t('구매 시 알릴 지원 종료 시점','Support end date to show at purchase'),v:fM(r.end),ref:t('제13조 19항','Art. 13(19)'),b:t('최소한 월과 연도를 구매 시점에 알기 쉽게 표시하고, 가능하면 제품, 포장 또는 디지털 방식으로도 표시합니다. 기술적으로 가능하면 지원이 끝날 때 사용자에게 알림을 띄웁니다.','Show at least the month and year clearly at the time of purchase and, where applicable, on the product, its packaging or digitally. Where technically feasible, notify users when support ends.')},
 {k:t('보안 업데이트를 내려받을 수 있게 두는 기간','How long security updates must stay available'),v:t(`업데이트마다 낸 날부터 10년 또는 남은 지원 기간 중 긴 쪽 (지원 기간 마지막 날 낸 업데이트라면 ${fD(r.upd)}까지)`,`Each update: 10 years from its release or the rest of the support period, whichever is longer (an update issued on the last day of support stays available until ${fD(r.upd)})`),ref:t('제13조 9항','Art. 13(9)'),b:''},
 {k:t('기술문서와 EU 적합성 선언서 보관','Keep the technical documentation and EU declaration of conformity'),v:t(`${fD(r.keep)}까지`,`Until ${fD(r.keep)}`),ref:t('제13조 13항','Art. 13(13)'),b:r.lastGiven?t('마지막 제품을 출시한 날부터 10년과 지원 기간 끝 중 늦은 날입니다. 출시는 개별 제품 단위로 보므로 마지막 제품 기준으로 계산했습니다.','The later of 10 years after the last unit is placed on the market and the end of the support period. Placing on the market applies to each individual unit, so this uses the last unit.'):t('마지막 출시일을 넣지 않아 첫 출시일로 계산했습니다. 출시는 개별 제품 단위이므로 판매를 계속하면 이 날짜도 늦어집니다.','No last placing date given, so the first one was used. Placing on the market applies to each unit, so the date moves later as long as you keep selling.')},
 {k:t('사용자 정보와 안내(부속서 II) 제공 유지','Keep the user information and instructions (Annex II) available'),v:t(`${fD(r.keep)}까지`,`Until ${fD(r.keep)}`),ref:t('제13조 18항','Art. 13(18)'),b:t('사용자와 시장 감시 당국이 볼 수 있게 둡니다. 온라인으로 제공하면 접근 가능하고 쓸 수 있는 상태를 유지합니다.','Keep it at the disposal of users and market surveillance authorities; if provided online, keep it accessible and usable.')},
 {k:t('제14조 신고 의무','Article 14 reporting'),v:t('지원 기간이 끝나도 계속','Continues after support ends'),ref:t('제14조','Art. 14'),b:t('취약점 처리 의무는 지원 기간과 함께 끝나지만, 악용되는 취약점과 심각한 사고 신고 의무는 계속됩니다(가이던스 210).','Vulnerability handling ends with the support period, but reporting of actively exploited vulnerabilities and severe incidents continues (guidance point 210).')}]}
// component end of support
const DEPS=()=>{const a=(S.sup||{}).dep;return Array.isArray(a)?a.filter(o=>o&&typeof o==='object'):[]};
function depRes(o,end){const d=/^\d{4}-\d\d-\d\d$/.test(o.e||'')?new Date(o.e+'T00:00:00'):null;if(!d||isNaN(d))return{s:'no',x:t('종료일 확인 필요','End date needed')};if(!end)return{s:'no',x:t('지원 기간 입력 필요','Enter the support period')};if(d>=end)return{s:'done',x:t('지원 기간 끝까지 지원됨','Covered to the end')};
 const m=Math.max(1,Math.round((end-d)/2629800000)),y=Math.floor(m/12),r=m%12;return{s:'bad',x:t(`${y?y+'년 ':''}${r?r+'개월 ':''}먼저 종료`,`Ends ${y?y+(y>1?' years ':' year '):''}${r?r+(r>1?' months ':' month '):''}early`),bad:1}}
function depOut(){const R=DEPS().filter(o=>o.n||o.e),u=supCalc();if(!R.length)return '';const L=R.map(o=>[o,depRes(o,u&&u.end)]),b=L.filter(x=>x[1].bad).length;
 return `<table class="rtab dept"><tr><th>${t('부품','Component')}</th><th>${t('지원 종료일','End of support')}</th><th>${t('점검 결과','Result')}</th></tr>${L.map(([o,r])=>`<tr><td>${esc(o.n||'-')}</td><td>${o.e?fD(new Date(o.e+'T00:00:00')):'-'}</td><td><span class="evs s-${r.s}">${r.x}</span></td></tr>`).join('')}</table>${b?vbox({v:'warn',h:t(`부품 ${b}개의 지원이 제품보다 먼저 끝납니다`,`${b} component${b>1?'s reach':' reaches'} end of support before the product`),p:t('그 뒤에 부품에서 취약점이 나와도 제품의 지원 기간이 끝날 때까지는 제조사가 처리해야 합니다(제13조 8항, 부속서 I 제2부). 부품 교체, 공급사와의 연장 지원 계약, 직접 수정 가운데 어떻게 할지 미리 정해 기술문서에 남기십시오.','You must still handle vulnerabilities in these components until the product\'s support period ends (Art. 13(8), Annex I Part II). Decide in advance whether to replace them, buy extended support or patch them yourself, and record this in the technical documentation.')}):''}`}
function depHTML(){const R=DEPS(),L=R.length?R:[{}];return `<div class="q"><h3>${t('부품 지원 종료 점검 (선택)','Component end-of-support check (optional)')}<span class="ref">${t('제13조 8항','Art. 13(8)')}</span></h3><p class="help">${t('운영체제, 통신 모듈, 라이브러리처럼 다른 회사나 오픈소스 프로젝트가 만든 주요 부품의 지원 종료일을 적으면, 제품 지원 기간보다 먼저 끝나는 부품을 알려 줍니다.','Enter the end-of-support dates of key third-party or open-source components, such as the operating system, modem or libraries, to see which ones end before your product\'s support period.')} <a href="#tools">${t('종료일 찾는 곳은 도구 모음에 있습니다.','See CRA tools for where to find dates.')}</a></p>
 ${L.map((o,i)=>`<div class="deprow"><input type="text" data-dep="${i}|n" maxlength="120" value="${esc(o.n||'')}" placeholder="${t('부품 이름과 버전 (예: 리눅스 커널 6.12)','Component and version (e.g. Linux kernel 6.12)')}" aria-label="${t('부품 이름','Component')} ${i+1}"><input type="date" data-dep="${i}|e" value="${esc(o.e||'')}" aria-label="${t('지원 종료일','End of support')} ${i+1}">${R.length?`<button type="button" class="btn sm" data-depdel="${i}">${t('삭제','Delete')}</button>`:''}</div>`).join('')}<button type="button" class="btn sm" data-depadd="1">＋ ${t('부품 추가','Add component')}</button><div id="dep-out">${depOut()}</div></div>`}
function supOut(){const R=supRows();return supVerdict()+(R?`<div class="q"><h3>${t('계산 결과','Results')}</h3><table class="rt"><tbody>${R.map(x=>`<tr><th>${x.k}<span class="ref">${x.ref}</span></th><td><b>${x.v}</b>${x.b?`<small>${x.b}</small>`:''}</td></tr>`).join('')}</tbody></table></div>`:'')}

/* SBOM: ported from sbomgen (c) 2026 Se-Han Lee */
const SBG=(()=>{const M=(ko,en)=>[ko,en],E=m=>Object.assign(new Error(m[1]),{m});
const SPDX_IDS = new Set("0BSD 3D-Slicer-1.0 AAL Abstyles AdaCore-doc Adobe-2006 Adobe-Display-PostScript Adobe-Glyph Adobe-Utopia ADSL Advanced-Cryptics-Dictionary AFL-1.1 AFL-1.2 AFL-2.0 AFL-2.1 AFL-3.0 Afmparse AGPL-1.0 AGPL-1.0-only AGPL-1.0-or-later AGPL-3.0 AGPL-3.0-only AGPL-3.0-or-later Aladdin ALGLIB-Documentation AMD-newlib AMDPLPA AML AML-glslang AMPAS ANTLR-PD ANTLR-PD-fallback any-OSI any-OSI-perl-modules Apache-1.0 Apache-1.1 Apache-2.0 APAFML APL-1.0 App-s2p APSL-1.0 APSL-1.1 APSL-1.2 APSL-2.0 Arphic-1999 Artistic-1.0 Artistic-1.0-cl8 Artistic-1.0-Perl Artistic-2.0 Artistic-dist Aspell-RU ASWF-Digital-Assets-1.0 ASWF-Digital-Assets-1.1 atc-game Baekmuk Bahyph Barr bcrypt-Solar-Designer Beerware Bitstream-Charter Bitstream-Vera BitTorrent-1.0 BitTorrent-1.1 blessing BlueOak-1.0.0 Boehm-GC Boehm-GC-without-fee BOLA-1.1 Borceux Brian-Gladman-2-Clause Brian-Gladman-3-Clause Brian-Gladman-3-Clause-no-conversion BSD-1-Clause BSD-2-Clause BSD-2-Clause-Darwin BSD-2-Clause-first-lines BSD-2-Clause-FreeBSD BSD-2-Clause-NetBSD BSD-2-Clause-Patent BSD-2-Clause-pkgconf-disclaimer BSD-2-Clause-pos-unchanged BSD-2-Clause-Views BSD-3-Clause BSD-3-Clause-acpica BSD-3-Clause-Attribution BSD-3-Clause-Clear BSD-3-Clause-flex BSD-3-Clause-HP BSD-3-Clause-LBNL BSD-3-Clause-Modification BSD-3-Clause-No-Military-License BSD-3-Clause-No-Nuclear-License BSD-3-Clause-No-Nuclear-License-2014 BSD-3-Clause-No-Nuclear-Warranty BSD-3-Clause-Open-MPI BSD-3-Clause-OpenWebUI BSD-3-Clause-Sun BSD-3-Clause-Tso BSD-4-Clause BSD-4-Clause-Shortened BSD-4-Clause-UC BSD-4.3RENO BSD-4.3TAHOE BSD-Advertising-Acknowledgement BSD-ask-to-endorse BSD-Attribution-HPND-disclaimer BSD-Inferno-Nettverk BSD-Mark-Modifications BSD-Protection BSD-Source-alt-GPL BSD-Source-beginning-file BSD-Source-Code BSD-Source-Code-no-disclaimer BSD-Systemics BSD-Systemics-W3Works BSL-1.0 Buddy Bugroff BUSL-1.1 bzip2-1.0.5 bzip2-1.0.6 C-UDA-1.0 CAL-1.0 CAL-1.0-Combined-Work-Exception Caldera Caldera-no-preamble CAPEC-tou Catharon CATOSL-1.1 CC-BY-1.0 CC-BY-2.0 CC-BY-2.5 CC-BY-2.5-AU CC-BY-3.0 CC-BY-3.0-AT CC-BY-3.0-AU CC-BY-3.0-DE CC-BY-3.0-IGO CC-BY-3.0-NL CC-BY-3.0-US CC-BY-4.0 CC-BY-NC-1.0 CC-BY-NC-2.0 CC-BY-NC-2.5 CC-BY-NC-3.0 CC-BY-NC-3.0-DE CC-BY-NC-3.0-IGO CC-BY-NC-4.0 CC-BY-NC-ND-1.0 CC-BY-NC-ND-2.0 CC-BY-NC-ND-2.5 CC-BY-NC-ND-3.0 CC-BY-NC-ND-3.0-DE CC-BY-NC-ND-3.0-IGO CC-BY-NC-ND-4.0 CC-BY-NC-SA-1.0 CC-BY-NC-SA-2.0 CC-BY-NC-SA-2.0-DE CC-BY-NC-SA-2.0-FR CC-BY-NC-SA-2.0-UK CC-BY-NC-SA-2.5 CC-BY-NC-SA-3.0 CC-BY-NC-SA-3.0-DE CC-BY-NC-SA-3.0-IGO CC-BY-NC-SA-4.0 CC-BY-ND-1.0 CC-BY-ND-2.0 CC-BY-ND-2.5 CC-BY-ND-3.0 CC-BY-ND-3.0-DE CC-BY-ND-4.0 CC-BY-SA-1.0 CC-BY-SA-2.0 CC-BY-SA-2.0-UK CC-BY-SA-2.1-JP CC-BY-SA-2.5 CC-BY-SA-3.0 CC-BY-SA-3.0-AT CC-BY-SA-3.0-DE CC-BY-SA-3.0-IGO CC-BY-SA-4.0 CC-PDDC CC-PDM-1.0 CC-SA-1.0 CC0-1.0 CDDL-1.0 CDDL-1.1 CDL-1.0 CDLA-Permissive-1.0 CDLA-Permissive-2.0 CDLA-Sharing-1.0 CECILL-1.0 CECILL-1.1 CECILL-2.0 CECILL-2.1 CECILL-B CECILL-C CERN-OHL-1.1 CERN-OHL-1.2 CERN-OHL-P-2.0 CERN-OHL-S-2.0 CERN-OHL-W-2.0 CFITSIO check-cvs checkmk ClArtistic Clips CMU-Mach CMU-Mach-nodoc CNRI-Jython CNRI-Python CNRI-Python-GPL-Compatible COIL-1.0 Community-Spec-1.0 Condor-1.1 copyleft-next-0.3.0 copyleft-next-0.3.1 Cornell-Lossless-JPEG CPAL-1.0 CPL-1.0 CPOL-1.02 Cronyx Crossword CryptoSwift CrystalStacker CUA-OPL-1.0 Cube curl cve-tou D-FSL-1.0 DEC-3-Clause diffmark DL-DE-BY-2.0 DL-DE-ZERO-2.0 DOC DocBook-DTD DocBook-Schema DocBook-Stylesheet DocBook-XML Dotseqn DRL-1.0 DRL-1.1 DSDP dtoa dvipdfm ECL-1.0 ECL-2.0 eCos-2.0 EFL-1.0 EFL-2.0 eGenix Elastic-2.0 Entessa EPICS EPL-1.0 EPL-2.0 ErlPL-1.1 ESA-PL-permissive-2.4 ESA-PL-strong-copyleft-2.4 ESA-PL-weak-copyleft-2.4 etalab-2.0 EUDatagrid EUPL-1.0 EUPL-1.1 EUPL-1.2 Eurosym Fair FBM FDK-AAC FDK-MPEG-H Ferguson-Twofish Frameworx-1.0 FreeBSD-DOC FreeImage FSFAP FSFAP-no-warranty-disclaimer FSFUL FSFULLR FSFULLRSD FSFULLRWD FSL-1.1-ALv2 FSL-1.1-MIT FTL Furuseth fwlw Game-Programming-Gems GCR-docs GD generic-xts GFDL-1.1 GFDL-1.1-invariants-only GFDL-1.1-invariants-or-later GFDL-1.1-no-invariants-only GFDL-1.1-no-invariants-or-later GFDL-1.1-only GFDL-1.1-or-later GFDL-1.2 GFDL-1.2-invariants-only GFDL-1.2-invariants-or-later GFDL-1.2-no-invariants-only GFDL-1.2-no-invariants-or-later GFDL-1.2-only GFDL-1.2-or-later GFDL-1.3 GFDL-1.3-invariants-only GFDL-1.3-invariants-or-later GFDL-1.3-no-invariants-only GFDL-1.3-no-invariants-or-later GFDL-1.3-only GFDL-1.3-or-later Giftware GL2PS Glide Glulxe GLWTPL gnuplot GPL-1.0 GPL-1.0+ GPL-1.0-only GPL-1.0-or-later GPL-2.0 GPL-2.0+ GPL-2.0-only GPL-2.0-or-later GPL-2.0-with-autoconf-exception GPL-2.0-with-bison-exception GPL-2.0-with-classpath-exception GPL-2.0-with-font-exception GPL-2.0-with-GCC-exception GPL-3.0 GPL-3.0+ GPL-3.0-only GPL-3.0-or-later GPL-3.0-with-autoconf-exception GPL-3.0-with-GCC-exception Graphics-Gems gSOAP-1.3b gtkbook Gutmann HaskellReport HDF5 hdparm HIDAPI Hippocratic-2.1 Hippocratic-3.0-core HP-1986 HP-1989 HPND HPND-DEC HPND-doc HPND-doc-sell HPND-export-US HPND-export-US-acknowledgement HPND-export-US-modify HPND-export2-US HPND-Fenneberg-Livingston HPND-INRIA-IMAG HPND-Intel HPND-Kevlin-Henney HPND-Markus-Kuhn HPND-merchantability-variant HPND-MIT-disclaimer HPND-Netrek HPND-Pbmplus HPND-sell-MIT-disclaimer-xserver HPND-sell-regexpr HPND-sell-variant HPND-sell-variant-critical-systems HPND-sell-variant-MIT-disclaimer HPND-sell-variant-MIT-disclaimer-rev HPND-SMC HPND-UC HPND-UC-export-US HTMLTIDY hyphen-bulgarian IBM-pibs ICU IEC-Code-Components-EULA IJG IJG-short ImageMagick iMatix Imlib2 Info-ZIP Informatica Inner-Net-2.0 InnoSetup Intel Intel-ACPI Interbase-1.0 IPA IPL-1.0 ISC ISC-Veillard ISO-permission Jam JasPer-2.0 jove JPL-image JPNIC JSON Kastrup Kazlib Knuth-CTAN LAL-1.2 LAL-1.3 Latex2e Latex2e-translated-notice Leptonica LGPL-2.0 LGPL-2.0+ LGPL-2.0-only LGPL-2.0-or-later LGPL-2.1 LGPL-2.1+ LGPL-2.1-only LGPL-2.1-or-later LGPL-3.0 LGPL-3.0+ LGPL-3.0-only LGPL-3.0-or-later LGPLLR Libpng libpng-1.6.35 libpng-2.0 libselinux-1.0 libtiff libutil-David-Nugent LiLiQ-P-1.1 LiLiQ-R-1.1 LiLiQ-Rplus-1.1 Linux-man-pages-1-para Linux-man-pages-copyleft Linux-man-pages-copyleft-2-para Linux-man-pages-copyleft-var Linux-OpenIB LOOP LPD-document LPL-1.0 LPL-1.02 LPPL-1.0 LPPL-1.1 LPPL-1.2 LPPL-1.3a LPPL-1.3c lsof Lucida-Bitmap-Fonts LZMA-SDK-9.11-to-9.20 LZMA-SDK-9.22 Mackerras-3-Clause Mackerras-3-Clause-acknowledgment magaz mailprio MakeIndex man2html Martin-Birgmeier McPhee-slideshow metamail Minpack MIPS MirOS MIT MIT-0 MIT-advertising MIT-Click MIT-CMU MIT-enna MIT-feh MIT-Festival MIT-Khronos-old MIT-Modern-Variant MIT-open-group MIT-STK MIT-testregex MIT-Wu MITNFA MMIXware MMPL-1.0.1 Motosoto MPEG-SSG mpi-permissive mpich2 MPL-1.0 MPL-1.1 MPL-2.0 MPL-2.0-no-copyleft-exception mplus MS-LPL MS-PL MS-RL MTLL MulanPSL-1.0 MulanPSL-2.0 Multics Mup MVT-1.1 NAIST-2003 NASA-1.3 Naumen NBPL-1.0 NCBI-PD NCGL-UK-2.0 NCL NCSA Net-SNMP NetCDF Newsletr NGPL ngrep NICTA-1.0 NIST-PD NIST-PD-fallback NIST-PD-TNT NIST-Software NLOD-1.0 NLOD-2.0 NLPL Nokia NOSL Noweb NPL-1.0 NPL-1.1 NPOSL-3.0 NRL NTIA-PD NTP NTP-0 Nunit O-UDA-1.0 OAR OCCT-PL OCLC-2.0 ODbL-1.0 ODC-By-1.0 OFFIS OFL-1.0 OFL-1.0-no-RFN OFL-1.0-RFN OFL-1.1 OFL-1.1-no-RFN OFL-1.1-RFN OGC-1.0 OGDL-Taiwan-1.0 OGL-Canada-2.0 OGL-UK-1.0 OGL-UK-2.0 OGL-UK-3.0 OGTSL OLDAP-1.1 OLDAP-1.2 OLDAP-1.3 OLDAP-1.4 OLDAP-2.0 OLDAP-2.0.1 OLDAP-2.1 OLDAP-2.2 OLDAP-2.2.1 OLDAP-2.2.2 OLDAP-2.3 OLDAP-2.4 OLDAP-2.5 OLDAP-2.6 OLDAP-2.7 OLDAP-2.8 OLFL-1.3 OML OpenMDW-1.0 OpenPBS-2.3 OpenSSL OpenSSL-standalone OpenVision OPL-1.0 OPL-UK-3.0 OPUBL-1.0 OSC-1.0 OSET-PL-2.1 OSL-1.0 OSL-1.1 OSL-2.0 OSL-2.1 OSL-3.0 OSSP PADL ParaType-Free-Font-1.3 Parity-6.0.0 Parity-7.0.0 PDDL-1.0 PHP-3.0 PHP-3.01 Pixar pkgconf Plexus pnmstitch PolyForm-Noncommercial-1.0.0 PolyForm-Small-Business-1.0.0 PostgreSQL PPL PSF-2.0 psfrag psutils Python-2.0 Python-2.0.1 python-ldap Qhull QPL-1.0 QPL-1.0-INRIA-2004 radvd Rdisc RHeCos-1.1 RPL-1.1 RPL-1.5 RPSL-1.0 RSA-MD RSCPL Ruby Ruby-pty SAX-PD SAX-PD-2.0 Saxpath SCEA SchemeReport Sendmail Sendmail-8.23 Sendmail-Open-Source-1.1 SGI-B-1.0 SGI-B-1.1 SGI-B-2.0 SGI-OpenGL SGMLUG-PM SGP4 SHL-0.5 SHL-0.51 SimPL-2.0 SISSL SISSL-1.2 SL Sleepycat SMAIL-GPL SMLNJ SMPPL SNIA snprintf SOFA softSurfer Soundex Spencer-86 Spencer-94 Spencer-99 SPL-1.0 ssh-keyscan SSH-OpenSSH SSH-short SSLeay-standalone SSPL-1.0 StandardML-NJ SugarCRM-1.1.3 SUL-1.0 Sun-PPP Sun-PPP-2000 SunPro SWL swrule Symlinks TAPR-OHL-1.0 TCL TCP-wrappers TekHVC TermReadKey TGPPL-1.0 ThirdEye threeparttable TMate TORQUE-1.1 TOSL TPDL TPL-1.0 TrustedQSL TTWL TTYP0 TU-Berlin-1.0 TU-Berlin-2.0 Ubuntu-font-1.0 UCAR UCL-1.0 ulem UMich-Merit Unicode-3.0 Unicode-DFS-2015 Unicode-DFS-2016 Unicode-TOU UnixCrypt Unlicense Unlicense-libtelnet Unlicense-libwhirlpool UnRAR UPL-1.0 URT-RLE Vim Vixie-Cron VOSTROM VSL-1.0 W3C W3C-19980720 W3C-20150513 w3m Watcom-1.0 Widget-Workshop WordNet Wsuipa WTFNMFPL WTFPL wwl wxWindows X11 X11-distribute-modifications-variant X11-no-permit-persons X11-swapped Xdebug-1.03 Xerox Xfig XFree86-1.1 xinetd xkeyboard-config-Zinoviev xlock Xnet xpp XSkat xzoom YPL-1.0 YPL-1.1 Zed Zeeff Zend-2.0 Zimbra-1.3 Zimbra-1.4 Zlib zlib-acknowledgement ZPL-1.1 ZPL-2.0 ZPL-2.1 389-exception Asterisk-exception Asterisk-linking-protocols-exception Autoconf-exception-2.0 Autoconf-exception-3.0 Autoconf-exception-generic Autoconf-exception-generic-3.0 Autoconf-exception-macro Bison-exception-1.24 Bison-exception-2.2 Bootloader-exception CGAL-linking-exception Classpath-exception-2.0 Classpath-exception-2.0-short CLISP-exception-2.0 cryptsetup-OpenSSL-exception Digia-Qt-LGPL-exception-1.1 DigiRule-FOSS-exception eCos-exception-2.0 erlang-otp-linking-exception Fawkes-Runtime-exception FLTK-exception fmt-exception Font-exception-2.0 freertos-exception-2.0 GCC-exception-2.0 GCC-exception-2.0-note GCC-exception-3.1 Gmsh-exception GNAT-exception GNOME-examples-exception GNU-compiler-exception gnu-javamail-exception Google-Patent-WebM GPL-3.0-389-ds-base-exception GPL-3.0-interface-exception GPL-3.0-linking-exception GPL-3.0-linking-source-exception GPL-CC-1.0 GStreamer-exception-2005 GStreamer-exception-2008 harbour-exception i2p-gpl-java-exception Independent-modules-exception KiCad-libraries-exception kvirc-openssl-exception LGPL-3.0-linking-exception libpri-OpenH323-exception Libtool-exception Linux-syscall-note LLGPL LLVM-exception LZMA-exception mif-exception mxml-exception Nokia-Qt-exception-1.1 OCaml-LGPL-linking-exception OCCT-exception-1.0 OpenJDK-assembly-exception-1.0 openvpn-openssl-exception PCRE2-exception polyparse-exception PS-or-PDF-font-exception-20170817 QPL-1.0-INRIA-2004-exception Qt-GPL-exception-1.0 Qt-LGPL-exception-1.1 Qwt-exception-1.0 romic-exception RRDtool-FLOSS-exception-2.0 rsync-linking-exception SANE-exception SHL-2.0 SHL-2.1 Simple-Library-Usage-exception Spelling-Provider-LGPL-exception sqlitestudio-OpenSSL-exception stunnel-exception SWI-exception Swift-exception Texinfo-exception u-boot-exception-2.0 UBDL-exception Universal-FOSS-exception-1.0 vsftpd-openssl-exception WxWindows-exception-3.1 x11vnc-openssl-exception".split(' '));
const TOOL = { name: 'CRA Pathfinder SBOM', version: '1.0' };
const COMPONENT_TYPES = [
 'application',
 'framework',
 'library',
 'container',
 'platform',
 'operating-system',
 'device',
 'device-driver',
 'firmware',
 'file',
 'machine-learning-model',
 'data',
 'cryptographic-asset'
];
const SCOPES = [
 'required',
 'optional',
 'excluded'
];
const SEVERITIES = [
 'critical',
 'high',
 'medium',
 'low',
 'info',
 'none',
 'unknown'
];
const VEX_STATES = [
 'resolved',
 'resolved_with_pedigree',
 'exploitable',
 'in_triage',
 'false_positive',
 'not_affected'
];
const VEX_JUSTIFICATIONS = [
 'code_not_present',
 'code_not_reachable',
 'requires_configuration',
 'requires_dependency',
 'requires_environment',
 'protected_by_compiler',
 'protected_at_runtime',
 'protected_at_perimeter',
 'protected_by_mitigating_control'
];
const VEX_RESPONSES = [
 'can_not_fix',
 'will_not_fix',
 'update',
 'rollback',
 'workaround_available'
];
const norm = (s)=>String(s ?? '').toLowerCase().replace(/\(.*?\)|[*]/g, '').replace(/[^a-z0-9가-힣]+/g, ' ').trim();
const COMPONENT_COLS = {
 name: [
  '이름', '구성요소 이름', '부품 이름',
  'name',
  'component name',
  'package name',
  'package'
 ],
 version: [
  '버전',
  'version',
  'component version'
 ],
 type: [
  '유형',
  'type',
  'component type'
 ],
 producer: [
  '제작자', '제조사',
  'producer',
  'component producer',
  'manufacturer',
  'vendor'
 ],
 supplier: [
  '공급자',
  'supplier',
  'supplier name',
  'distributor'
 ],
 author: [
  'author',
  'authors'
 ],
 purl: [
  'purl',
  'package url'
 ],
 cpe: [
  'cpe'
 ],
 otherIds: [
  '기타 식별자',
  'other identifiers',
  'other ids',
  'other identifier',
  'swhid',
  'omnibor',
  'gitoid'
 ],
 hash: [
  '해시',
  'hash',
  'sha 256',
  'sha256',
  'checksum',
  'hash value'
 ],
 license: [
  '라이선스',
  'license',
  'licenses',
  'license expression',
  'spdx license'
 ],
 copyright: [
  '저작권',
  'copyright'
 ],
 dependsOn: [
  '의존 대상', '의존성',
  'depends on',
  'dependencies',
  'dependson'
 ],
 scope: [
  '사용 범위',
  'scope'
 ],
 sourceUrl: [
  '출처 주소',
  'source url',
  'download url',
  'download location',
  'url',
  'source'
 ],
 description: [
  '설명',
  'description'
 ],
 notes: [
  '메모',
  'notes',
  'note',
  'comment',
  'comments'
 ]
};
const VULN_COLS = {
 id: [
  '취약점 번호',
  'id',
  'vulnerability id',
  'cve',
  'cve id',
  'advisory id'
 ],
 component: [
  '영향받는 구성요소',
  'component',
  'affected component',
  'affects',
  'component name'
 ],
 severity: [
  '심각도',
  'severity'
 ],
 score: [
  'cvss 점수',
  'cvss score',
  'score'
 ],
 vector: [
  'cvss 벡터',
  'cvss vector',
  'vector'
 ],
 status: [
  '분석 상태',
  'status',
  'analysis state',
  'vex status',
  'state'
 ],
 justification: [
  '판단 근거',
  'justification'
 ],
 response: [
  '대응',
  'response',
  'responses'
 ],
 detail: [
  '상세 설명',
  'detail',
  'details',
  'analysis detail',
  'notes'
 ]
};
const PRODUCT_KEYS = {
 name: [
  '제품 이름',
  'product name',
  'name'
 ],
 version: [
  '제품 버전',
  'product version',
  'version'
 ],
 producer: [
  '제조사',
  'producer',
  'product producer',
  'manufacturer'
 ],
 supplier: [
  '공급자',
  'supplier'
 ],
 description: [
  '설명',
  'description'
 ],
 sbomAuthor: [
  'sbom 작성자',
  'sbom author',
  'author',
  'authors',
  'prepared by'
 ],
 sbomVersion: [
  'sbom 버전',
  'sbom version'
 ],
 generationContext: [
  '생성 시점',
  'generation context',
  'sbom generation context',
  'lifecycle',
  'lifecycle phase'
 ],
 type: [
  '제품 유형',
  'type',
  'product type'
 ]
};
function findKey(map, header) {
 const h = norm(header);
 if (!h) return null;
 for (const [k, aliases] of Object.entries(map))if (aliases.includes(h)) return k;
 return null;
}
const text = (v)=>{
 if (v == null) return '';
 if (v instanceof Date) return v.toISOString().slice(0, 10);
 return String(v).trim();
};
function pickSheet(sheets, names) {
 return sheets.find((s)=>names.includes(norm(s.sheet)));
}
function headerRow(data, map, required) {
 for(let r = 0; r < Math.min(data.length, 30); r++){
  const cols = {};
  (data[r] || []).forEach((h, c)=>{
   const k = findKey(map, h);
   if (k && cols[k] === undefined) cols[k] = c;
  });
  if (required.every((k)=>cols[k] !== undefined)) return {
   r,
   cols
  };
 }
 return null;
}
const PURL_RE = /^pkg:[a-z.+-][a-z0-9.+-]*\/\S+$/i;
const CPE23_RE = /^cpe:2\.3:[aho*-](:[^:\s]+){10}$/i;
const CPE22_RE = /^cpe:\/[aho]:[^\s]*$/i;
const HASH_BY_LEN = {
 40: 'SHA-1',
 64: 'SHA-256',
 96: 'SHA-384',
 128: 'SHA-512'
};
function parseHash(raw) {
 const m = raw.trim().match(/^(?:(sha-?(?:1|256|384|512))\s*[:=]\s*)?([0-9a-f]+)$/i);
 if (!m) return null;
 const alg = HASH_BY_LEN[m[2].length];
 if (!alg) return null;
 if (m[1] && m[1].replace('-', '').toLowerCase() !== alg.replace('-', '').toLowerCase()) return null;
 return {
  alg,
  content: m[2].toLowerCase()
 };
}
function licenseKind(lic) {
 if (SPDX_IDS.has(lic)) return 'id';
 const tokens = lic.replace(/[()]/g, ' ').split(/\s+/).filter(Boolean);
 if (tokens.length >= 3 && tokens.some((t)=>/^(AND|OR|WITH)$/.test(t)) && tokens.every((t)=>/^(AND|OR|WITH)$/.test(t) || SPDX_IDS.has(t.replace(/\+$/, '')) || /^LicenseRef-[A-Za-z0-9.-]+$/.test(t))) return 'expression';
 return 'name';
}
function unknownOf(v) {
 const t = v.trim().toLowerCase();
 if (/^(unknown|noassertion|n\/a|\?|모름|알 수 없음)$/.test(t)) return 'unknown';
 if (/^(withheld|redacted|confidential|비공개)$/.test(t)) return 'withheld';
 return null;
}
function lifecyclePhase(v) {
 const t = v.trim().toLowerCase().replace(/[\s_]+/g, '-');
 const map = {
  'before-build': 'pre-build',
  'pre-build': 'pre-build',
  prebuild: 'pre-build',
  source: 'pre-build',
  build: 'build',
  'after-build': 'post-build',
  'post-build': 'post-build',
  postbuild: 'post-build',
  binary: 'post-build',
  design: 'design',
  operations: 'operations',
  runtime: 'operations',
  discovery: 'discovery',
  decommission: 'decommission'
 };
 return map[t] || null;
}
const splitList = (s)=>s.split(/[,;\n]/).map((x)=>x.trim()).filter(Boolean);
const enumOf = (s)=>s.trim().toLowerCase().replace(/[\s-]+/g, '_');
function parseWorkbook(sheets, log) {
 const say = (level, t)=>log.push({
   level,
   text: t
  });
 const product = {
  name: '',
  version: '',
  producer: '',
  supplier: '',
  description: '',
  type: 'application',
  sbomAuthor: '',
  sbomVersion: '',
  generationContext: ''
 };
 const ps = pickSheet(sheets, [
  '제품', 'product',
  'product info',
  'product information'
 ]);
 if (ps) {
  for (const row of ps.data){
   const pk = (row || []).findIndex((c)=>text(c));
   const k = findKey(PRODUCT_KEYS, row?.[pk]);
   const v = text(row?.[pk + 1]);
   if (!k || !v) continue;
   product[k] = v;
  }
  say('info', M(`제품 시트: ${product.name || '(이름 없음)'} ${product.version}`.trim(), `Product sheet: ${product.name || '(no name)'} ${product.version}`.trim()));
 }
 let cs = pickSheet(sheets, [
  '구성요소', 'components',
  'component list',
  'sbom',
  'sbom components'
 ]);
 let hdr = cs && headerRow(cs.data, COMPONENT_COLS, [
  'name'
 ]);
 if (!hdr) {
  for (const s of sheets){
   const h = headerRow(s.data, COMPONENT_COLS, [
    'name',
    'version'
   ]);
   if (h) {
    cs = s;
    hdr = h;
    break;
   }
  }
 }
 if (!cs || !hdr) throw E(M('구성요소 시트를 찾지 못했습니다. 「구성요소」(또는 Components) 시트에 「이름」(또는 Name) 열이 있어야 합니다.', 'No component sheet found. Expected a "Components" sheet with at least a "Name" column.'));
 say('info', M(`구성요소: 「${cs.sheet}」 시트를 읽습니다 (제목 줄 ${hdr.r + 1}행)`, `Components: reading sheet "${cs.sheet}" (header on row ${hdr.r + 1})`));
 const components = [];
 const usedRefs = new Set();
 const seen = new Map(), numv = [];
 let blank = 0;
 const get = (row, cols, k)=>cols[k] === undefined ? '' : text(row[cols[k]]);
 for(let r = hdr.r + 1; r < cs.data.length; r++){
  const row = cs.data[r] || [];
  const g = (k)=>get(row, hdr.cols, k);
  const name = g('name');
  if (!name) {
   if (row.some((c)=>text(c))) blank++;
   continue;
  }
  const rowNo = r + 1;
  const c = {
   row: rowNo,
   ref: '',
   name,
   version: g('version'),
   type: 'library',
   producer: g('producer'),
   supplier: g('supplier'),
   author: g('author'),
   purl: '',
   cpe: '',
   otherIds: [],
   hashes: [],
   license: g('license'),
   copyright: g('copyright'),
   dependsOn: splitList(g('dependsOn')),
   scope: '',
   sourceUrl: g('sourceUrl'),
   description: g('description'),
   notes: g('notes'),
   extras: [],
   unknowns: {}
  };
  const mark = (f, v)=>{
   const u = unknownOf(v);
   if (u) c.unknowns[f] = u;
   return !!u;
  };
  if (mark('version', c.version)) c.version = '';
  if (mark('producer', c.producer)) c.producer = '';
  if (unknownOf(c.supplier)) c.supplier = '';
  if (mark('license', c.license)) c.license = '';
  if (!c.producer && c.supplier && !c.unknowns.producer) c.producer = c.supplier;
  const keep = (field, value, why)=>{
   c.extras.push({
    name: `cra-pathfinder:unparsed:${field}`,
    value
   });
   say('warn', M(`${rowNo}행 (${name}): ${why[0]} 「${value}」. 버리지 않고 속성으로 남깁니다.`, `Row ${rowNo} (${name}): ${why[1]} "${value}". Kept as a property.`));
  };
  const type = g('type').toLowerCase().replace(/\s+/g, '-');
  if (type && !COMPONENT_TYPES.includes(type)) keep('type', g('type'), ['모르는 유형', 'unknown type']);
  else if (type) c.type = type;
  const purl = g('purl');
  if (purl && !mark('identifiers', purl)) PURL_RE.test(purl) ? c.purl = purl : keep('purl', purl, ['형식이 맞지 않는 purl', 'not a valid purl']);
  const cpe = g('cpe');
  if (cpe && !mark('identifiers', cpe)) CPE23_RE.test(cpe) || CPE22_RE.test(cpe) ? c.cpe = cpe : keep('cpe', cpe, ['형식이 맞지 않는 CPE', 'not a valid CPE']);
  c.otherIds = splitList(g('otherIds')).filter((x)=>!unknownOf(x));
  if (c.purl || c.cpe || c.otherIds.length) delete c.unknowns.identifiers;
  if (!mark('hash', g('hash'))) for (const h of splitList(g('hash'))){
   const parsed = parseHash(h);
   parsed ? c.hashes.push(parsed) : keep('hash', h, ['SHA-1/256/384/512 형식이 아닌 해시', 'not a SHA-1/256/384/512 hex digest']);
  }
  const scope = g('scope').toLowerCase();
  if (scope) SCOPES.includes(scope) ? c.scope = scope : keep('scope', g('scope'), ['모르는 사용 범위', 'unknown scope']);
  if (c.sourceUrl && !/^[a-z][a-z0-9+.-]*:\/\//i.test(c.sourceUrl)) {
   keep('sourceUrl', c.sourceUrl, ['인터넷 주소가 아닌 값', 'not a URL']);
   c.sourceUrl = '';
  }
  if (!c.version && !c.unknowns.version) say('warn', M(`${rowNo}행 (${name}): 버전이 비어 있습니다. 모르면 「unknown」, 공개하지 않으면 「withheld」라고 적으십시오.`, `Row ${rowNo} (${name}): Component Version is blank. Write "unknown" or "withheld" if it is not available.`));
  const key = `${name.toLowerCase()}@${c.version.toLowerCase()}`;
  if (seen.has(key)) say('warn', M(`${rowNo}행: 「${name} ${c.version}」은(는) ${seen.get(key)}행과 겹칩니다.`, `Row ${rowNo}: "${name} ${c.version}" duplicates row ${seen.get(key)}.`));
  else seen.set(key, rowNo);
  let ref = c.purl || `${name}@${c.version || 'unknown'}`.replace(/\s+/g, '-');
  if (usedRefs.has(ref)) {
   let i = 2;
   while(usedRefs.has(`${ref}#${i}`))i++;
   ref = `${ref}#${i}`;
  }
  usedRefs.add(ref);
  c.ref = ref;
  if (typeof row[hdr.cols.version] === 'number') numv.push(rowNo);
  components.push(c);
 }
 if (!components.length) throw E(M(`「${cs.sheet}」 시트에 구성요소가 한 줄도 없습니다.`, `Sheet "${cs.sheet}" has no component rows.`));
 say('info', M(`구성요소 ${components.length}개를 읽었습니다${blank ? `. 이름이 없는 ${blank}줄은 건너뛰었습니다` : ''}`, `Components: ${components.length} read${blank ? `, rows without a name skipped: ${blank}` : ''}`));
 if (numv.length) say('warn', M(`버전이 숫자로 저장된 줄이 있습니다 (${numv.slice(0, 8).join(', ')}${numv.length > 8 ? ' …' : ''}행). 엑셀은 1.20을 1.2로 바꾸므로 셀 서식을 「텍스트」로 바꾸고 다시 적으십시오.`, `Some versions are stored as numbers (row ${numv.slice(0, 8).join(', ')}${numv.length > 8 ? ' …' : ''}). Excel turns 1.20 into 1.2, so format the cells as Text and re-enter them.`));
 const blankOf = (f, has)=>components.filter((c)=>!has(c) && !c.unknowns[f]).length;
 const nProd = blankOf('producer', (c)=>!!c.producer);
 if (nProd) say('warn', M(`제작자가 빈 구성요소가 ${nProd}개 있습니다. 모르면 「unknown」이라고 적으십시오.`, `Component producer is blank in ${nProd} row${nProd === 1 ? '' : 's'}. Write "unknown" if the provenance is unclear.`));
 const nId = blankOf('identifiers', (c)=>!!(c.purl || c.cpe || c.otherIds.length));
 if (nId) say('warn', M(`식별자(purl, CPE 등)가 없는 구성요소가 ${nId}개 있습니다. 취약점 검사 도구가 이 구성요소의 취약점을 찾기 어렵습니다.`, `${nId} row${nId === 1 ? ' has' : 's have'} no identifier (purl, CPE or other), so scanners can hardly match vulnerabilities.`));
 const nLic = blankOf('license', (c)=>!!c.license);
 if (nLic) say('warn', M(`라이선스가 빈 구성요소가 ${nLic}개 있습니다. 모르면 「unknown」이라고 적으십시오.`, `Component license is blank in ${nLic} row${nLic === 1 ? '' : 's'}. Write "unknown" if it is not known.`));
 const nHash = blankOf('hash', (c)=>c.hashes.length > 0);
 if (nHash) say('warn', M(`해시가 빈 구성요소가 ${nHash}개 있습니다. 파일이 없으면 「unknown」이라고 적으십시오.`, `Component hash is blank in ${nHash} row${nHash === 1 ? '' : 's'}. Write "unknown" if you don't have the artifact.`));
 const byName = (n)=>{
  const [nm, ver] = n.split('@').map((x)=>x.trim().toLowerCase());
  return components.filter((c)=>c.name.toLowerCase() === nm && (!ver || c.version.toLowerCase() === ver));
 };
 for (const c of components){
  const refs = [];
  for (const d of c.dependsOn){
   const hit = components.find((x)=>x.ref === d) ? [
    components.find((x)=>x.ref === d)
   ] : byName(d);
   if (hit.length === 1) refs.push(hit[0].ref);
   else if (hit.length > 1) say('warn', M(`${c.row}행 (${c.name}): 의존 대상 「${d}」이(가) 여러 개입니다. 이름@버전으로 적으십시오.`, `Row ${c.row} (${c.name}): dependency "${d}" is ambiguous; write it as name@version.`));
   else say('warn', M(`${c.row}행 (${c.name}): 의존 대상 「${d}」이(가) 구성요소 목록에 없습니다.`, `Row ${c.row} (${c.name}): dependency "${d}" is not in the component list.`));
  }
  c.dependsOn = [
   ...new Set(refs)
  ];
 }
 const vulns = [];
 const vs = pickSheet(sheets, [
  '취약점', 'vulnerabilities',
  'vulnerability',
  'vulns',
  'vex'
 ]);
 const vh = vs && headerRow(vs.data, VULN_COLS, [
  'id',
  'component'
 ]);
 if (vs && !vh) say('warn', M(`「${vs.sheet}」 시트에 취약점 번호와 영향받는 구성요소 열이 없어 건너뛰었습니다.`, `Sheet "${vs.sheet}" found but it has no "ID" + "Component" header. Skipped.`));
 if (vs && vh) {
  for(let r = vh.r + 1; r < vs.data.length; r++){
   const row = vs.data[r] || [];
   const g = (k)=>get(row, vh.cols, k);
   const id = g('id');
   if (!id) continue;
   const rowNo = r + 1;
   const v = {
    row: rowNo,
    id,
    components: [],
    severity: '',
    vector: g('vector'),
    status: '',
    justification: '',
    responses: [],
    detail: g('detail'),
    extras: []
   };
   const keep = (field, value, why)=>{
    v.extras.push({
     name: `cra-pathfinder:unparsed:${field}`,
     value
    });
    say('warn', M(`취약점 ${rowNo}행 (${id}): ${why[0]} 「${value}」. 버리지 않고 속성으로 남깁니다.`, `Vulnerability row ${rowNo} (${id}): ${why[1]} "${value}". Kept as a property.`));
   };
   for (const n of splitList(g('component'))){
    const hit = components.find((x)=>x.ref === n) ? [
     components.find((x)=>x.ref === n)
    ] : byName(n);
    if (hit.length) v.components.push(...hit.map((h)=>h.ref));
    else say('warn', M(`취약점 ${rowNo}행 (${id}): 「${n}」이(가) 구성요소 목록에 없습니다.`, `Vulnerability row ${rowNo} (${id}): component "${n}" is not in the component list.`));
   }
   const sev = g('severity').toLowerCase();
   if (sev) SEVERITIES.includes(sev) ? v.severity = sev : keep('severity', g('severity'), ['모르는 심각도', 'unknown severity']);
   const score = g('score');
   if (score) {
    const n = Number(score);
    n >= 0 && n <= 10 ? v.score = n : keep('score', score, ['0~10 범위를 벗어난 CVSS 점수', 'CVSS score must be 0-10']);
   }
   const st = g('status') && enumOf(g('status'));
   if (st) VEX_STATES.includes(st) ? v.status = st : keep('status', g('status'), ['모르는 분석 상태', 'unknown VEX status']);
   const j = g('justification') && enumOf(g('justification'));
   if (j) VEX_JUSTIFICATIONS.includes(j) ? v.justification = j : keep('justification', g('justification'), ['모르는 판단 근거', 'unknown justification']);
   for (const resp of splitList(g('response'))){
    const e = enumOf(resp);
    VEX_RESPONSES.includes(e) ? v.responses.push(e) : keep('response', resp, ['모르는 대응', 'unknown response']);
   }
   if (!v.components.length) {
    say('warn', M(`취약점 ${rowNo}행 (${id}): 맞는 구성요소가 없어 건너뛰었습니다.`, `Vulnerability row ${rowNo} (${id}): no matching component, skipped.`));
    continue;
   }
   vulns.push(v);
  }
  say('info', M(`취약점 ${vulns.length}건을 읽었습니다`, `Vulnerabilities: ${vulns.length} entr${vulns.length === 1 ? 'y' : 'ies'} read`));
 }
 return {
  product,
  components,
  vulns
 };
}
const prune = (o)=>{
 if (Array.isArray(o)) return o.map(prune).filter((x)=>!isEmpty(x));
 if (o && typeof o === 'object') {
  const out = {};
  for (const [k, v] of Object.entries(o)){
   const p = prune(v);
   if (!isEmpty(p)) out[k] = p;
  }
  return out;
 }
 return o;
};
const isEmpty = (x)=>x === '' || x == null || Array.isArray(x) && !x.length || typeof x === 'object' && !Array.isArray(x) && !Object.keys(x).length;
function cdxLicenses(lic) {
 if (!lic) return [];
 const k = licenseKind(lic);
 if (k === 'id') return [
  {
   license: {
    id: lic
   }
  }
 ];
 if (k === 'expression') return [
  {
   expression: lic
  }
 ];
 return [
  {
   license: {
    name: lic
   }
  }
 ];
}
function cvssMethod(vector) {
 if (/^CVSS:4/i.test(vector)) return 'CVSSv4';
 if (/^CVSS:3\.1/i.test(vector)) return 'CVSSv31';
 if (/^CVSS:3/i.test(vector)) return 'CVSSv3';
 if (/^AV:[LAN]\/AC:/i.test(vector)) return 'CVSSv2';
 return 'other';
}
function cdxComponent(c) {
 return prune({
  type: c.type,
  'bom-ref': c.ref,
  supplier: c.supplier || c.producer ? {
   name: c.supplier || c.producer
  } : undefined,
  manufacturer: c.producer ? {
   name: c.producer
  } : undefined,
  authors: c.author ? splitList(c.author).map((name)=>({
    name
   })) : undefined,
  name: c.name,
  version: c.version,
  description: c.description,
  scope: c.scope,
  hashes: c.hashes,
  licenses: cdxLicenses(c.license),
  copyright: c.copyright,
  cpe: c.cpe,
  purl: c.purl,
  omniborId: c.otherIds.filter((x)=>/^gitoid:/i.test(x)),
  swhid: c.otherIds.filter((x)=>/^swh:/i.test(x)),
  externalReferences: c.sourceUrl ? [
   {
    type: 'distribution',
    url: c.sourceUrl
   }
  ] : undefined,
  properties: [
   ...c.notes ? [
    {
     name: 'cra-pathfinder:notes',
     value: c.notes
    }
   ] : [],
   ...c.otherIds.filter((x)=>!/^(gitoid|swh):/i.test(x)).map((value)=>({
     name: 'cra-pathfinder:identifier',
     value
    })),
   ...Object.entries(c.unknowns).map(([f, v])=>({
     name: `cra-pathfinder:${v}`,
     value: f
    })),
   ...c.extras
  ]
 });
}
function cdxVuln(v) {
 const src = /^CVE-\d{4}-\d+$/i.test(v.id) ? {
  name: 'NVD',
  url: `https://nvd.nist.gov/vuln/detail/${v.id.toUpperCase()}`
 } : /^GHSA-/i.test(v.id) ? {
  name: 'GitHub',
  url: `https://github.com/advisories/${v.id}`
 } : undefined;
 return prune({
  'bom-ref': `vuln:${v.id}:${v.row}`,
  id: v.id,
  source: src,
  ratings: v.severity || v.score !== undefined || v.vector ? [
   {
    score: v.score,
    severity: v.severity,
    method: v.vector ? cvssMethod(v.vector) : undefined,
    vector: v.vector
   }
  ] : undefined,
  analysis: v.status || v.justification || v.responses.length || v.detail ? {
   state: v.status,
   justification: v.justification,
   response: v.responses,
   detail: v.detail
  } : undefined,
  affects: [
   ...new Set(v.components)
  ].map((ref)=>({
    ref
   })),
  properties: v.extras
 });
}
function toolEntry() {
 return {
  type: 'application',
  name: TOOL.name,
  version: TOOL.version
 };
}
function dependencyGraph(rootRef, comps) {
 const childRefs = new Set(comps.flatMap((c)=>c.dependsOn));
 const top = comps.filter((c)=>!childRefs.has(c.ref)).map((c)=>c.ref);
 return [
  {
   ref: rootRef,
   dependsOn: top.length ? top : comps.map((c)=>c.ref)
  },
  ...comps.map((c)=>({
    ref: c.ref,
    dependsOn: c.dependsOn
   }))
 ];
}
const uuid = ()=>globalThis.crypto && 'randomUUID' in globalThis.crypto ? globalThis.crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (ch)=>{
  const r = Math.random() * 16 | 0;
  return (ch === 'x' ? r : r & 3 | 8).toString(16);
 });
const nowIso = ()=>new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
function needProduct(m) {
 if (!m.product.name) throw E(M('제품 이름이 없습니다. 제품 시트나 이 화면에 적으십시오.', 'Product name is missing. Fill in the Product sheet or type it on the page.'));
}
const sbomVersionInt = (v)=>/^\d+$/.test(v.trim()) && Number(v) >= 1 ? Number(v) : 1;
function toCycloneDX(m) {
 needProduct(m);
 const root = 'product';
 const p = m.product;
 const phase = p.generationContext && lifecyclePhase(p.generationContext);
 return {
  bomFormat: 'CycloneDX',
  specVersion: '1.7',
  serialNumber: `urn:uuid:${uuid()}`,
  version: sbomVersionInt(p.sbomVersion),
  metadata: prune({
   timestamp: nowIso(),
   lifecycles: p.generationContext ? [
    phase ? {
     phase
    } : {
     name: p.generationContext
    }
   ] : undefined,
   tools: {
    components: [
     toolEntry()
    ]
   },
   authors: p.sbomAuthor ? [
    {
     name: p.sbomAuthor
    }
   ] : undefined,
   component: {
    type: COMPONENT_TYPES.includes(p.type) ? p.type : 'application',
    'bom-ref': root,
    name: p.name,
    version: p.version,
    supplier: p.supplier || p.producer ? {
     name: p.supplier || p.producer
    } : undefined,
    manufacturer: p.producer ? {
     name: p.producer
    } : undefined,
    description: p.description
   },
   manufacturer: p.producer ? {
    name: p.producer
   } : undefined,
   supplier: p.supplier || p.producer ? {
    name: p.supplier || p.producer
   } : undefined,
   properties: p.sbomVersion && sbomVersionInt(p.sbomVersion) !== Number(p.sbomVersion) ? [
    {
     name: 'cra-pathfinder:sbom-version',
     value: p.sbomVersion
    }
   ] : undefined
  }),
  components: m.components.map(cdxComponent),
  dependencies: dependencyGraph(root, m.components),
  ...m.vulns.length ? {
   vulnerabilities: m.vulns.map(cdxVuln)
  } : {}
 };
}
const spdxSafe = (s)=>s.replace(/[^A-Za-z0-9.-]+/g, '-').replace(/^-+|-+$/g, '') || 'x';
const SPDX_PURPOSE = {
 application: 'APPLICATION',
 framework: 'FRAMEWORK',
 library: 'LIBRARY',
 container: 'CONTAINER',
 platform: 'OTHER',
 'operating-system': 'OPERATING-SYSTEM',
 device: 'DEVICE',
 'device-driver': 'OTHER',
 firmware: 'FIRMWARE',
 file: 'FILE',
 'machine-learning-model': 'OTHER',
 data: 'OTHER',
 'cryptographic-asset': 'OTHER'
};
function toSPDX(m, log) {
 needProduct(m);
 const p = m.product;
 const ids = new Map();
 const used = new Set();
 const spdxId = (ref, base)=>{
  let id = `SPDXRef-${spdxSafe(base)}`;
  if (used.has(id)) {
   let i = 2;
   while(used.has(`${id}-${i}`))i++;
   id = `${id}-${i}`;
  }
  used.add(id);
  ids.set(ref, id);
  return id;
 };
 const extracted = new Map();
 const spdxLicense = (lic)=>{
  if (!lic) return 'NOASSERTION';
  const k = licenseKind(lic);
  if (k !== 'name') return lic;
  if (!extracted.has(lic)) extracted.set(lic, `LicenseRef-${spdxSafe(lic)}`);
  return extracted.get(lic);
 };
 const org = (s)=>s ? `Organization: ${s}` : 'NOASSERTION';
 const rootId = spdxId('product', `Product-${p.name}`);
 const packages = [
  prune({
   SPDXID: rootId,
   name: p.name,
   versionInfo: p.version,
   supplier: org(p.supplier || p.producer),
   originator: p.producer ? org(p.producer) : undefined,
   downloadLocation: 'NOASSERTION',
   filesAnalyzed: false,
   description: p.description,
   primaryPackagePurpose: SPDX_PURPOSE[p.type] || 'APPLICATION'
  })
 ];
 for (const c of m.components){
  const id = spdxId(c.ref, `Package-${c.name}-${c.version}`);
  packages.push(prune({
   SPDXID: id,
   name: c.name,
   versionInfo: c.version,
   supplier: org(c.supplier || c.producer),
   originator: org(c.producer),
   downloadLocation: c.sourceUrl || 'NOASSERTION',
   filesAnalyzed: false,
   checksums: c.hashes.map((h)=>({
     algorithm: h.alg.replace('-', ''),
     checksumValue: h.content
    })),
   licenseConcluded: 'NOASSERTION',
   licenseDeclared: spdxLicense(c.license),
   copyrightText: c.copyright || 'NOASSERTION',
   description: c.description,
   comment: [
    c.notes,
    ...c.extras.map((e)=>`${e.name}=${e.value}`),
    c.scope && `scope=${c.scope}`,
    ...Object.entries(c.unknowns).map(([f, v])=>`${f}: ${v}`)
   ].filter(Boolean).join('\n'),
   externalRefs: [
    ...c.purl ? [
     {
      referenceCategory: 'PACKAGE-MANAGER',
      referenceType: 'purl',
      referenceLocator: c.purl
     }
    ] : [],
    ...c.cpe ? [
     {
      referenceCategory: 'SECURITY',
      referenceType: c.cpe.startsWith('cpe:2.3') ? 'cpe23Type' : 'cpe22Type',
      referenceLocator: c.cpe
     }
    ] : [],
    ...c.otherIds.map((x)=>/^swh:/i.test(x) ? {
      referenceCategory: 'PERSISTENT-ID',
      referenceType: 'swh',
      referenceLocator: x
     } : /^gitoid:/i.test(x) ? {
      referenceCategory: 'PERSISTENT-ID',
      referenceType: 'gitoid',
      referenceLocator: x
     } : {
      referenceCategory: 'OTHER',
      referenceType: 'identifier',
      referenceLocator: x.replace(/\s+/g, '')
     })
   ],
   primaryPackagePurpose: SPDX_PURPOSE[c.type] || 'LIBRARY'
  }));
 }
 const rel = (a, type, b)=>({
   spdxElementId: a,
   relationshipType: type,
   relatedSpdxElement: b
  });
 const relationships = [
  rel('SPDXRef-DOCUMENT', 'DESCRIBES', rootId)
 ];
 for (const d of dependencyGraph('product', m.components))for (const to of d.dependsOn)relationships.push(rel(ids.get(d.ref), 'DEPENDS_ON', ids.get(to)));
 if (m.vulns.length) log.push({
  level: 'info',
  text: M('SPDX 2.3에는 취약점 칸이 없어서 취약점은 CycloneDX 파일에만 들어갑니다.', 'SPDX 2.3 has no vulnerability section, so vulnerabilities are only in the CycloneDX output.')
 });
 const name = `${p.name}-${p.version}`.replace(/\s+/g, '-');
 return prune({
  spdxVersion: 'SPDX-2.3',
  dataLicense: 'CC0-1.0',
  SPDXID: 'SPDXRef-DOCUMENT',
  name,
  documentNamespace: `https://spdx.org/spdxdocs/${encodeURIComponent(name)}-${uuid()}`,
  creationInfo: {
   created: nowIso(),
   creators: [
    `Tool: ${TOOL.name.replace(/ /g,'-')}-${TOOL.version}`,
    ...p.sbomAuthor ? [
     `Organization: ${p.sbomAuthor}`
    ] : []
   ],
   comment: [
    `SBOM version: ${p.sbomVersion || '1'}`,
    p.generationContext && `SBOM generation context: ${p.generationContext}`
   ].filter(Boolean).join('; ')
  },
  documentDescribes: undefined,
  packages,
  relationships,
  hasExtractedLicensingInfos: [
   ...extracted
  ].map(([lic, id])=>({
    licenseId: id,
    name: lic,
    extractedText: `License text not provided. Declared as: ${lic}`
   }))
 });
}
const lc = (s)=>String(s ?? '').trim().toLowerCase();
const purlCore = (p)=>lc(p).replace(/[?#].*$/, '');
function mergeCycloneDX(existing, m, log) {
 const say = (level, t)=>log.push({
   level,
   text: t
  });
 if (!existing || existing.bomFormat !== 'CycloneDX') throw E(M('합칠 파일이 CycloneDX JSON 형식이 아닙니다.', 'The file to merge into is not a CycloneDX JSON BOM.'));
 const bom = structuredClone(existing);
 const from = bom.specVersion;
 if (from !== '1.7') say('info', M(`기존 파일은 CycloneDX ${from}이며, 합친 결과는 1.7로 저장합니다.`, `Existing BOM is CycloneDX ${from}; the merged result is written as 1.7.`));
 bom.specVersion = '1.7';
 if (bom.$schema) bom.$schema = 'http://cyclonedx.org/schema/bom-1.7.schema.json';
 bom.serialNumber = bom.serialNumber || `urn:uuid:${uuid()}`;
 bom.version = (Number(bom.version) || 1) + 1;
 bom.metadata = bom.metadata || {};
 bom.metadata.timestamp = nowIso();
 const tools = bom.metadata.tools;
 if (Array.isArray(tools)) {
  bom.metadata.tools = {
   components: tools.map((t)=>prune({
     type: 'application',
     name: t.name || 'unknown',
     version: t.version,
     supplier: t.vendor ? {
      name: t.vendor
     } : undefined
    }))
  };
 } else if (!tools) bom.metadata.tools = {
  components: []
 };
 bom.metadata.tools.components = bom.metadata.tools.components || [];
 bom.metadata.tools.components.push(toolEntry());
 if (m.product.name && !bom.metadata.component) {
  bom.metadata.component = prune({
   type: 'application',
   'bom-ref': 'product',
   name: m.product.name,
   version: m.product.version
  });
 }
 const all = [];
 const walk = (arr)=>(arr || []).forEach((c)=>{
   all.push(c);
   walk(c.components);
  });
 bom.components = bom.components || [];
 walk(bom.components);
 const refs = new Set(all.map((c)=>c['bom-ref']).filter(Boolean));
 const refMap = new Map(), fresh = new Set();
 let updated = 0, added = 0;
 for (const c of m.components){
  const hit = c.purl && all.find((x)=>x.purl && purlCore(x.purl) === purlCore(c.purl)) || c.cpe && all.find((x)=>x.cpe && lc(x.cpe) === lc(c.cpe)) || all.find((x)=>lc(x.name) === lc(c.name) && lc(x.version) === lc(c.version));
  const mine = cdxComponent(c);
  if (hit) {
   const keepRef = hit['bom-ref'];
   for (const [k, v] of Object.entries(mine)){
    if (k === 'bom-ref') continue;
    if (k === 'properties') hit.properties = [
     ...hit.properties || [],
     ...v
    ];
    else if (k === 'hashes') {
     const have = new Set((hit.hashes || []).map((h)=>h.alg + h.content));
     hit.hashes = [
      ...hit.hashes || [],
      ...v.filter((h)=>!have.has(h.alg + h.content))
     ];
    } else hit[k] = v;
   }
   if (!keepRef) {
    hit['bom-ref'] = c.ref;
    refs.add(c.ref);
   }
   hit.properties = [
    ...hit.properties || [],
    {
     name: 'cra-pathfinder:merged',
     value: `workbook row ${c.row}`
    }
   ];
   refMap.set(c.ref, hit['bom-ref']);
   updated++;
  } else {
   let ref = c.ref;
   if (refs.has(ref)) {
    let i = 2;
    while(refs.has(`${ref}#${i}`))i++;
    ref = `${ref}#${i}`;
   }
   refs.add(ref);
   mine['bom-ref'] = ref;
   mine.properties = [
    ...mine.properties || [],
    {
     name: 'cra-pathfinder:added',
     value: `workbook row ${c.row}`
    }
   ];
   bom.components.push(mine);
   all.push(mine);
   refMap.set(c.ref, ref);
   fresh.add(ref);
   added++;
  }
 }
 const scannerOnly = all.length - updated - added;
 say('info', M(`합치기: 서로 맞는 ${updated}개를 갱신하고, 엑셀에만 있는 ${added}개를 더하고, 기존 파일에만 있는 ${scannerOnly}개는 그대로 두었습니다`, `Merge: ${updated} matched & updated, ${added} added from the workbook, ${scannerOnly} scanner-only kept`));
 const groups = new Map();
 for (const c of all){
  const k = lc(c.name);
  groups.set(k, [
   ...groups.get(k) || [],
   c
  ]);
 }
 for (const [, g] of groups){
  if (g.length > 1) say('warn', M(`중복일 수 있습니다: 「${g[0].name}」이(가) ${g.length}번 나옵니다 (버전: ${g.map((x)=>x.version || '?').join(', ')}). 확인하십시오.`, `Possible duplicate: "${g[0].name}" appears ${g.length}x (versions: ${g.map((x)=>x.version || '?').join(', ')}). Please review.`));
 }
 bom.dependencies = bom.dependencies || [];
 for (const c of m.components){
  if (!c.dependsOn.length) continue;
  const ref = refMap.get(c.ref);
  let d = bom.dependencies.find((x)=>x.ref === ref);
  if (!d) {
   d = {
    ref,
    dependsOn: []
   };
   bom.dependencies.push(d);
  }
  d.dependsOn = [
   ...new Set([
    ...d.dependsOn || [],
    ...c.dependsOn.map((r)=>refMap.get(r))
   ])
  ];
 }
 const rootRef = bom.metadata.component && (bom.metadata.component['bom-ref'] || (bom.metadata.component['bom-ref'] = 'product'));
 if (rootRef) {
  const kids = new Set(m.components.flatMap((c)=>c.dependsOn).map((r)=>refMap.get(r)));
  const top = [...fresh].filter((x)=>!kids.has(x));
  if (top.length) {
   let d = bom.dependencies.find((x)=>x.ref === rootRef);
   if (!d) bom.dependencies.push(d = { ref: rootRef, dependsOn: [] });
   d.dependsOn = [...new Set([...d.dependsOn || [], ...top])];
  }
 }
 if (m.vulns.length) {
  bom.vulnerabilities = bom.vulnerabilities || [];
  let vu = 0, va = 0;
  for (const v of m.vulns){
   const mapped = {
    ...v,
    components: v.components.map((r)=>refMap.get(r))
   };
   const mine = cdxVuln(mapped);
   const hit = bom.vulnerabilities.find((x)=>lc(x.id) === lc(v.id) && (x.affects || []).some((a)=>mapped.components.includes(a.ref)));
   if (hit) {
    if (mine.analysis) hit.analysis = mine.analysis;
    if (mine.ratings && !hit.ratings) hit.ratings = mine.ratings;
    vu++;
   } else {
    const bref = new Set(bom.vulnerabilities.map((x)=>x['bom-ref']));
    if (bref.has(mine['bom-ref'])) mine['bom-ref'] += `:${uuid().slice(0, 8)}`;
    bom.vulnerabilities.push(mine);
    va++;
   }
  }
  say('info', M(`취약점: ${vu}건 갱신, ${va}건 추가`, `Vulnerabilities: ${vu} updated, ${va} added`));
 }
 return bom;
}

return{COMPONENT_TYPES,parseWorkbook,toCycloneDX,toSPDX,mergeCycloneDX,licenseKind,M,E}})();
/* minimal .xlsx reader (no library) */
async function xlsxR(buf){
 const u=new Uint8Array(buf),dv=new DataView(buf),bad=(ko,en)=>SBG.E(SBG.M(ko,en)),notX=()=>bad('엑셀(.xlsx) 파일로 읽을 수 없습니다. 예전 형식(.xls)이거나 암호가 걸린 파일이면 .xlsx로 다시 저장하십시오.','This is not a readable .xlsx workbook. If it is an old .xls or password-protected file, save it again as .xlsx.');
 if(u.length>30e6)throw bad('파일이 30MB보다 큽니다.','The file is larger than 30 MB.');
 let e=u.length-22;while(e>=0&&e>u.length-65600&&dv.getUint32(e,true)!==0x06054b50)e--;
 if(e<0||u.length<22||dv.getUint32(e,true)!==0x06054b50)throw notX();
 const F=new Map(),D=new TextDecoder();let p=dv.getUint32(e+16,true),tot=0;
 for(let i=dv.getUint16(e+10,true);i>0&&p+46<=u.length&&dv.getUint32(p,true)===0x02014b50;i--){const nl=dv.getUint16(p+28,true);F.set(D.decode(u.subarray(p+46,p+46+nl)).replace(/^\//,''),{m:dv.getUint16(p+10,true),c:dv.getUint32(p+20,true),o:dv.getUint32(p+42,true)});p+=46+nl+dv.getUint16(p+30,true)+dv.getUint16(p+32,true)}
 const rd=async n=>{const f=F.get(n);if(!f)return null;const s=f.o+30+dv.getUint16(f.o+26,true)+dv.getUint16(f.o+28,true),raw=u.subarray(s,s+f.c),out=[];
  if(f.m===0){out.push(raw)}else{if(f.m!==8)throw notX();const r=new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();for(;;){const{done,value}=await r.read();if(done)break;tot+=value.length;if(tot>200e6){r.cancel();throw bad('압축을 푼 크기가 너무 큽니다.','The workbook is too large once unpacked.')}out.push(value)}}
  const d=new DOMParser().parseFromString(await new Blob(out).text(),'application/xml');if(d.getElementsByTagName('parsererror').length)throw notX();return d};
 const T=(d,n)=>d?[...d.getElementsByTagNameNS('*',n)]:[],tx=el=>T(el,'t').filter(x=>x.parentNode.localName!=='rPh').map(x=>x.textContent).join('');
 const RNS='http://schemas.openxmlformats.org/officeDocument/2006/relationships',RNS2='http://purl.oclc.org/ooxml/officeDocument/relationships';
 const wb=await rd('xl/workbook.xml'),rel=await rd('xl/_rels/workbook.xml.rels');if(!wb||!rel)throw notX();
 const RL={};T(rel,'Relationship').forEach(x=>RL[x.getAttribute('Id')]=x.getAttribute('Target'));
 const path=x=>x.startsWith('/')?x.slice(1):'xl/'+x.replace(/^\.\//,''),ssn=Object.values(RL).find(x=>/sharedStrings\.xml$/i.test(x)),stn=Object.values(RL).find(x=>/styles\.xml$/i.test(x));
 const SS=ssn?T(await rd(path(ssn)),'si').map(tx):[],sty=stn?await rd(path(stn)):null;
 const cf={};T(sty,'numFmt').forEach(x=>cf[x.getAttribute('numFmtId')]=/[ymd]/i.test((x.getAttribute('formatCode')||'').replace(/"[^"]*"|\[[^\]]*\]|\\./g,'')));
 const xfs=T(T(sty,'cellXfs')[0],'xf').map(x=>{const n=+x.getAttribute('numFmtId');return n>=14&&n<=22||n>=27&&n<=36||n>=50&&n<=58||!!cf[n]});
 const d1904=/^(1|true)$/.test(T(wb,'workbookPr')[0]?.getAttribute('date1904')||'');
 const out=[];
 for(const s of T(wb,'sheet')){const t0=RL[s.getAttributeNS(RNS,'id')||s.getAttributeNS(RNS2,'id')];if(!t0||!/worksheets\//.test(t0))continue;const d=await rd(path(t0));if(!d)continue;const data=[];let ri=0;
  for(const row of T(d,'row')){ri=+row.getAttribute('r')||ri+1;if(ri>100000)break;const a=[];let ci=-1;
   for(const c of row.children){if(c.localName!=='c')continue;const m=(c.getAttribute('r')||'').match(/^[A-Z]+/);ci=m?[...m[0]].reduce((n,z)=>n*26+z.charCodeAt(0)-64,0)-1:ci+1;
    const ty=c.getAttribute('t'),v=T(c,'v')[0]?.textContent;let q=null;
    if(ty==='s')q=SS[+v]??null;else if(ty==='inlineStr')q=tx(c);else if(v==null||ty==='e')q=null;else if(ty==='b')q=v==='1';else if(ty==='str'||ty==='d')q=v;
    else{q=Number(v);if(xfs[+c.getAttribute('s')])q=new Date(Math.round((q-25569+(d1904?1462:0))*864e5))}
    if(ci<200)a[ci]=q}
   data[ri-1]=a}
  for(let i=0;i<data.length;i++)if(!data[i])data[i]=[];
  out.push({sheet:s.getAttribute('name')||'',data})}
 return out}

/* SBOM page */
let SB=null;
const sbNew=()=>({pid:P.cur,fmt:'cdx',merge:false,pn:P.items[P.cur].name||'',pv:'',fn:'',ft:false});
const SBS=()=>SB&&SB.pid===P.cur?SB:(SB=sbNew());
const sbL=m=>Array.isArray(m)?t(m[0],m[1]):m;
const sbBase=b=>(b.ft&&b.fn.trim()||[b.pn,b.pv].filter(Boolean).join('-')||'sbom').replace(/\.(cdx|spdx)?\.?json$/i,'').replace(/[\\/:*?"<>|\s]+/g,'_');
function sbTpl(){
 const ty=S.scope.prod==='hw'?'device':S.scope.prod==='comp'?'':'application',co=(S.dc||{}).mname||(S.rp||{}).co||'',c=(n,w,m)=>[n,w,m];
 const CC=[[t('이름*','Name*'),22],[t('버전*','Version*'),12,1],[t('제작자*','Producer*'),24],['PURL*',34],['CPE*',34],[t('기타 식별자*','Other Identifiers*'),18],[t('해시*','Hash*'),30],[t('라이선스*','License*'),18,1],[t('의존 대상*','Depends On*'),22],[t('유형','Type'),14,1],[t('공급자','Supplier'),18],[t('사용 범위','Scope'),12,1],[t('출처 주소','Source URL'),28],[t('저작권','Copyright'),20],[t('설명','Description'),26],[t('메모','Notes'),24]];
 const VC=[[t('취약점 번호','ID'),18,1],[t('영향받는 구성요소','Component'),24],[t('심각도','Severity'),12,1],[t('CVSS 점수','CVSS Score'),12,1],[t('CVSS 벡터','CVSS Vector'),40],[t('분석 상태','Status'),18,1],[t('판단 근거','Justification'),26],[t('대응','Response'),20],[t('상세 설명','Detail'),40]];
 const blank=(n,k)=>Array.from({length:n},()=>Array(k).fill(''));
 const ex=[['OpenSSL','3.0.13','OpenSSL Software Foundation','pkg:generic/openssl@3.0.13','cpe:2.3:a:openssl:openssl:3.0.13:*:*:*:*:*:*:*','','unknown','Apache-2.0','zlib','library','','required','https://www.openssl.org/source/','',t('통신 암호화 라이브러리','TLS and crypto library'),''],['zlib','1.3.1','zlib','pkg:generic/zlib@1.3.1','cpe:2.3:a:zlib:zlib:1.3.1:*:*:*:*:*:*:*','','unknown','Zlib','','library','','required','https://zlib.net/','',t('압축 라이브러리','Compression library'),''],['in-house-utils','2.4.0',t('우리 회사','Our company'),'','','LIB-0042','withheld','Proprietary License','OpenSSL','library','','required','','',t('자체 개발 라이브러리','In-house library'),t('외부에 공개하지 않아 PURL 없음','Not published, so no PURL')]];
 return xlsxB([
  {name:t('제품','Product'),title:t('SBOM 작성표: 제품','SBOM workbook: product'),meta:[[t('작성 방법','How to'),t('값 칸만 채우십시오. *는 CISA 2026 SBOM 최소 요소입니다.','Fill in the Value column only. * marks a CISA 2026 SBOM minimum element.')]],cols:[[t('항목','Field'),22],[t('값','Value'),36],[t('설명','Note'),52]],rows:[
   [t('제품 이름*','Product Name*'),P.items[P.cur].name||'',t('이 사이트에 저장한 제품 이름','The product name saved on this site')],[t('제품 버전*','Product Version*'),'',t('예: 1.0.0','e.g. 1.0.0')],[t('제조사*','Producer*'),co,''],[t('SBOM 작성자*','SBOM Author*'),co,t('SBOM을 만든 회사나 부서','The entity that creates the SBOM')],[t('SBOM 버전*','SBOM Version*'),'1',t('고쳐서 다시 낼 때마다 1씩 올립니다','Increase by 1 for each new revision')],[t('생성 시점*','Generation Context*'),'',t('before build(소스 기준), build(빌드 중), after build(완성된 파일 기준) 중 하나','One of: before build (from source), build (during the build), after build (from the finished file)')],[t('제품 유형','Product Type'),ty,'application, firmware, device …'],[t('공급자','Supplier'),'',t('제조사와 다를 때만','Only if different from the producer')],[t('설명','Description'),'','']]},
  {name:t('구성요소','Components'),title:t('SBOM 작성표: 구성요소','SBOM workbook: components'),meta:[[t('작성 방법','How to'),t('구성요소 하나에 한 줄씩 적으십시오. 꼭 필요한 칸은 이름뿐이지만, *는 가능한 한 채우고 모르면 unknown, 공개하지 않으면 withheld라고 적으십시오. 보기는 「예시」 시트에 있습니다.','One row per component. Only the name is strictly required, but fill in the * columns where you can. Write unknown if you do not know a value and withheld if you choose not to share it. See the Example sheet.')]],cols:CC,rows:blank(40,16)},
  {name:t('취약점','Vulnerabilities'),title:t('SBOM 작성표: 취약점 (선택)','SBOM workbook: vulnerabilities (optional)'),meta:[[t('작성 방법','How to'),t('이미 확인한 취약점의 분석 결과를 남길 때만 적으십시오. CycloneDX 파일에만 들어갑니다.','Only if you want to record the analysis of known vulnerabilities. Written to CycloneDX only.')]],cols:VC,rows:blank(15,9)},
  {name:t('예시','Example'),title:t('구성요소 작성 예시','Example component rows'),meta:[[t('안내','Note'),t('이 시트는 변환하지 않습니다.','This sheet is not converted.')]],cols:CC,rows:ex},
  {name:t('작성 안내','Guide'),title:t('칸별 작성 안내','What to enter'),meta:[],cols:[[t('칸','Column'),20],[t('넣을 값','Value'),90]],rows:[
   ['PURL',t('패키지 주소. 예: pkg:npm/express@4.21.2, pkg:generic/zlib@1.3.1','Package URL, e.g. pkg:npm/express@4.21.2, pkg:generic/zlib@1.3.1')],['CPE','cpe:2.3:a:openssl:openssl:3.0.13:*:*:*:*:*:*:*'],[t('기타 식별자','Other Identifiers'),t('SWHID(swh:1:…), OmniBOR(gitoid:…), 사내 관리 번호. 쉼표로 구분','SWHID (swh:1:…), OmniBOR (gitoid:…) or internal IDs, separated by commas')],[t('해시','Hash'),t('파일의 SHA-1, 256, 384, 512 값. 종류는 길이로 알아냅니다','SHA-1, 256, 384 or 512 of the file. The algorithm is detected from the length')],[t('라이선스','License'),t('SPDX 이름(MIT), 조합(MIT OR Apache-2.0) 또는 자유롭게 적은 이름','SPDX ID (MIT), expression (MIT OR Apache-2.0) or a free-text name')],[t('의존 대상','Depends On'),t('이 구성요소가 쓰는 다른 구성요소의 이름. 쉼표로 구분하고, 같은 이름이 둘이면 이름@버전','Names of the components this one uses, separated by commas. Use name@version if a name appears twice')],[t('유형','Type'),SBG.COMPONENT_TYPES.join(', ')],[t('사용 범위','Scope'),'required, optional, excluded'],[t('심각도','Severity'),'critical, high, medium, low, info, none, unknown'],[t('분석 상태','Status'),'resolved, resolved_with_pedigree, exploitable, in_triage, false_positive, not_affected'],[t('판단 근거','Justification'),'code_not_present, code_not_reachable, requires_configuration, requires_dependency, requires_environment, protected_by_compiler, protected_at_runtime, protected_at_perimeter, protected_by_mitigating_control'],[t('대응','Response'),'can_not_fix, will_not_fix, update, rollback, workaround_available']]}])}
async function sbPick(k,f){const b=SBS();if(!f)return;b.out=b.err=null;
 if(k==='j'){b.jf=f;render();return}
 b.xf=f.name;b.sheets=null;render();
 try{const sh=await xlsxR(await f.arrayBuffer());b.sheets=sh;try{const m=SBG.parseWorkbook(sh,[]).product;if(m.name)b.pn=m.name;if(m.version)b.pv=m.version}catch(_){}}
 catch(e){b.xf='';b.err=e.m||SBG.M('엑셀(.xlsx) 파일로 읽을 수 없습니다.','This file could not be read as an .xlsx workbook.')}
 if(SB===b&&cur==='make-sbom')render()}
async function sbRun(){const b=SBS(),E=SBG.E,M=SBG.M,log=[];b.out=b.err=null;
 try{if(!b.sheets)throw E(M('SBOM 작성표(.xlsx)를 먼저 고르십시오.','Choose the SBOM workbook (.xlsx) first.'));if(b.merge&&!b.jf)throw E(M('합칠 CycloneDX JSON 파일을 고르십시오.','Choose the CycloneDX JSON file to merge into.'));
  const m=SBG.parseWorkbook(b.sheets,log);if(b.pn.trim())m.product.name=b.pn.trim();if(b.pv.trim())m.product.version=b.pv.trim();
  if(!m.product.name&&!b.merge)throw E(M('제품 이름을 적으십시오.','Enter the product name.'));if(!m.product.version&&!b.merge)log.push({level:'warn',text:M('제품 버전이 비어 있습니다.','The product version is blank.')});
  const n=sbBase(b),fs=[];
  if(b.merge){let j;try{j=JSON.parse((await b.jf.text()).replace(/^\ufeff/,''))}catch(_){throw E(M('합칠 파일이 올바른 JSON이 아닙니다.','The file to merge into is not valid JSON.'))}fs.push(['CycloneDX 1.7',n+'.cdx.json',SBG.mergeCycloneDX(j,m,log)])}
  else{if(b.fmt!=='spdx')fs.push(['CycloneDX 1.7',n+'.cdx.json',SBG.toCycloneDX(m)]);if(b.fmt!=='cdx')fs.push(['SPDX 2.3',n+'.spdx.json',SBG.toSPDX(m,log)])}
  b.out={m,log,merged:b.merge,fs:fs.map(([l,f,d])=>[l,f,JSON.stringify(d,null,2)])}}
 catch(e){b.err=e.m||SBG.M('변환하지 못했습니다: '+e.message,'Conversion failed: '+e.message);b.elog=log.filter(x=>x.level==='warn')}
 if(SB!==b||cur!=='make-sbom')return;render();const o=$('sb-out');if(o)o.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
function sbMin(m,fs){const p=m.product,n=m.components.length,C=(f,has)=>{const a=m.components.filter(has).length,u=f?m.components.filter(c=>!has(c)&&c.unknowns[f]).length:0,z=n-a-u;return[z?(a+u?'part':'miss'):'ok',t(`${n}개 중 ${a}개 작성`,`${a} of ${n} filled`)+(u?t(`, ${u}개 모름 또는 비공개`,`, ${u} unknown or withheld`):'')+(z?t(`, ${z}개 비어 있음`,`, ${z} blank`):'')]},V=(v,ko,en)=>[v?'ok':'miss',v?esc(v):t(ko,en)],A=v=>['auto',v];
 return[[t('SBOM 작성자','SBOM author'),...V(p.sbomAuthor,'제품 시트에 적으십시오','Add it to the Product sheet')],[t('SBOM 작성자 서명','SBOM author signature'),'na',t('이 도구는 서명하지 않습니다. 파일을 만든 뒤 따로 서명하십시오','Not added here. Sign the file separately')],[t('SBOM 형식 이름과 버전','SBOM data format name and version'),...A(fs.map(x=>x[0]).join(', '))],[t('SBOM 생성 시점','SBOM generation context'),...V(p.generationContext,'제품 시트에 적으십시오','Add it to the Product sheet')],[t('SBOM 작성 시각','SBOM timestamp'),...A(t('만든 시각이 들어갑니다','Set to the time of creation'))],[t('SBOM 도구 이름과 버전','SBOM tool name and version'),...A('CRA Pathfinder SBOM 1.0')],[t('SBOM 버전','SBOM version'),p.sbomVersion?'ok':'auto',esc(p.sbomVersion||'1')],
 [t('구성요소 이름','Component name'),...C(null,c=>c.name)],[t('구성요소 버전','Component version'),...C('version',c=>c.version)],[t('구성요소 제작자','Component producer'),...C('producer',c=>c.producer)],[t('구성요소 식별자','Component identifiers'),...C('identifiers',c=>c.purl||c.cpe||c.otherIds.length)],[t('구성요소 해시와 알고리즘','Component hash value and algorithm'),...C('hash',c=>c.hashes.length)],[t('구성요소 라이선스','Component license'),...C('license',c=>c.license)],[t('구성요소 의존 관계','Component dependency relationship'),...(d=>n>1&&!d?['part',t('의존 대상을 적은 구성요소가 없어 모두 제품에 바로 연결했습니다','No dependencies entered, so every component is attached directly to the product')]:['ok',t(`${d}개에 의존 대상을 적었습니다`,`${d} with dependencies entered`)])(m.components.filter(c=>c.dependsOn.length).length)]]}
function sbOut(){const b=SBS();if(b.err)return vbox({v:'no',h:t('SBOM을 만들지 못했습니다','The SBOM was not created'),p:esc(sbL(b.err))})+(b.elog&&b.elog.length?`<div class="q"><ul class="plain">${b.elog.slice(0,50).map(x=>`<li>${esc(sbL(x.text))}</li>`).join('')}</ul></div>`:'');
 if(!b.out)return '';const {m,log,fs}=b.out,w=log.filter(x=>x.level==='warn'),inf=log.filter(x=>x.level==='info'),dep=new Set(m.components.flatMap(c=>c.dependsOn)),top=m.components.filter(c=>!dep.has(c.ref)).length||m.components.length,un=(c,f)=>c.unknowns[f]?`<i>${c.unknowns[f]}</i>`:'-';
 const IC={ok:['done',t('작성','Filled')],auto:['wip',t('자동','Automatic')],part:['rev',t('일부 비어 있음','Partly blank')],miss:['bad',t('비어 있음','Blank')],na:['no',t('직접 처리','Do it yourself')]};
 return vbox({v:'ok',h:t('SBOM을 만들었습니다','SBOM created'),p:t(`구성요소 ${m.components.length}개, 취약점 ${m.vulns.length}건, 확인할 점 ${w.length}건`,`${m.components.length} component${m.components.length===1?'':'s'}, ${m.vulns.length} vulnerabilit${m.vulns.length===1?'y':'ies'}, ${w.length} point${w.length===1?'':'s'} to check`)+(b.out.merged?t('. 숫자와 아래 표는 엑셀에 적은 내용 기준입니다.','. The numbers and tables cover your workbook only.'):'')})+
 `<div class="nav sbdl">${fs.map((f,i)=>`<button type="button" class="btn pri" data-sbdl="${i}">${t(f[0]+' 저장','Save '+f[0])}</button>`).join('')}<button type="button" class="btn" data-act="sbev">${t('증적 목록표에 파일 이름 적기','Add file name to evidence register')}</button></div>
 ${w.length?`<div class="q"><h3>${t('확인할 점','Points to check')}</h3><ul class="plain">${w.slice(0,100).map(x=>`<li>${esc(sbL(x.text))}</li>`).join('')}${w.length>100?`<li>${t(`그 밖에 ${w.length-100}건`,`${w.length-100} more`)}</li>`:''}</ul></div>`:''}
 <div class="q"><h3>${t('CRA가 요구하는 것','What the CRA requires')}<span class="ref">${t('부속서 I 제2부 1호','Annex I Part II (1)')}</span></h3><table class="rt"><tbody><tr><th>${t('흔히 쓰는 기계 판독 형식','Commonly used, machine-readable format')}</th><td><b>${fs.map(f=>f[0]).join(', ')}</b></td></tr><tr><th>${t('최소한 최상위 의존성','At least the top-level dependencies')}</th><td><b>${b.out.merged?t('합친 파일에서 확인하십시오','Check in the merged file'):t(`제품에 바로 연결된 구성요소 ${top}개`,`${top} component${top===1?'':'s'} attached directly to the product`)}</b><small>${t('빠진 구성요소가 있는지는 이 도구가 알 수 없으므로 직접 확인하십시오.','This tool cannot tell whether a component is missing, so check the list yourself.')}</small></td></tr></tbody></table></div>
 <div class="q"><h3>${t('SBOM 최소 요소 점검 (권고)','SBOM minimum elements check (recommended)')}</h3><p class="help">${t('미국 CISA와 여러 나라 기관이 2026년 7월에 낸 권고 기준입니다. CRA 의무는 아니지만 채울수록 취약점을 찾고 관리하기 쉽습니다.','Guidance published in July 2026 by CISA and partner agencies. It is not a CRA obligation, but the more you fill in, the easier vulnerabilities are to find and manage.')}</p><div class="sbt"><table class="rtab"><tr><th>${t('요소','Element')}</th><th>${t('상태','Status')}</th><th>${t('내용','Detail')}</th></tr>${sbMin(m,fs).map(([a,s,d])=>`<tr><td>${a}</td><td><span class="evs s-${IC[s][0]}">${IC[s][1]}</span></td><td>${d}</td></tr>`).join('')}</table></div></div>
 <details class="q sbd"><summary>${t('읽은 구성요소 보기','Show the components read')} (${m.components.length})</summary><div class="sbt"><table class="rtab"><tr>${[t('이름','Name'),t('버전','Version'),t('제작자','Producer'),t('라이선스','License'),t('식별자','Identifier'),t('해시','Hash')].map(x=>`<th>${x}</th>`).join('')}</tr>${m.components.slice(0,300).map(c=>`<tr><td>${esc(c.name)}</td><td>${c.version?esc(c.version):un(c,'version')}</td><td>${c.producer?esc(c.producer):un(c,'producer')}</td><td>${c.license?esc(c.license):un(c,'license')}</td><td>${[c.purl&&'PURL',c.cpe&&'CPE',c.otherIds.length&&t('기타','Other')].filter(Boolean).join(', ')||un(c,'identifiers')}</td><td>${c.hashes.map(h=>h.alg).join(', ')||un(c,'hash')}</td></tr>`).join('')}</table></div>${m.components.length>300?`<p class="help">${t('앞의 300개만 보입니다. 파일에는 모두 들어 있습니다.','Showing the first 300. The file contains all of them.')}</p>`:''}<ul class="plain">${inf.map(x=>`<li>${esc(sbL(x.text))}</li>`).join('')}</ul></details>`}
function sbomHTML(){const b=SBS(),dz=(k,acc,nm,tx)=>`<label class="sbdrop${nm?' has':''}" data-sbdrop="${k}"><input type="file" data-sbf="${k}" accept="${acc}"><b>${nm?esc(nm):tx}</b><small>${nm?t('다른 파일로 바꾸려면 누르십시오','Click to choose a different file'):t('파일을 끌어다 놓거나 눌러서 고르십시오','Drop a file here or click to choose')}</small></label>`,F=b.merge?'cdx':b.fmt,sg=(v,l)=>`<button type="button" data-sbfmt="${v}" aria-pressed="${F===v}"${b.merge?' disabled':''}>${l}</button>`;
 return `<h2>${t('SBOM 만들기','Create an SBOM')}<span class="ref">${t('부속서 I 제2부 1호, 부속서 VII 2호 b','Annex I Part II (1), Annex VII 2(b)')}</span></h2><p class="lead">${t('엑셀에 적은 소프트웨어 구성요소 목록을 표준 형식의 SBOM(소프트웨어 자재 명세서) 파일로 바꿉니다. 파일은 이 브라우저 안에서만 처리되며 서버로 보내지 않습니다.','Turns a component list written in Excel into a standard SBOM (software bill of materials) file. Your files are processed only in this browser and are never sent to a server.')}</p>
 <div class="q"><h3>1. ${t('작성표 받기','Get the workbook')}</h3><p class="help">${t('이 제품의 이름이 들어간 엑셀 작성표입니다. 구성요소를 한 줄에 하나씩 적으십시오. 열 이름이 비슷하면 직접 만든 목록도 읽을 수 있습니다.','An Excel workbook with this product\'s name filled in. Enter one component per row. Your own list also works if its column names are similar.')}</p><button type="button" class="btn" data-act="sbtpl">${t('SBOM 작성표 엑셀 저장','Save SBOM workbook')}</button></div>
 <div class="q"><h3>2. ${t('채운 작성표 넣기','Add the completed workbook')}</h3>${dz('x','.xlsx,.xlsm',b.xf,t('SBOM 작성표 (.xlsx)','SBOM workbook (.xlsx)'))}</div>
 <div class="q"><h3>3. ${t('만들 파일 정하기','Choose the output')}</h3><div class="dcform"><label class="dcf"><span>${t('제품 이름','Product name')}</span><input type="text" id="sb-pn" data-sbi="pn" maxlength="120" value="${esc(b.pn)}"></label><label class="dcf"><span>${t('제품 버전','Product version')}</span><input type="text" id="sb-pv" data-sbi="pv" maxlength="60" placeholder="1.0.0" value="${esc(b.pv)}"></label><div class="dcf"><span>${t('형식','Format')}</span><div class="seg">${sg('cdx','CycloneDX 1.7')}${sg('spdx','SPDX 2.3')}${sg('both',t('둘 다','Both'))}</div></div><label class="dcf"><span>${t('파일 이름','File name')}</span><input type="text" id="sb-fn" data-sbi="fn" maxlength="120" value="${esc(b.ft?b.fn:'')}" placeholder="${esc(sbBase({...b,ft:false}))}"></label></div>
 <label class="sbck"><input type="checkbox" id="sb-mg"${b.merge?' checked':''}><span>${t('이미 있는 CycloneDX 파일에 합치기 (선택)','Merge into an existing CycloneDX file (optional)')}<small>${t('검사 도구가 만든 SBOM에 엑셀 내용을 더합니다. 같은 구성요소는 엑셀 값이 우선하며, 결과는 CycloneDX로만 나옵니다.','Adds your workbook to an SBOM made by a scanner. For matching components the workbook wins. The result is CycloneDX only.')}</small></span></label>${b.merge?dz('j','.json',b.jf&&b.jf.name,t('기존 CycloneDX 파일 (.json)','Existing CycloneDX file (.json)')):''}</div>
 <div class="nav"><button type="button" class="btn" data-act="sbclr" style="border-style:dashed">${t('모두 지우기','Clear all')}</button><button type="button" class="btn pri" data-act="sbrun">${t('SBOM 만들기','Create SBOM')}</button></div><div id="sb-out">${sbOut()}</div>`}
function asideSbom(){return `<div class="box"><h3>${t('알아 두기','Good to know')}</h3><ul><li>${t('SBOM은 공개 의무가 없습니다. 기술문서에 넣어 두고, 시장 감시 당국이 이유를 밝혀 요청하면 제출합니다(부속서 VII 8호).','You do not have to publish the SBOM. Keep it in the technical documentation and provide it on a reasoned request from a market surveillance authority (Annex VII point 8).')}</li><li>${t('제품을 업데이트해 구성요소가 바뀌면 SBOM도 새로 만드십시오.','When an update changes the components, create a new SBOM.')}</li><li>${t('집행위원회는 SBOM의 형식과 항목을 시행법으로 정할 수 있습니다(제13조 24항). 정해지면 그 기준을 따르십시오.','The Commission may specify the format and elements of the SBOM by implementing act (Art. 13(24)). Once it does, follow that act.')}</li>${cur==='make-sbom'?`<li>${t('넣은 엑셀과 만든 파일은 저장되지 않습니다. 화면을 새로 고치기 전에 파일로 저장하십시오.','The workbook and results are not stored. Save the files before reloading the page.')}</li>`:''}<li>${t('이 사이트는 이해를 돕기 위한 참고용이며 법률 자문이 아닙니다.','This site is for reference only and is not legal advice.')}</li></ul></div>`}
function sbStale(){const b=SBS();if(b.out||b.err){b.out=b.err=null;const o=$('sb-out');if(o)o.innerHTML=''}}
document.addEventListener('click',e=>{const x=e.target.closest('button');if(!x||cur!=='make-sbom')return;const b=SBS(),a=x.dataset.act;
 if(x.dataset.sbfmt){b.fmt=x.dataset.sbfmt;b.out=b.err=null;render();return}
 if(x.dataset.sbdl!==undefined&&b.out){const f=b.out.fs[+x.dataset.sbdl];dlFile(f[1],f[2],'application/json');return}
 if(a==='sbtpl'){dlFile(t('SBOM 작성표','SBOM workbook')+(P.items[P.cur].name?' - '+P.items[P.cur].name:'')+'.xlsx',sbTpl(),XMIME);return}
 if(a==='sbrun'){sbRun();return}
 if(a==='sbclr'){SB=null;render();return}
 if(a==='sbev'&&b.out){const v=EV('2b1');v.n=b.out.fs.map(f=>f[1]).join(', ').slice(0,200);if(!(S.docs||{})['2b1']&&!v.s)v.s='wip';save();toast(t('5단계 기술문서의 SBOM 항목에 적었습니다','Added to the SBOM item in step 5 (Technical documentation)'))}});
document.addEventListener('input',e=>{const k=e.target.dataset.sbi;if(!k)return;const b=SBS();b[k]=e.target.value;if(k==='fn')b.ft=!!e.target.value.trim();else $('sb-fn').placeholder=sbBase({...b,ft:false});sbStale()});
document.addEventListener('change',e=>{const x=e.target;if(x.id==='sb-mg'){const b=SBS();b.merge=x.checked;b.out=b.err=null;render();$('sb-mg').focus();return}if(x.dataset.sbf)sbPick(x.dataset.sbf,x.files&&x.files[0])});
['dragover','dragleave','drop'].forEach(n=>document.addEventListener(n,e=>{if(cur!=='make-sbom')return;const d=e.target.closest&&e.target.closest('[data-sbdrop]');if(n!=='dragleave'&&(d||e.dataTransfer&&[...e.dataTransfer.types].includes('Files')))e.preventDefault();if(!d)return;d.classList.toggle('over',n==='dragover');if(n==='drop')sbPick(d.dataset.sbdrop,e.dataTransfer.files[0])}));
const SBX=()=>[
 {k:'tmu',n:'TMU',v:'2.1.0',m:t('협력사 A','Supplier A'),l:t('비공개','Proprietary'),u:t('원격 통신 제어기','Telematics unit'),y:62,c:'#4361ee',i:'<path d="M12 21V11M8 7a6 6 0 0 1 8 0M5 4a10 10 0 0 1 14 0"/><circle cx="12" cy="10" r="1.5"/>',s:['lin','ossl','zlib']},
 {k:'cgw',n:'CGW',v:'1.4.2',m:t('협력사 B','Supplier B'),l:t('비공개','Proprietary'),u:t('CAN 게이트웨이','CAN gateway'),y:166,c:'#c2417c',i:'<path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/>',s:['zlib','bsw','hsm']},
 {k:'lamp',n:t('실내등 제어기','Cabin light ECU'),v:'1.0.3',m:t('협력사 C','Supplier C'),l:t('비공개','Proprietary'),u:t('실내등 켜기, 끄기','Cabin light control'),y:270,c:'#7b8794',nb:1,i:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'},
 {k:'lin',n:'Linux kernel',v:'6.12',m:'kernel.org',l:'GPL-2.0',u:t('운영체제','OS kernel'),y:60,c:'#0f8a7a',i:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',p:['tmu']},
 {k:'ossl',n:'OpenSSL',v:'3.0.13',m:'OpenSSL',l:'Apache-2.0',u:t('통신 암호화','Encryption'),y:124,c:'#7a3fd1',i:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',p:['tmu']},
 {k:'zlib',n:'zlib',v:'1.3.1',m:'zlib',l:'Zlib',u:t('데이터 압축','Compression'),y:188,c:'#8a5a00',i:'<path d="M12 3v6M9 6l3 3 3-3M12 21v-6M9 18l3-3 3 3M4 12h16"/>',p:['tmu','cgw']},
 {k:'bsw',n:'AUTOSAR BSW',v:'4.4.0',m:t('협력사 B','Supplier B'),l:t('비공개','Proprietary'),u:t('기본 소프트웨어','Basic software'),y:252,c:'#2f7d32',i:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',p:['cgw']},
 {k:'hsm',n:t('HSM 펌웨어','HSM firmware'),v:'2.0.1',m:t('협력사 B','Supplier B'),l:t('비공개','Proprietary'),u:t('암호 키 보관','Key storage'),y:316,c:'#b8325a',i:'<circle cx="8" cy="14" r="4"/><path d="M11 11l9-9M16 6l3 3"/>',p:['cgw']}];
const sfN=a=>a.map(k=>SBX().find(x=>x.k===k).n),sfCy=c=>c.y+(c.p?28:44),sfAt=c=>c.p?sfN(c.p).map(x=>x+' SBOM').join(', '):t('제품 SBOM','Product SBOM');
function sbFig(){const L=SBX(),W=184,H=88,node=c=>{const lo=!!c.p,x=lo?736:480,h=lo?56:H,b=lo?30:34,q=lo?10:12,z=lo?13:14;return `<g class="sfn${lo?' lo':''}${c.nb?' nb':''}" data-sfn="${c.k}" role="button" tabindex="0" aria-label="${esc(c.n)} ${c.v}" style="--c:${c.c}"><rect class="bx" x="${x}" y="${c.y}" width="${W}" height="${h}" rx="${lo?12:14}"/><rect class="ib" x="${x+q}" y="${c.y+z}" width="${b}" height="${b}" rx="9"/><svg class="ic" x="${x+q+(lo?6:7)}" y="${c.y+z+(lo?6:7)}" width="${lo?18:20}" height="${lo?18:20}" viewBox="0 0 24 24">${c.i}</svg>${lo?`<text class="n" x="${x+50}" y="${c.y+25}">${esc(c.n)}</text><text class="v" x="${x+50}" y="${c.y+43}">${c.v}, ${c.u}</text>`:`<text class="n" x="${x+56}" y="${c.y+29}">${esc(c.n)}</text><text class="v" x="${x+56}" y="${c.y+46}">${c.v}</text><text class="u" x="${x+14}" y="${c.y+72}">${c.nb?`<tspan class="a0">${t('제어기 SBOM 없음','No ECU SBOM')}</tspan>`:c.u}</text>`}${c.nb?`<text class="u a1" x="${x+14}" y="${c.y+72}">${t('협력사에 확인 필요','Ask the supplier')}</text>`:''}</g>`},
 ed=(k,d)=>`<path class="sfe" data-e="${k}" d="${d}"/>`;
 return `<figure class="gfig sbfig" id="sbfig"><div class="sfsc"><svg class="sfsvg" viewBox="0 0 940 412" role="group" aria-label="${t('차량, 제어기, 제어기 안 소프트웨어의 관계 그림','How the vehicle, its ECUs and the software inside them relate')}">
 <defs><linearGradient id="sfsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe8ff"/><stop offset="1" stop-color="#f3f7ff"/></linearGradient><linearGradient id="sfbd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b78ff"/><stop offset="1" stop-color="#3550d6"/></linearGradient><clipPath id="sfcp"><rect x="4" y="18" width="276" height="348" rx="20"/></clipPath></defs>
 <g clip-path="url(#sfcp)"><rect x="4" y="18" width="276" height="348" fill="url(#sfsky)"/><circle cx="232" cy="66" r="20" fill="#ffd66b"/><g fill="#fff"><ellipse cx="152" cy="58" rx="26" ry="9"/><ellipse cx="168" cy="51" rx="18" ry="9"/></g><path d="M4 246q70-34 140-12t136-8v140H4z" fill="#cfe9d6"/><path d="M4 286h276v80H4z" fill="#566472"/><path d="M4 322h276" stroke="#e8edf2" stroke-width="3" stroke-dasharray="20 14" fill="none"/></g>
 <g class="sftr"><path d="M40 262q-8 0-8-8v-26q0-18 16-22l12-2 16-42q4-12 18-12h50q12 0 20 9l34 43 34 7q22 5 24 27l1 18q0 8-8 8z" fill="url(#sfbd)"/><path d="M74 202l12-32q2-6 9-6h22v38zM126 164h16q8 0 13 6l25 32h-54z" fill="#cfe3ff" stroke="#24323d" stroke-width="4" stroke-linejoin="round"/><path d="M122 206v46M133 218h12" stroke="#2a41b5" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M241 219q13 3 14 14h-14z" fill="#fff3bf"/><path d="M33 220h9v14h-10z" fill="#ff8787"/><path d="M58 262h64M192 262h2" stroke="#24323d" stroke-width="5"/><path d="M88 152l6-13 8 0 2 11z" fill="#24323d"/><g class="sfw" fill="none" stroke="#4361ee" stroke-width="3.500" stroke-linecap="round"><path d="M88 130a11 11 0 0 1 16 0"/><path d="M81 122a21 21 0 0 1 30 0"/></g><g class="sfchip"><rect x="164" y="212" width="38" height="30" rx="6" fill="#fff" stroke="#24323d" stroke-width="3"/><path d="M174 220h18M174 227h18M174 234h11" stroke="#4361ee" stroke-width="3" stroke-linecap="round"/></g><g><circle cx="84" cy="270" r="34" fill="#24323d"/><circle cx="84" cy="270" r="19" fill="#dfe6ee"/><circle cx="84" cy="270" r="13" fill="none" stroke="#8b9aa8" stroke-width="5" stroke-dasharray="7 6.600"/><circle cx="84" cy="270" r="5" fill="#24323d"/></g><g><circle cx="214" cy="270" r="34" fill="#24323d"/><circle cx="214" cy="270" r="19" fill="#dfe6ee"/><circle cx="214" cy="270" r="13" fill="none" stroke="#8b9aa8" stroke-width="5" stroke-dasharray="7 6.600"/><circle cx="214" cy="270" r="5" fill="#24323d"/></g></g>
 <text class="cap" x="142" y="352">${t('차량 ABC-100','Vehicle ABC-100')}</text>
 <g class="sfg"><rect class="g1" x="466" y="6" width="212" height="378" rx="20"/><text class="gt" x="572" y="29">${t('제품 SBOM','Product SBOM')}</text><text class="gs" x="572" y="48">${t('제품에 들어간 제어기와 버전','ECUs and their versions')}</text><rect class="g2" x="722" y="6" width="212" height="378" rx="20"/><text class="gt" x="828" y="29">${t('제어기 SBOM','ECU SBOM')}</text><text class="gs" x="828" y="48">${t('제어기 안의 소프트웨어','Software inside each ECU')}</text><text class="gc" x="572" y="403">${t('최상위 의존성: CRA 최소 범위','Top-level: the CRA minimum')}</text><text class="gc lo" x="828" y="403">${t('하위 의존성: 협력사에게 받음','Lower level: from suppliers')}</text></g>
 ${ed('root','M202 227C244 224 262 204 298 210')}${L.map(c=>c.p?c.p.map(p=>{const a=sfCy(L.find(x=>x.k===p)),b=sfCy(c);return ed(p+'-'+c.k,`M664 ${a}C700 ${a} 700 ${b} 736 ${b}`)}).join(''):ed(c.k,sfCy(c)===210?'M438 210H480':`M438 210C464 210 454 ${sfCy(c)} 480 ${sfCy(c)}`)).join('')}
 <g class="sfr"><rect x="298" y="164" width="140" height="92" rx="16"/><text x="368" y="203">${t('제품 소프트웨어','Software')}</text><text class="v" x="368" y="226">1.0.0</text></g>${L.map(node).join('')}</svg></div>
 <div class="sfbar"><p id="sfmsg" aria-live="polite">${sfMsg('')}</p><button type="button" class="btn sm" data-sfv="1" aria-pressed="false">⚠️ ${t('zlib에 취약점이 발견되면?','What if zlib has a vulnerability?')}</button></div>
 <div class="sbt"><table class="rtab sftab"><tr>${[t('구성요소','Component'),t('버전','Version'),t('제작자','Producer'),t('라이선스','License'),t('구분','Level'),t('적는 곳','Recorded in')].map(x=>`<th>${x}</th>`).join('')}</tr>${L.map(c=>`<tr data-sfr="${c.k}"><td>${esc(c.n)}</td><td>${c.v}</td><td>${c.m}</td><td>${c.l}</td><td><span class="sflv${c.p?' lo':''}">${c.p?t('하위','Lower'):t('최상위','Top')}</span></td><td>${esc(sfAt(c))}</td></tr>`).join('')}</table></div>
 <figcaption>${t('이해를 돕기 위한 예시이며, 이름과 버전은 가상의 값입니다. 제품에 바로 들어간 제어기를 최상위 의존성으로 보았습니다. 제품이 제어기 하나라면 그 안의 Linux, OpenSSL 같은 소프트웨어가 최상위 의존성이 됩니다. CRA는 최소한 최상위 의존성까지 적도록 요구하지만, 제어기 SBOM까지 이어 두면 취약점이 나왔을 때 영향받는 제어기를 더 빨리 찾을 수 있습니다. 참고로 형식승인을 받는 승용차 같은 자동차는 규정 (EU) 2019/2144 대상이라 CRA에서 빠집니다(제2조 2항). 차량은 구조를 보여 주려고 든 예입니다.','Example only, with made-up names and versions. It treats the ECUs fitted to the product as its top-level dependencies. If the product is a single ECU, the software inside it, such as Linux and OpenSSL, is the top level. The CRA asks for at least the top-level dependencies, but linking each ECU SBOM as well helps you find the affected ECUs faster. Note that type-approved road vehicles such as cars fall under Regulation (EU) 2019/2144 and are outside the CRA (Art. 2(2)). The vehicle here only illustrates the structure.')}</figcaption></figure>`}
function sfMsg(k){if(k==='!')return t('zlib은 TMU와 CGW 두 제어기 안에 들어 있습니다. 제어기 SBOM이 있으면 영향받는 제어기와 협력사를 바로 찾을 수 있지만, 제품 SBOM에는 zlib이 나오지 않습니다. 실내등 제어기는 제어기 SBOM이 없으므로 협력사에 따로 확인해야 합니다.','zlib is inside two ECUs, the TMU and the CGW. With the ECU SBOMs you can find the affected ECUs and suppliers at once. The product SBOM alone does not list zlib. The cabin light ECU has no ECU SBOM, so you have to ask its supplier.');const c=SBX().find(x=>x.k===k);if(!c)return t('제어기나 소프트웨어를 누르면 어떻게 이어지는지, 어느 SBOM에 적히는지 볼 수 있습니다.','Click an ECU or a piece of software to see how it connects and which SBOM it is recorded in.');
 return `<b>${esc(c.n)} ${c.v}</b> (${c.p?t('하위 의존성','lower-level'):t('최상위 의존성','top-level')}): ${c.u}. ${t(`적는 곳은 ${sfAt(c)}입니다.`,`Recorded in the ${sfAt(c).replace(', ',' and the ').replace('Product','product')}.`)} ${c.nb?t('제어기 SBOM이 없어 이름과 버전만 압니다. 안에 무엇이 들어 있는지는 협력사에 확인해야 합니다.','There is no ECU SBOM, so only its name and version are known. Ask the supplier what is inside.'):c.s?t('안에 든 소프트웨어: ','Software inside: ')+esc(sfN(c.s).join(', ')):''}`}
function sfSet(k){const f=$('sbfig');if(!f)return;const al=k==='!',id=al?'zlib':k,c=SBX().find(x=>x.k===id),N=[],E=[];if(c){N.push(id);E.push('root');(c.p||[id]).forEach(p=>{E.push(p);if(p!==id){N.push(p);E.push(p+'-'+id)}});(c.s||[]).forEach(x=>{N.push(x);E.push(id+'-'+x)})}f.classList.toggle('al',al);f.dataset.k=k;
 f.querySelectorAll('.sfe').forEach(x=>x.classList.toggle('on',E.includes(x.dataset.e)));f.querySelectorAll('.sfn').forEach(x=>{x.classList.toggle('on',N.includes(x.dataset.sfn));x.setAttribute('aria-pressed',x.dataset.sfn===id)});f.querySelectorAll('[data-sfr]').forEach(x=>x.classList.toggle('on',x.dataset.sfr===id));
 f.querySelector('.sfr').classList.toggle('on',!!k);f.querySelector('[data-sfv]').setAttribute('aria-pressed',al);$('sfmsg').innerHTML=sfMsg(k)}
document.addEventListener('click',e=>{const f=e.target.closest('#sbfig');if(!f)return;const n=e.target.closest('[data-sfn],[data-sfr]'),v=e.target.closest('[data-sfv]');if(v)sfSet(f.dataset.k==='!'?'':'!');else if(n){const k=n.dataset.sfn||n.dataset.sfr;sfSet(f.dataset.k===k?'':k)}});
document.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const n=e.target.closest&&e.target.closest('.sfn');if(!n)return;e.preventDefault();const f=$('sbfig');sfSet(f.dataset.k===n.dataset.sfn?'':n.dataset.sfn)});
const SBOM=()=>[{id:'sbom',i:'📋',t:t('SBOM이란?','What is an SBOM?')},{id:'make-sbom',i:'✎',t:t('SBOM 만들기','Create an SBOM')}];
const SBOM_IDS=['sbom','make-sbom'];
function sbomOver(){const R=(id,p,ko,en)=>{const x=t(ko,en),h=refSplit(x);return h!==x?h:`<a class="lk" href="#law/${id}${p?'.'+p:''}">${x}</a>`},B=(k,h,p,r)=>`<tr><th>${h}<small>${k}</small></th><td>${p}<span class="ref">${r}</span></td></tr>`;
 return `<h2>${t('SBOM이란?','What is an SBOM?')}</h2><p class="lead">${t('제품 소프트웨어에 어떤 부품이 들어 있는지 적은 목록입니다. 식품 포장의 원재료 표시와 비슷합니다. 영어 Software Bill of Materials의 줄임말이며, 소프트웨어 자재 명세서라고 부릅니다.','A list of the components inside a product\'s software, much like the ingredients label on food. SBOM stands for software bill of materials.')}</p>
 <div class="ghero"><b>${t('CRA의 정의','The CRA definition')}</b> <span class="ref">${R('art-3','39','제3조 39호','Art. 3(39)')}</span><p style="margin:6px 0 0">${t('디지털 요소가 있는 제품의 소프트웨어 요소에 포함된 구성요소의 세부 정보와 공급망 관계를 담은 공식 기록 (비공식 번역)','"a formal record containing details and supply chain relationships of components included in the software elements of a product with digital elements"')}</p></div>
 ${sbFig()}
 <h3 class="gsec">${t('왜 만들어야 합니까?','Why do you have to create one?')}</h3>
 ${vbox({v:'hot',h:t('CRA가 제조사에게 요구하는 의무입니다','The CRA requires it from manufacturers'),p:t(`제조사는 제품과 그 구성요소의 취약점을 부속서 I 제2부에 따라 처리해야 하고(${R('art-13','8','제13조 8항','')}), 그 첫 번째 요구사항에 SBOM 작성이 들어 있습니다(${R('anx-I','s2','부속서 I 제2부 1호','')}). 2027년 12월 11일부터 적용됩니다(${R('art-71','2','제71조 2항','')}).`,`Manufacturers must handle vulnerabilities in the product and its components in line with Annex I Part II (${R('art-13','8','','Art. 13(8)')}), and drawing up an SBOM is part of the first requirement there (${R('anx-I','s2','','Annex I Part II (1)')}). It applies from 11 December 2027 (${R('art-71','2','','Art. 71(2)')}).`)})}
 <div class="q" style="margin-top:14px"><h3>${t('근거 조항','Legal basis')}</h3><table class="rt sblaw"><tbody>
 ${B(t('의무','Obligation'),t('SBOM 작성','Draw up the SBOM'),t('흔히 쓰는 기계 판독 형식으로 만들고, 최소한 제품의 최상위 의존성을 담습니다.','Use a commonly used, machine-readable format covering at least the top-level dependencies.'),R('anx-I','s2','부속서 I 제2부 1호','Annex I Part II (1)'))}
 ${B(t('의무','Obligation'),t('기술문서에 포함','Include it in the technical documentation'),t('취약점 처리 프로세스 설명의 일부로 넣습니다. 출시 후 최소 10년 또는 지원 기간 중 더 긴 기간 동안 보관합니다.','It is part of the description of your vulnerability handling processes. Keep it for at least 10 years after placing on the market or for the support period, whichever is longer.'),R('anx-VII','','부속서 VII 2호 b','Annex VII 2(b)')+', '+R('art-13','13','제13조 13항','Art. 13(13)'))}
 ${B(t('요청받으면','On request'),t('당국에 제출','Provide it to the authority'),t('시장 감시 당국이 요구사항 준수를 확인하는 데 필요해 이유를 밝혀 요청하면 제출합니다.','Provide it when a market surveillance authority makes a reasoned request because it needs the SBOM to check compliance.'),R('anx-VII','','부속서 VII 8호','Annex VII 8'))}
 ${B(t('요청받으면','On request'),t('EU 의존성 평가','EU dependency assessment'),t('EU가 특정 제품군이 어떤 소프트웨어에 의존하는지 조사하기로 하면, 당국이 그 제조사에게 SBOM을 요청할 수 있습니다.','If the EU decides to assess software dependencies for a product category, authorities may ask its manufacturers for their SBOMs.'),R('art-13','25','제13조 25항','Art. 13(25)'))}
 ${B(t('선택','Optional'),t('사용자에게 제공','Give it to users'),t('공개할 의무는 없습니다(전문 77항). 제공하기로 했다면 어디에서 볼 수 있는지 사용자 정보에 적습니다.','There is no obligation to make it public (Recital 77). If you choose to provide it, say in the user information where it can be accessed.'),R('anx-II','','부속서 II 9호','Annex II 9'))}
 ${B(t('앞으로','Future'),t('형식과 항목의 세부 기준','Detailed format and elements'),t('집행위원회가 시행법으로 정할 수 있습니다. 정해지면 그 기준을 따릅니다.','The Commission may specify them by implementing act. Once it does, follow that act.'),R('art-13','24','제13조 24항','Art. 13(24)'))}
 </tbody></table><p class="help" style="margin:12px 0 0">${t('부속서 I 요구사항이나 제13조 의무를 지키지 않으면 최대 1,500만 유로 또는 전 세계 연 매출의 2.5% 중 더 큰 금액까지 과징금이 나올 수 있습니다','Breaching the Annex I requirements or the Article 13 obligations can lead to fines of up to EUR 15 million or 2.5% of worldwide annual turnover, whichever is higher')} (${R('art-64','2','제64조 2항','Art. 64(2)')}).</p></div>
 <h3 class="gsec">${t('만들면 무엇이 좋습니까?','How does it help you?')}</h3><div class="g4 sbg3">
 <div><span class="gi">🔍</span><h4>${t('취약점을 빨리 찾습니다','Find vulnerabilities quickly')}</h4><p>${t('새 취약점이 알려지면 그 부품이 든 제품과 버전을 바로 찾을 수 있습니다(전문 77항).','When a new vulnerability is published, you can see at once which products and versions contain the component (Recital 77).')}</p></div>
 <div><span class="gi">⏱️</span><h4>${t('신고 기한에 대응합니다','Meet reporting deadlines')}</h4><p>${t('악용되는 취약점은 알게 된 때부터 24시간 안에 조기 경보를 내야 하므로, 영향받는 제품을 빨리 가려내는 데 도움이 됩니다.','An actively exploited vulnerability needs an early warning within 24 hours, so knowing the affected products quickly helps.')} (${R('art-14','2','제14조 2항','Art. 14(2)')})</p></div>
 <div><span class="gi">🤝</span><h4>${t('외부 부품을 관리합니다','Manage third-party components')}</h4><p>${t('협력사 부품과 오픈소스를 실사할 때 무엇을 확인해야 하는지 목록으로 볼 수 있습니다.','It shows which supplied and open-source components your due diligence must cover.')} (${R('art-13','5','제13조 5항','Art. 13(5)')})</p></div></div>
 <h3 class="gsec">${t('무엇을 적습니까?','What goes in it?')}</h3><div class="q"><table class="rt"><tbody>
 <tr><th>${t('CRA가 요구하는 것','Required by the CRA')}</th><td>${t('최소한 최상위 의존성, 흔히 쓰는 기계 판독 형식. CRA는 항목 이름이나 특정 형식까지 정하지는 않았습니다.','At least the top-level dependencies, in a commonly used, machine-readable format. The CRA does not list individual fields or name a format.')}</td></tr>
 <tr><th>${t('적으면 좋은 것 (권고)','Recommended')}</th><td>${t('구성요소마다 이름, 버전, 제작자, 식별자(PURL, CPE), 해시, 라이선스, 의존 관계를 적습니다. 미국 CISA와 여러 나라 기관이 2026년 7월에 낸 SBOM 최소 요소 권고에 있는 항목이며, CRA 의무는 아닙니다.','For each component: name, version, producer, identifiers (PURL, CPE), hash, license and dependencies. These come from the SBOM minimum elements guidance published by CISA and partner agencies in July 2026 and are not a CRA obligation.')}</td></tr>
 <tr><th>${t('제어기가 여러 개인 제품','Products with several ECUs')}</th><td>${t('제품 SBOM에는 들어간 제어기마다 이름, 공급자, 소프트웨어 버전을 적습니다. 제어기 안의 소프트웨어는 협력사가 만든 제어기 SBOM을 받아 이어 둡니다.','List each ECU with its name, supplier and software version in the product SBOM. For the software inside, get an ECU SBOM from the supplier and link it.')}</td></tr>
 <tr><th>${t('많이 쓰는 형식','Common formats')}</th><td>${t('CycloneDX와 SPDX입니다. 이 사이트에서 둘 다 만들 수 있습니다.','CycloneDX and SPDX. This site can create both.')}</td></tr>
 <tr><th>${t('새로 만드는 때','When to renew it')}</th><td>${t('업데이트로 구성요소나 버전이 바뀔 때마다 새로 만들어 제품 버전과 짝을 맞춥니다.','Create a new one whenever an update changes a component or version, so that each SBOM matches a product version.')}</td></tr></tbody></table></div>
 <div class="nav"><span></span><a class="btn pri" href="#make-sbom">${t('SBOM 만들기','Create an SBOM')} →</a></div>`}
const MAKE=()=>[{id:'make-tpl',t:t('문서 템플릿','Templates')},{id:'make-report',t:t('판정 결과 보고서','Assessment report')}];
const TPL_IDS=['tp-notice','tp-cvd','tp-manual','tp-advisory','tp-support','tp-na','tp-sectxt','tp-enisa','tp-risk','tp-dd','tp-cdia'];
const MAKE_IDS=['make-doc','make-tpl','make-report',...TPL_IDS];
const SMR=()=>[
 ['r1',t('위협이 들어올 길이 새로 생깁니까?','Does it introduce new threat vectors?'),t('예: 새 인터페이스, 통신 채널, 실행 환경, 외부 의존성(외부 서비스, 새 라이브러리) 추가','e.g. additional interfaces, communication channels, execution environments or external dependencies')],
 ['r2',t('새로운 공격 시나리오가 가능해집니까?','Does it enable new attack scenarios?'),t('예: 제품이나 제품이 다루는 데이터에 무단 접근, 조작, 방해, 오용할 새로운 방법이 생김','e.g. new ways to access, manipulate, interfere with or misuse the product or the data it processes')],
 ['r3',t('이미 알던 공격의 가능성이 달라집니까?','Does it change the likelihood of known attack scenarios?'),t('예: 공격이 쉬워짐, 신뢰할 수 없는 상대에게 더 노출됨, 기존 보호 장치가 약해짐','e.g. attacks need less effort or expertise, more exposure to untrusted actors, weaker safeguards')],
 ['r4',t('이미 알던 공격의 피해 크기가 달라집니까?','Does it change the impact of known attack scenarios?'),t('예: 영향받는 데이터나 기능 범위, 운영, 안전, 경제적 피해, 사고를 탐지하고 복구하는 능력이 달라짐','e.g. scope of affected data or functions, operational, safety or economic consequences, ability to detect or recover')],
 ['r5',t('기존 위험평가의 전제와 대책이 더 이상 맞지 않습니까?','Are the assumptions or mitigations in the risk assessment no longer valid?'),t('예: 폐쇄망을 전제로 평가했는데 인터넷에 연결됨, 믿고 있던 보안 대책이 동작하지 않게 됨','e.g. assessed for a closed network but now connected to the internet, or a mitigation no longer works')]];
const smFull=u=>u.type&&u.type!=='same';
function smRes(){const u=S.sm||{},R=['r1','r2','r3','r4','r5'],W={v:'wait',h:t('질문에 답하면 결과가 나옵니다','Answer the questions to see the result'),p:''};
 if(u.when==='not')return{r:'pre',v:'ok',h:t('아직 출시 전이므로 실질적 변경 판정 대상이 아닙니다','Not placed on the market yet: no substantial modification assessment needed'),p:t('실질적 변경은 출시한 뒤의 변경을 말합니다(제3조 30호). 출시 전의 변경은 위험평가, 기술문서, 적합성 평가에 바로 반영하십시오. 출시는 개별 제품 단위로 봅니다.','A substantial modification is a change after placing on the market (Art. 3(30)). Reflect changes made before that directly in the risk assessment, technical documentation and conformity assessment. Placing on the market is assessed for each individual product.')};
 if(!u.when||!u.who||!u.type)return W;
 if(u.type==='same')return{r:'no',v:'ok',h:t('실질적 변경이 아닙니다','Not a substantial modification'),p:t('같은 사양으로 만든 동일한 부품으로 고치는 것은 제품의 용도나 위험을 바꾸지 않습니다. 수리용으로 공급하는 동일한 예비 부품 자체도 CRA 적용 대상이 아닙니다(제2조 6항, 가이던스 97, 98). 알고리즘, 프로토콜, 암호 방식, 접근 통제처럼 보안에 관련된 특성이 다르면 동일한 부품으로 보기 어려우므로 「다른 부품으로 수리, 교체」를 고르십시오(가이던스 100).','Repairing with an identical part made to the same specifications changes neither the purpose nor the risk. Identical spare parts supplied for repair are themselves outside the CRA (Art. 2(6), guidance points 97, 98). If security-relevant characteristics such as algorithms, protocols, cryptography or access control differ, the part may not be identical: choose "Repair or replacement with a different part" (point 100).')};
 if(!u.purp)return W;
 if(u.purp==='yes')return{r:'yes',v:'warn',h:t('실질적 변경에 해당할 가능성이 높습니다','Likely a substantial modification'),p:t('제품을 평가할 때 정한 의도된 목적이 위험평가에서 예상하지 않은 방향으로 바뀝니다(제3조 30호, 가이던스 105). 보안을 위한 업데이트라도 마찬가지입니다(가이던스 109).','The intended purpose for which the product was assessed changes in a way the risk assessment did not foresee (Art. 3(30), guidance point 105). This also applies to security updates (point 109).')};
 if(R.some(k=>!u[k]))return W;
 if(R.every(k=>u[k]==='n'))return{r:'no',v:'ok',h:t('실질적 변경이 아닐 가능성이 높습니다','Likely not a substantial modification'),p:u.type==='sec'?t('의도된 목적을 바꾸지 않고 새 위험도 만들지 않는 보안 업데이트는 기술적으로 큰 변경이어도 실질적 변경으로 보지 않습니다(전문 39항, 가이던스 108).','A security update that does not change the intended purpose or introduce new risks is not a substantial modification, even if technically significant (Recital 39, guidance point 108).'):t('새로운 위협 경로나 공격 시나리오가 없고 기존 위험의 가능성과 영향도 그대로이며, 위험평가의 전제와 대책이 계속 유효합니다(가이던스 111).','There are no new threat vectors or attack scenarios, the likelihood and impact of known risks are unchanged, and the assumptions and mitigations in the risk assessment remain valid (guidance point 111).')};
 if(!u.cov)return{r:'re',v:'wait',h:t('위험을 다시 평가한 뒤 마지막 질문에 답하십시오','Reassess the risks, then answer the last question'),p:t('「예」가 하나라도 있으면 바로 실질적 변경이 되는 것은 아니지만, 위험을 다시 평가하고 필수 요구사항을 계속 충족하는지 확인해야 합니다(가이던스 112).','A "yes" does not automatically mean a substantial modification, but you must reassess the risks and check that the essential requirements are still met (guidance point 112).')};
 if(u.cov==='new')return{r:'yes',v:'warn',h:t('실질적 변경에 해당할 가능성이 높습니다','Likely a substantial modification'),p:t('위험평가에서 고려하지 않은 위험이 새로 생기거나 커집니다(전문 39항, 가이던스 104). 변경의 크기는 기준이 아니므로 작은 기능이라도 해당할 수 있습니다(가이던스 107).','The change creates new or increased risks that the risk assessment did not consider (Recital 39, guidance point 104). The size of the change does not matter: even a minor feature can qualify (point 107).')};
 return{r:'no',v:'ok',h:t('실질적 변경이 아닐 가능성이 높습니다','Likely not a substantial modification'),p:u.cov==='cov'?t('이 변경과 그 위험을 위험평가에서 이미 예상하고 대책까지 반영했습니다(가이던스 106). 그 내용이 적힌 위험평가 문서를 근거로 남기십시오.','The change and its risks were already foreseen, assessed and mitigated in the risk assessment (guidance point 106). Keep the risk assessment that shows this as evidence.'):t('다시 평가한 결과 새로 생기거나 커진 위험이 없고 필수 요구사항을 계속 충족합니다(가이던스 106, 111, 112). 재평가 결과를 근거로 남기십시오.','The reassessment shows no new or increased risk and the essential requirements are still met (guidance points 106, 111, 112). Keep the reassessment as evidence.')}}
function smTodo(){const u=S.sm||{},r=smRes().r,L=[];
 if(r!=='yes'&&r!=='no')return L;
 const keep=[t('위험평가와 기술문서를 최신 상태로 고치고, 이 판정 근거를 함께 보관합니다(제13조 7항, 제31조 2항, 가이던스 113).','Keep the risk assessment and technical documentation up to date and file the basis for this decision (Art. 13(7), 31(2), guidance point 113).'),t('지원 기간 동안 취약점 처리와 보안 업데이트를 계속합니다(부속서 I 제2부).','Continue vulnerability handling and security updates during the support period (Annex I Part II).')];
 if(u.type==='rep')L.push(t('동일하지 않은 교체 부품은 이 판정과 별개로 부품 자체가 CRA 적용 대상입니다. 부품 제조사가 CRA를 지켰는지 확인하십시오(제2조 6항, 가이던스 101).','Separately from this result, a replacement part that is not identical is itself subject to the CRA. Check that its manufacturer complies (Art. 2(6), guidance point 101).'));
 if(r==='no'){
  if(u.when==='old')L.push(t('2027년 12월 11일 전에 출시한 제품이고 실질적 변경도 없으면 CRA 요구사항은 적용되지 않습니다(제69조 2항). 다만 제조사의 취약점, 사고 신고 의무(제14조)는 적용됩니다(제69조 3항).','The product was placed on the market before 11 December 2027 and is not substantially modified, so the CRA requirements do not apply (Art. 69(2)). The manufacturer\'s reporting obligations under Article 14 still do (Art. 69(3)).'),t('나중의 변경과 비교할 수 있도록 이 판정 근거를 보관하는 것이 좋습니다.','It is good practice to file the basis for this decision so later changes can be compared.'));
  else if(u.who==='mfr')L.push(t('이 변경 때문에 적합성 평가를 새로 받을 필요는 없습니다. 인증기관의 인증이나 승인을 받은 제품이면 변경을 알리고 승인받아야 하는지 따로 확인하십시오(부속서 VIII).','No new conformity assessment is needed because of this change. If a notified body certified or approved the product or quality system, check separately whether the change must be notified and approved (Annex VIII).'),...keep);
  else L.push(t('이 변경만으로 제조사로 간주되지는 않습니다.','This change alone does not make you the manufacturer.')+(u.who==='trade'?t(' 수입자, 유통업자의 기본 의무(제19조, 제20조)는 그대로입니다. 자기 이름이나 상표로 출시하면 변경 여부와 상관없이 제조사로 간주됩니다(제21조).',' Importer and distributor obligations (Art. 19, 20) still apply. Placing the product on the market under your own name or trademark makes an importer or distributor the manufacturer regardless of any change (Art. 21).'):''),t('판정 근거를 보관하고, 변경 내용을 원래 제조사에 알리는 것이 좋습니다.','It is good practice to file the basis for this decision and inform the original manufacturer of the change.'));
  return L}
 if(u.when==='old')L.push(t('2027년 12월 11일 전에 출시한 제품이라도, 그날부터 실질적으로 변경하면 CRA가 적용됩니다(제69조 2항).','Even though the product was placed on the market before 11 December 2027, the CRA applies once it is substantially modified from that date (Art. 69(2)).'));
 L.push(t('바꾼 제품을 시장에 내놓으면 새로 출시한 것으로 봅니다(가이던스 116).','Making the modified product available counts as a new placing on the market (guidance point 116).'));
 if(u.who==='mfr')L.push(u.when==='old'?(u.whole==='part'?t('바뀐 부분에 대해서만 CRA 의무를 이행하면 됩니다. 제품 전체를 CRA에 맞출 필요까지는 없습니다(가이던스 124).','Your CRA obligations are limited to the substantially modified parts; the whole product need not be brought into full compliance (guidance point 124).'):u.whole==='whole'?t('제품 전체의 보안에 나쁜 영향을 주므로 제품 전체를 CRA에 맞춰야 합니다(가이던스 124).','Because the cybersecurity of the product as a whole is negatively affected, the entire product must comply with the CRA (guidance point 124).'):t('위의 영향 범위 질문에 답하면 의무 범위가 정해집니다(가이던스 124).','Answer the question on the extent of the impact to see the scope of your obligations (guidance point 124).')):t('적합성 평가를 다시 하고 EU 적합성 선언서를 새로 작성합니다. 바뀐 부분에 집중하면 되고, 영향받지 않는 부분은 기존 문서와 시험 결과를 다시 쓸 수 있습니다(가이던스 123).','Carry out a new conformity assessment and draw up a new EU declaration of conformity. Focus on the modified parts; existing documents and tests can be reused for the unaffected parts (guidance point 123).'),...(u.when==='old'?[t('의무를 지는 범위에 대해 적합성 평가를 하고 EU 적합성 선언서를 작성합니다. 영향받지 않는 부분은 기존 문서와 시험 결과를 다시 쓸 수 있습니다(가이던스 119, 123, 124).','Carry out the conformity assessment and draw up the EU declaration of conformity for the scope above. Existing documents and tests can be reused for the unaffected parts (guidance points 119, 123, 124).')]:[]));
 else L.push((u.who==='trade'?t('수입자나 유통업자가 실질적으로 변경하면 제조사로 간주되어 제13조와 제14조 의무를 집니다(제21조).','An importer or distributor that carries out a substantial modification is considered the manufacturer and is subject to Articles 13 and 14 (Art. 21).'):t('실질적으로 변경한 제품을 시장에 제공하는 사람은 제조사로 간주되어 제13조와 제14조 의무를 집니다(제22조 1항).','Anyone who substantially modifies a product and makes it available on the market is considered the manufacturer and is subject to Articles 13 and 14 (Art. 22(1)).'))+' '+(u.whole==='part'?t('제품 전체의 보안에 영향이 없으면 의무는 바뀐 부분에 한정됩니다(제22조 2항, 가이던스 118, 119).','If the cybersecurity of the whole product is not affected, the obligations are limited to the modified part (Art. 22(2), guidance points 118, 119).'):u.whole==='whole'?t('제품 전체의 보안에 영향을 주므로 제품 전체에 대해 의무를 집니다(제22조 2항, 가이던스 121).','Because the cybersecurity of the whole product is affected, the obligations cover the entire product (Art. 22(2), guidance point 121).'):t('의무 범위는 위의 영향 범위 질문에 답하면 정해집니다.','Answer the question on the extent of the impact to see the scope.')),t('적합성 평가를 하고 EU 적합성 선언서를 작성합니다. 원래 제조사의 의무는 원래 제품에 대해 그대로 남습니다(가이던스 119).','Carry out the conformity assessment and draw up the EU declaration of conformity. The original manufacturer remains responsible for the original product (guidance point 119).'));
 L.push(t('지원 기간을 제13조 8항 기준으로 다시 검토합니다. 자동으로 처음부터 다시 시작하거나 늘어나지는 않습니다(가이던스 133, 134).','Reassess the support period against Art. 13(8). It is not automatically reset or extended (guidance points 133, 134).'));
 if(u.who==='mfr'&&u.when==='new')L.push(t('인증기관의 평가를 받은 제품이면 변경을 미리 알립니다(전문 41항, 부속서 VIII).','If a notified body assessed the product, notify it of the change in advance (Recital 41, Annex VIII).'));
 L.push(keep[0]);return L}
function smQs(){const u=S.sm||{},yn=[['n',t('아니오','No')],['y',t('예','Yes')]],Q=[
 {k:'when',t:t('이 제품을 언제 EU에 출시했습니까?','When was the product placed on the EU market?'),ref:t('제3조 30호, 제69조 2항','Art. 3(30), Art. 69(2)'),help:t('출시는 개별 제품을 처음 시장에 내놓는 때를 말합니다. 언제 출시한 제품을 바꾸는지에 따라 결과가 달라집니다.','Placing on the market means the first supply of each individual product. The consequences depend on when the product being changed was placed.'),o:[['new',t('2027년 12월 11일 이후','On or after 11 December 2027'),''],['old',t('2027년 12월 11일 전','Before 11 December 2027'),t('2027년 12월 11일 이후에 하는 변경을 판정합니다.','For changes made from 11 December 2027.')],['not',t('아직 출시하지 않음','Not placed yet'),'']]}];
 if(u.when&&u.when!=='not'){Q.push({k:'who',t:t('누가 변경합니까?','Who makes the change?'),ref:t('제21조, 제22조','Art. 21, Art. 22'),help:t('부품을 모아 자기 이름의 새 제품을 만드는 것은 변경이 아니라 새 제품 출시입니다. 그 회사가 제품 전체의 제조사입니다(가이던스 120).','Assembling components into a new product of your own is not a modification but a new product, and you are its manufacturer (guidance point 120).'),o:[['mfr',t('원래 제조사','The original manufacturer'),t('제조사의 지시로 다른 회사가 작업하는 경우 포함','Including work done by another company on its behalf')],['trade',t('수입자 또는 유통업자(딜러)','An importer or distributor (dealer)'),''],['oth',t('그 밖의 회사나 개인','Another company or person'),t('예: 개조 업체, 시스템 통합 업체','e.g. a retrofitter or system integrator')]]},
 {k:'type',t:t('어떤 변경입니까?','What kind of change is it?'),ref:t('전문 39항, 42항','Recitals 39, 42'),help:t('여러 변경을 한 번에 배포하면 가장 큰 변경을 기준으로 고르십시오. 보안 업데이트와 기능 업데이트를 함께 배포해도 기능 변경의 판정은 달라지지 않습니다.','If several changes ship together, choose the most significant one. Bundling a feature with a security update does not change how the feature is assessed.'),o:[['same',t('동일한 예비 부품으로 수리','Repair with an identical spare part'),t('같은 사양으로 만든 부품. 보안 특성에 영향이 없는 차이는 괜찮습니다(가이던스 99).','Made to the same specifications. Differences that do not affect security are acceptable (guidance point 99).')],['rep',t('다른 부품으로 수리, 교체','Repair or replacement with a different part'),t('성능이 더 좋은 부품이나 단종 대체품 포함','Including better-performing parts or substitutes for discontinued ones')],['sec',t('보안 업데이트','Security update'),t('취약점 조치, 보안 설정 강화가 목적','To fix vulnerabilities or harden the configuration')],['func',t('기능이나 설계 변경','Functional or design change'),t('새 기능, 통신 방식 변경, 서버 구조 변경, 화면이나 언어 추가 등','New features, communication or back-end changes, user interface or language additions, etc.')]]})}
 if(u.when&&u.when!=='not'&&u.who&&smFull(u)){Q.push({k:'purp',t:t('의도된 목적이 바뀝니까?','Does the intended purpose change?'),ref:t('제3조 23호, 30호','Art. 3(23), (30)'),help:t('예: 상태를 보기만 하던 앱이 기계를 원격으로 제어하게 되면 의도된 목적이 바뀐 것입니다(가이던스 사례 40).','e.g. an app that only displayed machine data can now control the machine: the intended purpose has changed (guidance example 40).'),o:[['no',t('바뀌지 않음','No'),''],['cov',t('넓어지지만 위험평가에서 이미 다룸','It widens, but the risk assessment already covers it'),t('처음부터 계획하고 평가해 둔 용도','Planned and assessed from the start')],['yes',t('위험평가에 없던 용도로 바뀜','Yes, beyond what the risk assessment covers'),'']]});
  if(u.purp&&u.purp!=='yes'){Q.push({grp:1,t:t('사이버보안 위험이 달라집니까?','Does the cybersecurity risk change?'),ref:t('전문 39항','Recital 39'),help:t('위원회 가이던스 110, 111의 확인 기준입니다. 변경의 크기가 아니라 위험이 달라지는지를 봅니다.','These are the criteria in points 110 and 111 of the Commission guidance. What matters is the effect on risk, not the size of the change.'),o:yn});
   if(['r1','r2','r3','r4','r5'].every(k=>u[k])&&['r1','r2','r3','r4','r5'].some(k=>u[k]==='y'))Q.push({k:'cov',t:t('위험을 다시 평가한 결과는 어떻습니까?','What does the risk reassessment show?'),ref:t('제13조 7항','Art. 13(7)'),help:t('「예」로 답한 항목을 위험평가에 비춰 다시 확인하십시오(가이던스 112).','Check the items you answered "yes" against the risk assessment (guidance point 112).'),o:[['cov',t('위험평가에서 이미 예상하고 대책까지 반영함','Already foreseen and mitigated in the risk assessment'),''],['low',t('새로 생기거나 커진 위험이 없고 필수 요구사항을 계속 충족함','No new or increased risk, essential requirements still met'),t('예: 노출이 줄어 공격 가능성이 낮아짐','e.g. less exposure makes attacks less likely')],['new',t('예상하지 못한 위험이 새로 생기거나 커짐','New or increased risks that were not foreseen'),t('이번에 대책을 추가하더라도 여기에 해당합니다.','Choose this even if you add mitigations now.')]]})}}
 if(smRes().r==='yes'&&!(u.who==='mfr'&&u.when==='new'))Q.push({k:'whole',t:t('제품 전체의 보안에 영향을 줍니까?','Does it affect the cybersecurity of the product as a whole?'),ref:t('제22조 2항','Art. 22(2)'),help:t('의무가 바뀐 부분에만 미치는지, 제품 전체에 미치는지를 정합니다.','This decides whether the obligations cover only the modified part or the entire product.'),o:[['part',t('바뀐 부분에만 영향','Only the modified part'),''],['whole',t('제품 전체에 영향','The product as a whole'),t('변경이 특정 부품이나 하위 시스템에 한정되지 않음','The change is not limited to a specific component or subsystem')]]});
 return Q}
function smText(){const u=S.sm||{},v=smRes(),L=[t('[CRA 실질적 변경 판정]','[CRA substantial modification assessment]'),t('제품','Product')+': '+pn(P.cur),t('변경 내용','Change')+': '+(u.nm||'-'),t('판정일','Date')+': '+fD(new Date()),'',t('결과','Result')+': '+v.h];
 if(v.p)L.push(v.p);L.push('',t('답변','Answers'));
 smQs().forEach(q=>{if(q.grp){L.push('- '+q.t);SMR().forEach(r=>L.push('  - '+r[1]+' '+(u[r[0]]?q.o.find(o=>o[0]===u[r[0]])[1]:'-')))}else{const o=q.o.find(o=>o[0]===u[q.k]);L.push('- '+q.t+' '+(o?o[1]:'-'))}});
 if(u.note)L.push('',t('판단 근거','Reasoning')+': '+u.note);
 const T=smTodo();if(T.length)L.push('',t('해야 할 일','What to do'),...T.map(x=>'- '+x));return L.join('\n')}

// Excel (.xlsx) writer: stored zip, no library
const CRCT=(()=>{const T=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;T[n]=c>>>0}return T})();
function zipB(files){const E=new TextEncoder(),out=[],cd=[];let off=0;const d=new Date(),dt=((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate(),tm=(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1);
 files.forEach(([n,s])=>{const nb=E.encode(n),b=E.encode(s);let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRCT[(c^b[i])&255]^(c>>>8);c=(c^0xFFFFFFFF)>>>0;
  const h=(cen)=>{const a=new DataView(new ArrayBuffer(cen?46:30));let p=0;const w=(v,z)=>{z===4?a.setUint32(p,v,true):a.setUint16(p,v,true);p+=z};w(cen?0x02014b50:0x04034b50,4);if(cen)w(20,2);w(20,2);w(0x0800,2);w(0,2);w(tm,2);w(dt,2);w(c,4);w(b.length,4);w(b.length,4);w(nb.length,2);w(0,2);if(cen){w(0,2);w(0,2);w(0,2);w(0,4);w(off,4)}return new Uint8Array(a.buffer)};
  cd.push(h(true),nb);const l=h(false);out.push(l,nb,b);off+=l.length+nb.length+b.length});
 const cs=cd.reduce((a,x)=>a+x.length,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
 const all=[...out,...cd,new Uint8Array(e.buffer)],r=new Uint8Array(all.reduce((a,x)=>a+x.length,0));let p=0;all.forEach(x=>{r.set(x,p);p+=x.length});return r}
function xlsxB(sheets){const X=s=>String(s??'').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'),H='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n',NS='http://schemas.openxmlformats.org/',M=NS+'spreadsheetml/2006/main',R=NS+'officeDocument/2006/relationships',col=i=>String.fromCharCode(65+i);
 const lines=(s,w)=>String(s??'').split('\n').reduce((a,l)=>a+Math.max(1,Math.ceil([...l].reduce((z,c)=>z+(c.charCodeAt(0)>0x2e80?2.1:1.08),0)/Math.max(1,w-1.5))),0);
 const sh=z=>{let r=2,b='';const cell=(c,s,v)=>`<c r="${col(c)}${r}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${X(v)}</t></is></c>`,row=(cs,ht)=>{b+=`<row r="${r}" ht="${ht}" customHeight="1">${cs}</row>`;r++};
  row(cell(1,1,z.title),28);const mg=[];z.meta.forEach(([k,v])=>{const w=z.cols.slice(1).reduce((a,c)=>a+c[1],0);mg.push(`C${r}:${col(z.cols.length)}${r}`);row(cell(1,2,k)+z.cols.slice(1).map((c,i)=>cell(i+2,3,i?'':v)).join(''),Math.min(400,Math.max(20,lines(v,w)*16+5)))});r++;
  const hr=r;row(z.cols.map((c,i)=>cell(i+1,4,c[0])).join(''),24);z.rows.forEach(q=>row(q.map((v,i)=>cell(i+1,z.cols[i][2]?6:5,v)).join(''),Math.min(400,Math.max(20,...q.map((v,i)=>lines(v,z.cols[i][1])*16+5)))));
  return H+`<worksheet xmlns="${M}"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView showGridLines="0" workbookViewId="0"/></sheetViews><sheetFormatPr defaultRowHeight="16.5"/><cols><col min="1" max="1" width="1" customWidth="1"/>${z.cols.map((c,i)=>`<col min="${i+2}" max="${i+2}" width="${c[1]}" customWidth="1"/>`).join('')}</cols><sheetData><row r="1" ht="10" customHeight="1"/>${b}</sheetData>${z.rows.length?`<autoFilter ref="B${hr}:${col(z.cols.length)}${r-1}"/>`:''}${mg.length?`<mergeCells count="${mg.length}">${mg.map(m=>`<mergeCell ref="${m}"/>`).join('')}</mergeCells>`:''}<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>`};
 const F=(sz,b,c)=>`<font>${b?'<b/>':''}<sz val="${sz}"/><color rgb="FF${c||'000000'}"/><name val="${LG==='en'?'Calibri':'맑은 고딕'}"/></font>`,bd='<border><left style="thin"><color rgb="FFBFBFBF"/></left><right style="thin"><color rgb="FFBFBFBF"/></right><top style="thin"><color rgb="FFBFBFBF"/></top><bottom style="thin"><color rgb="FFBFBFBF"/></bottom><diagonal/></border>',xf=(f,l,b,al)=>`<xf numFmtId="49" fontId="${f}" fillId="${l}" borderId="${b}" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment ${al}/></xf>`;
 const sty=H+`<styleSheet xmlns="${M}"><fonts count="3">${F(10)}${F(15,1)}${F(10,1)}</fonts><fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFD9D9D9"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF2F2F2"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>${bd}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="7"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>${xf(1,0,0,'vertical="center"')}${xf(2,3,1,'vertical="center" wrapText="1"')}${xf(0,0,1,'vertical="center" wrapText="1"')}${xf(2,2,1,'horizontal="center" vertical="center" wrapText="1"')}${xf(0,0,1,'vertical="center" wrapText="1"')}${xf(0,0,1,'horizontal="center" vertical="center" wrapText="1"')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
 return zipB([['[Content_Types].xml',H+`<Types xmlns="${NS}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`],
  ['_rels/.rels',H+`<Relationships xmlns="${NS}package/2006/relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
  ['xl/workbook.xml',H+`<workbook xmlns="${M}" xmlns:r="${R}"><sheets>${sheets.map((z,i)=>`<sheet name="${X(z.name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`],
  ['xl/_rels/workbook.xml.rels',H+`<Relationships xmlns="${NS}package/2006/relationships">${sheets.map((_,i)=>`<Relationship Id="rId${i+1}" Type="${R}/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length+1}" Type="${R}/styles" Target="styles.xml"/></Relationships>`],
  ['xl/styles.xml',sty],...sheets.map((z,i)=>[`xl/worksheets/sheet${i+1}.xml`,sh(z)])])}
function dlFile(fn,data,mime){fn=fn.replace(/[\\/:*?"<>|]+/g,'_');const ok=()=>toast(t('파일로 저장했습니다','Saved to a file'));
 const u=URL.createObjectURL(new Blob([data],{type:mime}));const a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);ok()}
const XMIME='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
function xMeta(st){return[[t('제품','Product'),pn(P.cur)],[t('작성일','Date'),fD(new Date())],[t('진행 상황','Progress'),st]]}
function xlsChk(){const C=S.chk||{},SL={done:t('완료','Done'),wip:t('진행 중','In progress'),na:t('해당 없음','Not applicable')};
 const one=(L,name,title)=>{const s=chkStat(L);return{name,title,meta:xMeta(t(`${s.app}개 중 ${s.d}개 완료, 진행 중 ${s.w}개, 해당 없음 ${s.na}개`,`${s.d} of ${s.app} done, ${s.w} in progress, ${s.na} not applicable`)),cols:[['No.',12,1],[t('구분','Part'),27],[t('항목','Item'),28],[t('내용','Requirement'),46],[t('증적 예','Evidence examples'),40],[t('근거','Basis'),18,1],[t('상태','Status'),12,1],[t('증적 위치, 메모','Evidence, notes'),36]],rows:(()=>{let n=0;return L().flatMap(g=>g.items.map(x=>{const c=C[x[0]]||{};return[++n,g.t,x[1],x[2],x[3],x[4],SL[c.v]||t('미확인','Open'),c.n||''].map(plainT)}))})()}};
 return xlsxB([one(ANX1,t('부속서 I','Annex I'),t('CRA 부속서 I 필수 요구사항 체크리스트','CRA Annex I essential requirements checklist')),one(ANX2,t('부속서 II','Annex II'),t('CRA 부속서 II 사용자 정보 체크리스트','CRA Annex II user information checklist'))])}
const plainT=x=>String(x).replace(/<br\s*\/?>/g,'\n').replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&');
// evidence register
const EVS=()=>({'':t('미작성','Not started'),wip:t('작성 중','In progress'),rev:t('검토 중','In review'),done:t('완료','Done')});
const EV=id=>{const E=S.ev||(S.ev={});return E[id]||(E[id]={})};
const evO=id=>(S.ev||{})[id]||{};
const evSt=id=>(S.docs||{})[id]?'done':['wip','rev'].includes(evO(id).s)?evO(id).s:'';
const evSum=id=>{const e=evO(id),s=evSt(id),a=[e.n,e.l,e.o].filter(Boolean).map(esc);return `<b class="evs s-${s||'no'}">${EVS()[s]}</b><span>${a.length?a.join(', '):t('문서 이름, 보관 위치, 담당자 적기','Add document name, location and owner')}</span><i>${t('적기','Edit')}</i>`};
const EVOPEN=new Set();
function evBox(x){const e=evO(x.id),s=evSt(x.id),F=(k,l,ph)=>`<label><span>${l}</span><input type="text" data-ev="${x.id}|${k}" value="${esc(e[k]||'')}" maxlength="200" placeholder="${ph}"></label>`;
 return `<details class="ev" data-evd="${x.id}"${EVOPEN.has(x.id)?' open':''}><summary id="evs-${x.id}">${evSum(x.id)}</summary><div class="evf">${F('n',t('문서 이름, 번호','Document name, number'),t('예: 위험평가 보고서 RA-001 v1.0','e.g. Risk assessment RA-001 v1.0'))}${F('l',t('보관 위치','Location'),t('예: 문서 관리 시스템, 폴더 경로','e.g. document system, folder path'))}${F('o',t('담당자, 부서','Owner'),t('예: 품질팀','e.g. Quality team'))}<label><span>${t('상태','Status')}</span><select data-evs="${x.id}">${Object.entries(EVS()).map(([k,l])=>`<option value="${k}"${k===s?' selected':''}>${l}</option>`).join('')}</select></label></div></details>`}
const docAll=()=>{const G=docGroups();return[...G,...(G.mod?[Object.assign({},G.mod,{t:t('[추가 서류] ','[Extra] ')+G.mod.t})]:[])]};
function xlsDocs(){const G=docAll(),b=docGroups().flatMap(g=>g.items),n=b.filter(x=>S.docs[x.id]).length;let i=0;
 return xlsxB([{name:t('기술문서 증적 목록','Evidence register'),title:t('CRA 기술문서 증적 목록표','CRA technical documentation evidence register'),meta:xMeta(t(`기술문서 ${n} / ${b.length} 완료`,`Technical documentation: ${n} of ${b.length} done`)),cols:[['No.',12,1],[t('구분','Section'),26],[t('항목','Item'),30],[t('넣을 내용','Contents'),46],[t('근거','Basis'),18,1],[t('문서 이름, 번호','Document name, number'),30],[t('보관 위치','Location'),30],[t('담당자, 부서','Owner'),16,1],[t('상태','Status'),12,1]],rows:G.flatMap(g=>g.items.map(x=>{const e=evO(x.id);return[++i,g.t,x.t,x.e,g.ref,e.n||'',e.l||'',e.o||'',EVS()[evSt(x.id)]].map((v,j)=>j>4&&j<8?v:plainT(v))}))}])}
// repeating rows in templates
const TR=(id,k)=>{const a=TP(id)[k];return Array.isArray(a)?a.filter(o=>o&&typeof o==='object'):[]};
const trv=(o,k,ph)=>{const v=String(o[k]??'').trim();return v?'\u0001'+v+'\u0002':'\u0001['+ph+']\u0002'};
const pc=c=>String(c??'').replace(/\|/g,'/').replace(/\s*\n\s*/g,' ');
const pl=a=>'| '+a.map(pc).join(' | ')+' |';
function trHTML(id,k,l,cols){const R=TR(id,k),L=R.length?R:[{}];
 return `<div class="dcf wide trs"><span>${l}</span>${L.map((o,i)=>`<div class="trow"><div class="trh"><b>${i+1}</b>${R.length>1||R.length===1&&Object.values(o).some(Boolean)?`<button type="button" class="btn sm" data-trdel="${id}|${k}|${i}">${t('삭제','Delete')}</button>`:''}</div><div class="trg">${cols.map(([ck,cl,ph,op])=>`<label><span>${cl}</span>${op?`<select data-tr="${id}|${k}|${i}|${ck}"><option value=""></option>${op.map(([a,b])=>`<option value="${a}"${o[ck]===a?' selected':''}>${b}</option>`).join('')}</select>`:`<textarea rows="1" data-tr="${id}|${k}|${i}|${ck}" placeholder="${esc(ph||'')}">${esc(o[ck]||'')}</textarea>`}</label>`).join('')}</div></div>`).join('')}<button type="button" class="btn sm tradd" data-tradd="${id}|${k}">＋ ${t('추가','Add')}</button></div>`}
const RLV=()=>[['H',t('높음','High')],['M',t('중간','Medium')],['L',t('낮음','Low')]];
const RCOL=()=>[['th',t('위험 (무엇이 일어날 수 있는가)','Risk (what could happen)'),t('예: 무선 업데이트 경로로 변조된 펌웨어 설치','e.g. tampered firmware installed over the update channel')],['as',t('보호할 자산','Asset affected'),t('예: 제어기 펌웨어','e.g. controller firmware')],['lv',t('위험 수준','Risk level'),'',RLV()],['ct',t('대책','Measure'),t('예: 서명 검증, 보안 부팅','e.g. signature check, secure boot')],['rs',t('남은 위험','Residual risk'),'',RLV()]];
const CKD=()=>[['com',t('상용 부품','Commercial component')],['oss',t('오픈소스','Free and open-source software')],['cus',t('우리 사양으로 주문 제작한 부품','Component made to our specifications')]];
const COK=()=>[['ok',t('사용 가능','Accepted')],['cond',t('조건부 사용','Accepted with conditions')],['no',t('사용하지 않음','Rejected')]];
const CCOL=()=>[['nm',t('부품 이름과 버전','Component and version'),t('예: 통신 모듈 X-10, 펌웨어 2.3','e.g. modem X-10, firmware 2.3')],['sp',t('공급자 또는 오픈소스 프로젝트','Supplier or open-source project'),''],['kd',t('종류','Type'),'',CKD()],['nd',t('제품이 이 부품에 요구하는 보안 기능','What the product needs from it'),t('예: 보안 통신, 서명된 업데이트','e.g. secure communication, signed updates')],['ce',t('CRA 적합성 확인','CRA conformity check'),t('예: CE 마킹과 적합성 선언서 확인. 없으면 다른 확인 방법','e.g. CE marking and declaration checked; if none, the other means used')],['up',t('보안 업데이트 이력','Security update history'),t('예: 최근 1년 4회, 지원 종료 2033년','e.g. 4 in the last year, support until 2033')],['vu',t('취약점 DB 확인 결과와 날짜','Vulnerability database check and date'),t('예: EUVD, NVD 확인 2027-10-01, 해당 없음','e.g. EUVD and NVD, 2027-10-01, none open')],['ts',t('추가 시험이나 받은 자료','Extra tests or documents received'),t('예: 퍼징 시험, 공급자 SBOM','e.g. fuzz test, supplier SBOM')],['ok',t('판단','Decision'),'',COK()],['cm',t('조건이나 후속 조치','Conditions or follow-up'),'']];
const optL=(op,v)=>(op.find(o=>o[0]===v)||[])[1];
const TPLX=()=>[
{id:'tp-risk',t:t('위험평가 요약서','Risk assessment summary'),ref:t('제13조 2항, 3항, 4항, 부속서 VII 3','Art. 13(2), (3), (4), Annex VII 3'),
 lead:t('제13조 3항이 위험평가에 담으라고 정한 내용을 한 문서로 정리합니다. TARA 같은 상세 위험평가를 대신하지 않으며, 그 결과를 요약해 기술문서 맨 앞에 두는 용도입니다. 요구사항별 적용 여부는 부속서 I 체크리스트에서 가져옵니다.','Summarises what Article 13(3) requires a risk assessment to contain. It does not replace the detailed assessment (e.g. a TARA) but gives its results up front in the technical documentation. The requirement-by-requirement table comes from the Annex I checklist.'),
 f:[['prod',t('제품과 버전','Product and version'),t('예: 차량용 블랙박스 ABC-100, 소프트웨어 1.0','e.g. Dashcam ABC-100, software 1.0'),1,()=>tpDef().prod],['ra',t('상세 위험평가 문서','Detailed risk assessment'),t('예: TARA-001 v1.2','e.g. TARA-001 v1.2'),1],['met',t('평가 방법','Method'),t('예: ISO/SAE 21434 방식의 TARA','e.g. TARA based on ISO/SAE 21434'),1],['by',t('작성자, 작성일','Prepared by, date'),'',1],['use',t('의도된 목적','Intended purpose'),'',2],['mis',t('합리적으로 예견 가능한 사용과 오용','Reasonably foreseeable use and misuse'),t('예: 정비사가 진단 단자에 외부 장비 연결','e.g. a technician connects third-party tools to the service port'),2],['env',t('운영 환경과 외부 연결','Operating environment and external connections'),t('예: 차량 안, 이동통신, 진단 단자, 제조사 서버','e.g. inside a vehicle, mobile network, service port, manufacturer server'),2],['ast',t('보호할 자산','Assets to be protected'),t('예: 제어 기능, 펌웨어, 암호 키, 사용자 데이터','e.g. control functions, firmware, cryptographic keys, user data'),2],['risks',t('주요 위험과 대책','Main risks and measures'),'',6,null,RCOL()],['p2',t('취약점 처리(부속서 I 제2부)를 이행하는 방법','How vulnerability handling (Annex I Part II) is applied'),t('예: 취약점 처리 절차서와 CVD 정책에 따라 운영','e.g. according to our vulnerability handling procedure and CVD policy'),2],['con',t('종합 판단','Overall conclusion'),t('예: 남은 위험은 모두 허용 가능한 수준임','e.g. all residual risks are acceptable'),2],['upd',t('다시 평가하는 시점','When it will be updated'),t('예: 해마다 1회, 새 취약점을 알게 되거나 제품을 변경할 때','e.g. yearly, and whenever a new vulnerability is found or the product changes'),2]],
 gen:(K,v)=>{const C=S.chk||{},R=TR('tp-risk','risks'),cols=RCOL(),I=ANX1()[0].items,one=I.find(x=>!x[5]),ap=x=>{const c=C[x[0]]||{};return c.v==='na'?(K?'해당 없음':'Not applicable'):c.v?(K?'적용':'Applicable'):(K?'[체크리스트에서 확인]':'[confirm in checklist]')},hw=x=>{const c=C[x[0]]||{};return c.n?'\u0001'+c.n+'\u0002':c.v==='na'?(K?'[해당 없는 이유]':'[justification]'):(K?'[적용 방법이나 증적]':'[how it is implemented]')},rd=S.rdps.filter(r=>rdpsOne(r)==='ok').map(r=>r.name||(K?'이름 없음':'Unnamed')),ex=(S.sup||{}).exp;
  return[(K?'사이버보안 위험평가 요약서':'Cybersecurity risk assessment summary')+' - '+v('prod'),(K?'상세 위험평가: ':'Detailed risk assessment: ')+v('ra'),(K?'평가 방법: ':'Method: ')+v('met'),'',
  K?'1. 분석의 전제 (제13조 3항)':'1. Basis of the analysis (Art. 13(3))',(K?'- 의도된 목적: ':'- Intended purpose: ')+v('use'),(K?'- 합리적으로 예견 가능한 사용과 오용: ':'- Reasonably foreseeable use and misuse: ')+v('mis'),(K?'- 운영 환경과 외부 연결: ':'- Operating environment and external connections: ')+v('env'),(K?'- 보호할 자산: ':'- Assets to be protected: ')+v('ast'),(K?'- 범위에 포함한 원격 데이터 처리: ':'- Remote data processing in scope: ')+(rd.length?'\u0001'+rd.join(', ')+'\u0002':S.rdps.some(r=>rdpsOne(r)==='wait')?(K?'[판정 2단계 RDPS 결과]':'[result of assessment step 2, RDPS]'):(K?'없음':'None')),(K?'- 예상 사용 기간: ':'- Expected use time: ')+(ex?ex+(K?'년':' years'):(K?'[지원 기간 계산기의 예상 사용 기간]':'[expected use time in the support period calculator]')),'',
  K?'2. 주요 위험과 대책':'2. Main risks and measures',pl(K?['번호','위험','보호할 자산','위험 수준','대책','남은 위험']:['No.','Risk','Asset','Risk level','Measure','Residual risk']),...(R.length?R:[{}]).map((o,i)=>pl([i+1,trv(o,'th',K?'위험':'risk'),trv(o,'as',K?'자산':'asset'),optL(RLV(),o.lv)||(K?'[수준]':'[level]'),trv(o,'ct',K?'대책':'measure'),optL(RLV(),o.rs)||(K?'[수준]':'[level]')])),'',
  K?'3. 부속서 I 제1부 2호 요구사항의 적용':'3. Application of Annex I Part I, point (2)',pl(K?['요구사항','근거','적용 여부','적용 방법 또는 해당 없는 이유']:['Requirement','Basis','Applicable','How it is implemented, or justification']),...I.filter(x=>x[5]).map(x=>pl([x[1],x[4],ap(x),hw(x)])),'',
  K?'4. 부속서 I 제1부 1호와 제2부의 적용':'4. Application of Annex I Part I, point (1) and Part II',(K?'- 위험에 맞는 보안 수준 (제1부 1호): ':'- Security level appropriate to the risks (Part I, point (1)): ')+hw(one),(K?'- 취약점 처리 (제2부): ':'- Vulnerability handling (Part II): ')+v('p2'),'',
  K?'5. 결론과 갱신':'5. Conclusion and updates',(K?'- 종합 판단: ':'- Overall conclusion: ')+v('con'),(K?'- 다시 평가하는 시점: ':'- Updated: ')+v('upd'),'',(K?'작성: ':'Prepared by: ')+v('by')]}},
{id:'tp-dd',t:t('외부 부품 실사 기록','Third-party component due diligence record'),ref:t('제13조 5항, 6항','Art. 13(5), (6)'),
 lead:t('협력사 부품과 오픈소스가 제품 보안을 해치지 않는지 확인한 기록입니다. 확인 항목은 전문 34항이 예로 든 방법을 따르며, 위험이 큰 부품일수록 여러 방법으로 확인하십시오. 모든 방법을 다 써야 하는 것은 아닙니다. 부품사와 역할을 나누는 약속은 <a class="lk" href="#tp-cdia">CDIA</a>로 만드십시오.','Records how you checked that supplied and open-source components do not compromise the product. The checks follow the examples in Recital 34. Use more of them for higher-risk components; not every check is needed for every component. To agree on who does what with a supplier, use the <a class="lk" href="#tp-cdia">CDIA</a>.'),
 f:[['prod',t('제품','Product'),'',1,()=>tpDef().prod],['date',t('확인일','Date of review'),'',3],['sb',t('SBOM 문서','SBOM reference'),t('예: SBOM-001 (CycloneDX)','e.g. SBOM-001 (CycloneDX)'),1],['by',t('작성자, 부서','Prepared by'),'',1],['cr',t('확인 수준을 정한 기준','How the level of checking was set'),t('예: 외부 통신이나 암호 기능을 맡는 부품은 추가 시험까지 실시','e.g. extra testing for components handling external communication or cryptography'),2],['c',t('확인한 부품','Components reviewed'),'',6,null,CCOL()],['vh',t('부품에서 취약점을 찾았을 때 처리','If a vulnerability is found in a component'),'',2,()=>t('부품의 제조사나 유지 관리자에게 알리고, 부속서 I 제2부에 따라 조치합니다. 직접 만든 수정 코드나 문서는 필요한 경우 공유합니다(제13조 6항).','We report it to the manufacturer or maintainer of the component, remediate it in line with Annex I Part II and, where appropriate, share the code or documentation of our fix (Art. 13(6)).')],['con',t('종합 판단','Overall conclusion'),t('예: 확인한 부품은 제품의 필수 요구사항 충족을 해치지 않음','e.g. the reviewed components do not compromise compliance'),2]],
 gen:(K,v)=>{const R=TR('tp-dd','c'),L=R.length?R:[{}],cols=CCOL(),n=L.length;
  return[(K?'외부 부품 실사 기록':'Third-party component due diligence record')+' - '+v('prod'),(K?'확인일: ':'Date of review: ')+v('date'),(K?'SBOM 문서: ':'SBOM reference: ')+v('sb'),'',
  K?'1. 확인 기준':'1. Approach',(K?'- 법적 근거: ':'- Legal basis: ')+(K?'제13조 5항, 6항, 전문 34항':'Article 13(5) and (6), Recital 34'),(K?'- 확인 수준을 정한 기준: ':'- Level of checking: ')+v('cr'),'',
  ...L.flatMap((o,i)=>[`${i+2}. ${trv(o,'nm',K?'부품 이름과 버전':'component and version')}`,...cols.slice(1).filter(c=>c[0]!=='cm'||o.cm).map(c=>'- '+c[1]+': '+(c[3]?(optL(c[3],o[c[0]])||'['+c[1]+']'):trv(o,c[0],c[1]))),'']),
  `${n+2}. ${K?'취약점 처리와 종합 판단':'Vulnerability handling and conclusion'}`,(K?'- 부품에서 취약점을 찾았을 때: ':'- If a vulnerability is found in a component: ')+v('vh'),(K?'- 종합 판단: ':'- Overall conclusion: ')+v('con'),'',(K?'작성: ':'Prepared by: ')+v('by')]}}];
/* CDIA: who does what between the product manufacturer (OEM) and the component supplier */
const CDK='cra-pf-cdia';let CDV='o';try{const v=localStorage.getItem(CDK);if(['o','s','b'].includes(v))CDV=v}catch(e){}
/* RASIC in the usual sense used by the site owner: [letter, name, meaning] */
const CDW=()=>[['R',t('실무 수행','Responsible'),t('일을 실제로 수행하고 산출물을 작성해 승인을 요청합니다.','Does the work, prepares the deliverable and submits it for approval.')],['A',t('승인 및 책임','Approval (accountable)'),t('산출물을 검토해 최종 승인하거나 반려하고, 품질과 기준 준수에 최종 책임을 집니다.','Reviews the deliverable, approves or rejects it, and is finally accountable for its quality and conformity.')],['S',t('업무 지원','Support'),t('수행하는 쪽에 자원, 정보, 데이터를 제공합니다. 직접 작성할 책임은 없지만 요청받으면 협조합니다.','Provides resources, information and data. Not responsible for drafting, but cooperates on request.')],['I',t('결과 통보','Informed'),t('의사결정에는 참여하지 않고 진행 경과와 최종 결과를 통보받습니다.','Is told about progress and the final result, without taking part in decisions.')],['C',t('협의 및 가이드','Consulted'),t('업무 전후로 전문적인 가이드와 기술 자문을 주고, 서로 소통하며 방향을 협의합니다.','Gives expert guidance and technical advice before and after the work, in two-way discussion.')]];
const CDI={o:'<path d="M5 17h6.500V8H7zM11.500 11h6l2.500 2v4M16 11V6.500"/><circle cx="7" cy="17.500" r="3"/><circle cx="18" cy="18.500" r="2"/>',s:'<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4" rx=".6"/><path d="M9.500 2.500V6M14.500 2.500V6M9.500 18v3.500M14.500 18v3.500M2.500 9.500H6M2.500 14.500H6M18 9.500h3.500M18 14.500h3.500"/>',b:'<path d="M4 5h7v14H4zM13 5h7v14h-7z"/>'};
/* [phase, title, direction, what is exchanged, OEM, supplier, basis] */
const CDS=()=>[
['d',t('보안 요구사항 전달','Hand over the security requirements'),'r',t('보안 요구사항','Security requirements'),
 t('제품 위험평가를 바탕으로 이 부품이 갖춰야 할 보안 기능(암호, 업데이트, 통신 보호 등)을 정해 글로 전달합니다.','Based on the risk assessment of your product, decide which security functions the component must have (cryptography, updates, secure communication and so on) and hand them over in writing.'),
 t('요구사항을 하나씩 검토해 지킬 수 있는 것, 어려운 것, 대안을 계약 전에 답합니다. 이 부품을 따로도 판매하는지도 이때 알립니다.','Go through the requirements one by one and say, before the contract is signed, what you can meet, what is difficult and what you offer instead. Also say whether you sell this component separately.'),
 t('제13조 2항, 5항, 가이던스 171','Art. 13(2), (5), guidance point 171')],
['d',t('역할을 나누고 협약 맺기','Split the work and sign the agreement'),'b',t('역할 분담표(RASIC)','RASIC table'),
 t('할 일마다 두 회사의 역할을 RASIC으로 정하고 함께 서명합니다. 협약을 맺어도 제품 전체의 CRA 책임은 제작사에 남습니다.','Set the RASIC role of both companies for each task and sign together. Even with an agreement, you remain responsible under the CRA for the product as a whole.'),
 t('맡기로 한 일의 담당자와 일정을 정합니다. 우리 부품에도 외부 부품이나 오픈소스가 들어 있다면, 그 부분의 취약점을 어떻게 확인하고 고칠지도 정해 둡니다.','Name the people and dates for the tasks you take on. If your component itself contains third-party or open-source parts, decide how you will check and fix vulnerabilities in them.'),
 t('제13조 1항, 가이던스 120','Art. 13(1), guidance point 120')],
['d',t('개발하고 시험하기','Develop and test'),'l',t('시험 결과, 보안 문서','Test results, security documents'),
 t('받은 결과를 요구사항과 대조하고, 부품을 넣은 완성품 상태에서 다시 시험합니다. 부품을 받아들일지 판단한 근거는 「외부 부품 실사 기록」에 남깁니다.','Compare the results with your requirements and test again with the component built into the product. Record why you accepted the component in the due diligence record.'),
 t('요구사항에 맞게 설계하고 구현한 뒤 보안 시험을 합니다. 결과와 보안 문서는 제작사가 기술문서의 근거로 쓸 수 있게 정리해 전달합니다.','Design and build to the requirements, then test the security. Hand over the results and security documents in a form the OEM can use as evidence in its technical documentation.'),
 t('제13조 5항, 부속서 I 제2부 3호, 부속서 VII 6','Art. 13(5), Annex I Part II (3), Annex VII 6')],
['d',t('SBOM을 주고받고 출시 전 확인하기','Exchange the SBOM and check before release'),'l','SBOM',
 t('부품 SBOM을 제품 SBOM에 반영하고, 알려진 악용 가능한 취약점이 남아 있지 않은지 확인한 뒤 출시합니다.','Bring the component SBOM into your product SBOM and check that no known exploitable vulnerability remains before you release the product.'),
 t('부품에 든 소프트웨어 구성요소 목록을 기계 판독 형식으로 만들어 납품할 때 함께 주고, 버전이 바뀌면 새로 줍니다.','List the software components inside your component in a machine-readable format, deliver it with the component and send a new one whenever the version changes.'),
 t('부속서 I 제1부 2호 a, 제2부 1호','Annex I Part I (2)(a), Part II (1)')],
['p',t('취약점을 살피고 서로 알리기','Watch for vulnerabilities and tell each other'),'b',t('취약점 알림','Vulnerability notice'),
 t('부품에서 취약점을 찾으면 부품사에 알립니다. 수정 코드를 직접 만들었다면 관련 코드나 문서도 공유합니다.','If you find a vulnerability in the component, report it to the supplier. If you developed a fix yourself, share the relevant code or documentation too.'),
 t('우리 부품의 새 취약점을 계속 살핍니다. 찾으면 영향받는 버전, 심각도, 실제로 악용되는지, 임시 조치를 담아 약속한 시간 안에 알립니다.','Keep watching for new vulnerabilities in your component. When you find one, tell the OEM within the agreed time: affected versions, severity, whether it is being exploited and any workaround.'),
 t('제13조 6항, 부속서 I 제2부 6호, 가이던스 223','Art. 13(6), Annex I Part II (6), guidance point 223')],
['p',t('악용되는 취약점을 당국에 신고하기','Report exploited vulnerabilities to the authorities'),'l',t('악용 여부와 영향 정보','Exploitation and impact details'),
 t('부품에서 시작된 취약점이라도 우리 제품에서 실제로 악용되고 있으면 제작사가 신고합니다. 빠르게 초기 평가를 하고, 악용이 확실해진 때부터 24시간 안에 조기 경보를 냅니다.','Even if the vulnerability comes from the component, you must report it when it is being exploited in your product. Make a quick initial assessment and send the early warning within 24 hours of being reasonably certain.'),
 t('제작사가 바로 판단할 수 있도록 악용 방식과 영향받는 조건을 빨리 알려 줍니다. 부품을 따로도 판매한다면 그 부품의 제조사로서 직접 신고할 의무도 있습니다.','Quickly tell the OEM how the vulnerability is exploited and under which conditions, so that it can decide at once. If you also sell the component separately, you have your own duty to report as its manufacturer.'),
 t('제14조 1항, 2항, 가이던스 213, 218','Art. 14(1), (2), guidance points 213, 218')],
['p',t('보안 업데이트 만들고 배포하기','Build and deliver security updates'),'l',t('보안 업데이트','Security updates'),
 t('받은 수정본을 제품에 넣어 시험하고, 사용자에게 지체 없이 안전한 방법으로 배포합니다. 보안 업데이트는 원칙적으로 무료입니다.','Build the fix into your product, test it and deliver it to users securely and without delay. Security updates are, as a rule, free of charge.'),
 t('약속한 기한 안에 수정본을 만들어 전달합니다. 기술적으로 가능하면 새 기능과 섞지 않고 보안 수정만 따로 냅니다.','Deliver the fix within the agreed time. Where technically feasible, ship security fixes separately from new features.'),
 t('부속서 I 제2부 2호, 7호, 8호','Annex I Part II (2), (7), (8)')],
['p',t('지원 종료 준비하기','Prepare for the end of support'),'l',t('지원 종료 예고','End-of-support notice'),
 t('제품 지원 기간을 정할 때 핵심 부품의 지원 기간도 함께 봅니다. 부품 지원이 먼저 끝난다면 대체 부품이나 직접 유지보수할 방법을 미리 마련합니다.','Consider the support periods of core components when you set your own. If a component\'s support ends first, prepare a replacement or a way to maintain it yourself.'),
 t('부품 지원 종료일을 계약할 때 알리고, 끝내기 전에 약속한 기간만큼 미리 예고합니다. 마지막 수정본과 남은 취약점 목록도 전달합니다.','State the end-of-support date in the contract and give the agreed advance notice before you stop. Hand over the last fixes and a list of remaining vulnerabilities.'),
 t('제13조 8항','Art. 13(8)')]];
const CDC=()=>({o:[t('책임을 부품사에 넘긴다는 문구를 넣어도 CRA에 따른 제작사의 의무는 없어지지 않습니다.','A clause passing responsibility to the supplier does not remove your own duties under the CRA.'),
  t('부품 지원 종료일이 우리 제품의 지원 종료일보다 빠르지 않은지 확인하십시오.','Check that support for the component does not end before support for your product.'),
  t('보안 업데이트에 드는 비용을 누가 내는지 본계약에 적으십시오. 사용자에게는 원칙적으로 무료로 제공해야 하기 때문입니다(부속서 I 제2부 8호).','State in the main contract who pays for security updates, because as a rule users must receive them free of charge (Annex I Part II (8)).')],
 s:[t('부품을 우리 이름으로 따로 판매한다면 협약과 관계없이 그 부품의 제조사로서 CRA 의무를 직접 집니다.','If you sell the component separately under your own name, you have the CRA duties of its manufacturer, whatever the agreement says.')+` <a class="lk" href="#roles/comp">${t('부품사 의무 보기','See component suppliers')}</a>`,
  t('알림 기한은 휴일과 밤에도 지킬 수 있는 시간으로 정하십시오.','Agree only to notice times you can also keep at night and on holidays.'),
  t('업데이트를 약속한 기간 동안 개발 환경과 담당자를 유지할 수 있는지 확인하십시오.','Check that you can keep the build environment and the people for as long as you promise updates.')]});
function cdRole(){const V=CDV,nm={o:t('제작사','OEM'),s:t('부품사','Supplier')},ic=(k,c='')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${CDI[k]}</svg>`,
 B=[['o',t('제작사 입장','For the OEM'),t('부품을 사서 완성품에 넣는 회사','You buy components and build them into your product')],['s',t('부품사 입장','For the supplier'),t('부품이나 소프트웨어를 납품하는 회사','You supply components or software')],['b',t('나란히 보기','Side by side'),t('양쪽이 할 일을 함께 비교','Compare what both sides do')]],
 give=(k,d)=>d==='b'?t('주고받을 것','To exchange'):(d==='r')===(k==='o')?t('줄 것','To give'):t('받을 것','To receive'),
 col=(k,z)=>`<div class="cdc ${k}"><b>${ic(k)}${t(nm[k]+'가 할 일','What the '+(k==='o'?'OEM':'supplier')+' does')}</b><p>${z[k==='o'?4:5]}</p><span class="cdg"><i>${give(k,z[2])}</i>${z[3]}</span></div>`;
 let ph='';const C=CDC();
 return `<div class="q cdq"><h3>${t('어느 쪽입니까?','Which side are you on?')}</h3><p class="help">${t('고른 입장에 맞춰 할 일이 바뀝니다. 아래 협약서 초안은 양쪽이 함께 쓰는 문서라 똑같습니다.','The tasks change with your choice. The draft agreement below stays the same because both sides share it.')}</p>
 <div class="cdb">${B.map(([k,a,d])=>`<button type="button" data-cdv="${k}" aria-pressed="${V===k}" class="${k}">${ic(k)}<span><b>${a}</b><small>${d}</small></span></button>`).join('')}</div>
 <ol class="cdl v-${V}">${CDS().map((z,i)=>{const H=z[0]!==ph?`<li class="cdph"><span>${z[0]==='d'?t('개발 단계','During development'):t('출시 후 지원 기간','After release, during the support period')}</span></li>`:'';ph=z[0];
  return H+`<li class="cds"><div class="cdh"><i>${i+1}</i><b>${z[1]}</b><span class="ref">${z[6]}</span></div><div class="cdf ${z[2]}" aria-hidden="true"><span class="nd o${V==='s'?' dim':''}">${ic('o')}<em>${nm.o}</em></span><span class="ar"><u>${z[3]}</u></span><span class="nd s${V==='o'?' dim':''}">${ic('s')}<em>${nm.s}</em></span></div><div class="cdt">${V!=='s'?col('o',z):''}${V!=='o'?col('s',z):''}</div></li>`}).join('')}</ol>
 <div class="cdk">${['o','s'].filter(k=>V==='b'||V===k).map(k=>`<div class="${k}"><b>${t('서명하기 전에 '+nm[k]+'가 확인할 것','Before signing: checks for the '+(k==='o'?'OEM':'supplier'))}</b><ul>${C[k].map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}</div></div>`}
/* [key, task, default RASIC (OEM, supplier), what is exchanged, basis] */
const CDR=()=>({d:[
 ['d1',t('부품에 필요한 보안 요구사항 정하기','Define the security requirements for the component'),'RC',t('보안 요구사항 문서','Security requirements document'),t('제13조 2항, 5항','Art. 13(2), (5)')],
 ['d2',t('요구사항을 검토하고 이견 조율하기','Review the requirements and settle open points'),'AR',t('검토 의견과 합의 결과','Review comments and agreed result'),t('제13조 5항','Art. 13(5)')],
 ['d3',t('부품의 보안 위험 분석하기','Analyse the security risks of the component'),'CR',t('부품 위험 분석 결과','Results of the risk analysis'),t('제13조 2항, 3항','Art. 13(2), (3)')],
 ['d4',t('요구사항에 맞게 부품을 설계하고 구현하기','Design and build the component to the requirements'),'AR',t('보안 기능 설명서','Description of the security functions'),t('부속서 I 제1부','Annex I Part I')],
 ['d5',t('부품 단위로 보안 시험하기','Test the security of the component'),'AR',t('시험 보고서','Test report'),t('부속서 I 제2부 3호','Annex I Part II (3)')],
 ['d6',t('부품을 넣은 완성품에서 보안 시험하기','Test the security of the product with the component built in'),'RS',t('부품과 관련된 시험 결과','Results that concern the component'),t('부속서 I 제2부 3호, 부속서 VII 6','Annex I Part II (3), Annex VII 6')],
 ['d7',t('부품 SBOM 만들기','Create the SBOM of the component'),'AR',t('기계 판독 형식 SBOM','Machine-readable SBOM'),t('부속서 I 제2부 1호','Annex I Part II (1)')],
 ['d8',t('출시 전에 알려진 악용 가능한 취약점 확인하기','Check for known exploitable vulnerabilities before release'),'RS',t('확인 결과와 남은 취약점 목록','Results and list of remaining vulnerabilities'),t('부속서 I 제1부 2호 a','Annex I Part I (2)(a)')],
 ['d9',t('부품을 쓸지 판단하고 실사 기록 남기기','Decide on using the component and record the due diligence'),'RS',t('외부 부품 실사 기록','Due diligence record'),t('제13조 5항','Art. 13(5)')]],
p:[
 ['p1',t('부품의 새 취약점 살피기','Watch for new vulnerabilities in the component'),'IR',t('취약점 확인 결과','Monitoring results'),t('부속서 I 제2부 1호','Annex I Part II (1)')],
 ['p2',t('부품사가 찾은 부품 취약점을 제작사에 알리기','Supplier tells the OEM about component vulnerabilities it finds'),'IR',t('취약점 알림','Vulnerability notice'),t('부속서 I 제2부 6호','Annex I Part II (6)')],
 ['p9',t('제작사가 찾은 부품 취약점을 부품사에 알리기','OEM tells the supplier about component vulnerabilities it finds'),'RI',t('취약점 알림, 직접 만든 수정 코드나 문서','Vulnerability notice, own fix if any'),t('제13조 6항','Art. 13(6)')],
 ['p3',t('취약점이 완성품에 미치는 영향 분석하기','Analyse the impact on the finished product'),'RS',t('악용 조건과 영향받는 버전','Conditions for exploitation and affected versions'),t('부속서 I 제2부 2호','Annex I Part II (2)')],
 ['p4',t('부품의 보안 업데이트 만들기','Develop security updates for the component'),'AR',t('수정본과 변경 내용','Fixed version and change notes'),t('부속서 I 제2부 2호','Annex I Part II (2)')],
 ['p5',t('완성품에 업데이트를 넣고 사용자에게 배포하기','Integrate the update and deliver it to users'),'RS',t('적용 결과','Result of the roll-out'),t('부속서 I 제2부 7호, 8호','Annex I Part II (7), (8)')],
 ['p6',t('완성품에서 악용된 취약점과 심각한 사고를 신고하고 사용자에게 알리기','Report exploited vulnerabilities and severe incidents in the product and inform users'),'RS',t('신고에 필요한 부품 정보','Component details needed for the report'),t('제14조 1항, 3항, 8항','Art. 14(1), (3), (8)')],
 ['p7',t('외부 신고 창구 운영하기','Run a contact point for vulnerability reports'),'RS',t('서로 관련된 신고 내용','Reports that concern the other side'),t('부속서 I 제2부 5호, 6호','Annex I Part II (5), (6)')],
 ['p8',t('부품 지원 종료를 미리 알리기','Give advance notice of the end of support'),'IR',t('지원 종료 통지','End-of-support notice'),t('제13조 8항','Art. 13(8)')]]});
const CDOLD={o:'RS',s:'AR',b:'RS',n:'--'},cdNote=x=>{const v=TP('tp-cdia')['n_'+x[0]];return v==null?x[3]:v},
 cdQ=x=>{const d=TP('tp-cdia'),f=CDOLD[d['r_'+x[0]]]||x[2];return[d['q_'+x[0]+'o']||f[0],d['q_'+x[0]+'s']||f[1]]};
const CDBAD={d9:1,p5:1,p6:1};
function cdWarn(x){const [o,s]=cdQ(x),w=[];
 if(o==='-'&&s==='-'){}else if(o==='R'&&s==='R')w.push(t('실무 수행(R)이 양쪽에 있습니다. 산출물을 작성할 쪽을 하나로 정하십시오.','Both sides are Responsible (R). Choose the one side that prepares the deliverable.'));
 else if(o!=='R'&&s!=='R')w.push(t('실무 수행(R)이 없습니다. 일을 직접 할 쪽을 고르십시오.','No one is Responsible (R). Choose the side that does the work.'));
 if(o==='A'&&s==='A')w.push(t('승인 및 책임(A)은 한쪽만 고르십시오.','Only one side should have Approval (A).'));
 if(CDBAD[x[0]]&&!['R','A'].includes(o))w.push(t('CRA에서 이 의무는 제작사에 있습니다. 제작사는 R이나 A로 두기를 권합니다.','Under the CRA this duty lies with the OEM. R or A is recommended for the OEM.'));
 return w.map(m=>`<p class="cdw">${m}</p>`).join('')}
const cdLeg=()=>`<div class="cdlg"><p>${t('할 일마다 제작사와 부품사의 역할을 하나씩 고르십시오. 고른 글자를 다시 누르면 「해당 없음」이 됩니다.','Choose one role each for the OEM and the supplier per task. Press the chosen letter again for "not applicable".')}</p><ul>${CDW().map(([k,n,m])=>`<li><i class="ras ${k}">${k}</i><span><b>${n}</b> ${m}</span></li>`).join('')}</ul></div>`;
function cdTab(ph){return (ph==='d'?cdLeg():'')+`<div class="cdr wide">${CDR()[ph].map((x,i)=>{const q=cdQ(x);return `<div class="cdrw"><div class="cdrt"><i>${i+1}</i><b>${x[1]}</b><span class="ref">${x[4]}</span></div><div class="cdrs">${[['o',t('제작사 RASIC','OEM RASIC')],['s',t('부품사 RASIC','Supplier RASIC')]].map(([w,l],j)=>`<div class="cdrg"><span>${l}</span><div class="seg" role="group" aria-label="${esc(l+', '+x[1])}">${CDW().map(([k,n,m])=>`<button type="button" data-cdr="${x[0]}|${w}|${k}" class="${k}" aria-pressed="${q[j]===k}" title="${k} ${n}: ${esc(m)}" aria-label="${k} ${n}">${k}</button>`).join('')}</div></div>`).join('')}<label><span>${t('주고받을 자료나 조건','What is exchanged, conditions')}</span><input type="text" data-tp="tp-cdia|n_${x[0]}" value="${esc(cdNote(x))}"></label></div><div class="cdww">${cdWarn(x)}</div></div>`}).join('')}</div>`}
const CDX=()=>[['it',t('할 일','Task'),t('예: 양산 전 보안 키 넣기','e.g. inject security keys before series production')],['ph',t('단계','Phase'),'',[['d',t('개발 단계','During development')],['p',t('출시 후 지원 기간','After release')]]],['qo',t('제작사 RASIC','OEM RASIC'),'',CDW().map(([k,n])=>[k,k+' '+n])],['qs',t('부품사 RASIC','Supplier RASIC'),'',CDW().map(([k,n])=>[k,k+' '+n])],['nt',t('주고받을 자료나 조건','What is exchanged, conditions'),'']];
const cdIso=d=>d?`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`:'';
function cdMsg(){const d=TP('tp-cdia'),e=cdIso(tpDef().end),o=[];
 if(d.sp&&e&&d.sp<e)o.push(t(`부품 지원 종료일(${esc(d.sp)})이 지원 기간 계산기에 넣은 제품 지원 종료일(${e})보다 빠릅니다. 그 사이에 나온 취약점을 누가 고칠지 정하십시오(제13조 8항).`,`Support for the component ends (${esc(d.sp)}) before support for your product in the calculator (${e}). Decide who fixes vulnerabilities found in between (Art. 13(8)).`));
 if(d.sep==='also')o.push(t('부품사가 부품을 따로도 판매하므로, 부품사도 그 부품의 제조사로서 CRA 의무를 직접 집니다. 제작사는 부품의 CE 마킹과 적합성 선언서를 확인하십시오(전문 34항, 가이던스 145).','Because the supplier also sells the component separately, it has its own CRA duties as the manufacturer of that component. The OEM should check the CE marking and declaration of conformity (Recital 34, guidance point 145).'));
 return o.map(x=>`<div class="lwarn cdm">${x}</div>`).join('')}
const CDIA=()=>({id:'tp-cdia',t:t('사이버보안 개발 인터페이스 협약서(CDIA)','Cybersecurity Development Interface Agreement (CDIA)'),ref:t('제13조 5항','Art. 13(5)'),opt:1,
 lead:t('완성품을 만드는 제작사(CRA에서 말하는 제조사)와 부품을 납품하는 부품사가 사이버보안 일을 누가, 언제까지 할지 정해 두는 문서입니다.','A document in which the maker of the finished product (OEM, the "manufacturer" under the CRA) and its component supplier agree who does which cybersecurity task, and by when.'),
 who:{co:'o',prod:'o',no:'o',date:'b',sco:'s',part:'s',sep:'s',use:'o',req:'o',sb:'b',ts:'b',ch:'b',n1:'b',n2:'b',up:'b',sp:'s',eo:'b',cf:'b',oc:'o',sc:'s'},
 f:[['h1',t('기본 정보','Basic information'),'',8],
 ['co',t('제작사 이름','OEM'),'',1,()=>tpDef().co],['sco',t('부품사 이름','Supplier'),'',1],['prod',t('완성품','Finished product'),t('예: 차량용 블랙박스 ABC-100','e.g. Dashcam ABC-100'),1,()=>tpDef().prod],['part',t('부품 이름과 버전','Component and version'),t('예: 통신 모듈 X-10, 펌웨어 2.3','e.g. modem X-10, firmware 2.3'),1],['no',t('협약 번호','Agreement no.'),'CDIA-001',1],['date',t('협약일','Date'),'',3],
 ['sep',t('부품사가 이 부품을 따로도 판매합니까?','Does the supplier also sell this component separately?'),t('이 제작사의 제품에만 넣는 부품이면 「아니오」, 카탈로그나 라이선스로 따로도 팔면 「예」를 고르십시오. 「예」이면 부품사도 그 부품의 제조사로서 CRA 의무를 직접 지며(제3조 1호, 가이던스 145), 협약서의 「부품 공급 형태」와 「당국 신고」 문구가 바뀝니다.','Choose "No" if the component goes only into this OEM\'s product, and "Yes" if it is also sold on its own, for example from a catalogue or under a licence. With "Yes" the supplier has its own CRA duties as the manufacturer of the component (Art. 3(1), guidance point 145), and the agreement text on how the component is supplied and on reports to the authorities changes.'),5,()=>'in',[['in',t('아니오, 이 제작사에만 공급','No, only to this OEM')],['also',t('예, 따로도 판매','Yes, also sold separately')]]],
 ['use',t('부품이 하는 일과 연결되는 곳','What the component does and connects to'),t('예: 이동통신으로 제조사 서버와 연결, 원격 업데이트 수신','e.g. connects to the OEM server over the mobile network, receives remote updates'),2],['req',t('보안 요구사항 문서','Security requirements document'),t('예: 통신 모듈 보안 요구사항 v1.0','e.g. Modem security requirements v1.0'),2],
 ['h2',t('개발 단계 역할 분담(RASIC)','Responsibilities during development (RASIC)'),t('추천값을 미리 골라 두었습니다. 실제 업무에 맞게 바꾸십시오.','Recommended roles are preselected. Change them to match how you work.'),8],['td','','',7,null,'d'],
 ['h3',t('출시 후 지원 기간 역할 분담(RASIC)','Responsibilities after release (RASIC)'),'',8],['tp','','',7,null,'p'],
 ['x',t('추가로 나눌 일 (선택)','Additional tasks (optional)'),'',6,null,CDX()],
 ['h4',t('약속할 자료와 기한','Agreed deliverables and time limits'),t('기한은 두 회사가 정하는 값이며, CRA가 부품사에 정해 준 숫자가 아닙니다.','The two companies set these time limits; the CRA does not prescribe them for suppliers.'),8],
 ['sb',t('SBOM 형식과 전달 시점','SBOM format and delivery'),t('예: CycloneDX JSON, 첫 납품 전과 버전이 바뀔 때마다','e.g. CycloneDX JSON, before first delivery and with every new version'),1],['ts',t('전달할 시험 결과','Test results to be delivered'),t('예: 침투 시험, 퍼징, 취약점 스캔 보고서','e.g. penetration test, fuzzing and vulnerability scan reports'),1],
 ['n1',t('악용되는 취약점, 심각한 사고 알림 기한','Notice of exploited vulnerabilities and severe incidents'),t('예: 알게 된 뒤 12시간 안에','e.g. within 12 hours of becoming aware'),1],['n2',t('그 밖의 취약점 알림 기한','Notice of other vulnerabilities'),t('예: 확인한 뒤 5영업일 안에','e.g. within 5 working days of confirmation'),1],
 ['up',t('보안 업데이트 제공 기한','Time limit for security updates'),t('예: 심각 30일, 높음 60일 안에','e.g. critical within 30 days, high within 60 days'),1],['ch',t('부품을 바꾸기 전에 알리는 시점','Notice before changing the component'),t('예: 적용 60일 전','e.g. 60 days before the change'),1],
 ['sp',t('부품 지원 종료일','End of support for the component'),'',3],['eo',t('지원 종료 예고 시점','Advance notice of the end of support'),t('예: 종료 12개월 전','e.g. 12 months before the end'),1],
 ['h5',t('연락 창구','Contacts'),'',8],
 ['oc',t('제작사 연락처','OEM contact'),t('예: 제품보안팀, security@example.com','e.g. product security team, security@example.com'),1],['sc',t('부품사 연락처','Supplier contact'),t('예: 보안 담당, psirt@example.com, 24시간 전화','e.g. PSIRT, psirt@example.com, 24-hour phone'),1],['cf',t('공개 전 취약점 정보를 주고받는 방법','How undisclosed vulnerability details are exchanged'),t('예: PGP로 암호화한 메일','e.g. PGP-encrypted e-mail'),2]],
 gen:(K,v)=>{const R=CDR(),X=TR('tp-cdia','x').filter(o=>Object.values(o).some(Boolean)),also=v('sep',1)==='also',hd=pl([t('번호','No.'),t('할 일','Task'),t('제작사 RASIC','OEM RASIC'),t('부품사 RASIC','Supplier RASIC'),t('주고받을 자료나 조건','What is exchanged, conditions'),t('근거','Basis')]),
  tab=p=>[hd,...R[p].map((x,i)=>pl([i+1,x[1],...cdQ(x),cdNote(x).trim()||'-',x[4]])),...X.filter(o=>(o.ph||'d')===p).map((o,i)=>pl([R[p].length+i+1,trv(o,'it',t('할 일','task')),...[0,1].map(j=>o[j?'qs':'qo']||(CDOLD[o.wh]||'')[j]||'['+t(j?'부품사 RASIC':'제작사 RASIC',j?'Supplier RASIC':'OEM RASIC')+']'),String(o.nt||'').trim()?trv(o,'nt',''):'-','-']))],
  L=(a,b)=>'- '+a+': '+b,leg=CDW().map(([k,n])=>k+' '+n).join(', ');
  return[t('사이버보안 개발 인터페이스 협약서 (CDIA)','Cybersecurity Development Interface Agreement (CDIA)')+' - '+v('part'),
  t('제작사','OEM')+': '+v('co'),t('부품사','Supplier')+': '+v('sco'),t('완성품','Finished product')+': '+v('prod'),t('협약 번호','Agreement no.')+': '+v('no'),t('협약일','Date')+': '+v('date'),'',
  '1. '+t('목적과 범위','Purpose and scope'),L(t('목적','Purpose'),t('이 부품을 완성품에 넣고 지원하는 동안 필요한 사이버보안 업무를 두 회사가 어떻게 나눌지 정합니다.','To set out how the two companies share the cybersecurity work needed to integrate this component into the finished product and to support it.')),L(t('부품이 하는 일과 연결되는 곳','What the component does and connects to'),v('use')),L(t('보안 요구사항 문서','Security requirements document'),v('req')),L(t('법적 책임','Legal responsibility'),t('이 협약은 Regulation (EU) 2024/2847(CRA)이 각 회사에 정한 의무를 없애거나 다른 회사로 옮기지 않습니다. 완성품 전체의 CRA 준수는 제작사가 책임집니다(제13조 1항).','This agreement does not remove or transfer any duty that Regulation (EU) 2024/2847 (CRA) places on either company. The OEM is responsible for the compliance of the finished product as a whole (Art. 13(1)).')),
  L(t('부품 공급 형태','How the component is supplied'),also?t('부품사는 이 부품을 따로도 판매하며, 그 부품의 제조사로서 CRA 제13조와 제14조의 의무를 직접 집니다.','The supplier also sells this component separately and has its own duties under Articles 13 and 14 of the CRA as the manufacturer of the component.'):t('부품사는 이 부품을 제작사의 완성품에 넣는 용도로만 공급하며, 따로 판매하지 않습니다. 이 조건이 바뀌면 미리 제작사에 알립니다.','The supplier supplies this component only for integration into the OEM\'s product and does not sell it separately. It informs the OEM in advance if this changes.')),'',
  '2. '+t('개발 단계 역할 분담(RASIC)','Responsibilities during development (RASIC)'),leg,...tab('d'),'',
  '3. '+t('출시 후 지원 기간 역할 분담(RASIC)','Responsibilities after release, during the support period (RASIC)'),...tab('p'),'',
  '4. '+t('주고받을 자료','Deliverables'),L('SBOM',v('sb')),L(t('보안 시험 결과','Security test results'),v('ts')),L(t('부품 변경 알림','Notice of changes'),v('ch')),'',
  '5. '+t('취약점과 사고 알림','Notice of vulnerabilities and incidents'),L(t('실제로 악용되는 취약점과 심각한 사고','Actively exploited vulnerabilities and severe incidents'),v('n1')),L(t('그 밖의 취약점','Other vulnerabilities'),v('n2')),
  L(t('알림에 넣을 내용','Contents of a notice'),t('영향받는 부품과 버전, 취약점 설명, 심각도, 실제로 악용되는지와 그 방식, 임시 조치, 수정 예정일. 아직 모르는 내용이 있으면 아는 것부터 먼저 알리고 확인되는 대로 보충합니다.','Affected component and versions, description, severity, whether and how it is being exploited, workaround and planned date of the fix. If some details are not yet known, the notice is sent with what is known and completed later.')),
  L(t('제작사가 부품에서 취약점을 찾은 경우','Vulnerabilities found by the OEM in the component'),t('제작사는 부품사에 알리고, 직접 만든 수정 코드나 문서가 있으면 공유합니다(제13조 6항).','The OEM reports them to the supplier and shares the relevant code or documentation of any fix it has developed (Art. 13(6)).')),
  L(t('당국 신고','Reports to the authorities'),t('완성품에 관한 신고는 제작사가 하고, 부품사는 필요한 정보를 바로 제공합니다(제14조).','The OEM submits the reports for the finished product and the supplier provides the necessary information at once (Art. 14).')+(also?' '+t('따로 판매하는 부품에 관한 신고는 부품사가 직접 합니다.','The supplier submits its own reports for the component it sells separately.'):'')),
  L(t('공개 시점','Disclosure'),t('취약점을 공개하는 시점은 두 회사가 협의해 정합니다. 법에 따른 신고 기한은 협의를 이유로 늦추지 않습니다.','The two companies agree when a vulnerability is disclosed publicly. Statutory reporting deadlines are not delayed by this.')),L(t('공개 전 정보를 주고받는 방법','Exchange of undisclosed details'),v('cf')),'',
  '6. '+t('보안 업데이트와 지원 종료','Security updates and end of support'),L(t('보안 업데이트 제공 기한','Time limit for security updates'),v('up')),L(t('제공 방식','Form of delivery'),t('기술적으로 가능하면 보안 업데이트를 기능 업데이트와 분리해 제공합니다.','Where technically feasible, security updates are provided separately from functionality updates.')),L(t('부품 지원 종료일','End of support for the component'),v('sp')),L(t('지원 종료 예고','Advance notice'),v('eo')),L(t('종료할 때 전달할 것','Handed over at the end'),t('마지막 수정본, 남은 취약점 목록, 대체 부품이나 이전 방법','Last fixed version, list of remaining vulnerabilities, replacement component or migration path')),'',
  '7. '+t('연락 창구','Contacts'),pl([t('구분','Party'),t('회사','Company'),t('연락처','Contact')]),pl([t('제작사','OEM'),v('co'),v('oc')]),pl([t('부품사','Supplier'),v('sco'),v('sc')]),'',
  '8. '+t('공통 사항','General terms'),L(t('하위 공급자','Sub-suppliers'),t('부품사는 부품에 넣는 외부 구성요소에 대해서도 이 협약을 지키는 데 필요한 정보와 업데이트를 확보합니다.','The supplier also obtains the information and updates it needs to fulfil this agreement for third-party components inside its component.')),L(t('기록 보관','Records'),t('두 회사는 제작사가 기술문서 보관 의무(제13조 13항)를 지킬 수 있도록 관련 자료를 보관하고, 요청하면 제공합니다.','Both companies keep the related records and provide them on request so that the OEM can fulfil its duty to keep the technical documentation (Art. 13(13)).')),L(t('유효 기간','Term'),t('서명한 날부터 부품 지원 종료일까지','From the date of signature until the end of support for the component')),L(t('내용 변경','Changes'),t('두 회사가 서면으로 합의해 바꿉니다.','By written agreement of both companies')),'',
  '9. '+t('서명','Signatures'),pl([t('구분','Party'),t('이름과 직책','Name and function'),t('서명','Signature'),t('날짜','Date')]),pl([t('제작사','OEM'),'','','']),pl([t('부품사','Supplier'),'','',''])]}});
const cdIntro=()=>`<p class="cdj"><button type="button" class="btn" data-cdj>${t('설명 건너뛰고 협약서 만들기','Skip to building the agreement')} ↓</button></p><div class="q"><h3>${t('이 협약은 무엇이고 왜 필요합니까?','What is this agreement and why do you need it?')}</h3><ul class="cdul"><li>${t('제품 전체의 CRA 책임은 제작사에 있습니다. 부품에서 시작된 취약점이라도 제품에서 실제로 악용되면 제작사가 당국에 신고해야 합니다(제14조 1항, 가이던스 218).','The OEM is responsible under the CRA for the product as a whole. Even a vulnerability that comes from a component must be reported by the OEM when it is being exploited in its product (Art. 14(1), guidance point 218).')}</li><li>${t('그런데 부품의 구성요소를 알고 고칠 수 있는 곳은 대개 부품사입니다. SBOM, 취약점 알림, 수정본을 제때 받으려면 미리 약속해 두어야 합니다.','But usually it is the supplier that knows what is inside the component and can fix it. To receive the SBOM, vulnerability notices and fixes in time, you need to agree on them beforehand.')}</li><li>${t('<b>CRA가 이 협약을 의무로 정한 것은 아닙니다.</b> 부품을 넣을 때 해야 하는 실사(제13조 5항)를 뒷받침하는 권장 문서입니다. 자동차 사이버보안 표준 ISO/SAE 21434의 사이버보안 인터페이스 협약(CIA)과 같은 역할을 합니다.','<b>The CRA does not require this agreement.</b> It is a recommended document that supports the due diligence you must exercise when integrating components (Art. 13(5)). It plays the same role as the cybersecurity interface agreement (CIA) in the automotive cybersecurity standard ISO/SAE 21434.')}</li><li>${t('부품을 확인한 결과는','Record the results of your component checks in the')} <a class="lk" href="#tp-dd">${t('외부 부품 실사 기록','due diligence record')}</a>${t('에 남깁니다. 협약서는 앞으로의 약속이고, 실사 기록은 확인한 증거입니다.','. The agreement is a promise for the future; the record is evidence of what you checked.')}</li></ul></div>`;
/*! @license CVSS v4.0: MacroVector score table and scoring method from the FIRST reference calculator (github.com/FIRSTdotorg/cvss-v4-calculator).
Copyright (c) 2023 FIRST.ORG, Inc., Red Hat, and contributors. SPDX-License-Identifier: BSD-2-Clause
Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:
1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.
THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE. */
const CVS=(()=>{
const LUT={};"000000100000001099000010098000011095000020095000021092000100100000101096000110093000111087000120091000121081000200093000201090000210089000211080000220081000221068001000098001001095001010095001011092001020090001021084001100093001101092001110089001111081001120081001121065001200088001201080001210078001211070001220069001221048002001092002011082002021072002101079002111069002121050002201069002211055002221027010000099010001097010010095010011092010020092010021085010100095010101091010110090010111083010120084010121071010200092010201081010210082010211071010220072010221053011000095011001093011010092011011085011020085011021073011100092011101082011110080011111072011120070011121059011200084011201070011210071011211052011220050011221030012001086012011075012021052012101071012111052012121029012201063012211029012221017100000098100001095100010094100011087100020091100021081100100094100101089100110086100111074100120077100121064100200087100201075100210074100211063100220063100221049101000094101001089101010088101011077101020076101021067101100086101101076101110074101111058101120059101121050101200072101201057101210057101211052101220052101221025102001083102011070102021054102101065102111058102121026102201053102211021102221013110000095110001090110010088110011076110020076110021070110100090110101077110110075110111062110120061110121053110200077110201066110210068110211059110220052110221030111000089111001078111010076111011067111020062111021058111100074111101059111110057111111057111120047111121023111200061111201052111210057111211029111220024111221016112001071112011059112021030112101058112111026112121015112201023112211013112221006200000093200001087200010086200011072200020075200021058200100086200101074200110074200111061200120056200121034200200070200201054200210052200211040200220040200221022201000085201001075201010074201011055201020062201021051201100072201101057201110055201111041201120046201121019201200053201201036201210034201211019201220019201221008202001064202011051202021020202101047202111021202121011202201024202211009202221004210000088210001075210010073210011053210020060210021050210100073210101055210110059210111040210120041210121020210200054210201043210210045210211022210220020210221011211000075211001055211010058211011045211020040211021021211100061211101051211110048211111018211120020211121009211200046211201018211210017211211007211220008211221002212001053212011024212021014212101024212111012212121005212201010212211003212221001".replace(/(\d{6})(\d{3})/g,(_,k,v)=>{LUT[k]=+v/10});
const RK={AV:'NALP',PR:'NLH',UI:'NPA',AC:'LH',AT:'NP',VC:'HLN',VI:'HLN',VA:'HLN',SC:'SHLN',SI:'SHLN',SA:'SHLN',CR:'HML',IR:'HML',AR:'HML'},Q=[0,.1,.2,.3],lv=(k,v)=>Q[RK[k].indexOf(v)];
const G=[['AV','PR','UI'],['AC','AT'],['VC','VI','VA','CR','IR','AR'],['SC','SI','SA']];
const MX=[[['NNN'],['ANN','NLN','NNP'],['PNN','ALP']],[['LN'],['HN','LP']],
 {'00':['HHHHHH'],'01':['HHLMMH','HHHMMM'],'10':['LHHHHH','HLHHHH'],'11':['LHLHMH','LHHHMM','HLHMHM','HLLMHH','LLHHHM'],'21':['LLLHHH']},[['HSS'],['HHH'],['LLL']]];
const DP=[[1,4,5],[1,2],{'00':7,'01':6,'10':8,'11':8,'21':10},[6,5,4]];
const V4=['AV','AC','AT','PR','UI','VC','VI','VA','SC','SI','SA'],V3=['AV','AC','PR','UI','S','C','I','A'];
function s4(o){
 if(V4.slice(5).every(k=>o[k]==='N'))return 0;
 const x={...o,CR:'H',IR:'H',AR:'H'},E=!o.E||o.E==='X'?'A':o.E,n=[x.AV,x.PR,x.UI].filter(v=>v==='N').length;
 const e1=n===3?0:x.AV==='P'||!n?2:1,e2=x.AC==='L'&&x.AT==='N'?0:1,h=k=>x[k]==='H',e3=h('VC')&&h('VI')?0:h('VC')||h('VI')||h('VA')?1:2,e4=h('SC')||h('SI')||h('SA')?1:2,e5='APU'.indexOf(E),e6=h('VC')||h('VI')||h('VA')?0:1;
 const L=(a,b,c,d,e,f)=>LUT[''+a+b+c+d+e+f],top=L(e1,e2,e3,e4,e5,e6);
 const lo=[L(e1+1,e2,e3,e4,e5,e6),L(e1,e2+1,e3,e4,e5,e6),e3===0&&e6===0?Math.max(L(e1,e2,0,e4,e5,1)??-1,L(e1,e2,1,e4,e5,0)??-1):e3===1&&e6===0?L(e1,e2,1,e4,e5,1):L(e1,e2,e3+1,e4,e5,e6),L(e1,e2,e3,e4+1,e5,e6),L(e1,e2,e3,e4,e5+1,e6)];
 const q=''+e3+e6,mx=[MX[0][e1],MX[1][e2],MX[2][q],MX[3][e4]],dp=[DP[0][e1],DP[1][e2],DP[2][q],DP[3][e4]];
 const ds=G.map((g,i)=>{for(const m of mx[i]){const d=g.map((k,j)=>lv(k,x[k])-lv(k,m[j]));if(d.every(v=>v>=0))return d.reduce((a,b)=>a+b,0)}return 0}).concat(0);
 /* same order of floating-point operations as the FIRST calculator, so the rounded score is identical */
 let c=0,sum=0;lo.forEach((v,i)=>{if(v===undefined||v<0)return;c++;if(i<4)sum+=(top-v)*(ds[i]/(dp[i]*.1))});
 return Math.round(Math.min(10,Math.max(0,top-(c?sum/c:0)))*10)/10}
function s3(o){const W={N:.85,A:.62,L:.55,P:.2},H={H:.56,L:.22,N:0},ch=o.S==='C',i=1-(1-H[o.C])*(1-H[o.I])*(1-H[o.A]);
 const im=ch?7.52*(i-.029)-3.25*Math.pow(i-.02,15):6.42*i;if(im<=0)return 0;
 const ex=8.22*W[o.AV]*(o.AC==='L'?.77:.44)*({N:.85,L:ch?.68:.62,H:ch?.5:.27})[o.PR]*(o.UI==='N'?.85:.62);
 const v=Math.round(Math.min(ch?1.08*(im+ex):im+ex,10)*1e5);return v%1e4?(Math.floor(v/1e4)+1)/10:v/1e5}
return{s4,s3,V4,V3}})();

/* CVSS calculator: questions and picture written for this site; score logic in CVS above */
const CV=()=>S.cv||(S.cv={});
const cvV=()=>CV().v==='3.1'?'3.1':'4.0';
const cvA=(v=cvV())=>{const u=CV(),k=v==='3.1'?'b':'a';return u[k]&&typeof u[k]==='object'?u[k]:(u[k]={})};
const cvNeed=v=>v==='3.1'?CVS.V3:CVS.V4;
const cvLeft=(v=cvV())=>cvNeed(v).filter(k=>!cvA(v)[k]);
const cvScore=(o,v)=>v==='3.1'?CVS.s3(o):CVS.s4(o);
const cvVec=(v=cvV())=>{const o=cvA(v);return 'CVSS:'+v+'/'+cvNeed(v).map(k=>k+':'+o[k]).join('/')+(v==='4.0'&&o.E?'/E:'+o.E:'')};
const cvRate=n=>n>=9?['c',t('치명적','Critical'),'#8f1220']:n>=7?['h',t('높음','High'),'#c8323c']:n>=4?['m',t('보통','Medium'),'#b45309']:n>0?['l',t('낮음','Low'),'#2f6f3e']:['n',t('없음','None'),'#555'];
const cvLine=()=>{const v=cvV();if(!S.cv||cvLeft(v).length)return '';const n=cvScore(cvA(v),v);return `CVSS ${v}: ${n.toFixed(1)} (${cvRate(n)[1]}), ${cvVec(v)}`};
const cvLv=(h,l,n)=>[['N',t('없음','None'),n],['L',t('낮음','Low'),l],['H',t('높음','High'),h]];
const CVQ=()=>{const v3=cvV()==='3.1';return [
 {k:'AV',en:'Attack Vector',s:t('공격하는 위치','Where the attacker is'),t:t('공격자는 어디에서 공격할 수 있습니까?','Where can the attacker attack from?'),help:t('여러 곳에서 할 수 있으면 가장 먼 곳을 고르십시오. 멀리서 할 수 있을수록 점수가 높습니다.','If several apply, choose the most distant one. The further away, the higher the score.'),
  o:[['N',t('인터넷처럼 먼 곳에서','From far away, such as over the internet'),t('예: 이동통신이나 서버를 거쳐 차량에 명령을 보냄','e.g. sends commands to the vehicle through a mobile network or server')],['A',t('가까운 곳이나 같은 망에서','From nearby or on the same network'),t('예: 블루투스, 와이파이, 같은 사내망','e.g. Bluetooth, Wi-Fi or the same company network')],['L',t('기기 안에 들어와서','From inside the device'),t('예: 단말기에 로그인해 명령을 실행함, 악성 파일을 열게 함','e.g. logs in to the terminal and runs commands, or gets someone to open a malicious file')],['P',t('기기를 직접 만져서','By physically touching the device'),t('예: 정비 포트에 장비를 꽂음, 덮개를 열고 기판에 연결함','e.g. plugs a tool into the service port, or opens the cover and connects to the board')]]},
 v3?{k:'AC',en:'Attack Complexity',s:t('공격의 까다로움','How hard the attack is'),t:t('공격자가 마음대로 할 수 없는 조건이 있습니까?','Does success depend on conditions the attacker cannot control?'),help:t('사용자의 행동이 필요한지는 아래에서 따로 묻습니다.','Whether a user has to do something is asked separately below.'),
  o:[['L',t('아니요, 거의 언제나 통함','No, it works almost every time'),t('같은 방법을 되풀이해도 성공함','The same method succeeds repeatedly')],['H',t('예, 조건이 맞아야 함','Yes, conditions have to be right'),t('예: 통신 중간에 끼어들어야 함, 대상의 설정을 미리 알아내야 함','e.g. has to get in the middle of the connection, or learn the target\'s settings first')]]}
 :{k:'AC',en:'Attack Complexity',s:t('보안 장치 우회','Bypassing protections'),t:t('보안 장치를 뚫어야 공격할 수 있습니까?','Does the attacker have to get past security protections?'),help:t('제품에 이미 들어 있는 방어 기능을 피하거나 뚫는 일이 필요한지 봅니다.','Consider whether protections already built into the product have to be evaded or broken.'),
  o:[['L',t('아니요','No'),t('특별히 피하거나 뚫을 것이 없음','Nothing in particular to evade or break')],['H',t('예','Yes'),t('예: 메모리 보호 기능을 우회해야 함, 기기마다 다른 암호 키를 먼저 알아내야 함','e.g. has to bypass memory protection, or first obtain a key unique to each device')]]},
 ...(v3?[]:[{k:'AT',en:'Attack Requirements',s:t('필요한 조건','Conditions needed'),t:t('특별한 조건이 맞아야 성공합니까?','Does the attack need special conditions?'),help:t('보안 장치와 상관없이, 제품이 놓인 환경이나 순간이 맞아야 하는지 봅니다.','Apart from protections, consider whether the environment or timing has to be right.'),
  o:[['N',t('아니요, 거의 언제나 통함','No, it works almost every time'),t('제품이 어떻게 쓰이든 성공함','Succeeds however the product is used')],['P',t('예, 조건이 맞아야 함','Yes, conditions have to be right'),t('예: 통신 중간에 끼어들어야 함, 아주 짧은 순간을 노려야 함','e.g. has to get in the middle of the connection, or hit a very short time window')]]}]),
 {k:'PR',en:'Privileges Required',s:t('필요한 권한','Access needed'),t:t('공격하기 전에 어떤 권한이 필요합니까?','What access does the attacker need beforehand?'),help:t('누구나 스스로 만들 수 있는 계정이면 「필요 없음」입니다.','If anyone can create the account themselves, choose "None needed".'),
  o:[['N',t('필요 없음','None needed'),t('로그인하지 않고 공격함','Attacks without logging in')],['L',t('일반 사용자 권한','Ordinary user access'),t('예: 운전자나 일반 회원 계정','e.g. a driver or ordinary member account')],['H',t('관리자 권한','Administrator access'),t('예: 제품 설정을 모두 바꿀 수 있는 관리자 계정','e.g. an administrator account that can change all settings')]]},
 {k:'UI',en:'User Interaction',s:t('다른 사람의 행동','What someone else has to do'),t:t('다른 사람이 무언가를 해야 공격이 됩니까?','Does someone else have to do something?'),help:t('공격자가 아닌 사람, 예를 들어 운전자의 행동이 필요한지 봅니다.','Consider whether a person other than the attacker, such as the driver, has to act.'),
  o:v3?[['N',t('필요 없음','No'),t('공격자 혼자서 할 수 있음','The attacker can do it alone')],['R',t('필요함','Yes'),t('예: 운전자가 가짜 업데이트를 설치함, 악성 링크를 누름','e.g. the driver installs a fake update or clicks a malicious link')]]
  :[['N',t('필요 없음','No'),t('공격자 혼자서 할 수 있음','The attacker can do it alone')],['P',t('평소처럼 쓰기만 해도 됨','Normal use is enough'),t('예: 조작된 화면을 열어 보기만 해도 공격이 됨','e.g. simply viewing a tampered page triggers the attack')],['A',t('평소와 다른 일을 해야 함','Something out of the ordinary'),t('예: 파일을 직접 설치함, 보안 경고를 무시하고 승인함','e.g. installs a file by hand, or approves despite a security warning')]]},
 ...(v3?[{k:'S',en:'Scope',s:t('피해 범위','How far it spreads'),t:t('피해가 다른 시스템으로 번집니까?','Does the harm spread to another system?'),help:t('취약한 부분이 관리하는 범위를 넘어서도 피해가 생기는지 봅니다.','Consider whether harm goes beyond what the vulnerable part itself controls.'),
  o:[['U',t('아니요, 그 안에서 끝남','No, it stays inside'),t('예: 앱의 취약점으로 그 앱의 데이터만 새어 나감','e.g. a flaw in an app leaks only that app\'s data')],['C',t('예, 밖으로 번짐','Yes, it goes beyond'),t('예: 웹 화면의 취약점으로 사용자의 브라우저까지 공격함','e.g. a flaw in a web page is used to attack the user\'s browser')]]}]:[]),
 {g:1,s:t('제품이 입는 피해','Harm to the product'),t:v3?t('피해가 얼마나 큽니까?','How serious is the harm?'):t('이 제품은 어떤 피해를 입습니까?','What harm does this product suffer?'),help:v3?t('가장 크게 피해를 입는 시스템을 기준으로 고르십시오.','Judge by the system that suffers the most.'):t('취약점이 있는 제품 자체의 피해입니다.','Harm to the vulnerable product itself.'),r:cvIm(v3?['C','I','A']:['VC','VI','VA'],0)},
 ...(v3?[]:[{g:2,s:t('다른 시스템의 피해','Harm to other systems'),t:t('연결된 다른 시스템도 피해를 입습니까?','Do other connected systems suffer harm?'),help:t('예: 차량을 거쳐 원격 서버, 스마트폰 앱, 충전기까지 공격함','e.g. the attack goes through the vehicle to the remote server, phone app or charger'),r:cvIm(['SC','SI','SA'],1)},
 {k:'E',opt:1,en:'Exploit Maturity',s:t('알려진 공격','Known attacks'),t:t('공격 방법이 이미 알려져 있습니까? (선택)','Is the attack already known? (optional)'),help:t('비워 두면 이미 공격받는 것으로 보고 가장 높은 점수로 계산합니다.','If left blank, the score assumes attacks are already happening, which gives the highest score.'),
  o:[['A',t('공격이 있었거나 공격 도구가 나와 있음','Attacks reported or attack tools available'),t('예: 침해 사례가 보고됨, 누구나 쓸 수 있는 공격 도구가 있음','e.g. incidents reported, or a ready-made attack tool exists')],['P',t('방법을 보여 주는 코드만 공개됨','Only demonstration code is public'),t('실제 공격이나 쉬운 도구는 알려지지 않음','No known attacks or easy tools')],['U',t('알려진 것이 없음','Nothing known'),t('공격 코드도, 공격 사례도 찾지 못함','Neither code nor attacks found')]]}])]};
function cvIm(K,o){return [
 [K[0],'Confidentiality',t('정보 유출','Information leaks'),cvLv(o?t('다른 시스템의 중요한 정보가 새어 나감','Important information in other systems leaks'):t('모든 정보, 또는 암호 키나 관리자 비밀번호처럼 중요한 정보가 새어 나감','All information, or something critical such as keys or the administrator password, leaks'),t('일부 정보만 새어 나가고 직접적인 큰 피해는 없음','Some information leaks, without direct serious harm'),t('새어 나가는 정보가 없음','No information leaks'))],
 [K[1],'Integrity',t('무단 변경','Unauthorised changes'),cvLv(o?t('다른 시스템의 데이터나 동작을 마음대로 바꿈','Data or behaviour of other systems can be changed at will'):t('데이터나 소프트웨어를 마음대로 바꿈. 예: 원격으로 조종함, 펌웨어를 바꿈','Data or software can be changed at will, e.g. remote control or replaced firmware'),t('일부만 바꿀 수 있고 직접적인 큰 피해는 없음','Only some things can be changed, without direct serious harm'),t('바꿀 수 있는 것이 없음','Nothing can be changed'))],
 [K[2],'Availability',t('멈춤','Outage'),cvLv(o?t('다른 시스템이 멈추거나 꼭 필요한 기능을 쓸 수 없음','Other systems stop or lose essential functions'):t('제품이 멈추거나 꼭 필요한 기능을 쓸 수 없음','The product stops or loses essential functions'),t('느려지거나 가끔 끊기지만 완전히 멈추지는 않음','Slower or interrupted at times, but not fully stopped'),t('계속 정상으로 동작함','Keeps working normally'))]]}
const CVX=()=>[
 {n:t('원격으로 차량 조종','Remote control of the vehicle'),d:t('인터넷에서 로그인 없이 명령을 보냄','Commands sent over the internet without logging in'),a:'AV:N/AC:L/AT:N/PR:N/UI:N/VC:L/VI:H/VA:H/SC:N/SI:N/SA:N',b:'AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:H/A:H'},
 {n:t('블루투스로 정보 빼내기','Data taken over Bluetooth'),d:t('가까이에서 운전자가 연결을 승인하게 속임','Nearby, tricks the driver into approving a connection'),a:'AV:A/AC:L/AT:N/PR:N/UI:A/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N',b:'AV:A/AC:L/PR:N/UI:R/S:U/C:L/I:N/A:N'},
 {n:t('정비 포트로 펌웨어 바꾸기','Firmware replaced via the service port'),d:t('세워 둔 차량에 장비를 직접 꽂음','A tool is plugged into a parked vehicle'),a:'AV:P/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N',b:'AV:P/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H'}];
const cvOb=x=>Object.fromEntries(x.split('/').map(z=>z.split(':')));
const cvOK=v=>{const o={};CVQL(v).forEach(([k,s])=>o[k]=s);return o};
const CVQL=v=>v==='3.1'?[['AV','NALP'],['AC','LH'],['PR','NLH'],['UI','NR'],['S','UC'],['C','HLN'],['I','HLN'],['A','HLN']]:[['AV','NALP'],['AC','LH'],['AT','NP'],['PR','NLH'],['UI','NPA'],['VC','HLN'],['VI','HLN'],['VA','HLN'],['SC','HLN'],['SI','HLN'],['SA','HLN'],['E','APU']];
const fixCv=c=>{if(!c||typeof c!=='object'||Array.isArray(c))return {};const o={};if(c.v==='3.1')o.v='3.1';if(c.ex===1)o.ex=1;for(const [k,v] of [['a','4.0'],['b','3.1']]){const q=cvOK(v),s=c[k];if(s&&typeof s==='object'){o[k]={};for(const m in q)if(typeof s[m]==='string'&&s[m].length===1&&q[m].includes(s[m]))o[k][m]=s[m]}}return o};
/* returns {v,o,x} or {e} */
function cvParse(s){s=s.trim().replace(/^\(|\)$/g,'').toUpperCase();const i=s.indexOf('CVSS:');if(i>=0)s=s.slice(i).split(/[\s,;)]/)[0];
 const m=s.match(/^CVSS:(\d\.\d)\/(.+)$/);
 if(!m)return{e:t('CVSS:4.0/ 또는 CVSS:3.1/로 시작하는 벡터를 넣어 주십시오.','Enter a vector starting with CVSS:4.0/ or CVSS:3.1/.')};
 if(m[1]!=='4.0'&&m[1]!=='3.1')return{e:t(`CVSS ${m[1]}은 지원하지 않습니다. 4.0과 3.1만 불러올 수 있습니다.`,`CVSS ${m[1]} is not supported. Only 4.0 and 3.1 can be loaded.`)};
 const q=cvOK(m[1]),o={},x=[];for(const p of m[2].split('/').filter(Boolean)){const [k,z,...r]=p.split(':');if(q[k]){if(k==='E'&&z==='X')continue;if(o[k]||!z||z.length!==1||r.length||!q[k].includes(z))return{e:t(`읽을 수 없는 항목이 있습니다: ${p}. 벡터를 다시 확인해 주십시오.`,`Cannot read "${p}". Please check the vector.`)};o[k]=z}else if(!z||!/^[A-Z]{1,3}$/.test(k))return{e:t(`읽을 수 없는 항목이 있습니다: ${p}. 벡터를 다시 확인해 주십시오.`,`Cannot read "${p}". Please check the vector.`)};else if(z!=='X')x.push(p)}
 const no=cvNeed(m[1]).filter(k=>!o[k]);if(no.length)return{e:t(`벡터에 빠진 항목이 있습니다: ${no.join(', ')}`,`The vector is missing: ${no.join(', ')}`)};
 return{v:m[1],o,x}}
/* 버전을 바꿀 때 뜻이 같은 답만 옮김 */
function cvMove(to){const f=cvA(to==='3.1'?'4.0':'3.1'),o=cvA(to);if(Object.keys(o).length||!Object.keys(f).length)return false;
 const put=(k,v)=>{if(v)o[k]=v};put('AV',f.AV);put('PR',f.PR);
 if(to==='3.1'){if(f.AC&&f.AT)o.AC=f.AC==='L'&&f.AT==='N'?'L':'H';if(f.UI)o.UI=f.UI==='N'?'N':'R';put('C',f.VC);put('I',f.VI);put('A',f.VA)}
 else{if(f.AC==='L'){o.AC='L';o.AT='N'}if(f.UI==='N')o.UI='N';if(f.S==='U'){put('VC',f.C);put('VI',f.I);put('VA',f.A)}}
 return Object.keys(o).length>0}
const CVCAR='<g class="i2body"><path d="M40 262q-8 0-8-8v-26q0-18 16-22l12-2 16-42q4-12 18-12h50q12 0 20 9l34 43 34 7q22 5 24 27l1 18q0 8-8 8z" fill="url(#i2bd)"/><path d="M74 202l12-32q2-6 9-6h22v38zM126 164h16q8 0 13 6l25 32h-54z" fill="#cfe3ff" stroke="#24323d" stroke-width="4" stroke-linejoin="round"/><path d="M122 206v46M133 218h12" stroke="#2a41b5" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M241 219q13 3 14 14h-14z" fill="#fff3bf"/><path d="M33 220h9v14h-10z" fill="#ff8787"/><path d="M58 262h64M192 262h2" stroke="#24323d" stroke-width="5"/><path d="M88 152l6-13 8 0 2 11z" fill="#24323d"/><g class="sfw" fill="none" stroke="#4361ee" stroke-width="3.500" stroke-linecap="round"><path d="M88 130a11 11 0 0 1 16 0"/><path d="M81 122a21 21 0 0 1 30 0"/></g><rect x="164" y="212" width="38" height="30" rx="6" fill="#fff" stroke="#24323d" stroke-width="3"/><path d="M174 220h18M174 227h18M174 234h11" stroke="#4361ee" stroke-width="3" stroke-linecap="round"/></g><g><circle cx="84" cy="270" r="34" fill="#24323d"/><circle cx="84" cy="270" r="19" fill="#dfe6ee"/><circle cx="84" cy="270" r="13" fill="none" stroke="#8b9aa8" stroke-width="5" stroke-dasharray="7 6.600"/><circle cx="84" cy="270" r="5" fill="#24323d"/></g><g><circle cx="214" cy="270" r="34" fill="#24323d"/><circle cx="214" cy="270" r="19" fill="#dfe6ee"/><circle cx="214" cy="270" r="13" fill="none" stroke="#8b9aa8" stroke-width="5" stroke-dasharray="7 6.600"/><circle cx="214" cy="270" r="5" fill="#24323d"/></g>';
const CVROAD='<rect width="760" height="300" fill="url(#i2sky)"/><circle cx="560" cy="42" r="19" fill="#ffd66b"/><g fill="#fff"><ellipse cx="130" cy="52" rx="34" ry="10"/><ellipse cx="150" cy="44" rx="21" ry="10"/><ellipse cx="640" cy="66" rx="30" ry="9"/></g><path d="M0 190q120-50 260-20t250-14 250 0v144H0z" fill="#cfe9d6"/><path d="M0 218q200-30 380-10t380-8v100H0z" fill="#b5dcc0"/><path d="M0 238h760v62H0z" fill="#566472"/><path d="M0 252h760" stroke="#e8edf2" stroke-width="3" stroke-dasharray="26 18"/>';
/* 운전자: 농부 모자 대신 머리카락 */
const cvDrv=()=>i2Man(0,0,0).replace('<path d="M-17-6q0-15 17-15T17-6z" fill="#ffd66b"/><path d="M-20-6h40" stroke="#e0ac2b" stroke-width="4" stroke-linecap="round"/>','<path d="M-16-4q-1-17 16-17T16-4q-5-7-11-8-10 1-21 8z" fill="#4a3426"/>');
function cvScene(){const o=cvA(),v3=cvV()==='3.1',m=o.AV||'0',W={'0':[600,150],N:[640,150],A:[520,156],L:[520,156],P:[452,180]}[m],lv=k=>o[k]||'0',I=v3?['C','I','A']:['VC','VI','VA'],oth=v3?(o.S==='C'?'H':o.S==='U'?'N':'0'):['SC','SI','SA'].some(k=>o[k]==='H')?'H':['SC','SI','SA'].some(k=>o[k]==='L')?'L':['SC','SI','SA'].every(k=>o[k])?'N':'0';
 const im=[['<path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>',t('정보 유출','Leaks')],['<circle cx="12" cy="12" r="3.500"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2 2M16.400 16.400l2 2M18.400 5.600l-2 2M7.600 16.400l-2 2"/>',t('무단 변경','Changes')],['<path d="M12 4v8M7 7a7 7 0 1 0 10 0"/>',t('멈춤','Outage')]];
 const pa={N:'M612 126Q560 60 500 70M430 66Q320 30 226 94',A:'',L:'M488 150Q380 66 262 134',P:'M424 202Q376 228 331 193'}[m]||'';
 return `<svg class="cvsv av-${m}" viewBox="0 0 760 300" aria-hidden="true"><defs><linearGradient id="i2sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfdcff"/><stop offset="1" stop-color="#f6f9ff"/></linearGradient><linearGradient id="i2bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b78ff"/><stop offset="1" stop-color="#3550d6"/></linearGradient></defs>${CVROAD}
 <g class="cvcl"><path d="M438 92q-18 0-18-17t18-17q3-21 24-21 18 0 22 14 26-2 26 20 0 21-21 21z" fill="#fff" stroke="#4361ee" stroke-width="3"/><text x="465" y="80">${m==='N'?t('인터넷','Internet'):t('서버','Server')}</text><g class="cvot l-${oth}"><circle cx="506" cy="44" r="14"/><path d="M506 37v8M506 50v.1"/></g></g>
 <g transform="translate(127 -8) scale(.86)">${CVCAR}</g>
 ${m==='A'?'<g class="cvwv">'+[34,58,82].map((r,i)=>`<path style="--i:${i}" d="M${470-r*.7} ${150-r*.7}a${r} ${r} 0 0 0 0 ${(r*1.4).toFixed(1)}"/>`).join('')+'</g>':pa?`<path class="cvat" d="${pa}"/>`:''}
 <g class="cvmn" style="transform:translate(${W[0]}px,${W[1]}px)">${i2Man(0,0,1)}${m==='L'?'<g transform="translate(-44 26)"><rect x="-22" y="-18" width="44" height="28" rx="4" fill="#24283f" stroke="#fff" stroke-width="2"/><path d="M-14-9l6 5-6 5M-4 2h12" fill="none" stroke="#51cf9a" stroke-width="3" stroke-linecap="round"/></g>':m==='P'?'<g transform="translate(-28 20)"><rect x="-13" y="-10" width="26" height="20" rx="4" fill="#f0b429" stroke="#24323d" stroke-width="2.500"/><path d="M-6 0h12" stroke="#24323d" stroke-width="3"/></g>':''}<text y="60">${t('공격자','Attacker')}</text></g>
 ${o.PR?`<g class="cvlk p-${o.PR}" transform="translate(316 142)"><circle r="21"/><path d="${o.PR==='N'?'M-6-1v-6a6 6 0 0 1 11-3':'M-6-1v-5a6 6 0 0 1 12 0v5'}"/><rect x="-9" y="-1" width="18" height="13" rx="3"/>${o.PR==='H'?'<circle class="b" cx="17" cy="-15" r="8"/><path class="s" d="M17-19v8M13-15h8"/>':''}</g>`:''}
 ${o.UI?`<g class="cvus u-${o.UI}" transform="translate(98 200)">${o.UI==='N'?'':cvDrv()+(o.UI==='P'?'':'<g transform="translate(26 -22)"><circle r="13" fill="#e8590c" stroke="#fff" stroke-width="2.500"/><path d="M0-6v7M0 6v.1" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/></g>')}</g>`:''}
 ${im.map((z,i)=>`<g class="cvim l-${lv(I[i])}" transform="translate(${[152,262,372][i]} 274)"><rect x="-51" y="-17" width="102" height="34" rx="17"/><svg x="-43" y="-10" width="20" height="20" viewBox="0 0 24 24">${z[0]}</svg><text x="12" y="5">${z[1]}</text></g>`).join('')}</svg>`}
const cvCap=()=>{const o=cvA(),v3=cvV()==='3.1',P=[];if(!o.AV)return t('질문에 답하면 그림이 바뀝니다. 공격자가 어디에 있는지, 무엇이 피해를 입는지 볼 수 있습니다.','The picture changes as you answer. See where the attacker is and what gets harmed.');
 P.push({N:t('공격자가 인터넷에서 공격합니다.','The attacker strikes over the internet.'),A:t('공격자가 가까운 곳이나 같은 망에서 공격합니다.','The attacker strikes from nearby or the same network.'),L:t('공격자가 기기 안에 들어와서 공격합니다.','The attacker works from inside the device.'),P:t('공격자가 기기를 직접 만져서 공격합니다.','The attacker has to touch the device.')}[o.AV]);
 if(o.PR)P.push({N:t('로그인은 필요 없습니다.','No login is needed.'),L:t('일반 사용자 권한이 필요합니다.','Ordinary user access is needed.'),H:t('관리자 권한이 필요합니다.','Administrator access is needed.')}[o.PR]);
 if(o.UI&&o.UI!=='N')P.push(o.UI==='P'?t('다른 사람이 평소처럼 쓰기만 해도 공격이 됩니다.','It works when someone simply uses the product.'):t('다른 사람이 속아서 무언가를 해야 합니다.','Someone has to be tricked into doing something.'));return P.join(' ')};
const cvRows=()=>CVQ().flatMap(q=>q.g?q.r.map(r=>({k:r[0],s:(q.g===2?t('다른 시스템: ','Other systems: '):'')+r[2],o:r[3]})):[q]);
const cvName=(k,v)=>{const r=cvRows().find(z=>z.k===k),o=r&&r.o.find(z=>z[0]===v);return [r?r.s:k,o?o[1]:v]};
function cvTop(){const o=cvA(),v=cvV(),n=cvScore(o,v),L=[];for(const [k,s] of CVQL(v)){if(!o[k])continue;const z=k==='S'?'U':k==='E'?'U':s.includes('N')&&/^(V|S|C$|I$|A$)/.test(k)?'N':s[s.length-1];if(z===o[k])continue;const d=cvScore({...o,[k]:z},v);if(n-d>=.05)L.push([k,z,d])}
 return L.sort((a,b)=>a[2]-b[2]).slice(0,3)}
function cvBar(){const v=cvV(),L=cvLeft(v).length,N=cvNeed(v).length,n=L?null:cvScore(cvA(v),v),r=L?null:cvRate(n);
 return `<div class="cvb${L?'':' ok'}"${L?'':` style="--c:${r[2]}"`}><b>${L?'-':n.toFixed(1)}</b><span><strong>${L?t(`${N}개 중 ${N-L}개 답함`,`${N-L} of ${N} answered`):r[1]}</strong><small>${L?t('모두 답하면 점수가 나옵니다','Answer all to see the score'):'CVSS '+v}</small></span><i><u style="width:${(N-L)/N*100}%"></u></i></div>`}
function cvRes(){const v=cvV(),L=cvLeft(v).length;if(L)return vbox({v:'wait',h:t(`질문 ${L}개가 남았습니다`,`${L} question${L>1?'s':''} left`),p:t('모두 답하면 점수와 벡터가 나옵니다.','Answer them all to get the score and vector.')});
 const o=cvA(),n=cvScore(o,v),r=cvRate(n),V=cvVec(v),T=cvTop();
 return `<div class="q cvres" style="--c:${r[2]}"><h3>${t('점수','Score')}<span class="ref">${t('부속서 I 제2부 4호','Annex I Part II (4)')}</span></h3><div class="cvnum"><b>${n.toFixed(1)}</b><div><strong>${r[1]}${LG==='ko'&&n>0?` <em>${{c:'Critical',h:'High',m:'Medium',l:'Low'}[r[0]]}</em>`:''}</strong><small>CVSS ${v}${v==='4.0'?(o.E?t(', 기본 지표와 공격 성숙도<span class="nw">(CVSS-BT)</span>',', base and exploit maturity <span class="nw">(CVSS-BT)</span>'):t(', 기본 지표<span class="nw">(CVSS-B)</span>',', base metrics <span class="nw">(CVSS-B)</span>')):t(', 기본 점수',', base score')}</small></div></div>
 <div class="cvg" aria-hidden="true"><i style="left:${n*10}%"></i><span style="flex:39;--b:#2f6f3e">${t('낮음','Low')}</span><span style="flex:30;--b:#b45309">${t('보통','Medium')}</span><span style="flex:20;--b:#c8323c">${t('높음','High')}</span><span style="flex:11;--b:#8f1220">${t('치명적','Crit.')}</span></div>
 <div class="cvv"><span>${t('벡터 (답을 줄여 쓴 것)','Vector (your answers in short form)')}</span><code>${V.replace(/\//g,'/<wbr>')}</code></div>
 <p class="help">${t('점수를 알릴 때는 벡터도 함께 적으십시오. 왜 이 점수인지 다른 사람이 확인할 수 있습니다.','Always give the vector with the score, so others can see how it was reached.')} <a href="https://www.first.org/cvss/calculator/${v}#${V}" target="_blank" rel="noopener" style="color:var(--pink)">${t('FIRST 공식 계산기에서 확인 ↗','Check in the official FIRST calculator ↗')}</a></p></div>
 ${T.length?`<div class="q"><h3>${t('점수를 가장 많이 올린 답','Answers that raise the score most')}</h3><p class="help">${t('그 답이 가장 낮은 쪽이었다면 점수가 얼마가 되는지 비교했습니다.','Compared with what the score would be if that answer were at its lowest.')}</p><div class="cvt">${T.map(([k,z,d])=>{const a=cvName(k,o[k]),b=cvName(k,z);return `<div><b>${a[0]}</b><span>${a[1]} → ${b[1]}</span><em>${n.toFixed(1)} → <strong style="color:${cvRate(d)[2]}">${d.toFixed(1)}</strong></em></div>`}).join('')}</div></div>`:''}
 <div class="verdict v-warn cvnt"><h3>${t('점수가 낮아도 신고해야 할 수 있습니다','A low score does not rule out reporting')}</h3><p>${t('당국 신고는 점수가 아니라 실제로 악용되고 있는지로 정합니다(제14조 1항). 알려진 악용 가능한 취약점을 남긴 채 출시해서도 안 됩니다(부속서 I 제1부 2호 a목).','Reporting to the authorities depends on active exploitation, not on the score (Art. 14(1)). Products must also be placed on the market without known exploitable vulnerabilities (Annex I Part I (2)(a)).')} <a href="#calc-report">${t('신고 기한 계산하기','Work out reporting deadlines')} →</a></p></div>`}
const cvDesc=(r,v)=>{const o=r[3].find(z=>z[0]===v);return o?o[2]:t('하나를 고르면 뜻이 나옵니다.','Choose one to see what it means.')};
function cvView(){const o=cvA(),v=cvV(),em=(en,k)=>`<em class="cvk">${en} (${k})</em>`;
 let h=`<h2>${t('CVSS 점수 계산기','CVSS score calculator')}<span class="ref">${t('부속서 I 제2부 4호','Annex I Part II (4)')}</span></h2><p class="lead">${t('취약점이 얼마나 심각한지 0점부터 10점까지로 나타냅니다. CRA는 고친 취약점을 공개할 때 심각도도 함께 알리도록 합니다. CVSS를 쓰라고 정한 것은 아니지만 가장 널리 쓰는 방법입니다. 질문에 답하면 점수가 나오고, 보안 권고문 초안에도 들어갑니다.','Rates how severe a vulnerability is, from 0 to 10. When you disclose a fixed vulnerability, the CRA requires you to state its severity. It does not name CVSS, but CVSS is the most widely used method. Answer the questions to get a score, which also goes into the security advisory draft.')}</p>`;
 h+=`<div class="q"><h3>${t('어떤 버전으로 계산합니까?','Which version?')}</h3><p class="help">${t('새로 매기는 점수는 4.0을 권합니다. 이미 공개된 취약점이나 고객이 3.1로 요구하면 3.1을 고르십시오. 두 버전은 계산 방법이 달라 점수도 다릅니다.','For new scores, 4.0 is recommended. Choose 3.1 for vulnerabilities already published with it or if a customer asks. The two versions are calculated differently, so the scores differ.')}</p><div class="seg" role="group">${[['4.0',t('CVSS 4.0 (최신)','CVSS 4.0 (current)')],['3.1','CVSS 3.1']].map(x=>`<button type="button" data-cvv="${x[0]}" aria-pressed="${v===x[0]}">${x[1]}</button>`).join('')}</div></div>`;
 h+=`<div class="q"><h3>${t('예시로 해 보기','Try an example')}</h3><p class="help">${t('누르면 답이 채워집니다. 답을 하나씩 바꾸면서 점수가 어떻게 달라지는지 보십시오.','Click one to fill in the answers, then change them one by one and watch the score move.')}</p><div class="cvx">${CVX().map((x,i)=>`<button type="button" data-cvx="${i}"><b>${x.n}</b><small>${x.d}</small></button>`).join('')}</div>
 <details class="cvp"><summary>${t('이미 있는 벡터 불러오기','Load an existing vector')}</summary><p class="help">${t('CVE 정보에 적힌 CVSS:3.1/... 또는 CVSS:4.0/... 글자를 붙여 넣으면 답으로 바꿔 보여 줍니다.','Paste the CVSS:3.1/... or CVSS:4.0/... text from a CVE entry to see it as answers.')}</p><div class="cvpi"><input type="text" id="cv-in" maxlength="400" autocomplete="off" spellcheck="false" placeholder="CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H" aria-label="${t('CVSS 벡터','CVSS vector')}"><button class="btn" data-act="cvload">${t('불러오기','Load')}</button></div><p id="cv-er" class="cver" role="alert"></p></details></div>`;
 h+=`<figure class="gfig cvfig"><div id="cv-sc">${cvScene()}</div><figcaption id="cv-cp">${cvCap()}</figcaption></figure>`;
 h+=CVQ().map(q=>q.g?`<div class="q"><h3>${q.t}</h3><p class="help">${q.help}</p>${q.g===2?`<button type="button" class="btn sm" data-act="cvnone">${t('다른 시스템은 피해 없음','No harm to other systems')}</button>`:''}${q.r.map(r=>`<div class="smr cvr"><div><b>${r[2]}</b>${em(r[1],r[0])}<small id="cvd-${r[0]}">${cvDesc(r,o[r[0]])}</small></div><div class="seg" role="group" aria-label="${r[2]}">${r[3].map(z=>`<button type="button" data-cv="${r[0]}" data-v="${z[0]}" aria-pressed="${o[r[0]]===z[0]}">${z[1]}</button>`).join('')}</div></div>`).join('')}</div>`
  :`<div class="q"><h3>${q.t}${em(q.en,q.k)}</h3><p class="help">${q.help}</p><div class="opts${q.o.length<=2?' row2':''}">${q.o.map(z=>`<button type="button" class="opt${o[q.k]===z[0]?' sel':''}" data-cv="${q.k}" data-v="${z[0]}" aria-pressed="${o[q.k]===z[0]}"><span class="dot"></span><span>${z[1]}<small>${z[2]}</small></span></button>`).join('')}</div></div>`).join('');
 h+=`<div id="cv-res">${cvRes()}</div><div class="nav"><button class="btn" data-act="clr" style="border-style:dashed">${t('입력 지우기','Clear inputs')}</button><button class="btn" data-act="cvcopy">${t('점수와 벡터 복사','Copy score and vector')}</button><button class="btn pri" data-act="cvadv">${t('보안 권고문에 넣기','Use in the security advisory')}</button></div><div id="cv-bar">${cvBar()}</div>`;return h}
function cvSync(){const o=cvA();document.querySelectorAll('#panel [data-cv]').forEach(b=>{const on=o[b.dataset.cv]===b.dataset.v;b.setAttribute('aria-pressed',on);if(b.classList.contains('opt'))b.classList.toggle('sel',on)});
 CVQ().forEach(q=>q.g&&q.r.forEach(r=>{const e=$('cvd-'+r[0]);if(e)e.textContent=cvDesc(r,o[r[0]])}));
 $('cv-sc').innerHTML=cvScene();$('cv-cp').textContent=cvCap();$('cv-res').innerHTML=cvRes();$('cv-bar').innerHTML=cvBar();linkRefs($('cv-res'))}
document.addEventListener('click',e=>{if(cur!=='calc-cvss')return;const b=e.target.closest('#panel button');if(!b)return;const u=CV(),d=b.dataset;
 if(d.cv){const o=cvA();o[d.cv]===d.v?delete o[d.cv]:o[d.cv]=d.v;delete u.ex;save();cvSync();return}
 if(d.cvv){if(d.cvv===cvV())return;const mv=cvMove(d.cvv);u.v=d.cvv;save();render();if(mv)toast(cvLeft().length?t('뜻이 같은 답만 옮겼습니다. 남은 질문에 답해 주십시오','Only matching answers were carried over. Please answer the rest'):t('뜻이 같은 답을 옮겼습니다. 한 번 확인해 주십시오','Matching answers were carried over. Please check them'));return}
 if(d.cvx){if(!u.ex&&(Object.keys(cvA('4.0')).length||Object.keys(cvA('3.1')).length)&&d.arm!=='1'){d.arm='1';const s=b.querySelector('small'),k=s.textContent;s.textContent=t('한 번 더 누르면 지금 답을 이 예시로 바꿉니다','Click again to replace your answers with this example');setTimeout(()=>{if(b.isConnected){d.arm='';s.textContent=k}},3500);return}
  const x=CVX()[+d.cvx];u.a=cvOb(x.a);u.b=cvOb(x.b);u.ex=1;save();cvSync();return}
 if(d.act==='cvnone'){Object.assign(cvA(),{SC:'N',SI:'N',SA:'N'});delete u.ex;save();cvSync();return}
 if(d.act==='cvload'){const r=cvParse($('cv-in').value);if(r.e){$('cv-er').textContent=r.e;return}u.v=r.v;u[r.v==='3.1'?'b':'a']=r.o;delete u[r.v==='3.1'?'a':'b'];delete u.ex;save();render();toast(r.x.length?t('기본 항목만 불러왔습니다. 읽지 않은 항목: ','Only the base metrics were loaded. Not read: ')+r.x.join(', '):t('벡터를 불러왔습니다','Vector loaded'));return}
 if(d.act==='cvcopy'||d.act==='cvadv'){const l=cvLine();if(!l){toast(t('질문에 모두 답해 주십시오','Please answer all the questions first'));return}
  if(d.act==='cvadv'){delete TP('tp-advisory').sev;save();location.hash='#tp-advisory';return}
  copyTx(l).then(()=>toast(t('복사했습니다','Copied'))).catch(()=>toast(t('복사가 막혀 있습니다. 직접 선택해서 복사해 주십시오','Copying is blocked. Please select and copy the text manually.')))}});
document.addEventListener('keydown',e=>{if(e.target.id==='cv-in'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();document.querySelector('[data-act=cvload]').click()}});
function cvAside(){return `<div class="box"><h3>${t('점수 읽는 법','Reading the score')}</h3><ul class="cvs">${[[9,'9.0 ~ 10'],[7,'7.0 ~ 8.9'],[4,'4.0 ~ 6.9'],[1,'0.1 ~ 3.9'],[0,'0']].map(([n,r])=>{const c=cvRate(n);return `<li><i style="background:${c[2]}"></i><b>${LG==='ko'?r:r.replace(' ~ ',' to ')}</b><span>${c[1]}</span></li>`}).join('')}</ul></div><div class="box"><h3>${t('알아 두기','Good to know')}</h3><ul><li>${t('CVSS는 취약점 자체의 심각도입니다. 우리 제품에 얼마나 위험한지는 위험평가에서 따로 판단하십시오.','CVSS rates the vulnerability itself. How much risk it brings to your product is a matter for your risk assessment.')}</li><li>${t('사람이 다칠 수 있는 피해는 이 점수에 다 나타나지 않습니다. 안전에 영향을 주는 취약점은 점수가 낮아도 먼저 살펴보십시오.','The score does not fully show harm to people. Look first at vulnerabilities that affect safety, even if the score is low.')}</li><li>${t('사용 환경에 맞춰 점수를 조정하는 항목은 넣지 않았습니다. 필요하면 FIRST 공식 계산기를 쓰십시오.','Metrics that adjust the score to a specific environment are not included. Use the official FIRST calculator if you need them.')}</li><li>${t('CVSS는 FIRST.Org, Inc.가 소유하며 허락을 받아 사용합니다.','CVSS is owned by FIRST.Org, Inc. and used by permission.')} <a href="https://www.first.org/cvss/v4.0/specification-document" target="_blank" rel="noopener">${t('4.0 명세 ↗','v4.0 specification ↗')}</a>, <a href="https://www.first.org/cvss/v3.1/specification-document" target="_blank" rel="noopener">${t('3.1 명세 ↗','v3.1 specification ↗')}</a></li><li>${t('이 사이트는 이해를 돕기 위한 참고용이며 법률 자문이 아닙니다.','This site is for reference only and is not legal advice.')}</li></ul></div>`}
const TP=(id)=>{const T=S.tp||(S.tp={});return T[id]||(T[id]={})};
const tpDef=()=>{const d=S.dc||{},u=supCalc();return{co:d.mname||'',addr:d.maddr||'',prod:d.pname||P.items[P.cur].name||'',end:u?u.end:null}};
const TPLS=()=>[
{id:'tp-notice',t:t('사용자 통지문','User notice'),ref:t('제14조 8항','Art. 14(8)'),
 lead:t('실제로 악용되는 취약점이나 심각한 사고를 알게 된 뒤, 영향받는 사용자(필요하면 모든 사용자)에게 알리는 글입니다. 사용자가 할 수 있는 완화, 시정 조치를 함께 안내하고, 가능하면 기계 판독 형식(예: CSAF)으로도 제공합니다.','A notice to impacted users (and where appropriate all users) after you become aware of an actively exploited vulnerability or a severe incident, including mitigations users can apply, where appropriate also in a machine-readable format (e.g. CSAF).'),
 f:[['kind',t('구분','Type'),'',5,()=>S.rep&&S.rep.type==='inc'?'inc':'vuln',[['vuln',t('악용되는 취약점','Actively exploited vulnerability')],['inc',t('심각한 사고','Severe incident')]]],['id',t('통지 번호','Notice ID'),'SN-2027-001',1],['date',t('발행일','Date'),'',3],['co',t('회사명','Company'),'',1,()=>tpDef().co],['prod',t('영향받는 제품과 버전','Affected products and versions'),t('예: 차량용 블랙박스 ABC-100, 소프트웨어 1.0~1.3','e.g. Dashcam ABC-100, software 1.0 to 1.3'),2,()=>tpDef().prod],['what',t('무슨 일이 있었습니까?','What happened?'),'',2],['impact',t('사용자에게 미치는 영향','Impact on users'),'',2],['act',t('사용자가 할 일','What users should do'),t('예: 펌웨어 1.4로 업데이트, 원격 접속 기능 임시로 끄기','e.g. update to firmware 1.4, temporarily disable remote access'),2],['fix',t('조치 현황','Status of the fix'),t('예: 보안 업데이트 1.4 배포 중 (무료)','e.g. security update 1.4 available free of charge'),2],['cve',t('관련 식별 번호 (선택)','Related identifiers (optional)'),'CVE-2027-xxxxx',1],['contact',t('문의처','Contact'),'security@example.com',1,()=>TP('tp-cvd').email||'']],
 gen:(K,v)=>[K?(v('kind')==='inc'?'[보안 공지] 제품 보안에 영향을 주는 사고 안내':'[보안 공지] 실제로 악용되고 있는 취약점 안내'):(v('kind')==='inc'?'[Security notice] Incident affecting product security':'[Security notice] Actively exploited vulnerability'),
  (K?'통지 번호: ':'Notice ID: ')+v('id')+'   '+(K?'발행일: ':'Date: ')+v('date'),(K?'발행: ':'Issued by: ')+v('co'),'',
  K?'1. 영향받는 제품':'1. Affected products',v('prod'),'',K?'2. 내용':'2. What happened',v('what'),'',K?'3. 영향':'3. Impact',v('impact'),'',K?'4. 사용자 조치 사항':'4. What you should do',v('act'),'',K?'5. 조치 현황':'5. Status of the fix',v('fix'),...(v('cve',1)?['',K?'6. 관련 식별 번호':'6. Related identifiers',v('cve')]:[]),'',
  (K?'문의: ':'Contact: ')+v('contact'),'',K?'이 공지는 CRA 제14조 8항에 따라 사용자에게 알리는 것입니다.':'This notice is provided to users in accordance with Article 14(8) of Regulation (EU) 2024/2847.']},
{id:'tp-cvd',t:t('취약점 공개(CVD) 정책','Coordinated vulnerability disclosure policy'),ref:t('부속서 I 제2부 5, 6호','Annex I Part II (5), (6)'),
 lead:t('외부에서 취약점을 신고하는 방법과, 신고를 받은 뒤 어떻게 처리하고 공개하는지 밝히는 정책입니다. 웹사이트에 공개하고 사용 설명서에 위치를 적습니다(부속서 II 2호).','How to report vulnerabilities to you and how you handle and disclose them. Publish it on your website and reference it in the user information (Annex II point 2).'),
 f:[['co',t('회사명','Company'),'',1,()=>tpDef().co],['scope',t('대상 제품','Products in scope'),t('예: 당사가 EU에 출시한 모든 디지털 요소가 있는 제품','e.g. all products with digital elements we place on the EU market'),2,()=>tpDef().prod],['email',t('신고 이메일','Reporting e-mail'),'security@example.com',1],['url',t('신고 페이지 (선택)','Reporting page (optional)'),'https://example.com/security',1],['pgp',t('암호화 키 위치 (선택)','Encryption key (optional)'),'https://example.com/pgp.txt',1],['ack',t('접수 확인 기한','Acknowledgement'),t('예: 접수 후 7일 안에','e.g. within 7 days'),1],['upd',t('진행 상황 알림 주기','Status updates'),t('예: 최소 30일마다','e.g. at least every 30 days'),1],['disc',t('공개 협의 기간','Disclosure window'),t('예: 접수 후 90일 안에 신고자와 협의해 정함','e.g. disclosure date agreed within 90 days of receipt'),1],['lang',t('신고 언어','Languages'),t('예: 영어, 한국어','e.g. English, Korean'),1]],
 gen:(K,v)=>[(K?'취약점 공개 정책 (CVD 정책)':'Coordinated Vulnerability Disclosure Policy')+' - '+v('co'),'',
  K?'1. 목적':'1. Purpose',K?`당사는 제품의 보안 취약점 신고를 환영하며, 신고자와 협력하여 취약점을 해결하고 공개합니다.`:`${v('co')} welcomes reports of security vulnerabilities in its products and works with reporters to fix and disclose them in a coordinated way.`,'',
  K?'2. 대상':'2. Scope',v('scope'),K?'제품에 포함된 제3자 구성요소(오픈소스 포함)의 취약점도 신고할 수 있습니다. 당사는 확인된 구성요소 취약점을 해당 구성요소 관리자에게도 알립니다(CRA 제13조 6항).':'Vulnerabilities in third-party components contained in our products, including open source, may also be reported. We report confirmed component vulnerabilities to the component maintainer (CRA Art. 13(6)).','',
  K?'3. 신고 방법':'3. How to report',(K?'- 이메일: ':'- E-mail: ')+v('email'),...(v('url',1)?[(K?'- 신고 페이지: ':'- Web form: ')+v('url')]:[]),...(v('pgp',1)?[(K?'- 암호화 키: ':'- Encryption key: ')+v('pgp')]:[]),(K?'- 신고 언어: ':'- Languages: ')+v('lang'),K?'- 포함할 내용: 대상 제품과 버전, 취약점 설명, 재현 방법, 예상 영향, 연락처':'- Please include: product and version, description, steps to reproduce, expected impact, how to contact you','',
  K?'4. 처리 절차':'4. Our process',(K?'- 접수 확인: ':'- Acknowledgement: ')+v('ack'),(K?'- 진행 상황 알림: ':'- Status updates: ')+v('upd'),K?'- 위험도를 평가하고 지체 없이 보안 업데이트 등으로 해결합니다. 보안 업데이트는 원칙적으로 무료로 제공합니다(부속서 I 제2부 2, 8호).':'- We assess the risk and remediate without delay, including through security updates, which are provided free of charge (Annex I Part II (2), (8)).',K?'- 실제로 악용되는 취약점은 CRA 제14조에 따라 CSIRT와 ENISA에 신고합니다.':'- Actively exploited vulnerabilities are notified to the CSIRT and ENISA under CRA Article 14.','',
  K?'5. 공개':'5. Disclosure',(K?'- 공개 일정: ':'- Timeline: ')+v('disc'),K?'- 보안 업데이트 배포 후 취약점 설명, 영향받는 제품, 심각도, 사용자 조치 방법을 담은 보안 권고문을 공개합니다(부속서 I 제2부 4호).':'- After a fix is available we publish an advisory with a description, affected products, severity and remediation guidance (Annex I Part II (4)).',K?'- 신고자가 원하면 권고문에 이름을 적어 감사를 표합니다.':'- With their consent, reporters are credited in the advisory.','',
  K?'6. 신고자 보호':'6. Good faith',K?'이 정책을 따라 선의로 조사하고 신고한 경우 당사는 법적 조치를 하지 않습니다. 다만 데이터 파괴, 서비스 방해, 개인정보 열람 등은 하지 마십시오.':'We will not pursue legal action against good-faith research and reporting that follows this policy. Do not destroy data, disrupt services or access personal data.']},
{id:'tp-manual',t:t('사용 설명서 보안 장','Security chapter for the user manual'),ref:t('부속서 II, 제13조 18항','Annex II, Art. 13(18)'),
 lead:t('부속서 II가 요구하는 보안 정보와 사용 안내를 사용 설명서의 한 장으로 정리한 초안입니다. 지원 종료일은 지원 기간 계산기 결과를 가져옵니다.','A draft security chapter covering the Annex II information and instructions. The end of support comes from the support period calculator.'),
 f:[['co',t('제조사 이름','Manufacturer'),'',1,()=>tpDef().co],['addr',t('주소와 연락처','Address and contacts'),'',2,()=>tpDef().addr],['spoc',t('취약점 신고 창구와 CVD 정책 위치','Vulnerability contact and CVD policy'),'security@example.com, https://example.com/cvd',1,()=>TP('tp-cvd').email||''],['prod',t('제품 이름, 형식, 식별 정보','Product name, type, identification'),'',1,()=>tpDef().prod],['purpose',t('의도된 목적과 보안 환경','Intended purpose and security environment'),'',2],['func',t('필수 기능과 보안 속성','Essential functions and security properties'),'',2],['risk',t('중대한 위험으로 이어질 수 있는 상황','Circumstances that may lead to significant risks'),'',2],['doc',t('EU 적합성 선언서 주소','EU declaration of conformity URL'),'',1,()=>(S.dc||{}).url||''],['sup',t('보안 지원 유형','Type of security support'),t('예: 무료 보안 업데이트(OTA와 서비스센터)','e.g. free security updates (OTA and service centre)'),1],['setup',t('처음 사용과 사용 중 보안 조치','Secure commissioning and use'),'',2],['change',t('제품 변경이 데이터 보안에 주는 영향','How changes affect data security'),'',2],['install',t('보안 업데이트 설치 방법','How to install security updates'),'',2],['dispose',t('안전한 폐기와 데이터 삭제','Secure decommissioning and data removal'),'',2],['auto',t('자동 업데이트 끄는 방법 (해당하면)','How to turn off automatic updates (if applicable)'),'',2],['integ',t('통합하는 회사를 위한 정보 (부품이면)','Information for integrators (for components)'),'',2],['sbom',t('SBOM 위치 (제공하면)','SBOM location (if provided)'),'',1]],
 gen:(K,v)=>{const e=tpDef().end;let no=0;const sec=(n,a,b,k)=>v(k,1)||!['auto','integ','sbom','doc'].includes(k)?[(/^\d/.test(n)?++no+'.':n)+' '+(K?a:b),v(k),'']:[];return[(K?'제품 보안 정보와 안내':'Product security information and instructions'),'',...sec('1.','제조사','Manufacturer','co'),(K?'주소, 연락처: ':'Address, contacts: ')+v('addr'),'',...sec('2.','취약점 신고 창구와 CVD 정책','Vulnerability reporting contact and CVD policy','spoc'),...sec('3.','제품 식별','Product identification','prod'),...sec('4.','의도된 목적과 보안 환경','Intended purpose and security environment','purpose'),(K?'필수 기능과 보안 속성: ':'Essential functions and security properties: ')+v('func'),'',...sec('5.','주의: 중대한 보안 위험으로 이어질 수 있는 상황','Warning: circumstances that may lead to significant security risks','risk'),...sec('6.','EU 적합성 선언서','EU declaration of conformity','doc'),++no+'. '+(K?'보안 지원':'Security support'),v('sup'),(K?'지원 기간 종료: ':'End of support period: ')+(e?fM(e):(K?'[지원 종료 연월]':'[month and year]')),K?'지원 기간 동안 취약점을 처리하고 보안 업데이트를 제공합니다.':'During the support period we handle vulnerabilities and provide security updates.','',++no+'. '+(K?'안전한 사용 안내':'Instructions for secure use'),...sec('(a)','처음 사용할 때와 사용하는 동안','At commissioning and during use','setup'),...sec('(b)','제품 변경과 데이터 보안','Changes to the product and data security','change'),...sec('(c)','보안 업데이트 설치','Installing security updates','install'),...sec('(d)','안전한 폐기와 데이터 삭제','Secure decommissioning and data removal','dispose'),...sec('(e)','자동 업데이트 끄기','Turning off automatic updates','auto'),...sec('(f)','통합하는 회사를 위한 정보','Information for integrators','integ'),...sec('9.','소프트웨어 자재 명세서(SBOM)','Software bill of materials (SBOM)','sbom')]}},
{id:'tp-advisory',t:t('보안 권고문','Security advisory'),ref:t('부속서 I 제2부 4, 8호','Annex I Part II (4), (8)'),
 lead:t('보안 업데이트를 낸 뒤 고친 취약점을 공개하는 글입니다. 취약점 설명, 영향받는 제품, 영향과 심각도, 사용자 조치 방법이 꼭 들어가야 합니다.','Published after a security update to disclose a fixed vulnerability: description, affected products, impact and severity, and remediation guidance are required.'),
 f:[['id',t('권고문 번호','Advisory ID'),'SA-2027-001',1],['date',t('발행일','Date'),'',3],['title',t('제목','Title'),'',1],['cve',t('CVE 번호 (있으면)','CVE (if any)'),'',1],['sev',t('심각도 (예: CVSS 점수)','Severity (e.g. CVSS score)'),'CVSS 4.0: 8.7 (High)',1,()=>cvLine()],['prod',t('영향받는 제품과 버전','Affected products and versions'),'',2,()=>tpDef().prod],['fixed',t('수정된 버전','Fixed versions'),'',1],['desc',t('취약점 설명','Description'),'',2],['impact',t('영향','Impact'),'',2],['rem',t('사용자 조치 방법','Remediation'),'',2],['work',t('임시 완화 방법 (선택)','Workarounds (optional)'),'',2],['credit',t('도움 주신 분 (선택)','Credits (optional)'),'',1],['co',t('발행 회사','Publisher'),'',1,()=>tpDef().co],['contact',t('문의처','Contact'),'',1,()=>TP('tp-cvd').email||'']],
 gen:(K,v)=>[(K?'보안 권고문 ':'Security Advisory ')+v('id')+': '+v('title'),(K?'발행일: ':'Published: ')+v('date')+'   '+(K?'발행: ':'Publisher: ')+v('co'),...(v('cve',1)?['CVE: '+v('cve')]:[]),(K?'심각도: ':'Severity: ')+v('sev'),'',K?'1. 영향받는 제품':'1. Affected products',v('prod'),(K?'수정된 버전: ':'Fixed versions: ')+v('fixed'),'',K?'2. 취약점 설명':'2. Description',v('desc'),'',K?'3. 영향':'3. Impact',v('impact'),'',K?'4. 조치 방법':'4. Remediation',v('rem'),K?'보안 업데이트는 무료로 제공합니다.':'The security update is provided free of charge.',...(v('work',1)?['',K?'5. 임시 완화 방법':'5. Workarounds',v('work')]:[]),...(v('credit',1)?['',(K?'도움 주신 분: ':'Credits: ')+v('credit')]:[]),'',(K?'문의: ':'Contact: ')+v('contact')]},
{id:'tp-support',t:t('지원 기간 산정 근거서','Support period justification'),ref:t('제13조 8항, 부속서 VII 4','Art. 13(8), Annex VII 4'),
 lead:t('지원 기간을 어떻게 정했는지 기술문서에 남기는 근거서입니다. 기간과 날짜는 지원 기간 계산기 값을 가져옵니다.','Records in the technical documentation how the support period was set. Periods and dates come from the support period calculator.'),
 f:[['prod',t('제품','Product'),'',1,()=>tpDef().prod],['user',t('사용자의 합리적 기대','Reasonable user expectations'),t('예: 사용자는 5년 넘게 쓸 것으로 기대함','e.g. users expect to use it for more than 5 years'),2],['nature',t('제품 특성과 의도된 목적','Nature and intended purpose'),'',2],['law',t('제품 수명을 정한 다른 EU 법 (있으면)','Other Union law on product lifetime (if any)'),'',2],['peer',t('비슷한 제품의 지원 기간','Support periods of similar products'),'',2],['env',t('운영 환경의 지원 상황','Availability of the operating environment'),'',2],['comp',t('핵심 부품(제3자)의 지원 기간','Support periods of integrated third-party core components'),'',2],['by',t('작성자, 작성일','Prepared by, date'),'',1]],
 gen:(K,v)=>{const u=supCalc(),s=S.sup||{};return[(K?'지원 기간 산정 근거서':'Support period justification')+' - '+v('prod'),'',K?'1. 결론':'1. Result',(K?'- 예상 사용 기간: ':'- Expected use time: ')+(s.exp?s.exp+(K?'년':' years'):(K?'[예상 사용 기간]':'[expected use]')),(K?'- 지원 기간: ':'- Support period: ')+(u?`${fD(new Date(s.start+'T00:00:00'))}${K?' ~ ':' to '}${fD(u.end)} (${u.sp}${K?'년':' years'})`:(K?'[지원 기간]':'[support period]')),(K?'- 구매 시 표시할 종료 시점: ':'- End date shown at purchase: ')+(u?fM(u.end):'-'),'',K?'2. 고려한 정보 (제13조 8항)':'2. Information taken into account (Art. 13(8))',(K?'- 사용자의 합리적 기대: ':'- Reasonable user expectations: ')+v('user'),(K?'- 제품 특성과 의도된 목적: ':'- Nature of the product and intended purpose: ')+v('nature'),(K?'- 제품 수명을 정한 EU 법: ':'- Union law determining product lifetime: ')+v('law'),(K?'- 비슷한 제품의 지원 기간: ':'- Support periods of similar products: ')+v('peer'),(K?'- 운영 환경의 지원 상황: ':'- Availability of the operating environment: ')+v('env'),(K?'- 핵심 부품의 지원 기간: ':'- Support periods of integrated core components: ')+v('comp'),'',K?'3. 판단':'3. Assessment',(()=>{const e=+s.exp||0,p=+s.sp||0;return !e||!p?(K?'[예상 사용 기간과 지원 기간을 지원 기간 계산기에 넣으십시오]':'[enter the expected use time and support period in the calculator]'):(p>=e&&(e<5||p>=5))?(K?'지원 기간은 예상 사용 기간을 반영하며 최소 5년 요건(예상 사용 기간이 5년 미만이면 그 기간)을 충족합니다.':'The support period reflects the expected use time and meets the minimum of five years (or the expected use time if shorter).'):(K?'[확인 필요: 지원 기간이 예상 사용 기간이나 최소 5년 요건에 못 미칩니다]':'[Check: the support period is shorter than the expected use time or the five-year minimum]')})(),'',(K?'작성: ':'Prepared by: ')+v('by')]}},
{id:'tp-na',t:t('필수 요구사항 해당 없음 사유서','Justification for non-applicable requirements'),ref:t('제13조 3항, 4항','Art. 13(3), (4)'),
 lead:t('부속서 I 체크리스트에서 「해당 없음」으로 고른 항목과 그 이유를 모아 기술문서에 넣을 사유서를 만듭니다. 이유는 체크리스트 메모 칸에 적은 내용을 씁니다.','Collects the Annex I items you marked not applicable, with the reasons from the checklist notes, into a justification for the technical documentation.'),
 f:[['prod',t('제품','Product'),'',1,()=>tpDef().prod],['ra',t('근거 위험평가 문서','Risk assessment reference'),t('예: TARA-001 v1.2','e.g. TARA-001 v1.2'),1],['by',t('작성자, 작성일','Prepared by, date'),'',1]],
 gen:(K,v)=>{const C=S.chk||{},L=ANX1().flatMap(g=>g.items).filter(x=>(C[x[0]]||{}).v==='na');return[(K?'필수 사이버보안 요구사항 해당 없음 사유서':'Justification for non-applicable essential cybersecurity requirements')+' - '+v('prod'),(K?'근거 위험평가: ':'Risk assessment: ')+v('ra'),'',...(L.length?L.flatMap((x,i)=>[`${i+1}. ${x[1]} (${x[4]})`,(K?'   사유: ':'   Justification: ')+((C[x[0]]||{}).n||(K?'[사유를 체크리스트 메모 칸에 적으십시오]':'[enter the reason in the checklist note]')),'']):[K?'해당 없음으로 판단한 요구사항이 없습니다. 부속서 I 체크리스트에서 「해당 없음」을 고르면 여기에 나옵니다.':'No requirement has been marked not applicable. Items marked N/A in the Annex I checklist appear here.','']),K?'부속서 I 제1부 1호와 제2부는 모든 제품에 적용되므로 이 사유서의 대상이 아닙니다.':'Annex I Part I point (1) and Part II apply to all products and are not covered by this justification.','',(K?'작성: ':'Prepared by: ')+v('by')]}},
{id:'tp-sectxt',t:'security.txt',ref:'RFC 9116',
 lead:t('웹사이트의 /.well-known/security.txt 에 두는 표준 파일입니다. 보안 연구자가 취약점 신고 창구를 쉽게 찾게 해 줍니다(부속서 I 제2부 6호의 신고 연락처 제공을 돕는 방법). Expires는 1년 이내로 둡니다.','A standard file served at /.well-known/security.txt so researchers can find your reporting contact (a practical way to support Annex I Part II (6)). Keep Expires within one year.'),
 f:[['contact',t('신고 연락처 (mailto: 또는 https://)','Contact (mailto: or https://)'),'mailto:security@example.com',1,()=>TP('tp-cvd').email?'mailto:'+TP('tp-cvd').email:''],['policy',t('CVD 정책 주소','Policy URL'),'https://example.com/cvd',1,()=>TP('tp-cvd').url||''],['enc',t('암호화 키 주소 (선택)','Encryption key URL (optional)'),'',1,()=>TP('tp-cvd').pgp||''],['lang',t('언어 코드','Preferred languages'),'en, ko',1],['canon',t('이 파일의 주소','Canonical URL'),'https://example.com/.well-known/security.txt',1],['exp',t('만료일','Expires'),'',3]],
 gen:(K,v)=>{const e=v('exp',1)||(()=>{const d=new Date();d.setFullYear(d.getFullYear()+1);return d.toISOString().slice(0,10)})();return['Contact: '+v('contact'),...(v('enc',1)?['Encryption: '+v('enc')]:[]),'Policy: '+v('policy'),'Preferred-Languages: '+v('lang'),'Canonical: '+v('canon'),'Expires: '+e+'T00:00:00.000Z']},raw:1},
{id:'tp-enisa',t:t('ENISA 신고 내용 초안','Notification content draft'),ref:t('제14조 2항, 4항','Art. 14(2), (4)'),
 lead:t('단일 보고 플랫폼에 낼 조기 경보, 통지, 최종 보고에 들어가야 할 내용을 미리 정리합니다. 신고 대상과 시각은 신고 기한 계산기 값을 가져옵니다. 실제 제출은 ENISA 단일 보고 플랫폼 양식으로 합니다.','Prepares the content of the early warning, notification and final report for the single reporting platform. Type and times come from the reporting deadline calculator. Submit through the platform\'s own form.'),
 f:[['prod',t('제품','Product'),'',1,()=>tpDef().prod],['ms',t('제품이 공급된 회원국 (알고 있으면)','Member States where the product is made available (if known)'),'',1],['mal',t('악의적 행위 의심 여부 (사고)','Suspected unlawful or malicious act (incidents)'),'',1],['nature',t('일반 정보 (취약점, 악용 또는 사고의 성격)','General information (nature of the vulnerability, exploit or incident)'),'',2],['taken',t('제조사가 한 조치','Measures taken by the manufacturer'),'',2],['users',t('사용자가 할 수 있는 조치','Measures users can take'),'',2],['sens',t('정보 민감도','Sensitivity of the information'),t('예: TLP:AMBER','e.g. TLP:AMBER'),1],['sevimp',t('최종 보고: 취약점이나 사고의 설명, 심각도, 영향','Final: description, severity and impact'),'',2],['actor',t('최종 보고: 악용한 행위자 정보 / 원인 (사고)','Final: malicious actor / root cause'),'',2],['upd',t('최종 보고: 보안 업데이트, 시정 조치','Final: security update or corrective measures'),'',2]],
 gen:(K,v)=>{const r=S.rep||{},inc=r.type==='inc',rr=r.aware?repRows():null,dl=i=>rr&&rr[i]&&rr[i].d?fmtD(rr[i].d):(K?'[기한]':'[deadline]');return[(K?'CRA 제14조 신고 내용 초안':'CRA Article 14 notification draft')+' - '+v('prod'),(K?'대상: ':'Subject: ')+(r.type?(inc?(K?'제품 보안에 영향을 주는 심각한 사고':'Severe incident affecting product security'):(K?'실제로 악용되는 취약점':'Actively exploited vulnerability')):(K?'[신고 기한 계산기에서 대상 선택]':'[choose in the deadline calculator]')),(K?'알게 된 시각: ':'Became aware: ')+(r.aware?fmtD(new Date(r.aware)):'-'),'',(K?'1. 조기 경보 (24시간, 마감 ':'1. Early warning (24 h, due ')+dl(0)+')',(K?'- 공급된 회원국: ':'- Member States where made available: ')+v('ms'),...(inc?[(K?'- 불법 또는 악의적 행위 의심 여부: ':'- Suspected unlawful or malicious act: ')+v('mal')]:[]),'',(K?'2. ':'2. ')+(inc?(K?'사고 통지':'Incident notification'):(K?'취약점 통지':'Vulnerability notification'))+(K?' (72시간, 마감 ':' (72 h, due ')+dl(1)+')',(K?'- 일반 정보: ':'- General information: ')+v('nature'),(K?'- 제조사가 한 조치: ':'- Measures taken: ')+v('taken'),(K?'- 사용자가 할 수 있는 조치: ':'- Measures users can take: ')+v('users'),(K?'- 정보 민감도: ':'- Sensitivity: ')+v('sens'),'',(K?'3. 최종 보고 (마감 ':'3. Final report (due ')+dl(2)+')',(K?'- 설명, 심각도, 영향: ':'- Description, severity and impact: ')+v('sevimp'),(inc?(K?'- 위협 유형 또는 근본 원인: ':'- Type of threat or root cause: '):(K?'- 악용한 행위자 정보: ':'- Malicious actor information: '))+v('actor'),(inc?(K?'- 적용했거나 진행 중인 완화 조치: ':'- Applied and ongoing mitigation measures: '):(K?'- 보안 업데이트 또는 시정 조치: ':'- Security update or corrective measures: '))+v('upd'),'',K?'이미 제공한 정보는 통지나 최종 보고에서 다시 내지 않아도 됩니다(제14조 2항 b, c, 4항 b, c).':'Information already provided need not be repeated (Art. 14(2)(b), (c), 14(4)(b), (c)).']}},...TPLX(),CDIA()];
const CDLK='cra-pf-cdia-lang';let CDL='';try{const v=localStorage.getItem(CDLK);if(['ko','en'].includes(v))CDL=v}catch(e){}
const cdLang=v=>{CDL=v;try{v?localStorage.setItem(CDLK,v):localStorage.removeItem(CDLK)}catch(e){}},tpLang=id=>id==='tp-cdia'?CDL||LG:S.tpL||'en';
function tplVal(id){const x=TPLS().find(z=>z.id===id),d=TP(id),K=tpLang(id)==='ko';return(k,raw)=>{let val=(d[k]??'').trim();if(!val){const f=x.f.find(z=>z[0]===k);if(f&&f[4])val=String(f[4]()||'').trim()}if(raw)return val;if(!val){const f=x.f.find(z=>z[0]===k);if(f&&f[3]===5&&f[5]){}return '['+(f?f[1]:k)+']'}const f=x.f.find(z=>z[0]===k);if(f&&f[3]===5&&f[5])return val;return val}}
function tplText(id){const K=tpLang(id)==='ko'&&!TPLS().find(z=>z.id===id).raw,keep=LG;LG=K?'ko':'en';try{const x=TPLS().find(z=>z.id===id);return x.gen(K,tplVal(id)).join('\n').replace(/[\u0001\u0002]/g,'')}finally{LG=keep}}
const TPM={'tp-cdia':['sup','#5b4a9c','<path d="M3 12l4-5h4l2 2 2-2h4l2 5-5 6-2-1-2 2-3-1z"/><path d="M9 12l3-3 5 5"/>'],'tp-risk':['int','#9a3412','<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>'],'tp-dd':['int','#1f6f4a','<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9z"/><path d="M4 7.500l8 4.500 8-4.500M12 12v9"/>'],'tp-notice':['pub','#c8323c','<path d="M12 4 2.8 20h18.4z"/><path d="M12 10v5M12 17.6v.1"/>'],'tp-cvd':['pub','#2f55d4','<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'],'tp-manual':['pub','#0d7f78','<path d="M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14"/>'],'tp-advisory':['pub','#c2570c','<path d="M4 10v4h3l8 4V6l-8 4zM18.500 9.500a4 4 0 0 1 0 5"/>'],'tp-sectxt':['pub','#3d4a5c','<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.500 6l-3 12"/>'],'tp-support':['int','#1f3a5f','<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M9 15l2 2 4-4"/>'],'tp-na':['int','#5a3e8c','<path d="M6 3h9l4 4v14H6zM14 3v5h5M9.500 12l5 5M14.500 12l-5 5"/>'],'tp-enisa':['int','#0b5a8a','<path d="M4 12l16-8-5 16-3-7zM12 13l8-9"/>'],'make-doc':['int','#22314d','<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 14l2 2 4-4"/>']};
const TDS=()=>({'tp-cdia':t('제작사와 부품사의 보안 업무를 RASIC으로 나누는 약속 (권장)','Splits the security tasks between OEM and supplier with a RASIC table (recommended)'),'tp-risk':t('위험, 대책, 요구사항 적용 여부를 한 문서로 정리','Risks, measures and which requirements apply'),'tp-dd':t('협력사 부품과 오픈소스를 확인한 기록','How supplied and open-source parts were checked'),'tp-notice':t('악용되는 취약점이나 사고를 사용자에게 알리는 글','Tell users about an exploited vulnerability or incident'),'tp-cvd':t('취약점 신고 방법과 처리, 공개 원칙','How to report vulnerabilities and how you handle them'),'tp-manual':t('사용 설명서에 넣을 보안 정보 한 장','Security information to include in the manual'),'tp-advisory':t('고친 취약점과 조치 방법 공개','Disclose a fixed vulnerability and its remediation'),'tp-sectxt':t('웹사이트에 두는 신고 창구 안내 파일','Contact file for security researchers on your website'),'tp-support':t('지원 기간을 그렇게 정한 이유','Why the support period was set as it is'),'tp-na':t('적용하지 않는 요구사항과 그 이유','Requirements that do not apply, with reasons'),'tp-enisa':t('24시간, 72시간, 최종 보고 내용 정리','Content for the 24 h, 72 h and final reports'),'make-doc':t('CE 마킹 전에 작성하는 공식 선언서','The formal declaration behind the CE marking')});
const tdV=x=>esc(x).replace(/\u0001\[([^\u0002]*)\]\u0002/g,'<mark>$1</mark>').replace(/[\u0001\u0002]/g,'').replace(/\[([^\]\n]{2,90})\]/g,'<mark>$1</mark>');
function tplDoc(id){
 const K=tpLang(id)==='ko',keep=LG;let E,x,co;LG=K?'ko':'en';
 try{x=TPLS().find(z=>z.id===id);const val=(k,r)=>{const v=tv(k,r);if(r)return v;const f=x.f.find(z=>z[0]===k);return f&&f[3]===5?v:'\u0001'+v+'\u0002'},tv=tplVal(id);E=x.gen(K,val).map(String);co=TP(id).co||tpDef().co||''}finally{LG=keep}
 let ti=E.shift(),kick=K?'문서 초안':'Draft document',sub='',m;
 if(m=ti.match(/^\[([^\]]+)\] (.*)$/)){kick=m[1];ti=m[2]}
 else if(m=ti.match(/^(.*?\u0001.*?\u0002): (\u0001[\s\S]*)$/)){kick=m[1];ti=m[2]}
 else if(m=ti.match(/^(.*?) - (\u0001[\s\S]*)$/)){ti=m[1];sub=m[2];kick=''}
 else kick='';
 const isH=e=>/^\d+\. /.test(e),kv=e=>e.match(/^([^:\u0001\n]{1,70}): ?([\s\S]+)$/),lastH=E.reduce((a,e,i)=>isH(e)||/^\([a-z]\) /.test(e)?i:a,-1);
 let meta=[],body='',foot='',sec=false,ft=false,buf=[],bt='';
 const fl=()=>{if(!buf.length)return;const tb=b=>`<table class="td-kv"><tbody>${b.map(([a,c])=>`<tr><th>${tdV(a)}</th><td>${tdV(c)}</td></tr>`).join('')}</tbody></table>`;
  const h=bt==='pt'?`<div class="td-w"><table class="td-pt c${buf[0].length}"><thead><tr>${buf[0].map(c=>`<th>${tdV(c)}</th>`).join('')}</tr></thead><tbody>${buf.slice(1).map(q=>`<tr>${q.map(c=>`<td>${tdV(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:bt==='kv'?tb(buf):`<ul>${buf.map(b=>`<li>${tdV(b)}</li>`).join('')}</ul>`;if(ft)foot+=h;else body+=h;buf=[]};
 const add=(ty,v)=>{if(bt!==ty)fl();bt=ty;buf.push(v)};
 E.forEach((e0,i)=>{const e=e0.trim();
  if(!e){if(i>lastH&&(sec||lastH<0)){fl();if(lastH>=0)ft=true}return}
  if(isH(e)){fl();if(sec)body+='</section>';sec=true;const q=e.match(/^(\d+)\. ([\s\S]*)$/);body+=`<section><h4><i>${q[1]}</i><span>${tdV(q[2])}</span></h4>`;return}
  if(/^\([a-z]\) /.test(e)){fl();body+=`<h5>${tdV(e)}</h5>`;return}
  if(!sec&&lastH>=0||(!sec&&kv(e)&&e[0]!=='\u0001')){const parts=e.split(/\s{3,}(?=[^\u0002]*: )/);if(parts.every(kv)){parts.forEach(z=>{const q=kv(z);meta.push([q[1],q[2]])});return}}
  if(e.startsWith('| ')&&e.endsWith(' |')){add('pt',e.slice(2,-2).split(' | '));return}
  if(e.startsWith('- ')){const b=e.slice(2),q=kv(b);q?add('kv',[q[1],q[2]]):add('li',b);return}
  const q=e[0]==='\u0001'?null:kv(e);if(q&&q[2][0]==='\u0001'){add('kv',[q[1],q[2]]);return}
  fl();const P=`<p${ft?' class="td-n"':''}>${tdV(e)}</p>`;if(ft)foot+=P;else body+=P});
 fl();if(sec)body+='</section>';
 const sv=id==='tp-advisory'?(TP(id).sev||cvLine()):'',sn=(sv.replace(/CVSS[:\s]*v?\d\.\d/i,'').match(/\b(10(?:\.0)?|\d\.\d)\b/)||[])[1],sc=sn?(+sn>=9?'#8f1220':+sn>=7?'#c8323c':+sn>=4?'#b45309':+sn>0?'#2f6f3e':'#555'):'';
 return `<article class="printable tdoc" style="--dc:${TPM[id][1]}"><div class="td-hd"><div class="td-top"><span>${co?esc(co):(K?'회사명':'Company name')}</span><span>${x.ref}</span></div>${kick?`<p class="td-k">${tdV(kick)}</p>`:''}<h3>${tdV(ti)}</h3>${sub?`<p class="td-s">${tdV(sub)}</p>`:''}</div>${meta.length?`<dl class="td-m">${meta.map(([a,c])=>`<div><dt>${tdV(a)}</dt><dd>${sn&&/^(심각도|Severity)$/.test(a)?`<b class="td-sev" style="background:${sc}">${tdV(c.replace(/, CVSS:[34][\s\S]*$/,''))}</b>${(c.match(/, (CVSS:[34][^\s\u0002]*)/)||[]).slice(1).map(z=>`<small>${esc(z).replace(/\//g,'/<wbr>')}</small>`).join('')}`:tdV(c)}</dd></div>`).join('')}</dl>`:''}<div class="td-b">${body}</div>${foot?`<div class="td-ft">${foot}</div>`:''}</article>`}
function tplOut(id){const x=TPLS().find(z=>z.id===id);if(!x.raw)return id==='tp-cdia'?cdMsg()+'<div class="cdt6">'+tplDoc(id)+'</div>':tplDoc(id);
 return `<div class="printable tcode"><div class="tc-h"><i></i><i></i><i></i><span>/.well-known/security.txt</span></div><pre>${esc(tplText(id)).replace(/^([A-Z][\w-]+:)/gm,'<b>$1</b>').replace(/\[([^\]\n]+)\]/g,'<mark>$1</mark>')}</pre></div>`}
function sigBox(){const g=(S.dc||{}).sig;return `<div class="dcf wide"><span>${t('서명 그림 (선택)','Signature image (optional)')}</span><div class="sigb">${g?`<img src="${g}" alt="${t('올린 서명','Uploaded signature')}">`:''}<input type="file" id="sigfile" accept="image/png,image/jpeg,image/webp,image/bmp,image/gif" hidden><button type="button" class="btn" data-act="sigup">${g?t('다른 그림으로 바꾸기','Replace image'):t('서명 그림 올리기','Upload signature')}</button>${g?`<button type="button" class="btn" data-act="sigdel">${t('서명 지우기','Remove')}</button>`:''}</div><small class="sigh">${t('PNG, JPG 파일을 올리면 아래 선언서의 서명란에 들어갑니다. 종이 배경과 여백은 자동으로 지웁니다. 그림은 이 브라우저에만 저장되고, 「파일로 저장」한 제품 파일에는 들어가지 않습니다. 그림 서명을 정식 서명으로 쓸 수 있는지는 사내 기준과 제출처의 요구를 확인하십시오.','Upload a PNG or JPG and it appears on the signature line below. The paper background and margins are removed automatically. The image is stored only in this browser and is left out of files made with Save to file. Check your company rules and the recipient\'s requirements on whether an image is accepted as a signature.')}</small></div>`}
function sigLoad(f){return new Promise((ok,no)=>{const r=new FileReader();r.onerror=no;r.onload=()=>{const im=new Image();im.onerror=no;im.onload=()=>{try{
 const k=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight)),w=Math.max(1,Math.round(im.naturalWidth*k)),h=Math.max(1,Math.round(im.naturalHeight*k)),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);
 const D=x.getImageData(0,0,w,h),d=D.data,hist=new Array(256).fill(0);let n=0;for(let o=0;o<d.length;o+=4)if(d[o+3]>24){hist[Math.min(d[o],d[o+1],d[o+2])]++;n++}
 let bg=255;if(n>w*h*.5){let a=0;while(bg>0&&(a+=hist[bg])<n*.5)bg--;if(bg<110)bg=0}
 if(bg)for(let o=0;o<d.length;o+=4){const v=Math.min(d[o],d[o+1],d[o+2]);d[o+3]=Math.round(d[o+3]*Math.max(0,Math.min(1,(bg-20-v)/50)))}x.putImageData(D,0,0);
 let x0=w,y0=h,x1=-1,y1=-1;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const o=(j*w+i)*4;if(d[o+3]>60){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j}}
 if(x1<0)return no();const m=6;x0=Math.max(0,x0-m);y0=Math.max(0,y0-m);x1=Math.min(w-1,x1+m);y1=Math.min(h-1,y1+m);
 const cw=x1-x0+1,ch=y1-y0+1,q=Math.min(1,700/cw,260/ch),o=document.createElement('canvas');o.width=Math.max(1,Math.round(cw*q));o.height=Math.max(1,Math.round(ch*q));const y=o.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(c,x0,y0,cw,ch,0,0,o.width,o.height);ok(o.toDataURL('image/png'))}catch(e){no(e)}};im.src=r.result};r.readAsDataURL(f)})}
function dcDoc(L){const sig=(S.dc||{}).sig;const K=L==='ko',T=dcText(L).split('\n'),h=T.shift(),sb=T.shift(),R=[];let sg=[],g=false;
 T.forEach(l=>{if(!l.trim()){if(R.length>=8)g=true;return}if(g){sg.push(l);return}const m=l.match(/^(\d)\. ([\s\S]*)$/);if(m&&+m[1]===R.length+1)R.push([m[1],m[2],[]]);else if(R.length)R[R.length-1][2].push(l.trim().replace(/^- /,''))});
 const row=([n,a,ex])=>{const m=a.match(/^([^:]{1,240}):\s*([\s\S]*)$/);return `<tr><th>${n}</th><td>${m?`<small>${esc(m[1])}</small>${m[2]?`<b>${tdV(m[2])}</b>`:''}`:`<b>${tdV(a)}</b>`}${ex.map(e=>`<b>${tdV(e)}</b>`).join('')}</td></tr>`};
 return `<article class="printable tdoc tcert" style="--dc:#22314d"><div class="td-hd"><h3>${esc(h)}</h3><p class="td-s">${esc(sb)}</p></div><table class="td-c"><tbody>${R.map(row).join('')}</tbody></table><div class="td-sg">${sg.map((l,i)=>i===sg.length-1?`${sig?`<img class="td-sig" src="${sig}" alt="${K?'서명':'Signature'}">`:''}<p class="td-line${sig?' has':''}">${esc(l)}</p>`:`<p>${tdV(l)}</p>`).join('')}</div></article>`}

const DCF=()=>[
 ['pname',t('제품 이름과 형식','Product name and type'),t('예: 차량용 블랙박스, 형식 ABC-100','e.g. Dashcam, type ABC-100'),1],
 ['pid',t('고유 식별 정보','Additional identification'),t('예: 하드웨어 버전, 소프트웨어 버전, 일련번호 범위','e.g. hardware version, software version, serial number range'),1],
 ['mname',t('제조사(또는 EU 대리인) 이름','Name of the manufacturer (or authorised representative)'),'',1],
 ['maddr',t('주소','Address'),'',1],
 ['obj',t('선언 대상 설명 (추적 가능하게)','Object of the declaration (allowing traceability)'),t('예: 모델명, 버전, 해당하면 사진을 붙인다는 표시','e.g. model, version and, where appropriate, a photograph'),2],
 ['acts',t('함께 적용되는 다른 EU 법 (있으면, 한 줄에 하나)','Other Union legislation that also applies (one per line, if any)'),t('예: Directive 2014/30/EU (EMC), Regulation (EU) 2023/1230 (기계류)','e.g. Directive 2014/30/EU (EMC), Regulation (EU) 2023/1230 (machinery)'),2],
 ['stds',t('적용한 조화 표준, 공통 규격, 사이버보안 인증 (한 줄에 하나)','Harmonised standards, common specifications or cybersecurity certification applied (one per line)'),t('비워 두면 「없음」으로 나옵니다.','Leave empty to show "None".'),2],
 ['nb',t('인증기관 이름과 번호 (해당하면)','Notified body name and number (where applicable)'),t('예: ○○ 인증기관, NB 1234','e.g. Example Body, NB 1234'),1],
 ['cert',t('인증서 번호 (해당하면)','Certificate number (where applicable)'),'',1],
 ['extra',t('추가 정보 (선택)','Additional information (optional)'),'',2],
 ['place',t('발행 장소','Place of issue'),'',1],['date',t('발행일','Date of issue'),'',3],
 ['sname',t('서명자 이름','Name of signatory'),'',1],['sfunc',t('서명자 직책','Function of signatory'),'',1],
 ['url',t('전체 선언서를 올릴 인터넷 주소 (간소화 선언서용, 선택)','Internet address of the full declaration (for the simplified declaration, optional)'),'https://',1]];
function dcProc(L){const m=S.conf&&S.conf.mod;const P={A:[ '내부 통제 절차(모듈 A, 부속서 VIII 제1부)','Internal control procedure (Module A, Annex VIII Part I)'],BC:['EU 형식 시험(모듈 B)과 내부 생산 통제 기반 EU 형식 적합성(모듈 C) (부속서 VIII 제2부, 제3부)','EU-type examination (Module B) and conformity to EU-type based on internal production control (Module C) (Annex VIII Parts II and III)'],H:['완전 품질 보증 기반 적합성 평가(모듈 H, 부속서 VIII 제4부)','Conformity assessment based on full quality assurance (Module H, Annex VIII Part IV)'],EUCC:['제27조 9항에 따른 유럽 사이버보안 인증 체계','European cybersecurity certification scheme pursuant to Article 27(9)']}[m];return P?(L==='ko'?P[0]:P[1]):null}
function dcText(L){const d=S.dc||{},v=k=>(d[k]||'').trim(),K=L==='ko';const lines=k=>v(k).split('\n').map(x=>x.trim()).filter(Boolean);
 const ph=x=>'['+x+']',m=S.conf&&S.conf.mod,proc=dcProc(L);
 const acts=lines('acts'),stds=lines('stds');
 const o=[];
 o.push(K?'EU 적합성 선언서':'EU DECLARATION OF CONFORMITY');o.push(K?'(Regulation (EU) 2024/2847 제28조, 부속서 V)':'(Article 28 and Annex V of Regulation (EU) 2024/2847)');o.push('');
 o.push((K?'1. 디지털 요소가 있는 제품: ':'1. Product with digital elements: ')+(v('pname')||ph(K?'제품 이름과 형식':'name and type'))+(v('pid')?', '+v('pid'):''));
 o.push((K?'2. 제조사 또는 EU 대리인의 이름과 주소: ':'2. Name and address of the manufacturer or its authorised representative: ')+(v('mname')||ph(K?'제조사 이름':'name'))+', '+(v('maddr')||ph(K?'주소':'address')));
 o.push(K?'3. 이 EU 적합성 선언서는 제조사의 단독 책임하에 발행된다.':'3. This EU declaration of conformity is issued under the sole responsibility of the manufacturer.');
 o.push((K?'4. 선언 대상: ':'4. Object of the declaration: ')+(v('obj')||ph(K?'추적 가능한 제품 식별 정보, 해당하면 사진':'identification allowing traceability, with a photograph where appropriate')));
 o.push(K?'5. 위에 적은 선언 대상은 관련 EU 조화 법령에 적합하다:':'5. The object of the declaration described above is in conformity with the relevant Union harmonisation legislation:');
 o.push(K?'   - Regulation (EU) 2024/2847 (사이버 복원력법). 부속서 I의 해당 필수 사이버보안 요구사항 충족이 입증되었다.':'   - Regulation (EU) 2024/2847 (Cyber Resilience Act). Fulfilment of the applicable essential cybersecurity requirements set out in Annex I has been demonstrated.');
 acts.forEach(a=>o.push('   - '+a));
 o.push(K?'6. 적합성을 선언하는 근거가 된 조화 표준, 공통 규격 또는 사이버보안 인증:':'6. References to the relevant harmonised standards used, or other common specifications or cybersecurity certification in relation to which conformity is declared:');
 if(stds.length)stds.forEach(a=>o.push('   - '+a));else o.push(K?'   - 없음':'   - None');
 if(m==='A'||!m&&!v('nb'))o.push((K?'7. 인증기관: 해당 없음. 수행한 적합성 평가 절차: ':'7. Notified body: not applicable. Conformity assessment procedure performed: ')+(proc||ph(K?'적합성 평가 절차':'procedure')));
 else o.push((K?'7. 인증기관: ':'7. Notified body: ')+(v('nb')||ph(K?'인증기관 이름과 번호':'name and number'))+(K?'. 수행한 적합성 평가 절차: ':'. Conformity assessment procedure performed: ')+(proc||ph(K?'적합성 평가 절차':'procedure'))+(K?'. 발행된 인증서: ':'. Certificate issued: ')+(v('cert')||ph(K?'인증서 번호':'certificate number')));
 o.push(K?'8. 추가 정보:':'8. Additional information:');if(v('extra'))o.push('   '+v('extra'));
 o.push('');o.push((K?'서명 회사: ':'Signed for and on behalf of: ')+(v('mname')||ph(K?'제조사 이름':'manufacturer')));
 o.push((v('place')||ph(K?'발행 장소':'place'))+', '+(v('date')||ph(K?'발행일':'date')));
 o.push((v('sname')||ph(K?'이름':'name'))+', '+(v('sfunc')||ph(K?'직책':'function')));
 o.push(K?'(서명)':'(signature)');
 return o.join('\n')}
function dcSimple(L){const d=S.dc||{},v=k=>(d[k]||'').trim(),K=L==='ko';
 return K?`이에 ${v('mname')||'[제조사 이름]'}은(는) 디지털 요소가 있는 제품 형식 ${v('pname')||'[제품 형식]'}이(가) Regulation (EU) 2024/2847에 적합함을 선언한다. EU 적합성 선언서 전문은 다음 인터넷 주소에서 볼 수 있다: ${v('url')&&v('url')!=='https://'?v('url'):'[인터넷 주소]'}`:`Hereby, ${v('mname')||'[name of manufacturer]'} declares that the product with digital elements type ${v('pname')||'[designation of type of product with digital elements]'} is in compliance with Regulation (EU) 2024/2847. The full text of the EU declaration of conformity is available at the following internet address: ${v('url')&&v('url')!=='https://'?v('url'):'[internet address]'}`}
function dcOut(){const L=(S.dc||{}).lang||'en';return `${dcDoc(L)}<div class="q"><h3>${t('간소화 EU 적합성 선언서','Simplified EU declaration of conformity')}<span class="ref">${t('부속서 VI, 제13조 20항','Annex VI, Art. 13(20)')}</span></h3><p class="help">${t('제품에 전체 선언서 대신 이 문장을 넣을 수 있습니다. 이때 전체 선언서의 정확한 인터넷 주소가 꼭 있어야 합니다.','You may supply this statement with the product instead of the full declaration; it must give the exact internet address of the full declaration.')}</p><pre class="dcs">${esc(dcSimple(L))}</pre></div>`}
const CHECK=()=>[{id:'chk-anx1',t:t('부속서 I 필수 요구사항','Annex I essential requirements')},{id:'chk-anx2',t:t('부속서 II 사용자 정보','Annex II user information')}];
const CHECK_IDS=['chk-anx1','chk-anx2'];
const ANX1=()=>[
 {g:'p1',t:t('제1부 제품 보안 요구사항','Part I Product security requirements'),ref:t('부속서 I 제1부','Annex I Part I'),
  note:t('(1)은 모든 제품에 적용됩니다. (2)의 (a)~(m)은 위험평가 결과에 따라 해당하는 것만 적용하며, 해당 없다고 본 항목은 기술문서에 그 이유를 분명히 적어야 합니다(제13조 3항, 4항).','Point (1) applies to every product. Points (2)(a) to (m) apply where relevant according to the risk assessment; for any requirement you consider not applicable, the technical documentation must give a clear justification (Art. 13(3), (4)).'),
  items:[
  ['1-1',t('위험에 맞는 보안 수준','Security level appropriate to the risks'),t('제품을 위험에 근거해 적절한 보안 수준으로 설계, 개발, 생산합니다.','Design, develop and produce the product to an appropriate level of cybersecurity based on the risks.'),t('위험평가 보고서(TARA 등), 보안 요구사항 명세','Risk assessment report (e.g. TARA), security requirements specification'),t('부속서 I 제1부 1호','Annex I Part I (1)'),0],
  ['1-a',t('알려진 악용 가능 취약점 없이 출시','No known exploitable vulnerabilities at release'),t('출시 시점에 알려져 있고 실제로 악용할 수 있는 취약점이 남아 있지 않아야 합니다.','The product must not be released with known vulnerabilities that can be exploited.'),t('출시 전 취약점 점검 결과(SBOM과 CVE 대조 등), 남은 취약점의 악용 가능성 분석','Pre-release vulnerability scan (e.g. SBOM checked against CVEs), exploitability analysis of remaining findings'),t('부속서 I 제1부 2호 a','Annex I Part I (2)(a)'),1],
  ['1-b',t('안전한 기본 설정과 초기화','Secure by default, with reset'),t('처음 켰을 때부터 안전한 설정이어야 하고, 원래 상태로 되돌리는 초기화 기능이 있어야 합니다. 맞춤형 제품은 기업 고객과 달리 합의할 수 있습니다.','The product ships in a secure configuration and can be reset to its original state. For tailor-made products this can be agreed otherwise with the business user.'),t('기본 설정 목록(공통 기본 비밀번호 없음, 안 쓰는 서비스 꺼짐 등), 초기화 기능 설명','Default configuration list (no shared default passwords, unused services off, etc.), reset function description'),t('부속서 I 제1부 2호 b','Annex I Part I (2)(b)'),1],
  ['1-c',t('보안 업데이트로 취약점 해결','Vulnerabilities fixable by security updates'),t('보안 업데이트로 취약점을 고칠 수 있어야 합니다. 해당하면 자동 업데이트를 기본으로 켜 두고, 쉽게 끄는 방법, 업데이트 알림, 잠시 미루기 기능을 둡니다.','Vulnerabilities can be fixed through security updates. Where applicable, automatic updates are on by default with an easy opt-out, users are notified, and updates can be postponed for a while.'),t('업데이트(OTA 등) 기능 사양, 자동 업데이트 설정과 해제, 알림, 연기 화면','Update (e.g. OTA) function specification, auto-update setting and opt-out, notification and postpone screens'),t('부속서 I 제1부 2호 c','Annex I Part I (2)(c)'),1],
  ['1-d',t('무단 접근 방지','Protection against unauthorised access'),t('인증, 신원과 접근 관리 같은 통제 수단으로 무단 접근을 막고, 무단 접근이 의심되면 알려야 합니다.','Prevent unauthorised access with controls such as authentication and identity or access management, and report possible unauthorised access.'),t('인증 방식, 권한 설계, 접근 실패와 이상 접근 기록 및 알림','Authentication method, permission design, logging and alerts for failed or unusual access'),t('부속서 I 제1부 2호 d','Annex I Part I (2)(d)'),1],
  ['1-e',t('데이터 기밀성 보호','Confidentiality of data'),t('저장하거나 주고받는 데이터를 최신 수준의 암호화 등으로 보호합니다. 개인 데이터만이 아니라 모든 데이터가 대상입니다.','Protect stored, transmitted and processed data, personal or not, for example with state of the art encryption at rest and in transit.'),t('암호화 대상과 알고리즘 목록, 통신 보안(TLS 등), 키 보관 방식','List of encrypted data and algorithms, communication security (e.g. TLS), key storage'),t('부속서 I 제1부 2호 e','Annex I Part I (2)(e)'),1],
  ['1-f',t('데이터, 명령, 프로그램 무결성 보호','Integrity of data, commands, programs and configuration'),t('데이터, 명령, 프로그램, 설정이 허락 없이 바뀌지 않게 막고, 손상되면 알려야 합니다.','Protect data, commands, programs and configuration against unauthorised manipulation, and report corruptions.'),t('보안 부팅, 펌웨어와 업데이트 서명 검증, 메시지 인증, 변조 감지와 알림','Secure boot, signature checks for firmware and updates, message authentication, tamper detection and alerts'),t('부속서 I 제1부 2호 f','Annex I Part I (2)(f)'),1],
  ['1-g',t('데이터 최소화','Data minimisation'),t('제품 목적에 꼭 필요한 데이터만 처리합니다.','Process only the data that is adequate, relevant and necessary for the intended purpose.'),t('수집, 처리 데이터 목록과 각 데이터의 목적','List of collected and processed data with the purpose of each'),t('부속서 I 제1부 2호 g','Annex I Part I (2)(g)'),1],
  ['1-h',t('필수 기능의 가용성 보호','Availability of essential functions'),t('사고가 난 뒤에도 필수 기능과 기본 기능이 계속 돌아가도록 하고, 서비스 거부(DoS) 공격에 견디는 대책을 둡니다.','Keep essential and basic functions available, also after an incident, including resilience against denial-of-service attacks.'),t('DoS 대책(요청 제한 등), 장애 후 복구 방식, 안전 모드','DoS measures (e.g. rate limiting), recovery after failure, safe mode'),t('부속서 I 제1부 2호 h','Annex I Part I (2)(h)'),1],
  ['1-i',t('다른 장치와 네트워크에 주는 영향 최소화','Minimal impact on other devices and networks'),t('제품이나 연결된 장치가 다른 장치나 네트워크의 서비스를 방해하지 않게 합니다.','Minimise the negative impact of the product or connected devices on services provided by other devices or networks.'),t('통신량 제한, 오류 시 네트워크 폭주 방지 설계','Traffic limits, design that prevents flooding the network on errors'),t('부속서 I 제1부 2호 i','Annex I Part I (2)(i)'),1],
  ['1-j',t('공격 표면 제한','Limited attack surface'),t('외부 인터페이스를 포함해 공격받을 수 있는 곳을 줄입니다.','Limit the attack surface, including external interfaces.'),t('외부 인터페이스 목록과 각 보호 방법, 디버그 포트 차단, 안 쓰는 포트와 서비스 제거','List of external interfaces and how each is protected, debug ports closed, unused ports and services removed'),t('부속서 I 제1부 2호 j','Annex I Part I (2)(j)'),1],
  ['1-k',t('악용 완화 기법','Exploitation mitigation'),t('공격을 당해도 피해가 작도록 악용 완화 기법을 씁니다.','Reduce the impact of an incident with appropriate exploitation mitigation mechanisms and techniques.'),t('메모리 보호(ASLR, 스택 보호 등), 권한 분리, 샌드박스','Memory protections (ASLR, stack protection, etc.), privilege separation, sandboxing'),t('부속서 I 제1부 2호 k','Annex I Part I (2)(k)'),1],
  ['1-l',t('보안 기록과 모니터링','Security logging and monitoring'),t('데이터, 서비스, 기능에 대한 접근과 변경 같은 내부 활동을 기록하고 모니터링합니다. 사용자가 끌 수 있어야 합니다.','Record and monitor relevant internal activity, such as access to or changes of data, services or functions, with an opt-out for the user.'),t('보안 이벤트 로그 항목, 모니터링 방식, 사용자 해제 설정','Security event log items, monitoring approach, user opt-out setting'),t('부속서 I 제1부 2호 l','Annex I Part I (2)(l)'),1],
  ['1-m',t('데이터 영구 삭제와 안전한 이전','Secure deletion and transfer of data'),t('사용자가 모든 데이터와 설정을 쉽고 안전하게 영구 삭제할 수 있어야 하고, 다른 제품으로 옮길 수 있다면 안전하게 옮겨지게 합니다.','Users can securely and easily delete all data and settings permanently; where data can be transferred to other products, this is done securely.'),t('공장 초기화와 데이터 삭제 기능, 데이터 이전 시 보호 방식','Factory reset and data wipe function, protection when transferring data'),t('부속서 I 제1부 2호 m','Annex I Part I (2)(m)'),1]]},
 {g:'p2',t:t('제2부 취약점 처리 요구사항','Part II Vulnerability handling requirements'),ref:t('부속서 I 제2부','Annex I Part II'),
  note:t('제2부는 「해당하는 경우」 단서가 없어 모든 제품에 적용되며, 지원 기간 내내 지켜야 합니다(제13조 8항).','Part II has no "where applicable" qualifier, so it applies to every product and must be met throughout the support period (Art. 13(8)).'),
  items:[
  ['2-1',t('구성요소와 취약점 파악, SBOM','Components, vulnerabilities and SBOM'),t('제품의 구성요소와 취약점을 파악해 문서로 남기고, 최소한 최상위 의존성을 담은 SBOM을 널리 쓰는 기계 판독 형식으로 만듭니다.','Identify and document components and vulnerabilities, including an SBOM in a commonly used machine-readable format covering at least the top-level dependencies.'),t('SBOM(SPDX, CycloneDX 등), 구성요소 목록, 취약점 관리 대장','SBOM (SPDX, CycloneDX, etc.), component list, vulnerability register'),t('부속서 I 제2부 1호','Annex I Part II (1)'),0],
  ['2-2',t('취약점 지체 없이 해결','Fix vulnerabilities without delay'),t('위험에 맞게 취약점을 지체 없이 고칩니다. 기술적으로 가능하면 보안 업데이트를 기능 업데이트와 따로 냅니다.','Address and remediate vulnerabilities without delay in relation to the risks; where technically feasible, provide security updates separately from functionality updates.'),t('취약점 처리 절차와 처리 기한, 보안 패치 별도 배포 기록','Vulnerability handling procedure and timelines, records of separate security patches'),t('부속서 I 제2부 2호','Annex I Part II (2)'),0],
  ['2-3',t('정기적인 보안 시험과 검토','Regular security testing and review'),t('제품 보안을 효과적이고 정기적으로 시험하고 검토합니다.','Apply effective and regular tests and reviews of the product\'s security.'),t('침투 시험, 퍼징, 코드 검토 결과와 정기 검토 계획','Penetration test, fuzzing and code review results, periodic review plan'),t('부속서 I 제2부 3호','Annex I Part II (3)'),0],
  ['2-4',t('고친 취약점 정보 공개','Disclose fixed vulnerabilities'),t('보안 업데이트를 낸 뒤 고친 취약점의 설명, 영향받는 제품, 영향과 심각도, 사용자 조치 방법을 공개합니다. 공개 위험이 더 크면 사용자가 패치할 시간을 준 뒤로 미룰 수 있습니다.','After a security update, publish a description of fixed vulnerabilities, the affected products, impact, severity and how users can remediate. Publication may be delayed until users could apply the patch if the risks outweigh the benefits.'),t('보안 권고문 양식과 공개 위치, 공개 지연 판단 기록','Security advisory template and publication location, records of any decision to delay'),t('부속서 I 제2부 4호','Annex I Part II (4)'),0],
  ['2-5',t('조정된 취약점 공개(CVD) 정책','Coordinated vulnerability disclosure policy'),t('CVD 정책을 만들어 실제로 운영합니다.','Put in place and enforce a coordinated vulnerability disclosure policy.'),t('공개된 CVD 정책 문서, 운영 기록','Published CVD policy, records showing it is applied'),t('부속서 I 제2부 5호','Annex I Part II (5)'),0],
  ['2-6',t('취약점 신고 창구와 정보 공유','Reporting contact and information sharing'),t('제품과 그 안의 제3자 구성요소의 취약점 정보를 쉽게 공유하도록 하고, 취약점 신고 연락처를 제공합니다.','Facilitate sharing of information on potential vulnerabilities in the product and its third-party components, including a contact address for reporting.'),t('신고 이메일이나 신고 양식, security.txt, 제3자 구성요소 관리자에게 알리는 절차(제13조 6항)','Reporting e-mail or form, security.txt, procedure to inform maintainers of third-party components (Art. 13(6))'),t('부속서 I 제2부 6호','Annex I Part II (6)'),0],
  ['2-7',t('안전한 업데이트 배포 체계','Secure update distribution'),t('업데이트를 안전하게 배포하는 체계를 갖추고, 보안 업데이트는 해당하면 자동으로 적용되게 합니다.','Provide mechanisms to distribute updates securely so that vulnerabilities are fixed in a timely manner and, where applicable for security updates, automatically.'),t('업데이트 서명과 검증, 배포 서버 보안, 자동 배포 설정','Update signing and verification, distribution server security, automatic distribution settings'),t('부속서 I 제2부 7호','Annex I Part II (7)'),0],
  ['2-8',t('보안 업데이트 무료 배포와 권고문','Free security updates with advisories'),t('보안 업데이트가 있으면 지체 없이, 원칙적으로 무료로 배포하고 사용자가 할 일을 알려 주는 권고문을 함께 냅니다. 맞춤형 제품은 기업 고객과 달리 합의할 수 있습니다.','Disseminate available security updates without delay and free of charge, with advisory messages telling users what to do. For tailor-made products this can be agreed otherwise with the business user.'),t('보안 업데이트 배포 정책(무료), 사용자 권고문 예시','Security update policy (free of charge), sample user advisory'),t('부속서 I 제2부 8호','Annex I Part II (8)'),0]]}];
const ANX2=()=>[
 {g:'b',t:t('사용자에게 줄 정보와 안내','Information and instructions to the user'),ref:t('부속서 II','Annex II'),
  note:t('제품에 종이나 전자 형태로 함께 제공합니다. 사용자와 시장 감시 당국이 쉽게 이해할 수 있는 언어로, 명확하고 읽기 쉽게 써야 합니다(제13조 18항). 아래 1~9는 최소 항목입니다.','Provide it with the product, on paper or electronically, in a language easily understood by users and market surveillance authorities, clear and legible (Art. 13(18)). Points 1 to 9 below are the minimum.'),
  items:[
  ['b-1',t('제조사 이름과 연락처','Manufacturer name and contact details'),t('제조사 이름(등록 상호나 상표), 우편 주소, 이메일 등 디지털 연락처, 있다면 웹사이트를 적습니다.','Name, registered trade name or trademark, postal address, e-mail or other digital contact and, where available, the website.'),t('사용 설명서 첫 장이나 뒤표지, 제품 라벨','First or back page of the user manual, product label'),t('부속서 II 1호','Annex II point 1'),0],
  ['b-2',t('취약점 신고 단일 연락 창구와 CVD 정책 위치','Single point of contact for vulnerabilities and CVD policy'),t('취약점을 신고하고 정보를 받을 수 있는 단일 연락 창구와, 조정된 취약점 공개(CVD) 정책을 볼 수 있는 곳을 알려 줍니다.','The single point of contact where vulnerabilities can be reported and information received, and where the CVD policy can be found.'),t('보안 신고 페이지 주소, 신고 이메일, CVD 정책 주소','Security reporting page URL, reporting e-mail, CVD policy URL'),t('부속서 II 2호','Annex II point 2'),0],
  ['b-3',t('제품 이름, 형식과 식별 정보','Product name, type and identification'),t('제품 이름과 형식, 그리고 제품을 하나로 특정할 수 있는 정보(모델명, 버전 등)를 적습니다.','Name and type and any additional information that uniquely identifies the product (model, version, etc.).'),t('모델명, 형식 번호, 하드웨어와 소프트웨어 버전','Model name, type number, hardware and software version'),t('부속서 II 3호','Annex II point 3'),0],
  ['b-4',t('의도된 목적, 필수 기능, 보안 속성','Intended purpose, essential functions and security properties'),t('제품을 무엇에 쓰도록 만들었는지(제조사가 전제한 보안 환경 포함), 필수 기능, 보안 속성을 설명합니다.','The intended purpose, including the security environment the manufacturer provides for, the essential functions and the security properties.'),t('제품 소개, 사용 환경 전제(예: 사설망 연결), 보안 기능 요약','Product description, assumed environment (e.g. private network), summary of security features'),t('부속서 II 4호','Annex II point 4'),0],
  ['b-5',t('중대한 보안 위험으로 이어질 수 있는 상황','Circumstances that may lead to significant risks'),t('정상 사용이나 예상할 수 있는 잘못된 사용에서 중대한 사이버보안 위험으로 이어질 수 있는 알려진 상황을 알려 줍니다.','Known or foreseeable circumstances, in intended use or reasonably foreseeable misuse, that may lead to significant cybersecurity risks.'),t('주의 사항(예: 약한 비밀번호 사용, 공용망 직접 연결)','Warnings (e.g. using weak passwords, direct connection to public networks)'),t('부속서 II 5호','Annex II point 5'),0],
  ['b-6',t('EU 적합성 선언서 인터넷 주소','Internet address of the EU declaration of conformity'),t('해당하면 EU 적합성 선언서를 볼 수 있는 인터넷 주소를 적습니다. 간소화 선언서를 줄 때는 전체 선언서 주소가 꼭 들어가야 합니다(제13조 20항).','Where applicable, the internet address of the EU declaration of conformity. A simplified declaration must give the exact address of the full one (Art. 13(20)).'),t('DoC 게시 주소','URL where the DoC is published'),t('부속서 II 6호','Annex II point 6'),1],
  ['b-7',t('보안 지원 유형과 지원 기간 종료일','Type of security support and end of support'),t('어떤 기술적 보안 지원을 하는지, 그리고 취약점 처리와 보안 업데이트를 언제까지 받을 수 있는지 종료일을 알려 줍니다.','The type of technical security support offered and the end date of the support period for vulnerability handling and security updates.'),t('지원 기간 종료 연월(계산기 결과), 업데이트 제공 방식','Support end month and year (from the calculator), how updates are provided'),t('부속서 II 7호','Annex II point 7'),0],
  ['b-8a',t('처음 사용할 때와 사용하는 동안의 보안 조치','Secure commissioning and use'),t('제품을 안전하게 쓰기 위해 처음 설치할 때와 사용하는 내내 해야 할 일을 자세히 안내합니다.','Detailed instructions on the measures needed at initial commissioning and throughout the lifetime for secure use.'),t('초기 설정 절차, 비밀번호 설정, 권장 보안 설정','Initial set-up steps, password set-up, recommended security settings'),t('부속서 II 8호 a','Annex II point 8(a)'),0],
  ['b-8b',t('제품 변경이 데이터 보안에 주는 영향','How changes affect data security'),t('제품을 바꾸면(설정 변경, 부품 교체, 개조 등) 데이터 보안에 어떤 영향이 있는지 안내합니다.','How changes to the product (settings, parts, modifications, etc.) can affect the security of data.'),t('개조와 설정 변경 시 주의 사항','Warnings on modifications and configuration changes'),t('부속서 II 8호 b','Annex II point 8(b)'),0],
  ['b-8c',t('보안 업데이트 설치 방법','How to install security updates'),t('보안 관련 업데이트를 어떻게 설치하는지 안내합니다.','How security-relevant updates can be installed.'),t('업데이트 설치 절차, 서비스센터 안내','Update installation steps, service centre information'),t('부속서 II 8호 c','Annex II point 8(c)'),0],
  ['b-8d',t('안전한 폐기와 사용자 데이터 삭제','Secure decommissioning and data removal'),t('제품을 폐기할 때 안전하게 정리하는 방법과 사용자 데이터를 안전하게 지우는 방법을 안내합니다.','How to decommission the product securely, including how to remove user data securely.'),t('공장 초기화 절차, 폐기 전 확인 사항','Factory reset steps, checks before disposal'),t('부속서 II 8호 d','Annex II point 8(d)'),0],
  ['b-8e',t('자동 업데이트 끄는 방법','How to turn off automatic updates'),t('보안 업데이트 자동 설치 기본 설정을 끄는 방법을 안내합니다. 자동 업데이트가 해당하지 않는 제품이면 해당 없음입니다.','How to turn off the default automatic installation of security updates. Not applicable if automatic updates do not apply to the product.'),t('설정 메뉴 경로와 화면','Settings menu path and screenshots'),t('부속서 II 8호 e','Annex II point 8(e)'),1],
  ['b-8f',t('통합하는 회사를 위한 정보','Information for integrators'),t('다른 제품에 들어가는 부품이면, 통합하는 회사가 부속서 I 요구사항과 부속서 VII 문서 요구사항을 지키는 데 필요한 정보를 줍니다.','If the product is meant to be integrated into other products, the information the integrator needs to meet Annex I and the Annex VII documentation requirements.'),t('통합 가이드, 보안 설정 요구사항, SBOM이나 취약점 정보 제공 방식','Integration guide, security configuration requirements, how SBOM and vulnerability information is provided'),t('부속서 II 8호 f','Annex II point 8(f)'),1],
  ['b-9',t('SBOM 제공 위치 (제공하기로 한 경우)','Where to find the SBOM (if you provide it)'),t('SBOM을 사용자에게 주기로 했다면 어디서 볼 수 있는지 알려 줍니다. 주지 않기로 했으면 해당 없음입니다.','If you decide to make the SBOM available to users, say where it can be accessed. Not applicable if you do not.'),t('SBOM 내려받기 주소','SBOM download URL'),t('부속서 II 9호','Annex II point 9'),1]]}];
const CLISTS={'chk-anx1':()=>ANX1(),'chk-anx2':()=>ANX2()};
const allChk=()=>[...ANX1(),...ANX2()].flatMap(g=>g.items);
function chkStat(L){const C=S.chk||{};let n=0,d=0,w=0,na=0;(L||CLISTS[cur]||ANX1)().forEach(g=>g.items.forEach(x=>{const v=(C[x[0]]||{}).v;n++;if(v==='done')d++;else if(v==='wip')w++;else if(v==='na'&&x[5])na++}));return{n,d,w,na,app:n-na}}
function chkItem(x){const C=S.chk||{},c=C[x[0]]||{},v=c.v||'';
 const B=(k,l)=>`<button type="button" class="cbtn c-${k}${v===k?' on':''}" data-chk="${x[0]}" data-v="${k}" aria-pressed="${v===k}">${l}</button>`;
 return `<div class="ci${v?' s-'+v:''}" id="ci-${x[0]}"><div class="cih"><b>${x[1]}</b><span class="ref">${x[4]}</span></div><p>${x[2]}</p><p class="cev"><span>${t('증적 예','Evidence')}</span>${x[3]}</p>
 <div class="cact">${B('done',t('완료','Done'))}${B('wip',t('진행 중','In progress'))}${x[5]?B('na',t('해당 없음','Not applicable')):''}
 <input type="text" class="cnote" data-chknote="${x[0]}" value="${esc(c.n||'')}" maxlength="300" placeholder="${v==='na'?t('해당 없는 이유 (기술문서에 적을 근거)','Why it does not apply (justification for the technical documentation)'):t('증적 위치나 메모 (예: 문서 번호)','Where the evidence is, or a note (e.g. document number)')}" aria-label="${t('메모','Note')}"></div>
 ${v==='na'&&!c.n?`<p class="cwarn">${t('해당 없음으로 둔 항목은 위험평가에 근거한 이유를 기술문서에 남겨야 합니다(제13조 4항).','For a requirement marked not applicable, record the justification from the risk assessment in the technical documentation (Art. 13(4)).')}</p>`:''}</div>`}
function chkTop(){const s=chkStat(),pc=s.app?Math.round(s.d/s.app*100):0;return `<div class="cprog"><div class="cbar"><i style="width:${pc}%"></i></div><p><b>${t(`${s.app}개 중 ${s.d}개 완료`,`${s.d} of ${s.app} done`)}</b> (${pc}%)${s.w?t(`, 진행 중 ${s.w}개`,`, ${s.w} in progress`):''}${s.na?t(`, 해당 없음 ${s.na}개`,`, ${s.na} not applicable`):''}</p></div>`}

let lastJudge='scope';
const sec=()=>cur==='law'||cur==='roles'||GUIDE_IDS.includes(cur)?'law':cur==='home'?'home':cur==='products'?'products':SBOM_IDS.includes(cur)?'sbom':CALC_IDS.includes(cur)?'calc':CHECK_IDS.includes(cur)?'check':MAKE_IDS.includes(cur)?'make':'judge';
function menuHTML(){const sc=sec();return [['products',t('내 제품','My products')+' ('+realIds().length+')','#products'],['judge',t('판정','Assessment'),'#'+lastJudge],['check',t('체크리스트','Checklists'),'#chk-anx1'],['calc',t('계산기','Calculators'),'#calc-report'],['make',t('문서 만들기','Documents'),'#make-tpl'],['sbom','SBOM','#sbom'],['law',t('CRA 알아보기','About the CRA'),'#guide']].map(m=>m[2]?`<a href="${m[2]}" class="${m[0]===sc?'on':''}"${m[0]===sc?' aria-current="page"':''}>${m[1]}</a>`:`<span class="soon" aria-disabled="true">${m[1]}<em>${t('준비 중','Coming soon')}</em></span>`).join('')}
const SCOPE_Q=()=>[
 {k:'prod',t:t('무엇을 EU에 내놓습니까?','What do you place on the EU market?'),ref:t('제3조 1호','Art. 3(1)'),
  help:t('CRA는 "디지털 요소가 있는 제품", 즉 하드웨어나 소프트웨어 제품을 대상으로 합니다. 따로 파는 부품(SW 라이브러리, 통신 모듈 등)도 제품입니다.','The CRA covers "products with digital elements": hardware or software products. Components placed on the market separately (software libraries, communication modules, etc.) are products too.'),
  o:[['hw',t('하드웨어 제품 (안에 SW, 펌웨어 포함)','Hardware product (with embedded software or firmware)'),t('예: 농기계, 가전, 라우터, 산업용 컨트롤러','e.g. agricultural machinery, home appliances, routers, industrial controllers')],
     ['sw',t('소프트웨어 제품','Software product'),t('예: 설치형 프로그램, 모바일 앱, 펌웨어 단독 판매','e.g. installable programs, mobile apps, firmware sold on its own')],
     ['comp',t('따로 판매하는 HW 또는 SW 부품','Hardware or software component sold separately'),t('예: 통신 모듈, MCU, 상용 SW 라이브러리','e.g. communication modules, MCUs, commercial software libraries')],
     ['saas',t('순수 온라인 서비스만 제공 (SaaS, 웹사이트)','Pure online service only (SaaS, website)'),t('설치형 제품 없이 서버에서만 돌아가는 서비스','A service that runs only on servers, with no installable product')]]},
 {k:'conn',t:t('장치나 네트워크와 데이터 연결이 있습니까?','Does it have a data connection to a device or network?'),ref:t('제2조 1항, 제3조 8~10호','Art. 2(1), Art. 3(8)-(10)'),
  help:t('직접이든 간접이든, 논리(소프트웨어 인터페이스)든 물리(전선, 무선, 광, USB)든 데이터를 주고받을 수 있으면 "예"입니다. 다른 시스템을 거쳐 연결되는 간접 연결도 포함됩니다. 의도된 목적뿐 아니라 합리적으로 예견 가능한 사용까지 봅니다. 그래서 텔레매틱스 같은 외부 통신을 빼더라도 제어기 간 CAN, 진단 단자, SW 재프로그래밍 경로, 양산품에 남은 디버그 포트가 있으면 "예"입니다. 단순 전기 신호(ON/OFF)만 오가고 정보로 부호화된 데이터가 없으면 해당되지 않습니다.',
   'Answer "Yes" if it can exchange data, directly or indirectly, through a logical (software interface) or physical (wire, radio, optical, USB) connection. Indirect connections through another system count. Both the intended purpose and reasonably foreseeable use are considered, so even without external communication such as telematics, CAN between ECUs, a diagnostic port, a software reprogramming path or a debug port left on production units means "Yes". Plain electrical signals (on/off) that carry no digitally encoded information do not count.'),
  o:[['y',t('예, 연결이 있습니다','Yes, it has a connection'),t('예: CAN, 이더넷, Wi-Fi, 블루투스, 셀룰러, USB, 진단 포트','e.g. CAN, Ethernet, Wi-Fi, Bluetooth, cellular, USB, diagnostic port')],
     ['n',t('아니오, 어떤 데이터 연결도 없습니다','No data connection of any kind'),t('완전히 독립적으로 동작하고 데이터 포트도 없음','Works fully standalone, with no data port')]]},
 {k:'mkt',t:t('EU 시장에 상업 활동으로 공급합니까?','Is it supplied on the EU market in the course of a commercial activity?'),ref:t('제3조 21~22호, 전문 15~20','Art. 3(21)-(22), Recitals 15-20'),
  help:t('돈을 받고 팔거나, 무료라도 다른 서비스로 수익을 내거나, 보안 목적 외로 개인 데이터 처리를 조건으로 걸거나, 비용을 넘는 기부를 받으면 "상업 활동"입니다.','Selling it, monetising it through other services even if it is free, requiring personal data processing for purposes other than security, or accepting donations that exceed your costs all count as "commercial activity".'),
  o:[['y',t('예, EU에서 판매하거나 수익화합니다','Yes, we sell or monetise it in the EU'),''],
     ['n',t('아니오, EU에는 출시하지 않습니다','No, we do not place it on the EU market'),''],
     ['oss',t('무료 오픈소스로 공개하고 수익화하지 않습니다','Free and open-source, not monetised'),t('수익 목적 없는 기부만 받는 경우 포함. 개발, 제공 비용을 넘는 기부를 받으면 상업 활동 (전문 15)','Includes accepting donations without a profit motive. Donations exceeding development and provision costs make it commercial (Recital 15)')],
     ['test',t('시험용 미완성 SW를 기간 한정으로 제공합니다','Unfinished software offered for testing for a limited time'),t('"CRA 미준수, 시험 목적" 표시 필요 (제4조 3항)','Needs a visible sign: does not comply with the CRA, testing only (Art. 4(3))')],
     ['fair',t('전시회나 시연에서 보여 주기만 합니다','Shown only at trade fairs or demonstrations'),t('"CRA 미준수, 판매 불가" 표시 필요 (제4조 2항)','Needs a visible sign: does not comply with the CRA, not for sale (Art. 4(2))')]]},
 {k:'excl',t:t('아래 법이 따로 적용되는 제품입니까?','Is it covered by one of these other EU laws?'),ref:t('제2조 2~7항, 위임규정 2025/1535','Art. 2(2)-(7), Delegated Reg. 2025/1535'),
  help:t('다른 EU 법이 사이버보안을 이미 다루는 제품은 CRA에서 빠집니다. 참고로 농업용 트랙터는 자동차 일반안전규정(2019/2144)이 아니라 농림차량 규정(167/2013) 대상이라 이 예외에 해당하지 않습니다.','Products whose cybersecurity is already covered by another EU law are excluded from the CRA. Note that agricultural tractors fall under the agricultural and forestry vehicle regulation (167/2013), not the General Safety Regulation (2019/2144), so this exclusion does not apply to them.'),
  o:[['none',t('해당 없음','None of these'),''],
     ['mdr',t('의료기기 (Regulation (EU) 2017/745)','Medical devices (Regulation (EU) 2017/745)'),''],
     ['ivdr',t('체외진단 의료기기 (Regulation (EU) 2017/746)','In vitro diagnostic medical devices (Regulation (EU) 2017/746)'),''],
     ['veh',t('자동차, 트레일러와 그 시스템, 부품 (Regulation (EU) 2019/2144)','Motor vehicles, trailers and their systems and components (Regulation (EU) 2019/2144)'),t('승용차, 승합, 화물차, 트레일러(M, N, O 차급)와 그 차량 전용으로 설계된 부품만. 범용 부품은 해당 없음','Only M, N and O category vehicles and components designed specifically for them. General-purpose components are not excluded')],
     ['lcat',t('이륜, 삼륜차 등 L 카테고리 차량과 전용 부품 (Regulation (EU) No 168/2013)','L-category vehicles (two- and three-wheelers, quadricycles) and their dedicated components (Regulation (EU) No 168/2013)'),t('위임규정 (EU) 2025/1535로 제외 (제2조 5항). 단, 페달로 주행하도록 설계된 L1e 차량은 제외 대상 아님','Excluded by Delegated Regulation (EU) 2025/1535 (Art. 2(5)). L1e vehicles designed to pedal are not excluded')],
     ['avi',t('항공 인증 제품 (Regulation (EU) 2018/1139)','Products certified under aviation Regulation (EU) 2018/1139'),''],
     ['mar',t('선박 장비 (Directive 2014/90/EU)','Marine equipment (Directive 2014/90/EU)'),''],
     ['spare',t('같은 사양의 교체용 예비 부품','Identical spare parts'),t('기존 부품을 교체하려고 같은 사양으로 만든 것만 (제2조 6항). 위원회 가이던스는 수리 목적이고 보안 특성(암호, 접근 제어 등)이 같아야 한다고 봄','Only parts made to the same specifications to replace an existing component (Art. 2(6)). The Commission guidance adds that they must be supplied for repair and keep the same security characteristics (cryptography, access control, etc.)')],
     ['def',t('국방, 국가안보 전용 또는 기밀정보 처리용','Exclusively for national security or defence, or designed to process classified information'),t('제2조 7항','Art. 2(7)')]]},
 {k:'time',t:t('2027년 12월 11일 이후에도 EU에 출시하는 제품이 있습니까?','Will any units be placed on the EU market on or after 11 December 2027?'),ref:t('제69조, 제3조 21호','Art. 69, Art. 3(21)'),
  help:t('CRA에서 "출시"는 모델 단위가 아니라 제품 한 대(한 개) 단위입니다. 2027년 12월 11일 전에 이미 EU 시장에 내놓은 개별 제품은, 그 뒤 "실질적 변경"을 하지 않으면 CRA 요구사항을 적용받지 않습니다. 하지만 같은 모델이라도 그 날 이후에 출시하는 제품은 모두 적용됩니다(위원회 가이던스 11항). 이때 꼭 다시 설계해야 하는 것은 아니지만, 위험평가로 적용할 요구사항을 정하고 지켜야 합니다(가이던스 33항). 취약점, 사고 신고 의무(제14조)는 이미 출시된 제품에도 적용됩니다.',
   'Under the CRA, "placing on the market" refers to each individual unit, not to a model. Units already placed on the EU market before 11 December 2027 are not subject to the CRA requirements unless they undergo a "substantial modification" afterwards. But every unit placed on the market from that date on is covered, even of an older model (Commission guidance point 11). Such units need not necessarily be redesigned, but a risk assessment must determine and implement the applicable requirements (guidance point 33). The reporting obligations for vulnerabilities and incidents (Art. 14) also apply to units already on the market.'),
  o:[['new',t('예, 그 날 이후에도 출시하는 제품이 있습니다','Yes, units will be placed on the market from that date on'),t('같은 모델을 계속 생산, 판매하는 경우 포함 (예: 2026년 출시 모델을 2028년에도 출고)','Includes continuing to produce and sell the same model (e.g. a 2026 model still shipped in 2028)')],
     ['old',t('아니오, 그 날 전에 출시를 마친 제품만 해당합니다','No, all units were placed on the market before that date'),t('그 뒤 새로 출시하는 제품도, 실질적 변경도 없음','No new units placed afterwards and no substantial modification')]]}
];
const RDPS_Q=()=>[
 ['a',t('제품과 떨어진 곳(서버, 클라우드, 다른 기기)에서 데이터를 처리합니까?','Is data processed at a distance from the product (server, cloud, another device)?')],
 ['b',t('그 소프트웨어를 제조사가 직접 설계, 개발했거나 제조사 책임 아래(위탁 포함) 만들었습니까?','Was that software designed and developed by the manufacturer, or under its responsibility (including outsourcing)?')],
 ['c',t('그게 없으면 제품 기능 중 하나라도 못 하게 됩니까?','Would its absence prevent the product from performing any one of its functions?')]];
const CATS=[
 {g:'I',id:'I1',ko:'신원 관리 시스템, 특권 접근 관리 SW와 HW (인증, 출입 통제 리더기, 생체 인식 리더기 포함)',en:'Identity management systems and privileged access management software and hardware, including authentication and access control readers, including biometric readers',d:'인증이나 권한 부여 기능을 주로 제공하고 계정, 자격 증명의 등록부터 폐기까지 관리하는 제품. 예: SSO, OTP, 다중 인증(MFA) SW, 하드웨어 인증 장치, 출입 카드 리더기.',de:'Products whose main function is authentication or authorisation and that manage accounts and credentials from enrolment to revocation. e.g. SSO, OTP, multi-factor authentication software, hardware authenticators, access card readers.'},
 {g:'I',id:'I2',ko:'독립형, 내장형 브라우저',en:'Standalone and embedded browsers',d:'웹 콘텐츠에 접속해 보여 주고 상호작용하게 하는 SW. 다른 앱에 넣으라고 파는 내장 브라우저, AI 에이전트 브라우저 포함.',de:'Software for accessing, displaying and interacting with web content, including embedded browsers sold for integration into other apps and AI agent browsers.'},
 {g:'I',id:'I3',ko:'비밀번호 관리자',en:'Password managers',d:'비밀번호를 기기나 원격 서버에 저장하고 생성, 공유, 자동 입력하는 제품. 브라우저 확장, 기업용, 하드웨어형 포함.',de:'Products that store passwords on the device or a remote server and generate, share or autofill them, including browser extensions, enterprise and hardware password managers.'},
 {g:'I',id:'I4',ko:'악성 SW 탐지, 제거, 격리 SW',en:'Software that searches for, removes, or quarantines malicious software',d:'흔히 백신, 안티멀웨어라고 부르는 SW. 실시간 탐지, 루트킷 탐지, 복구 디스크 포함.',de:'Commonly called antivirus or anti-malware software, including real-time detection, rootkit detection and rescue disks.'},
 {g:'I',id:'I5',ko:'VPN 기능 제품',en:'Products with digital elements with the function of virtual private network (VPN)',d:'암호화된 논리 터널을 만드는 제품. VPN 클라이언트, 서버, 게이트웨이.',de:'Products that create encrypted logical tunnels: VPN clients, servers and gateways.'},
 {g:'I',id:'I6',ko:'네트워크 관리 시스템',en:'Network management systems',d:'서버, 라우터, 스위치, 단말 등 연결된 네트워크 요소를 감시하고 설정을 제어하는 제품. SDN 컨트롤러 포함.',de:'Products that monitor connected network elements such as servers, routers, switches and endpoints and control their configuration, including SDN controllers.'},
 {g:'I',id:'I7',ko:'SIEM (보안 정보 및 이벤트 관리)',en:'Security information and event management (SIEM) systems',d:'여러 곳의 데이터를 모아 분석, 상관 분석해서 위협 탐지나 포렌식에 쓸 정보로 보여주는 제품.',de:'Products that collect, analyse and correlate data from many sources and present it as actionable information for threat detection or forensics.'},
 {g:'I',id:'I8',ko:'부트 매니저',en:'Boot managers',d:'전원을 켠 뒤 하드웨어를 초기화하고 OS로 제어를 넘기는 SW. UEFI 펌웨어, 단일, 다단계 부트로더.',de:'Software that initialises hardware after power-on and hands control to the operating system: UEFI firmware, single- and multi-stage bootloaders.'},
 {g:'I',id:'I9',ko:'PKI, 디지털 인증서 발급 SW',en:'Public key infrastructure and digital certificate issuance software',d:'인증서 생성, 발급, 갱신, 폐기와 관련 암호 키를 관리하는 제품. 키 관리 시스템, OCSP 응답기 포함.',de:'Products that generate, issue, renew and revoke certificates and manage the related keys, including key management systems and OCSP responders.'},
 {g:'I',id:'I10',ko:'물리, 가상 네트워크 인터페이스',en:'Physical and virtual network interfaces',d:'기기를 네트워크에 직접 연결하는 인터페이스 카드, 컨트롤러, 어댑터. Wi-Fi, 이더넷, USB, 블루투스, Zigbee, 필드버스, 가상 NIC 포함.',de:'Interface cards, controllers and adapters that connect a device directly to a network: Wi-Fi, Ethernet, USB, Bluetooth, Zigbee, fieldbus and virtual NICs.'},
 {g:'I',id:'I11',ko:'운영체제',en:'Operating systems',d:'하드웨어를 추상화하고 SW 실행을 제어하는 SW. 실시간 OS(RTOS), 범용, 특수 목적 OS 포함.',de:'Software that abstracts the hardware and controls the execution of software, including real-time (RTOS), general-purpose and special-purpose operating systems.'},
 {g:'I',id:'I12',ko:'라우터, 인터넷 연결용 모뎀, 스위치',en:'Routers, modems intended for the connection to the internet, and switches',d:'네트워크 사이 경로를 정하는 라우터, IP 통신용 모뎀(광, DSL, 케이블, 위성, 셀룰러), 관리 기능이 있는 스위치와 무선 AP.',de:'Routers that route traffic between networks, modems for IP communication (fibre, DSL, cable, satellite, cellular), managed switches and wireless access points.'},
 {g:'I',id:'I13',ko:'보안 기능이 있는 마이크로프로세서',en:'Microprocessors with security-related functionalities',d:'암호화, 인증, 키 저장, 난수 생성, TEE 같은 보안 기능으로 칩 바깥의 다른 제품, 네트워크를 보호하는 프로세서.',de:'Processors whose security functions, such as encryption, authentication, key storage, random number generation or a TEE, protect other products or networks outside the chip.'},
 {g:'I',id:'I14',ko:'보안 기능이 있는 마이크로컨트롤러',en:'Microcontrollers with security-related functionalities',d:'메모리를 내장한 MCU로, 암호화, 키 저장, 보안 부팅 지원 같은 보안 기능을 바깥 대상 보호용으로 제공하는 것.',de:'MCUs with embedded memory that provide security functions such as encryption, key storage or secure boot support to protect external targets.'},
 {g:'I',id:'I15',ko:'보안 기능이 있는 ASIC, FPGA',en:'Application specific integrated circuits (ASIC) and field-programmable gate arrays (FPGA) with security-related functionalities',d:'특정 용도 맞춤 칩(ASIC)이나 재프로그래밍 가능한 칩(FPGA) 중 위와 같은 보안 기능을 제공하는 것.',de:'Custom chips (ASIC) or reprogrammable chips (FPGA) that provide security functions like those above.'},
 {g:'I',id:'I16',ko:'스마트홈 범용 가상 비서',en:'Smart home general purpose virtual assistants',d:'말이나 글로 요청을 받아 다른 서비스 접근이나 집 안 기기 제어를 해 주는 제품. AI 스피커 등.',de:'Products that take spoken or written requests to access other services or control devices in the home, such as smart speakers.'},
 {g:'I',id:'I17',ko:'보안 기능이 있는 스마트홈 제품',en:'Smart home products with security functionalities, including smart door locks, security cameras, baby monitoring systems and alarm systems',d:'원격으로 제어되는 가정용 물리 보안 제품. 스마트 도어락, 보안 카메라, 베이비 모니터, 경보 시스템.',de:'Remotely controlled home physical security products: smart door locks, security cameras, baby monitors and alarm systems.'},
 {g:'I',id:'I18',ko:'인터넷 연결 장난감 (대화, 촬영, 위치 추적 기능)',en:'Internet connected toys covered by Directive 2009/48/EC that have social interactive features (e.g. speaking or filming) or that have location tracking features',d:'완구 지침 대상 장난감 중 인터넷으로 통신하며 마이크, 카메라 등 상호작용 기능이나 위치 추적 기능이 있는 것.',de:'Toys covered by the Toy Safety Directive that communicate over the internet and have interactive features (microphone, camera, etc.) or location tracking.'},
 {g:'I',id:'I19',ko:'건강 모니터링 웨어러블, 아동용 웨어러블',en:'Personal wearable products to be worn or placed on a human body that have a health monitoring (such as tracking) purpose and to which Regulation (EU) 2017/745 or (EU) 2017/746 do not apply, or personal wearable products that are intended for the use by and for children',d:'의료기기가 아닌 건강 측정용 웨어러블(스마트워치, 피트니스 밴드 등)과 14세 미만 아동용 웨어러블.',de:'Non-medical wearables that monitor health (smartwatches, fitness bands, etc.) and wearables for children under 14.'},
 {g:'II',id:'II1',ko:'하이퍼바이저, 컨테이너 런타임',en:'Hypervisors and container runtime systems that support virtualised execution of operating systems and similar environments',d:'가상 머신을 만들고 관리하는 하이퍼바이저(타입 1, 2, 하이브리드)와 컨테이너 실행, 생애주기를 관리하는 런타임.',de:'Hypervisors that create and manage virtual machines (type 1, type 2, hybrid) and runtimes that execute containers and manage their lifecycle.'},
 {g:'II',id:'II2',ko:'방화벽, 침입 탐지 및 방지 시스템',en:'Firewalls, intrusion detection and prevention systems',d:'네트워크 방화벽, 웹 방화벽, 안티스팸 게이트웨이, 네트워크형, 호스트형 IDS와 IPS.',de:'Network firewalls, web application firewalls, anti-spam gateways, and network- and host-based IDS and IPS.'},
 {g:'II',id:'II3',ko:'변조 방지 마이크로프로세서',en:'Tamper-resistant microprocessors',d:'보안 기능 마이크로프로세서 중 변조 탐지, 저항, 대응 기능이 있고 공통평가기준 AVA_VAN 2~3 수준 보호를 목표로 설계된 것.',de:'Microprocessors with security functions that detect, resist and respond to tampering, designed to provide protection at Common Criteria AVA_VAN level 2 or 3.'},
 {g:'II',id:'II4',ko:'변조 방지 마이크로컨트롤러',en:'Tamper-resistant microcontrollers',d:'보안 기능 MCU 중 변조 탐지, 저항, 대응 기능이 있고 AVA_VAN 2~3 수준 보호를 목표로 설계된 것.',de:'Microcontrollers with security functions that detect, resist and respond to tampering, designed to provide protection at AVA_VAN level 2 or 3.'},
 {g:'IV',id:'IV1',ko:'보안 박스가 있는 하드웨어 장치',en:'Hardware Devices with Security Boxes',d:'물리 공격에 대비한 변조 방지 외함 안에서 민감 데이터나 암호 연산을 다루는 장치. 결제 단말기, HSM, 운행기록계(타코그래프).',de:'Devices that handle sensitive data or cryptographic operations inside a tamper-resistant enclosure against physical attacks: payment terminals, HSMs, tachographs.'},
 {g:'IV',id:'IV2',ko:'스마트 미터 게이트웨이, 고급 보안용 장치',en:'Smart meter gateways within smart metering systems and other devices for advanced security purposes, including for secure cryptoprocessing',d:'스마트 계량 시스템과 외부(전력사 등) 사이 통신을 제어하고 암호화, 방화벽 기능을 하는 게이트웨이와 보안 암호 처리 장치.',de:'Gateways that control communication between a smart metering system and external parties (e.g. utilities) with encryption and firewall functions, and secure cryptoprocessing devices.'},
 {g:'IV',id:'IV3',ko:'스마트카드, 유사 장치 (보안 요소 포함)',en:'Smartcards or similar devices, including secure elements',d:'AVA_VAN.4 이상 보호를 목표로 한 보안 요소(SE). TPM, eUICC, 결제 카드, 신분증, 운행기록계 카드 등.',de:'Secure elements designed for protection at AVA_VAN.4 or higher: TPMs, eUICCs, payment cards, ID cards, tachograph cards, etc.'}];
const catName=x=>LG==='en'?x.en:x.ko;
const GRP=()=>({I:{t:t('중요 제품 등급 I','Important product, Class I'),c:'l1',ref:t('부속서 III','Annex III')},II:{t:t('중요 제품 등급 II','Important product, Class II'),c:'l2',ref:t('부속서 III','Annex III')},IV:{t:t('핵심 제품','Critical product'),c:'l3',ref:t('부속서 IV','Annex IV')}});
const MODS=()=>[
 {id:'A',t:t('모듈 A, 내부 통제 (자체 평가)','Module A, internal control procedure (self-assessment)'),d:t('제조사가 스스로 필수 요구사항 충족을 평가하고 기술문서를 만든 뒤 EU 적합성 선언서를 쓰고 CE 마킹을 붙입니다. 인증기관이 끼지 않습니다.','The manufacturer itself assesses conformity with the essential requirements, draws up the technical documentation, signs the EU declaration of conformity and affixes the CE marking. No notified body is involved.'),lv:15,lt:t('인증기관 관여 없음','No notified body')},
 {id:'BC',t:t('모듈 B + C, EU 형식 시험 + 내부 생산 통제','Module B + C, EU-type examination followed by conformity to EU-type based on internal production control'),d:t('인증기관이 제품 설계와 취약점 처리 절차를 시험, 검토해 EU 형식 시험 인증서를 내주고, 생산은 그 형식대로 제조사가 관리합니다.','A notified body examines the product design and vulnerability handling processes and issues an EU-type examination certificate; the manufacturer then ensures production conforms to that type.'),lv:60,lt:t('제품 단위로 인증기관 심사','Notified body examines each product type')},
 {id:'H',t:t('모듈 H, 완전 품질 보증','Module H, conformity assessment based on full quality assurance'),d:t('인증기관이 제조사의 설계, 개발, 생산, 취약점 처리 품질 시스템 전체를 승인하고 계속 감독합니다. 여러 제품을 꾸준히 내는 회사에 맞습니다.','A notified body approves and continuously supervises the manufacturer\'s whole quality system for design, development, production and vulnerability handling. Suits companies that release many products.'),lv:75,lt:t('회사 시스템 전체를 인증기관이 감독','Notified body supervises the whole company system')},
 {id:'EUCC',t:t('EU 사이버보안 인증 (EUCC 등, 위임법이 채택된 뒤)','European cybersecurity certification (EUCC, etc., once a delegated act is adopted)'),d:t('사이버보안법(2019/881)에 따른 EU 인증 체계로 인증받습니다. 등급 II와 핵심 제품은 보증 수준 "substantial" 이상이어야 합니다. 다만 집행위원회가 CRA에 쓸 인증 체계를 위임법으로 지정해야 이 절차를 쓸 수 있습니다(제27조 9항). 2026년 12월 28일 기준 채택된 위임법을 확인하지 못했으므로, 지금은 다른 절차로 준비하십시오.','Certification under an EU scheme adopted pursuant to the Cybersecurity Act (2019/881). Class II and critical products need assurance level "substantial" or higher. This route is only available once the Commission designates the scheme for the CRA by delegated act (Art. 27(9)). We found no such act adopted as of 28 December 2026, so plan for another procedure for now.'),lv:90,lt:t('인증 체계에 따른 제3자 평가','Third-party evaluation under the scheme')}];
const KEY='cra-judge-v1';
let S;
const blank=()=>({scope:{},rdps:[{name:'',a:null,b:null,c:null}],core:{cat:null,role:null},conf:{hs:null,foss:null},docs:{},rep:{},chk:{},sup:{},dc:{},rp:{},tp:{},sm:{},ev:{},cv:{}});
const PKEY='cra-pf-v2';let P;
const newId=()=>'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const SIGRE=/^data:image\/png;base64,[A-Za-z0-9+\/=]+$/;
const fixS=x=>{if(!x||typeof x!=='object'||!x.scope)x=blank();if(!x.docs)x.docs={};if(!x.conf)x.conf={hs:null,foss:null};if(!Array.isArray(x.rdps)||!x.rdps.length)x.rdps=[{name:'',a:null,b:null,c:null}];if(!x.core)x.core={cat:null,role:null};if(!x.rep||typeof x.rep!=='object')x.rep={};if(!x.chk||typeof x.chk!=='object')x.chk={};if(!x.sup||typeof x.sup!=='object')x.sup={};if(!x.dc||typeof x.dc!=='object')x.dc={};if(x.dc.sig&&!SIGRE.test(x.dc.sig))delete x.dc.sig;if(!x.rp||typeof x.rp!=='object')x.rp={};if(!x.tp||typeof x.tp!=='object')x.tp={};if(!x.sm||typeof x.sm!=='object')x.sm={};x.cv=fixCv(x.cv);if(!x.ev||typeof x.ev!=='object')x.ev={};for(const k in x.ev)if(!x.ev[k]||typeof x.ev[k]!=='object')delete x.ev[k];if(x.core.cat&&x.core.cat!=='none'&&!CATS.some(c=>c.id===x.core.cat))x.core={cat:null,role:null};return x};
const load=d=>{P=d&&d.items?d:null;
 if(!P){try{P=JSON.parse(localStorage.getItem(PKEY))}catch(e){P=null}}
 if(!P||!P.items||!Object.keys(P.items).length){let old=d&&d.scope?d:null;if(!old){try{old=JSON.parse(localStorage.getItem(KEY))}catch(e){old=null}}const id=newId();P={cur:id,items:{[id]:{name:'',upd:Date.now(),S:fixS(old)}}}}
 if(!P.items[P.cur])P.cur=Object.keys(P.items)[0];
 for(const k in P.items)P.items[k].S=fixS(P.items[k].S);
 for(const k of Object.keys(P.items))if(k!==P.cur&&isBlank(P.items[k]))delete P.items[k];
 S=P.items[P.cur].S};
const save=()=>{P.items[P.cur].S=S;P.items[P.cur].upd=Date.now();try{localStorage.setItem(PKEY,JSON.stringify(P))}catch(e){}};
const isBlank=it=>{if(!it||it.name)return false;const x=it.S||{};return !Object.keys(x.scope||{}).some(k=>x.scope[k]!=null)&&!(x.rdps||[]).some(r=>r.name||r.a!=null||r.b!=null||r.c!=null)&&!(x.core&&x.core.cat)&&!Object.values(x.docs||{}).some(Boolean)&&!Object.keys(x.rep||{}).some(k=>x.rep[k])&&!Object.values(x.chk||{}).some(c=>c&&(c.v||c.n))&&!Object.values(x.sup||{}).some(Boolean)&&!Object.entries(x.dc||{}).some(([k,v])=>k!=='lang'&&k!=='pname'&&v)&&!Object.values(x.tp||{}).some(o=>o&&Object.values(o).some(Boolean))&&!Object.values(x.sm||{}).some(Boolean)&&!['a','b'].some(k=>x.cv&&x.cv[k]&&Object.keys(x.cv[k]).length)&&!Object.values(x.ev||{}).some(o=>o&&Object.values(o).some(Boolean))};
const realIds=()=>Object.keys(P.items).filter(id=>!isBlank(P.items[id]));
const pn=id=>(P.items[id]&&P.items[id].name)||t('이름 없는 제품','Untitled product');
function pbarHTML(){
 if(!(STEP_IDS.includes(cur)||CALC_IDS.includes(cur)||CHECK_IDS.includes(cur)||MAKE_IDS.includes(cur)||cur==='make-sbom'))return '';
 const n=realIds().length;
 return `<div class="pcur"><span class="pico" aria-hidden="true">📦</span><div class="pnm"><label for="pname">${t('지금 판정 중인 제품','Product you are assessing')}</label>
 <input id="pname" type="text" value="${esc(P.items[P.cur].name||'')}" placeholder="${t('제품 이름 (예: 차량용 블랙박스 ABC-100)','Give it a name (e.g. Dashcam ABC-100)')}" maxlength="80">
 <small>${t('고른 답은 이 제품 이름으로 이 브라우저에 자동 저장됩니다.','Your answers are saved automatically under this name in this browser.')}</small></div></div>
 <div class="pact"><button type="button" class="pb" data-act="pnew">＋ ${t('다른 제품 새로 판정','Assess another product')}</button><a class="pb plink" href="#products">${t('내 제품 목록','My products')} (${n}) →</a></div>`}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
function scopeVerdict(){
 const s=S.scope;
 if(s.prod==='saas')return{v:'no',h:t('CRA 제품이 아닙니다','Not a CRA product'),p:t('설치형 제품 없이 서버에서만 제공하는 서비스는 CRA 제품이 아닙니다(NIS2 지침 대상일 수 있음). 단, 다른 제품의 기능에 꼭 필요한 서버라면 그 제품의 RDPS로 함께 다뤄집니다. 2단계를 확인하십시오.','A service provided only from servers, with no installable product, is not a CRA product (it may fall under the NIS2 Directive). But if the server is necessary for the functions of another product, it is covered as that product\'s RDPS. See step 2.')};
 if(s.conn==='n')return{v:'no',h:t('CRA 대상이 아닙니다','Out of CRA scope'),p:t('데이터 연결이 전혀 없는 제품은 CRA 적용 범위 밖입니다(제2조 1항). 향후 연결 기능을 추가하면 다시 판정하십시오.','A product with no data connection at all is outside the CRA scope (Art. 2(1)). Assess again if you add connectivity later.')};
 if(s.mkt==='n')return{v:'no',h:t('CRA 대상이 아닙니다','Out of CRA scope'),p:t('EU 시장에 공급하지 않으면 CRA 의무가 없습니다. EU 수출 계획이 생기면 다시 판정하십시오.','No CRA obligations apply if the product is not supplied on the EU market. Assess again if you plan to export to the EU.')};
 if(s.mkt==='oss')return{v:'no',h:t('제조사 의무는 없습니다','No manufacturer obligations'),p:t('수익화하지 않는 무료 오픈소스는 "시장 출시"로 보지 않습니다(전문 18). 다만 법인이 상업용으로 쓰일 오픈소스를 지속 지원한다면 "오픈소스 스튜어드" 가벼운 의무(제24조)가 생길 수 있습니다.','Providing free and open-source software that is not monetised is not considered a commercial activity, so it is not made available on the market (Recital 18). However, a legal person that systematically supports open source intended for commercial use may have the lighter obligations of an "open-source software steward" (Art. 24).')};
 if(s.mkt==='test')return{v:'warn',h:t('조건부로 미준수 상태 제공 가능','Non-compliant supply allowed under conditions'),p:t('시험 목적으로 기간을 한정하고 "CRA 미준수, 시험용" 표시를 하면 제공할 수 있습니다(제4조 3항). 다른 법의 안전 부품이면 이 예외가 안 됩니다(제4조 4항). 정식 출시 전에는 다시 판정하십시오.','It may be made available for a limited testing period with a visible sign that it does not comply with the CRA and is for testing only (Art. 4(3)). This does not apply to safety components under other EU laws (Art. 4(4)). Assess again before the actual launch.')};
 if(s.mkt==='fair')return{v:'warn',h:t('전시, 시연은 가능','Display and demonstration allowed'),p:t('"CRA 미준수, 판매 불가" 표시를 붙이면 전시회나 시연에서 보여줄 수 있습니다(제4조 2항). 판매하려면 CRA를 지켜야 합니다.','It may be shown at trade fairs or demonstrations with a visible sign that it does not comply with the CRA and is not for sale (Art. 4(2)). To sell it, it must comply with the CRA.')};
 if(s.excl==='spare')return{v:'no',h:t('CRA 적용이 제외됩니다','Excluded from the CRA'),p:t('기존 부품을 교체하려고 같은 사양으로 만든 예비 부품은 CRA가 적용되지 않습니다(제2조 6항). 수리 목적임을 보여 주는 주문서 같은 근거를 남겨 두십시오(가이던스 97). 같은 부품을 별도 제품으로도 판매하면 따로 판정해야 합니다.','Spare parts made to the same specifications to replace identical components are outside the CRA (Art. 2(6)). Keep evidence, such as the order, that they are supplied for repair (guidance point 97). If you also sell the part as a standalone product, assess that separately.')};
 if(s.excl==='def')return{v:'no',h:t('CRA 적용이 제외됩니다','Excluded from the CRA'),p:t('국가 안보나 국방 목적으로만 개발, 변경한 제품과 기밀정보 처리용으로 특별히 설계한 제품은 CRA가 적용되지 않습니다(제2조 7항). 민간에도 판매하는 제품은 따로 판정해야 합니다.','Products developed or modified exclusively for national security or defence, or specifically designed to process classified information, are outside the CRA (Art. 2(7)). Products also sold for civilian use must be assessed separately.')};
 if(s.excl&&s.excl!=='none'){const o=SCOPE_Q()[3].o.find(x=>x[0]===s.excl);return{v:'no',h:t('CRA 적용이 제외됩니다','Excluded from the CRA'),p:t('「'+esc(o[1])+'」에 해당하는 제품은 그 법이 사이버보안을 다루므로 CRA가 적용되지 않습니다(제2조). 단, 같은 회사의 다른 제품(예: 별도 판매 앱, 액세서리)은 따로 판정해야 합니다.','Products in the category "'+esc(o[1])+'" are excluded from the CRA because that legislation already covers their cybersecurity (Art. 2). Other products of the same company (e.g. separately sold apps or accessories) must be assessed separately.')}}
 const need=['prod','conn','mkt','excl','time'];
 if(need.some(k=>!s[k]))return{v:'wait',h:t('질문에 모두 답하면 판정 결과가 나옵니다','Answer all questions to see the result'),p:''};
 if(s.time==='old')return{v:'warn',h:t('신고 의무만 적용됩니다','Only the reporting obligations apply'),p:t('2027.12.11 전에 이미 출시된 개별 제품은 실질적 변경이 없으면 CRA 요구사항을 적용받지 않지만, 악용된 취약점과 심각한 사고 신고 의무(제14조)는 2026.09.11부터 적용됩니다(제69조 3항). 같은 모델이라도 그 날 이후 새로 출시하는 제품은 CRA 요구사항을 모두 지켜야 하니, 추가 출시나 실질적 변경 계획이 생기면 다시 판정하십시오.','Units placed on the market before 11 December 2027 are not subject to the CRA requirements unless substantially modified, but the obligation to report actively exploited vulnerabilities and severe incidents (Art. 14) applies from 11 September 2026 (Art. 69(3)). Any new unit placed on the market after that date, even of the same model, must meet all CRA requirements, so assess again if you plan further units or a substantial modification.')};
 return{v:'ok',h:t('CRA 적용 대상입니다','In scope of the CRA'),p:t('필수 사이버보안 요구사항(부속서 I) 충족, 기술문서, 적합성 평가, EU 적합성 선언, CE 마킹, 취약점 처리와 신고 의무가 생깁니다. 다음 단계에서 RDPS와 등급을 확인하십시오.','You must meet the essential cybersecurity requirements (Annex I) and handle technical documentation, conformity assessment, the EU declaration of conformity, CE marking, vulnerability handling and reporting. Check RDPS and the product class in the next steps.')};
}
const offScope=()=>scopeVerdict().v!=='wait'&&!inScope();
const inScope=()=>['ok','warn'].includes(scopeVerdict().v)&&S.scope.time!=='old'&&!['test','fair'].includes(S.scope.mkt);
function rdpsOne(r){
 if(r.a===false||r.b===false||r.c===false)return 'no';
 return(r.a&&r.b&&r.c)?'ok':'wait';
}
function coreClass(){
 const c=S.core;
 if(!c.cat)return null;
 if(c.cat==='none')return 'D';
 if(c.role===null)return 'pending';
 if(c.role==='part')return 'D';
 return CATS.find(x=>x.id===c.cat).g;
}
const CLS=()=>({D:{t:t('기본(일반) 제품','Default product'),c:'l0'},I:{t:t('중요 제품 등급 I','Important product, Class I'),c:'l1'},II:{t:t('중요 제품 등급 II','Important product, Class II'),c:'l2'},IV:{t:t('핵심 제품','Critical product'),c:'l3'}});
function allowed(){
 const k=coreClass(),c=S.conf;
 if(!k||k==='pending')return null;
 if(k==='D')return{m:['A','BC','H','EUCC'],why:t('기본 제품은 4가지 중에서 고를 수 있습니다. 단, EU 인증은 위임법이 채택된 뒤에 쓸 수 있습니다(제27조 9항). 대부분 모듈 A(자체 평가)를 씁니다(제32조 1항).','A default product may use any of the four procedures, although EU certification only becomes available once a delegated act is adopted (Art. 27(9)). Most use Module A (self-assessment) (Art. 32(1)).')};
 if((k==='I'||k==='II')&&c.foss==='y')return{m:['A','BC','H','EUCC'],why:t('무료 오픈소스 제품이 중요 제품이면, 출시할 때 기술문서를 공개하는 조건으로 모듈 A를 포함한 모든 절차를 쓸 수 있습니다(제32조 5항).','An important product that is free and open-source may use any procedure, including Module A, provided the technical documentation is made public when it is placed on the market (Art. 32(5)).')};
 if(k==='I'){
  if(c.hs==='y')return{m:['A','BC','H','EUCC'],why:t('등급 I이라도 조화 표준, 공통 규격 또는 EUCC(substantial 이상)를 필수 요구사항 전체에 적용하면 모듈 A(자체 평가)를 쓸 수 있습니다(제32조 2항의 반대 해석).','Even for Class I, Module A (self-assessment) is available if harmonised standards, common specifications or EUCC (at least "substantial") are applied to all essential requirements (Art. 32(2), read a contrario).')};
  if(c.hs===null)return{m:[],why:t('위 질문에 답하면 쓸 수 있는 절차가 나옵니다.','Answer the question above to see the available procedures.')};
  return{m:['BC','H'],why:t('조화 표준 등을 적용하지 않거나 일부만 적용하면, 또는 그런 표준이 아직 없으면 모듈 B+C 또는 모듈 H로 인증기관 평가를 받아야 합니다(제32조 2항).','If harmonised standards etc. are not applied, are applied only in part, or do not exist yet, a notified body assessment under Module B+C or Module H is required (Art. 32(2)).')};
 }
 if(k==='II')return{m:['BC','H','EUCC'],why:t('등급 II는 자체 평가(모듈 A)를 쓸 수 없고 모듈 B+C, 모듈 H, 또는 EUCC(substantial 이상) 중 하나를 써야 합니다(제32조 3항).','Class II cannot use self-assessment (Module A); it must use Module B+C, Module H, or EUCC at least "substantial" (Art. 32(3)).')};
 if(k==='IV')return{m:['BC','H','EUCC'],why:t('핵심 제품은 위원회가 위임법(제8조 1항)으로 EU 인증을 의무화하면 그 인증을 받아야 합니다. 위임법이 없으면 등급 II와 같은 절차(모듈 B+C, H, EUCC substantial 이상)를 따릅니다(제32조 4항). 2026년 12월 기준 EU 집행위 이행 현황 페이지에 이 의무화 위임법 채택 소식은 없으니 출시 전 다시 확인하십시오.','If the Commission makes European certification mandatory by delegated act (Art. 8(1)), critical products must obtain it. Without such an act, they follow the Class II procedures (Module B+C, H, or EUCC at least "substantial") (Art. 32(4)). As of December 2026 no such delegated act has been reported as adopted, so check again before launch.')};
}
function catsHTML(){
 const c=S.core,f=(S.cf||'').trim().toLowerCase(),G=GRP();let h='';
 for(const g of ['I','II','IV']){
  const list=CATS.filter(x=>x.g===g&&(!f||(x.ko+x.en+x.d+x.de).toLowerCase().includes(f)));
  if(!list.length)continue;
  h+=`<h3 class="grp"><span class="lvl ${G[g].c}">${g==='IV'?'Critical':'Class '+g}</span>${G[g].t}<span class="ref">${G[g].ref}</span></h3>`;
  h+=list.map(x=>`<button class="cat${c.cat===x.id?' sel':''}" data-cat="${x.id}" aria-pressed="${c.cat===x.id}"><b>${catName(x)}</b>${LG==='en'?'':`<span class="en">${x.en}</span>`}<span class="d">${LG==='en'?x.de:x.d}</span></button>`).join('');
 }
 return h||`<p class="help">${t('찾는 범주가 없습니다. 다른 낱말로 찾아보십시오.','No matching category. Try another word.')}</p>`;
}
function docGroups(){
 const s=S.scope,rd=S.rdps.filter(r=>rdpsOne(r)==='ok').length,k=coreClass(),mod=S.conf.mod;
 const rdTip=rd?t(`RDPS ${rd}개를 제품 범위에 포함해 함께 적으십시오.`,`Include the ${rd} RDPS in the product scope here.`):'';
 const hwLike=s.prod==='hw'||s.prod==='comp';
 const G=[
  {t:t('1. 제품 일반 설명','1. General description of the product'),ref:t('부속서 VII 1','Annex VII 1'),items:[
   {id:'1a',t:t('의도된 목적','Intended purpose'),e:t('제품 개요서: 의도된 목적, 핵심 기능 문장, 제품 경계. 사용 설명서, 홍보 자료와 표현을 맞춤. 이 사이트의 판정 결과(적용 대상, RDPS, 등급)를 근거로 함께 보관','Product overview: intended purpose, a sentence describing the core functionality, product boundary. Keep wording consistent with the instructions and marketing material. Keep the results from this site (scope, RDPS, class) as supporting evidence'),tip:rdTip},
   {id:'1b',t:t('필수 요구사항 충족에 영향을 주는 SW 버전','Software versions affecting compliance'),e:t('SW 버전 목록: 제품과 구성품별 펌웨어, SW 버전','Software version list: firmware and software versions of the product and its parts')},
   ...(hwLike?[{id:'1c',t:t('외관, 마킹, 내부 배치 사진이나 그림 (하드웨어 제품)','Photographs or illustrations of external features, marking and internal layout (hardware products)'),e:t('제품 형상 도해: 외관, CE 마킹 위치, 내부 배치, 진단 단자나 통신 커넥터 같은 외부 인터페이스 위치','Product illustrations: exterior, CE marking position, internal layout, location of external interfaces such as diagnostic ports and connectors')}]:[]),
   {id:'1d',t:t('사용자 정보와 사용 설명 (부속서 II)','User information and instructions (Annex II)'),e:t('사용 설명서의 보안 장과 부속서 II 항목 확인표. 제조사 연락처, 취약점 신고 창구와 CVD 정책 위치, 제품 식별 정보, 의도된 목적과 보안 특성, 위험해질 수 있는 사용 상황, 적합성 선언서 주소, 지원 기간 종료일, 안전한 사용, 업데이트 설치, 자동 업데이트 끄는 법, 안전한 폐기와 데이터 삭제, 통합 사업자용 정보, SBOM 제공 위치(공개하는 경우)','Security section of the instructions and an Annex II checklist: manufacturer contact, vulnerability contact point and CVD policy location, product identification, intended purpose and security properties, circumstances that may lead to significant risks, address of the declaration of conformity, end date of the support period, secure use, installing updates, turning off automatic updates, secure decommissioning and data removal, information for integrators, where to find the SBOM (if provided)'),tip:t('사용자와 시장 감시 당국이 쉽게 이해할 수 있는 언어로, 종이나 전자 형태로 제공합니다(제13조 18항).','Provide it on paper or electronically, in a language easily understood by users and market surveillance authorities (Art. 13(18)).')}]},
  {t:t('2. 설계, 개발, 생산, 취약점 처리','2. Design, development, production and vulnerability handling'),ref:t('부속서 VII 2','Annex VII 2'),items:[
   {id:'2a',t:t('설계, 개발 정보와 시스템 아키텍처','Design and development information, system architecture'),e:t('시스템 아키텍처 설명서(구성도, SW 컴포넌트 간 연결과 데이터 흐름, 외부 인터페이스), 필요한 도면, 보안 설계와 보안 사양서','System architecture description (block diagram, how software components build on and feed into each other, external interfaces), drawings where applicable, security design and specification'),tip:rdTip},
   {id:'2b1',t:t('SBOM (소프트웨어 자재 명세서)','Software bill of materials (SBOM)'),e:t('적어도 최상위 의존성을 담은, 흔히 쓰는 기계 판독 형식(예: SPDX, CycloneDX)의 SBOM. 제품에 넣은 오픈소스, 상용 SW, 협력사 부품도 의존성으로 포함 (부속서 I 제2부 1호)','An SBOM in a commonly used machine-readable format (e.g. SPDX, CycloneDX) covering at least the top-level dependencies, including integrated open-source, commercial and supplied components (Annex I Part II(1))')},
   {id:'2b2',t:t('조정된 취약점 공개(CVD) 정책','Coordinated vulnerability disclosure (CVD) policy'),e:t('공개한 CVD 정책 문서와 게시 위치','The published CVD policy and where it is published')},
   {id:'2b3',t:t('취약점 신고 연락처를 제공한 증거','Evidence of a contact address for reporting vulnerabilities'),e:t('신고 창구 게시 화면(주소, 게시일), 접수 시험 기록','Screenshot of the published contact point (address, date), test report of the reporting channel')},
   {id:'2b4',t:t('보안 업데이트를 안전하게 배포하는 기술 설명','Technical solutions for secure distribution of updates'),e:t('업데이트 경로(무선, 진단기 등), 서명과 무결성 검증, 자동 업데이트 기본 설정과 알림 방식','Update channels (over the air, service tools, etc.), signing and integrity checks, automatic update default and notification')},
   {id:'2b5',t:t('취약점 처리 프로세스 문서','Vulnerability handling process documents'),e:t('취약점 접수, 분석, 조치, 공개, 보안 권고, 제14조 신고 절차와 실행 기록','Procedures and records for receiving, analysing, fixing and disclosing vulnerabilities, security advisories and Art. 14 reporting')},
   {id:'2c',t:t('생산, 모니터링 프로세스와 그 검증','Production and monitoring processes and their validation'),e:t('생산 관리 계획(키 주입, 펌웨어 기록, 디버그 포트 차단 등)과 공정 점검 결과, 출시 후 모니터링 절차','Production control plan (key injection, flashing, debug port lock, etc.) with inspection results, and post-market monitoring procedure')}]},
  {t:t('3. 사이버보안 위험평가','3. Cybersecurity risk assessment'),ref:t('부속서 VII 3, 제13조','Annex VII 3, Art. 13'),items:[
   {id:'3a',t:t('위험평가 보고서','Risk assessment report'),e:t('설계, 개발, 생산, 인도, 유지 단계를 아우르는 위험평가(예: TARA) 결과','Risk assessment covering design, development, production, delivery and maintenance (e.g. a TARA)'),tip:rdTip},
   {id:'3b',t:t('부속서 I 제1부 요구사항 적용성','Applicability of the Annex I Part I requirements'),e:t('요구사항별 적용 여부, 적용 방법, 적용하지 않는 이유를 적은 대응표','A table showing for each requirement whether it applies, how it is met, or why it does not apply')},
   {id:'3c',t:t('외부 부품 실사 기록','Due diligence on third-party components'),e:t('오픈소스와 협력사 부품이 제품 보안을 해치지 않는지 확인한 기록(제13조 5항)','Records showing that open-source and supplied components do not compromise security (Art. 13(5))')}]},
  {t:t('4. 지원 기간 산정 근거','4. Support period'),ref:t('부속서 VII 4, 제13조 8항','Annex VII 4, Art. 13(8)'),items:[
   {id:'4',t:t('지원 기간을 정할 때 고려한 정보','Information used to determine the support period'),e:t('예상 사용 기간, 사용자의 합리적 기대, 제품 성격, 관련 EU 법, 주요 부품의 지원 기간 등. 원칙적으로 최소 5년','Expected use time, reasonable user expectations, nature of the product, relevant EU law, support periods of key components, etc. At least 5 years as a rule')}]},
  {t:t('5. 적용한 표준과 기술 사양','5. Standards and specifications applied'),ref:t('부속서 VII 5','Annex VII 5'),note:t('2026년 12월 기준 EU 관보에 실린 CRA 조화 표준은 없으므로, 대부분 "표준 없이 택한 해결책" 설명이 필요합니다.','As of December 2026 no CRA harmonised standard is cited in the Official Journal, so a description of the solutions adopted without such standards is usually needed.'),items:[
   {id:'5',t:t('적용 표준 목록 또는 해결책 설명','List of standards applied, or description of solutions'),e:t('관보에 실린 조화 표준, 공통 규격, EU 사이버보안 인증 체계를 적용했으면 그 목록(일부만 적용했으면 적용한 부분). 적용하지 않았으면 부속서 I 제1부, 제2부를 충족하려고 택한 해결책 설명과 참고한 다른 기술 사양 목록','Harmonised standards, common specifications or certification schemes applied (and which parts, if partly applied). Otherwise, a description of the solutions adopted to meet Annex I Parts I and II and a list of other technical specifications used')}]},
  {t:t('6. 시험 보고서','6. Test reports'),ref:t('부속서 VII 6','Annex VII 6'),items:[
   {id:'6a',t:t('제품 적합성 시험 보고서 (부속서 I 제1부)','Product conformity test reports (Annex I Part I)'),e:t('보안 기능 검증, 알려진 취약점 점검, 침투 시험, 퍼징 등의 결과','Results of security function verification, known-vulnerability scans, penetration testing, fuzzing, etc.')},
   {id:'6b',t:t('취약점 처리 프로세스 적합성 확인 (부속서 I 제2부)','Vulnerability handling process conformity (Annex I Part II)'),e:t('취약점 처리 절차가 실제로 동작함을 보여 주는 점검, 심사, 모의 훈련 기록','Checks, audits or drills showing that the vulnerability handling process works')}]},
  {t:t('7. EU 적합성 선언서','7. EU declaration of conformity'),ref:t('부속서 VII 7, 부속서 V','Annex VII 7, Annex V'),items:[
   {id:'7',t:t('EU 적합성 선언서 사본','Copy of the EU declaration of conformity'),e:t('제품 식별, 제조사 이름과 주소, 단독 책임 문구, 적합 선언 문구, 적용한 표준이나 인증, 해당하면 인증기관 이름과 번호와 인증서, 서명(장소, 날짜, 이름, 직위)','Product identification, manufacturer name and address, sole-responsibility statement, statement of conformity, standards or certification applied, notified body name, number and certificate where applicable, signature (place, date, name, function)')}]},
  {t:t('8. SBOM 제출 (요청 시)','8. SBOM on request'),ref:t('부속서 VII 8','Annex VII 8'),items:[
   {id:'8',t:t('시장 감시 당국 요청 시 낼 SBOM','SBOM for a market surveillance authority on reasoned request'),e:t('2번의 SBOM을 요청이 오면 바로 낼 수 있게 준비','Have the SBOM from item 2 ready to hand over on request')}]}];
 const MI={
  A:{t:t('모듈 A: 제조사 자체 평가','Module A: internal control'),ref:t('부속서 VIII 제1부','Annex VIII Part I'),items:[
   {id:'mA1',t:t('자체 적합성 평가 기록','Internal conformity assessment record'),e:t('부속서 I 요구사항별 충족 근거를 제조사가 직접 확인하고 승인한 기록. 인증기관 서류는 없음','Record of the manufacturer itself checking and approving the evidence for each Annex I requirement. No notified body documents are needed')}]},
  BC:{t:t('모듈 B + C: 인증기관 형식 시험','Module B + C: EU-type examination'),ref:t('부속서 VIII 제2부, 제3부','Annex VIII Parts II, III'),items:[
   {id:'mB1',t:t('인증기관 신청서','Application to the notified body'),e:t('제조사 이름과 주소, 같은 신청을 다른 인증기관에 내지 않았다는 서면 선언','Manufacturer name and address, written declaration that no other notified body has the same application')},
   {id:'mB2',t:t('설계 적정성 뒷받침 증거','Supporting evidence for the design'),e:t('사용한 문서 목록(특히 표준을 다 적용하지 않은 경우)과 시험 결과','List of documents used (especially where standards were not fully applied) and test results')},
   {id:'mB3',t:t('시료(샘플) 제공','Specimens'),e:t('인증기관이 확인할 제품 시료나 핵심 부품','Product specimens or critical parts for the notified body to examine')},
   {id:'mB4',t:t('EU 형식 시험 인증서','EU-type examination certificate'),e:t('인증기관이 발급한 인증서와 부속 문서, 이후 변경 승인 기록','The certificate issued by the notified body, its annexes and any later approvals of changes')},
   {id:'mC1',t:t('생산 일치 관리 기록 (모듈 C)','Conformity to type records (Module C)'),e:t('생산품이 인증받은 형식과 같도록 관리한 기록','Records showing production conforms to the approved type')}]},
  H:{t:t('모듈 H: 품질 시스템 승인','Module H: full quality assurance'),ref:t('부속서 VIII 제4부','Annex VIII Part IV'),items:[
   {id:'mH1',t:t('품질 시스템 문서','Quality system documentation'),e:t('품질 목표와 조직, 책임, 설계와 개발 관리, 생산과 품질 관리, 시험, 품질 기록, 품질 시스템 모니터링 방법을 담은 방침, 절차, 지침','Policies, procedures and instructions covering quality objectives and organisation, design and development control, production and quality control, tests, quality records and monitoring')},
   {id:'mH2',t:t('제품 범주별 대표 모델 기술문서','Technical documentation for one model per product category'),e:t('위 1~8번을 갖춘 대표 모델 기술문서','A complete technical documentation (items 1 to 8) for a representative model')},
   {id:'mH3',t:t('인증기관 신청서와 승인 결정','Application and approval decision'),e:t('다른 인증기관에 내지 않았다는 서면 선언, 품질 시스템 승인 결정','Written declaration that no other notified body has the application, and the quality system approval decision')},
   {id:'mH4',t:t('정기 감독 심사 보고서','Surveillance audit reports'),e:t('인증기관의 정기 심사, 불시 방문 보고서와 조치 기록','Periodic and unannounced audit reports by the notified body and follow-up actions')}]},
  EUCC:{t:t('EU 사이버보안 인증','European cybersecurity certification'),ref:t('제27조 9항, 제32조','Art. 27(9), Art. 32'),items:[
   {id:'mE1',t:t('EU 사이버보안 인증서','European cybersecurity certificate'),e:t('사이버보안법(2019/881)에 따른 인증서. 등급 II와 핵심 제품은 보증 수준 substantial 이상','Certificate under the Cybersecurity Act (2019/881). Class II and critical products need at least assurance level "substantial"')},
   {id:'mE2',t:t('인증 범위 밖 요구사항의 근거','Evidence for requirements outside the certificate'),e:t('인증서가 다루지 않는 부속서 I 요구사항이 있으면 그 충족 근거','Evidence for any Annex I requirements the certificate does not cover')}]}};
 const a=allowed();
 G.mod=mod&&a&&a.m.includes(mod)?MI[mod]:null;
 return G;
}
function q(qq,val,key){
 return `<div class="q"><h3>${qq.t}<span class="ref">${qq.ref}</span></h3><p class="help">${qq.help}</p><div class="opts${qq.o.length<=2?' row2':''}">${qq.o.map(o=>`<button class="opt${val===o[0]?' sel':''}" data-set="${key}" data-v="${o[0]}" aria-pressed="${val===o[0]}"><span class="dot"></span><span>${o[1]}${o[2]?`<small>${o[2]}</small>`:''}</span></button>`).join('')}</div></div>`;
}
function vbox(v){
 const cls={ok:'v-ok',no:'v-no',warn:'v-warn',wait:'v-wait',hot:'v-hot'}[v.v];
 return `<div class="verdict ${cls}"><h3>${v.h}</h3>${v.p?`<p>${v.p}</p>`:''}</div>`;
}
function nav(i){
 const st=STEPS(),prev=st[i-1],next=st[i+1];
 return `<div class="nav">${i<5?`<button class="btn" data-act="clr" style="border-style:dashed">${t('이 단계 답 지우기','Clear this step')}</button>`:''}${prev?`<a class="btn" href="#${prev.id}">${t('이전','Back')}: ${prev.t}</a>`:'<span></span>'}${next?`<a class="btn pri" href="#${next.id}">${t('다음','Next')}: ${next.t}</a>`:`<button class="btn" data-act="reset">${t('처음부터 다시','Start over')}</button>`}</div>`;
}
const TZL=(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){return ''}})();
function fmtD(d,tz){try{return new Intl.DateTimeFormat(LG==='en'?'en-GB':'ko-KR',{year:'numeric',month:'2-digit',day:'2-digit',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false,timeZone:tz||undefined}).format(d)}catch(e){return d.toISOString()}}
function addMonth(d){const r=new Date(d.getTime()),day=r.getDate();r.setDate(1);r.setMonth(r.getMonth()+1);const last=new Date(r.getFullYear(),r.getMonth()+1,0).getDate();r.setDate(Math.min(day,last));return r}
function left(d){const ms=d-Date.now(),a=Math.abs(ms),dd=Math.floor(a/864e5),hh=Math.floor(a%864e5/36e5),mm=Math.floor(a%36e5/6e4);
 const s=(dd?dd+t('일 ','d '):'')+(hh||dd?hh+t('시간 ','h '):'')+mm+t('분','m');return ms>=0?{over:false,s:t('남은 시간 ','Time left ')+s}:{over:true,s:t('기한 지남 (','Overdue by ')+s+t(' 전)','')}}
function repRows(){
 const r=S.rep||{},pd=v=>{if(!v)return null;const d=new Date(v);return isNaN(d)?null:d};
 const aw=pd(r.aware);if(!aw)return null;
 const H=36e5,rows=[];
 if(r.type==='vuln'){
  rows.push({k:t('조기 경보','Early warning'),ref:t('제14조 2항 a','Art. 14(2)(a)'),d:new Date(aw.getTime()+24*H),base:t('알게 된 때부터 24시간','24 hours after becoming aware'),c:t('악용되는 취약점이 있다는 사실, 알고 있다면 제품이 공급된 회원국','That an exploited vulnerability exists; where applicable, the Member States where the product has been made available')});
  rows.push({k:t('취약점 통지','Vulnerability notification'),ref:t('제14조 2항 b','Art. 14(2)(b)'),d:new Date(aw.getTime()+72*H),base:t('알게 된 때부터 72시간','72 hours after becoming aware'),c:t('관련 제품, 악용과 취약점의 일반적 성격, 취한 조치와 사용자가 할 수 있는 조치, 정보의 민감도','Products concerned, general nature of the exploit and vulnerability, measures taken and measures users can take, sensitivity of the information')});
  const fx=pd(r.fix);rows.push({k:t('최종 보고','Final report'),ref:t('제14조 2항 c','Art. 14(2)(c)'),d:fx?new Date(fx.getTime()+14*864e5):null,base:fx?t('조치를 내놓은 때부터 14일','14 days after the fix became available'):t('조치(보안 업데이트 등)를 내놓은 날부터 14일. 위에 조치 시각을 넣으면 날짜가 나옵니다.','14 days after a fix or mitigation becomes available. Enter that time above to see the date.'),c:t('취약점 설명(심각도, 영향), 알고 있다면 악용한 행위자 정보, 보안 업데이트나 조치 내용','Description of the vulnerability (severity, impact), information on the malicious actor where available, details of the security update or corrective measures')});
 }else{
  const nt=new Date(aw.getTime()+72*H),sub=pd(r.notif);
  rows.push({k:t('조기 경보','Early warning'),ref:t('제14조 4항 a','Art. 14(4)(a)'),d:new Date(aw.getTime()+24*H),base:t('알게 된 때부터 24시간','24 hours after becoming aware'),c:t('불법이나 악의적 행위로 생긴 것으로 의심되는지, 알고 있다면 제품이 공급된 회원국','Whether it is suspected to be caused by unlawful or malicious acts; where applicable, the Member States where the product has been made available')});
  rows.push({k:t('사고 통지','Incident notification'),ref:t('제14조 4항 b','Art. 14(4)(b)'),d:nt,base:t('알게 된 때부터 72시간','72 hours after becoming aware'),c:t('사고의 성격, 초기 평가, 취한 조치와 사용자가 할 수 있는 조치, 정보의 민감도','Nature of the incident, initial assessment, measures taken and measures users can take, sensitivity of the information')});
  rows.push({k:t('최종 보고','Final report'),ref:t('제14조 4항 c','Art. 14(4)(c)'),d:addMonth(sub||nt),base:sub?t('사고 통지를 낸 때부터 1개월','One month after the incident notification'):t('사고 통지를 72시간 마감에 냈다고 볼 때의 가장 늦은 날짜. 실제로 낸 시각을 넣으면 정확해집니다.','Latest possible date, assuming the notification was submitted at the 72-hour deadline. Enter the actual time for an exact date.'),c:t('사고 상세 설명(심각도, 영향), 원인이 된 위협 유형이나 근본 원인, 적용했거나 진행 중인 완화 조치','Detailed description (severity, impact), type of threat or root cause, applied and ongoing mitigation measures')});
 }
 return rows}
function repOut(){
 const rows=repRows();
 if(!rows)return vbox({v:'wait',h:t('알게 된 시각을 넣어 주십시오','Enter when you became aware'),p:''});
 return `<div class="dl">${rows.map(x=>{const l=x.d?left(x.d):null;return `<div class="dli${l&&l.over?' over':''}"><div class="dlh"><b>${x.k}</b><span class="ref">${x.ref}</span></div>
  ${x.d?`<div class="dld">${fmtD(x.d)}<span class="tz">${t('내 PC 시간','Your local time')}${TZL?' ('+esc(TZL)+')':''}</span></div><div class="dlb">${t('브뤼셀 시간','Brussels time')}: ${fmtD(x.d,'Europe/Brussels')}</div><div class="dll">${l.s}</div>`:`<div class="dld muted">${t('날짜 미정','Date not set')}</div>`}
  <p class="dlx">${x.base}</p><p class="dlc"><b>${t('담을 내용','Contents')}</b>: ${x.c}</p></div>`}).join('')}</div>
  <p class="help">${t('「늦어도」 기준입니다. 법은 "지체 없이, 늦어도 ~ 안에"라고 정하므로 준비되는 대로 더 빨리 내는 것이 원칙입니다. 날짜 기한은 주말이나 공휴일 연장 없이 보수적으로 계산했습니다.','These are the latest times. The law says "without undue delay and in any event within", so submit as soon as you can. Day-based deadlines are calculated conservatively, without extending for weekends or holidays.')}</p>`}

function rptHTML(){
 const rp=S.rp||{},now=new Date(),C=S.chk||{},STL={done:t('완료','Done'),wip:t('진행 중','In progress'),na:t('해당 없음','N/A')};
 const sv=scopeVerdict(),k=coreClass(),a=allowed(),K=CLS(),M=MODS(),ins=inScope();
 const rd=S.rdps.filter(r=>r.name||r.a!=null||r.b!=null||r.c!=null);
 const pend=t('판정 미완료','Not determined'),na=sv.v==='wait'?pend:t('해당 없음','N/A');
 const clsTx=!ins?na:!k||k==='pending'?pend:K[k].t;
 const modTx=!ins?na:S.conf&&S.conf.mod?M.find(m=>m.id===S.conf.mod).t:(a&&a.m.length?t('미선택','Not chosen')+' ('+t('가능','allowed')+': '+a.m.join(', ')+')':pend);
 const all=ins?docGroups().flatMap(g=>g.items):[],dn=all.filter(x=>S.docs[x.id]).length;
 const s1=chkStat(ANX1),s2=chkStat(ANX2),R=supRows(),rr=S.rep&&S.rep.aware?repRows():null;
 const tb=(head,rows,cls)=>`<table class="rp-t${cls?' '+cls:''}"><thead><tr>${head.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
 const kv=rows=>`<table class="rp-t rp-kv"><tbody>${rows.map(r=>`<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</tbody></table>`;
 let n=0;const H=x=>`<h3 class="rp-h">${++n}. ${x}</h3>`;
 // open items
 const open=[];
 if(sv.v==='wait')open.push(t('적용 대상 판정 미완료','Scope assessment not finished'));
 if(ins&&S.rdps.some(r=>rdpsOne(r)==='wait'))open.push(t('원격 데이터 처리(RDPS) 판정 미완료','Remote data processing (RDPS) not determined'));
 if(ins&&(!k||k==='pending'))open.push(t('등급 판정 미완료','Class not determined'));
 if(ins&&!(S.conf&&S.conf.mod))open.push(t('적합성 평가 절차 미선택','Conformity assessment procedure not chosen'));
 if(ins&&dn<all.length)open.push(t(`기술문서 ${all.length-dn}개 항목 미준비`,`${all.length-dn} technical documentation items not ready`));
 const off=offScope();
 if(!off&&s1.app-s1.d>0)open.push(t(`부속서 I 요구사항 ${s1.app-s1.d}개 미완료`,`${s1.app-s1.d} Annex I requirements not done`));
 if(!off&&s2.app-s2.d>0)open.push(t(`부속서 II 사용자 정보 ${s2.app-s2.d}개 미완료`,`${s2.app-s2.d} Annex II items not done`));
 if(!off&&!R)open.push(t('지원 기간 미산정','Support period not determined'));
 const naNo=[...ANX1(),...ANX2()].flatMap(g=>g.items).filter(x=>(C[x[0]]||{}).v==='na'&&!(C[x[0]]||{}).n);
 if(!off&&naNo.length)open.push(t(`해당 없음 사유 미기재 ${naNo.length}개`,`${naNo.length} N/A items without justification`));
 let h=`<div class="printable rp">
 <table class="rp-top"><tbody><tr><td class="rp-title"><div class="rp-co">${esc(rp.co||'')}</div><div class="rp-tt">${t('CRA 적용 판정 및 준비 현황 보고서','CRA Applicability Assessment and Readiness Report')}</div><div class="rp-sub">Regulation (EU) 2024/2847 (Cyber Resilience Act)</div></td>
 </tr></tbody></table></td></tr></tbody></table>
 ${kv([[t('대상 제품','Product'),`<b>${esc(pn(P.cur))}</b>`],[t('문서 번호','Document no.'),esc(rp.no||'-')],[t('작성 부서 / 작성자','Department / Prepared by'),esc([rp.dept,rp.by].filter(Boolean).join(' / ')||'-')],[t('작성일','Date'),fD(now)],[t('판정 근거','Basis'),'Regulation (EU) 2024/2847; Commission guidance C/2026/6013; Implementing Regulation (EU) 2025/2392']])}
 ${H(t('판정 요약','Summary'))}
 ${tb([t('구분','Item'),t('결과','Result'),t('근거','Basis')],[
  [t('CRA 적용 여부','CRA applicability'),`<b>${sv.v==='wait'?pend:sv.h}</b>`,t('제2조, 제3조 1호','Art. 2, Art. 3(1)')],
  [t('원격 데이터 처리(RDPS)','Remote data processing (RDPS)'),!ins?na:(()=>{const ok=S.rdps.filter(r=>rdpsOne(r)==='ok');return ok.length?t(`${ok.length}개 제품 범위에 포함`,`${ok.length} included in scope`):S.rdps.some(r=>rdpsOne(r)==='wait')?pend:t('포함 대상 없음','None included')})(),t('제3조 2호','Art. 3(2)')],
  [t('제품 등급','Product class'),`<b>${clsTx}</b>`,t('제7조, 제8조, 부속서 III, IV','Art. 7, 8, Annexes III, IV')],
  [t('적합성 평가 절차','Conformity assessment'),modTx,t('제32조, 부속서 VIII','Art. 32, Annex VIII')],
  [t('기술문서 준비','Technical documentation'),ins?`${dn} / ${all.length}`:na,t('제31조, 부속서 VII','Art. 31, Annex VII')],
  [t('부속서 I 요구사항','Annex I requirements'),off?na:`${s1.d} / ${s1.app}`+(s1.na?t(` (해당 없음 ${s1.na})`,` (N/A ${s1.na})`):''),t('부속서 I','Annex I')],
  [t('부속서 II 사용자 정보','Annex II user information'),off?na:`${s2.d} / ${s2.app}`+(s2.na?t(` (해당 없음 ${s2.na})`,` (N/A ${s2.na})`):''),t('부속서 II','Annex II')],
  [t('지원 기간 종료','End of support'),off?na:R?R[1].v:t('미산정','Not set'),t('제13조 8항, 19항','Art. 13(8), (19)')]])}
 ${H(t('적용 대상 판정 내역','Scope assessment details'))}
 ${(()=>{const Q=SCOPE_Q().filter(q=>S.scope[q.k]!=null);return Q.length?tb([t('질문','Question'),t('답변','Answer'),t('근거','Basis')],Q.map(q=>{const o=q.o.find(o=>o[0]===S.scope[q.k]);return[q.t,o?o[1]:esc(S.scope[q.k]),q.ref]})):`<p>${t('답변 없음','No answers')}</p>`})()}
 ${sv.p?`<p class="rp-note">${noNext(sv.p)}</p>`:''}
 ${ins?H(t('RDPS 판정 내역','RDPS details'))+(rd.length?tb([t('대상','Solution'),t('원격 처리','Remote'),t('제조사 책임','Manufacturer responsibility'),t('기능에 필수','Needed for a function'),t('판정','Result')],rd.map(r=>{const yn=v=>v===true?t('예','Yes'):v===false?t('아니오','No'):'-';const o=rdpsOne(r);return[esc(r.name||t('이름 없음','Unnamed')),yn(r.a),yn(r.b),yn(r.c),o==='ok'?`<b>${t('RDPS (포함)','RDPS (included)')}</b>`:o==='no'?t('RDPS 아님','Not RDPS'):pend]})):`<p>${t('입력 없음','None entered')}</p>`):''}
 ${ins?H(t('등급과 적합성 평가','Class and conformity assessment'))+kv([[t('등급','Class'),clsTx+(S.core.cat&&S.core.cat!=='none'&&CATS.find(x=>x.id===S.core.cat)?'<br><small>'+t('범주','Category')+': '+esc(catName(CATS.find(x=>x.id===S.core.cat)))+(S.core.role==='part'?t(' (부품으로만 포함)',' (integrated as a component only)'):'')+'</small>':'')],[t('가능한 절차','Allowed procedures'),a&&a.m.length?a.m.map(id=>M.find(m=>m.id===id).t).join('<br>'):pend],[t('선택한 절차','Chosen procedure'),S.conf&&S.conf.mod?M.find(m=>m.id===S.conf.mod).t:t('미선택','Not chosen')],[t('판단 근거','Reasoning'),a?a.why:'-']]):''}
 ${off?'':H(t('부속서 I 필수 요구사항 이행 현황','Annex I essential requirements'))}
 ${off?'':tb(['No.',t('요구사항','Requirement'),t('근거','Basis'),t('상태','Status'),t('증적 / 비고','Evidence / note')],ANX1().flatMap(g=>g.items).map((x,i)=>{const c=C[x[0]]||{};return[i+1,x[1],x[4],`<span class="rp-s ${c.v||'open'}">${STL[c.v]||t('미확인','Open')}</span>`,esc(c.n||'')]}),'rp-chk')}
 ${off?'':H(t('부속서 II 사용자 정보 제공 현황','Annex II user information'))}
 ${off?'':tb(['No.',t('항목','Item'),t('근거','Basis'),t('상태','Status'),t('증적 / 비고','Evidence / note')],ANX2().flatMap(g=>g.items).map((x,i)=>{const c=C[x[0]]||{};return[i+1,x[1],x[4],`<span class="rp-s ${c.v||'open'}">${STL[c.v]||t('미확인','Open')}</span>`,esc(c.n||'')]}),'rp-chk')}
 ${off?'':H(t('지원 기간과 보관 기한','Support and retention periods'))}
 ${off?'':R?tb([t('구분','Item'),t('기한','Period'),t('근거','Basis')],R.map(x=>[x.k,x.v,x.ref])):`<p>${t('미산정','Not determined')}</p>`}
 ${ins?H(t('기술문서 준비 현황','Technical documentation readiness'))+tb([t('구분','Section'),t('항목','Item'),t('상태','Status'),t('문서, 보관 위치','Document, location'),t('담당','Owner')],docGroups().flatMap(g=>g.items.map((x,i)=>{const e=evO(x.id);return[i?'':g.t,x.t,EVS()[evSt(x.id)],[e.n,e.l].filter(Boolean).map(esc).join('<br>'),esc(e.o||'')]})),'rp-ev'):''}
 ${rr?H(t('신고 기한 (진행 중인 건)','Reporting deadlines (open case)'))+tb([t('구분','Item'),t('기한','Deadline'),t('근거','Basis')],rr.map(x=>[x.k,x.d?fmtD(x.d):t('날짜 미정','Not set'),x.ref])):''}
 ${H(t('미결 사항','Open items'))}
 ${open.length?`<ol class="rp-ol">${open.map(x=>`<li>${x}</li>`).join('')}</ol>`:`<p>${t('없음','None')}</p>`}
 <p class="rp-foot">${t('이 보고서는 CRA Pathfinder로 작성한 참고 자료입니다. 이 사이트는 이해를 돕기 위한 참고용이며 법률 자문이 아닙니다. 최종 판단은 원문과 최신 위원회 가이던스로 확인하십시오.','Prepared with CRA Pathfinder. This site is for reference only and is not legal advice. Confirm final decisions against the legal text and the latest Commission guidance.')}</p>
 </div>`;
 return h}

function tplView(id){const x=TPLS().find(z=>z.id===id),d=TP(id),L=tpLang(id);
 let h=`<p class="tback"><a href="#make-tpl">← ${t('템플릿 목록','All templates')}</a></p><h2>${x.t}<span class="ref">${x.ref}</span></h2><p class="lead">${x.lead}</p>`;const CD=id==='tp-cdia';
 if(CD)h+=cdIntro()+cdRole()+`<h3 class="hsec" id="cdmk">${t('협약서 만들기','Build the agreement')}</h3>`;
 if(!x.raw)h+=`<div class="q"><h3>${t('초안 언어','Draft language')}</h3><div class="seg"><button type="button" data-tpl-l="en" aria-pressed="${L==='en'}">English</button><button type="button" data-tpl-l="ko" aria-pressed="${L==='ko'}">${t('한국어','Korean')}</button></div><p class="help">${CD?t('두 회사가 함께 읽고 서명할 수 있는 언어로 만드십시오.','Use a language that both companies can read and sign.'):t('EU 당국과 사용자에게 내는 문서는 해당 회원국이 요구하는 언어로 만드십시오. 한국어는 사내 검토용으로 쓰십시오.','Documents for EU authorities and users must be in the languages required by the Member State. Use Korean for internal review.')}</p></div>`;
 h+=`<div class="q dcform">${x.f.map(([k,l,ph,ty,df,opts])=>{const val=d[k]!=null?d[k]:(df?df()||'':'');
  if(ty===6)return trHTML(id,k,l,opts);
  if(ty===7)return cdTab(opts);
  if(ty===8)return `<div class="cdsh"><h4>${l}</h4>${ph?`<p>${ph}</p>`:''}</div>`;
  if(x.who&&x.who[k])l+=`<em class="wh ${x.who[k]}">${{o:t('제작사가 정함','OEM decides'),s:t('부품사가 채움','Supplier fills in'),b:t('함께 정함','Agree together')}[x.who[k]]}</em>`;
  if(ty===5)return `<div class="dcf wide"><span>${l}</span><div class="seg">${opts.map(o=>`<button type="button" data-tps="${id}|${k}|${o[0]}" aria-pressed="${val===o[0]}">${o[1]}</button>`).join('')}</div>${ph?`<p class="cdhp">${ph}</p>`:''}</div>`;
  return `<label class="dcf${ty===2?' wide':''}"><span>${l}${id==='tp-advisory'&&k==='sev'?`<a class="cvgo" href="#calc-cvss">${t('점수 계산하기','Work out the score')} →</a>`:''}</span>${ty===2?`<textarea data-tp="${id}|${k}" rows="2" placeholder="${esc(ph)}">${esc(val)}</textarea>`:`<input type="${ty===3?'date':'text'}" data-tp="${id}|${k}" value="${esc(val)}" placeholder="${esc(ph)}">`}</label>`}).join('')}</div>`;
 h+=`<h3 class="hsec">${t('초안 미리 보기','Draft preview')}</h3>${CD?`<p class="help cdhl">${t('참고용 초안입니다. 실제 계약에 쓰기 전에 두 회사의 법무 검토를 받으십시오.','This is a reference draft. Have it reviewed by the legal teams of both companies before using it in a contract.')}</p>`:''}<div id="tp-out">${tplOut(id)}</div>`;
 h+=`<div class="nav"><button class="btn" data-act="tpclr" style="border-style:dashed">${t('입력 지우기','Clear inputs')}</button><button class="btn" data-act="printdoc">${t('인쇄 또는 PDF 저장','Print or save as PDF')}</button><button class="btn pri" data-act="copytp">${t('초안 복사','Copy draft')}</button></div>`;
 return h}
function asideMake(){if(cur==='make-report')return `<div class="box"><h3>${t('알아 두기','Good to know')}</h3><ul><li>${t('보고서 내용은 판정, 체크리스트, 계산기에 넣은 값에서 자동으로 가져옵니다. 고치려면 그 화면에서 바꾸십시오.','The report is filled from your assessment, checklists and calculators. To change something, edit it there.')}</li><li>${t('아직 끝나지 않은 일은 보고서 끝의 「미결 사항」에 모아 보여 줍니다.','Anything unfinished is listed under "Open items" at the end of the report.')}</li><li>${t('이 사이트는 이해를 돕기 위한 참고용이며 법률 자문이 아닙니다.','This site is for reference only and is not legal advice.')}</li></ul></div>`;if(cur==='make-tpl'||TPL_IDS.includes(cur))return `<div class="box"><h3>${t('알아 두기','Good to know')}</h3><ul><li>${t('노란색으로 표시된 곳(복사하면 [ ]로 나옵니다)은 아직 채우지 않은 칸입니다. 모두 채운 뒤 사내 검토를 거쳐 쓰십시오.','Yellow text (shown in [ ] when copied) marks fields not filled in yet. Complete them and review internally before use.')}</li><li>${t('회사명, 제품, 신고 창구, 지원 종료일처럼 다른 화면에 이미 넣은 값은 자동으로 들어갑니다. 여기서 고치면 이 문서에만 적용됩니다.','Values already entered elsewhere (company, product, contact, end of support) are filled in automatically. Editing them here changes this document only.')}</li><li>${t('이 사이트는 이해를 돕기 위한 참고용이며 법률 자문이 아닙니다.','This site is for reference only and is not legal advice.')}</li></ul></div>`;return `<div class="box"><h3>${t('알아 두기','Good to know')}</h3><ul><li>${t('선언서를 작성하면 제조사가 제품의 CRA 준수에 대한 책임을 집니다(제28조 4항).','By drawing up the declaration, the manufacturer assumes responsibility for compliance (Art. 28(4)).')}</li><li>${t('다른 EU 법도 선언서를 요구하면 하나의 선언서로 합치고, 그 법들의 관보 번호를 적습니다(제28조 3항).','If other EU acts also require a declaration, draw up a single one listing those acts and their publication references (Art. 28(3)).')}</li><li>${t('선언서는 필요할 때 갱신하고, 출시 후 10년 또는 지원 기간 중 긴 기간 동안 보관합니다(제28조 2항, 제13조 13항).','Update the declaration as needed and keep it for 10 years after placing on the market or the support period, whichever is longer (Art. 28(2), Art. 13(13)).')}</li><li>${t('이 사이트는 이해를 돕기 위한 참고용이며 법률 자문이 아닙니다.','This site is for reference only and is not legal advice.')}</li></ul></div>`}
function asideCheck(){const s=chkStat();if(cur==='chk-anx2')return `<div class="box"><h3>${t('진행 상황','Progress')}</h3><ul><li>${t('완료','Done')}: <b>${s.d}</b></li><li>${t('진행 중','In progress')}: <b>${s.w}</b></li><li>${t('해당 없음','Not applicable')}: <b>${s.na}</b></li><li>${t('남음','Remaining')}: <b>${s.app-s.d-s.w}</b></li></ul></div><div class="box"><h3>${t('알아 두기','Good to know')}</h3><ul><li>${t('해당 없음은 6호, 8호 e, f, 9호처럼 조건이 붙은 항목에만 고를 수 있습니다.','Not applicable can only be chosen for conditional points such as 6, 8(e), 8(f) and 9.')}</li><li>${t('제조사 연락처는 제품, 포장 또는 동봉 문서에도 표시해야 합니다(제13조 16항). 단일 연락 창구는 사용자가 쉽게 찾을 수 있어야 하고, 자동화된 수단만으로 제한하면 안 됩니다(제13조 17항).','The manufacturer contact details must also be on the product, its packaging or an accompanying document (Art. 13(16)). The single point of contact must be easy to identify and not limited to automated tools (Art. 13(17)).')}</li><li>${t('지원 기간 종료일은 「계산기」의 지원 기간 계산 결과를 쓰면 됩니다.','For the end of support, use the result of the support period calculator.')}</li></ul></div>`;return `<div class="box"><h3>${t('진행 상황','Progress')}</h3><ul><li>${t('완료','Done')}: <b>${s.d}</b></li><li>${t('진행 중','In progress')}: <b>${s.w}</b></li><li>${t('해당 없음','Not applicable')}: <b>${s.na}</b></li><li>${t('남음','Remaining')}: <b>${s.app-s.d-s.w}</b></li></ul></div>
 <div class="box"><h3>${t('알아 두기','Good to know')}</h3><ul><li>${t('이 체크리스트는 기술문서의 위험평가(부속서 I 제1부 적용 방법, 부속서 VII 3호)와 시험 보고서(부속서 VII 6호)를 정리할 때 바탕으로 쓸 수 있습니다.','Use this checklist as a basis for the risk assessment showing how Annex I Part I applies (Annex VII point 3) and the test reports (Annex VII point 6) in the technical documentation.')}</li><li>${t('해당 없음은 제1부 2호 항목에만 고를 수 있습니다. 1호와 제2부는 모든 제품에 적용됩니다.','Not applicable can only be chosen for Part I point (2). Point (1) and Part II apply to every product.')}</li><li>${t('제품마다 따로 저장됩니다. 제품을 바꾸려면 위쪽 「내 제품 목록」을 누르십시오.','Saved per product. To switch products, use "My products" above.')}</li></ul></div>`}
function asideCalc(){if(cur==='calc-cvss')return cvAside();if(cur==='calc-change')return `<div class="box"><h3>${t('한눈에','At a glance')}</h3><ul><li>${t('기준 1: 출시 때 평가한 의도된 목적이 바뀌는가','Test 1: does the intended purpose assessed at release change?')}</li><li>${t('기준 2: 위험평가에 없던 위험이 생기거나 커져 부속서 I 제1부 충족에 영향을 주는가','Test 2: do new or increased risks outside the risk assessment affect compliance with Annex I Part I?')}</li><li>${t('둘 중 하나라도 해당하면 실질적 변경','Either one makes it a substantial modification')}</li></ul></div><div class="box"><h3>${t('가이던스 사례','Examples from the guidance')}</h3><ul><li>${t('해당: 로그인 유지 기능을 넣으면서 인증 토큰을 기기에 저장(사례 44)','Yes: a "remember me" login that stores authentication tokens locally (example 44)')}</li><li>${t('해당: 진단 로그를 암호화하지 않고 저장하는 기능 추가(사례 45)','Yes: a logging feature that stores sensitive data unencrypted (example 45)')}</li><li>${t('해당 안 됨: 입력값 검증 오류를 고친 보안 업데이트(사례 46)','No: a security update fixing an input validation error (example 46)')}</li><li>${t('해당 안 됨: 처음부터 위험평가에 넣어 둔 그룹 채팅 기능(사례 42)','No: a group chat feature already covered by the risk assessment (example 42)')}</li></ul></div><div class="box"><h3>${t('알아 두기','Good to know')}</h3><ul><li>${t('결과는 판단을 돕는 것이며, 변경마다 개별로 판단해야 합니다.','The result supports your decision; every change must be assessed case by case.')}</li><li>${t('이 사이트는 이해를 돕기 위한 참고용이며 법률 자문이 아닙니다.','This site is for reference only and is not legal advice.')}</li></ul></div>`;if(cur==='calc-support')return `<div class="box"><h3>${t('한눈에','At a glance')}</h3><ul><li>${t('지원 기간: 예상 사용 기간 반영, 최소 5년','Support period: reflects expected use, at least 5 years')}</li><li>${t('보안 업데이트: 낸 날부터 10년 또는 남은 지원 기간','Security updates: 10 years from release or rest of support')}</li><li>${t('기술문서, DoC, 사용자 정보: 출시 후 10년 또는 지원 기간 중 긴 쪽','Technical documentation, DoC, user information: 10 years after placing or the support period, whichever is longer')}</li></ul></div><div class="box"><h3>${t('알아 두기','Good to know')}</h3><ul><li>${t('소프트웨어를 크게 바꾼 새 버전을 내면 그 버전도 지원 기간을 정해야 합니다(가이던스 128, 133).','A substantially modified software version needs its own declared support period (guidance points 128, 133).')}</li><li>${t('수입자도 EU 적합성 선언서 사본을 같은 기간 보관합니다(제19조 6항).','Importers keep a copy of the EU declaration of conformity for the same period (Art. 19(6)).')}</li></ul></div>`;return `<div class="box"><h3>${t('신고 기한 한눈에','Deadlines at a glance')}</h3><ul>
 <li>${t('24시간: 조기 경보','24 h: early warning')}</li><li>${t('72시간: 취약점 통지 또는 사고 통지','72 h: vulnerability or incident notification')}</li>
 <li>${t('최종 보고: 취약점은 조치 후 14일, 사고는 통지 후 1개월','Final report: 14 days after the fix (vulnerability), one month after the notification (incident)')}</li></ul></div>
 <div class="box"><h3>${t('용어 쉽게 보기','Key terms')}</h3><ul>
 <li>${t('<b>조정자 CSIRT</b>: 회원국이 지정한 사이버보안 사고 대응팀. 신고를 받는 창구','<b>CSIRT coordinator</b>: the incident response team designated by a Member State that receives notifications')}</li>
 <li>${t('<b>ENISA</b>: EU 사이버보안청','<b>ENISA</b>: the EU Agency for Cybersecurity')}</li>
 <li>${t('<b>단일 보고 플랫폼</b>: ENISA가 운영하는 CRA 신고 시스템(제16조)','<b>Single reporting platform</b>: the CRA reporting system run by ENISA (Art. 16)')}</li></ul></div>`}
let PF='';
function psum(id){const keep=S;S=P.items[id].S;let o;try{
 const sv=scopeVerdict(),k=coreClass(),a=allowed(),K=CLS();
 const all=inScope()?docGroups().flatMap(g=>g.items):[],n=all.filter(x=>S.docs[x.id]).length;
 const rr=S.rep&&S.rep.aware?repRows():null,nx=rr?rr.filter(x=>x.d&&x.d>Date.now()).sort((x,y)=>x.d-y.d)[0]:null;
 o={scope:sv.v==='wait'?null:sv.h,sv:sv.v,cls:offScope()?t('해당 없음','Not applicable'):!k||k==='pending'?null:K[k].t,asm:offScope()?t('해당 없음','Not applicable'):!a||!a.m.length?null:a.m.includes('A')?t('자체 평가 가능','Self-assessment allowed'):t('인증기관 평가 필요','Notified body required'),docs:all.length?n+' / '+all.length:null,rep:rr?(nx?nx.k+': '+fmtD(nx.d):rr.some(x=>!x.d)?t('최종 보고 기한 미정','Final report date not set'):t('신고 기한 모두 지남','All deadlines passed')):null}
 }finally{S=keep}return o}
function pgridHTML(){
 const f=PF.trim().toLowerCase();
 const all=realIds();if(!all.length)return `<div class="pempty"><b>${t('아직 제품이 없습니다','No products yet')}</b><p>${t('「＋ 새 제품」을 누르거나 판정을 시작하면 여기에 나타납니다. 저장해 둔 파일이 있으면 「파일 불러오기」로 여십시오.','Click "New product" or start an assessment and it will appear here. If you have a saved file, use "Open file".')}</p></div>`;
 const ids=all.sort((a,b)=>(P.items[b].upd||0)-(P.items[a].upd||0)).filter(id=>!f||pn(id).toLowerCase().includes(f));
 if(!ids.length)return `<p class="help">${t('찾는 제품이 없습니다.','No matching products.')}</p>`;
 const pend=t('판정 전','Pending');
 return ids.map(id=>{const m=psum(id),it=P.items[id];return `<div class="pcard${id===P.cur?' cur':''}">
  <div class="pch"><b>${esc(pn(id))}</b>${id===P.cur?`<span class="tag">${t('지금 보는 제품','Current')}</span>`:''}</div>
  <div class="pcu">${t('마지막 수정','Last edited')}: ${it.upd?fmtD(new Date(it.upd)):'-'}</div>
  <dl class="pcs"><dt>${t('적용 대상','Scope')}</dt><dd class="${m.sv==='ok'?'ok':m.sv==='no'?'no':''}">${m.scope||pend}</dd>
  <dt>${t('등급','Class')}</dt><dd>${m.cls||pend}</dd><dt>${t('평가','Assessment')}</dt><dd>${m.asm||pend}</dd>
  <dt>${t('기술문서','Tech. docs')}</dt><dd>${m.docs||'-'}</dd>${m.rep?`<dt>${t('신고','Reporting')}</dt><dd class="hot">${m.rep}</dd>`:''}</dl>
  <div class="pca"><button type="button" class="btn sm pri" data-act="popen" data-id="${id}">${t('열기','Open')}</button><button type="button" class="btn sm" data-act="pexp" data-id="${id}">${t('파일로 저장','Save to file')}</button><button type="button" class="btn sm pdx" data-act="pdel" data-id="${id}">${t('삭제','Delete')}</button></div></div>`}).join('')}
function asideHome(){
 const ids=realIds().sort((a,b)=>(P.items[b].upd||0)-(P.items[a].upd||0)).slice(0,4);
 return `<div class="box"><h3>${t('최근 제품','Recent products')}</h3>${ids.length?`<ul class="rlist">${ids.map(id=>{const m=psum(id);return `<li><button type="button" class="rbtn" data-act="popen" data-id="${id}"><b>${esc(pn(id))}</b><small>${m.docs?m.cls||m.scope:m.scope||t('판정 전','Pending')}</small></button></li>`}).join('')}</ul>`:`<p class="help">${t('아직 제품이 없습니다.','No products yet.')}</p>`}</div>
 <div class="box"><h3>${t('알아 두기','Good to know')}</h3><ul><li>${t('이 사이트는 이해를 돕기 위한 참고용이며 법률 자문이 아닙니다.','This site is for reference only and is not legal advice.')}</li><li>${t('맨 위 「CRA Pathfinder」를 누르면 언제든 이 화면으로 돌아옵니다.','Click "CRA Pathfinder" at the top to come back here at any time.')}</li></ul></div>`}
const VIEWS={
 scope(){
  const s=S.scope;
  let h=`<h2>${t('1. CRA 적용 대상입니까?','1. Is the product in scope of the CRA?')}</h2><p class="lead">${t('제품이 CRA 범위에 드는지부터 봅니다. 하나라도 범위 밖 답이 나오면 그 자리에서 결과가 바뀝니다. 고른 답을 한 번 더 누르면 선택이 풀립니다.','First check whether the product falls within the CRA. Any out-of-scope answer changes the result right away. Click a selected answer again to clear it.')}</p>`;
  h+=SCOPE_Q().map(x=>q(x,s[x.k],'scope.'+x.k)).join('');
  return h+vbox(scopeVerdict())+nav(0);
 },
 rdps(){
  let h=`<h2>${t('2. 원격 데이터 처리(RDPS)가 있습니까?','2. Does it have remote data processing (RDPS)?')}</h2><p class="lead">${t('RDPS는 제품과 떨어진 곳에서 데이터를 처리하는 부분(서버, 클라우드 등)입니다. 아래 세 조건을 모두 만족하면 제품의 일부로 보고, 제품과 똑같이 CRA 요구사항을 지켜야 합니다(제3조 2호). 제품에 딸린 서버, 앱 백엔드를 하나씩 넣어 판정해 보십시오.','A remote data processing solution (RDPS) is the part that processes data away from the product (servers, cloud, etc.). If all three conditions below are met, it is part of the product and must meet the CRA requirements just like the product (Art. 3(2)). Add each server or app back end that belongs to the product and assess it.')}</p>`;
  h+=`<div class="ex"><div class="y"><b>${t('RDPS에 해당하는 예','Examples of RDPS')}</b>${t('제조사 클라우드로 기기를 원격 제어하는 기능(전문 12), 모바일 앱이 제조사가 만든 API나 DB에 접속해야 동작하는 경우(전문 11), 원격 진단, 텔레매틱스 서버, 업데이트 자동 배포(OTA)나 단말 인증, 사용자 등록, 설정을 처리하는 서버처럼 제품 기능에 꼭 필요한 제조사 서버(위원회 가이던스 190항)','Remote control of a device through the manufacturer\'s cloud (Recital 12), a mobile app that needs an API or database provided by the manufacturer (Recital 11), and manufacturer servers needed for product functions such as remote diagnostics, telematics, automated update distribution (OTA), device authentication, user onboarding or configuration (Commission guidance point 190)')}</div><div class="n"><b>${t('RDPS가 아닌 예','Not RDPS')}</b>${t('제품 기능과 상관없는 회사 홈페이지, 제조사 책임 밖에서 만든 일반 클라우드 서비스(전문 12), 사내 HR, 급여, CRM, CI/CD 같은 내부 시스템, 보안 업데이트를 엣지 서버(CDN)로 퍼뜨려 두는 배포 인프라, 침투 시험 같은 보안 시험 시스템(위원회 가이던스 182항), 통계나 제품 개발용으로 데이터만 모으는 서버','A company website that does not support product functions, general cloud services developed outside the manufacturer\'s responsibility (Recital 12), internal systems such as HR, payroll, CRM and CI/CD pipelines, distribution of security updates to edge locations (CDN), security testing systems such as penetration testing (Commission guidance point 182), and servers that only collect data for statistics or product development')}</div></div>`;
  h+=S.rdps.map((r,i)=>{
   const v=rdpsOne(r);
   const tag=v==='ok'?`<span class="tag t-ok">${t('RDPS 해당','RDPS')}</span>`:v==='no'?`<span class="tag t-no">${t('RDPS 아님','Not RDPS')}</span>`:`<span class="tag t-wait">${t('판정 전','Pending')}</span>`;
   return `<div class="item"><div class="top"><input type="text" id="rd-name-${i}" data-name="${i}" placeholder="${t('이름 (예: 원격 제어 서버, 스마트폰 앱 백엔드)','Name (e.g. remote control server, smartphone app back end)')}" value="${esc(r.name)}" aria-label="${t('원격 처리 이름','Remote processing name')}">${tag}${S.rdps.length>1?`<button class="btn sm" data-del="${i}">${t('삭제','Delete')}</button>`:''}</div>${RDPS_Q().map(([k,qt])=>`<div class="qq"><p>${qt}</p><div class="row2"><button class="opt${r[k]===true?' sel':''}" data-rd="${i}" data-k="${k}" data-v="1"><span class="dot"></span><span>${t('예','Yes')}</span></button><button class="opt${r[k]===false?' sel':''}" data-rd="${i}" data-k="${k}" data-v="0"><span class="dot"></span><span>${t('아니오','No')}</span></button></div></div>`).join('')}</div>`;
  }).join('');
  h+=`<button class="btn" data-act="addrd">${t('+ 원격 처리 하나 더 판정','+ Assess another remote processing')}</button>`;
  const n=S.rdps.filter(r=>rdpsOne(r)==='ok').length;
  h+=`<div style="height:14px"></div>`+vbox(n?{v:'ok',h:t(`RDPS ${n}개를 제품 범위에 포함해야 합니다`,`${n} RDPS must be included in the product scope`),p:t('이 서버, 클라우드도 위험평가, 취약점 처리, 기술문서 작성 대상입니다. 단, 제조사 전체 IT 시스템 보안까지 요구하는 것은 아닙니다(전문 11).','These servers and cloud services are covered by the risk assessment, vulnerability handling and technical documentation. This does not extend to the security of the manufacturer\'s IT systems as a whole (Recital 11).')}:S.rdps.every(r=>rdpsOne(r)==='no')?{v:'no',h:t('제품에 포함할 RDPS가 없습니다','No RDPS to include in the product'),p:t('세 조건 중 하나라도 "아니오"면 RDPS가 아닙니다. 판정 근거는 기술문서에 남겨 두십시오.','If any of the three conditions is "No", it is not RDPS. Record the reasoning in the technical documentation.')}:{v:'wait',h:t('세 질문에 모두 답하면 판정이 나옵니다','Answer all three questions to see the result'),p:''});
  return h+nav(1);
 },
 core(){
  const c=S.core,K=CLS();
  let h=`<h2>${t('3. 핵심 기능이 중요 제품, 핵심 제품에 해당합니까?','3. Is its core functionality that of an important or critical product?')}</h2><p class="lead">${t('제품의 "핵심 기능", 즉 제품을 사는 주된 이유가 되는 기능이 아래 목록에 있으면 등급이 올라가고 평가가 엄격해집니다(제7조, 제8조). 해당 범주를 누르면 위원회 시행규칙 2025/2392의 기술 설명 요약이 보입니다.','If the product\'s "core functionality", the main reason people buy it, is in the list below, its class goes up and the assessment becomes stricter (Art. 7, Art. 8). Click a category to see a summary of its technical description in Implementing Regulation 2025/2392.')}</p>`;
  h+=`<div class="ex"><div class="n"><b>${t('부품으로 넣은 것은 따지지 않음','Integrated components do not count')}</b>${t('뉴스 앱에 내장 브라우저를 넣어도 뉴스 앱이 브라우저 등급이 되지는 않습니다(제7조 1항, 시행규칙 전문 3).','Integrating an embedded browser into a news app does not make the news app a browser (Art. 7(1), IR Recital 3).')}</div><div class="n"><b>${t('기능이 있다고 다 해당되지 않음','Having a function is not enough')}</b>${t('스마트폰은 OS와 비밀번호 관리자를 품고 있지만 핵심 기능이 아니라서 해당 안 됩니다(시행규칙 전문 5).','A smartphone contains an operating system and a password manager, but those are not its core functionality (IR Recital 5).')}</div><div class="y"><b>${t('부가 기능이 있어도 핵심은 그대로','Extra functions do not change the core')}</b>${t('OS에 계산기가 들어 있어도, 라우터에 방화벽이 들어 있어도 각각 OS, 라우터입니다(시행규칙 전문 4).','An operating system with a calculator is still an operating system, and a router with a firewall is still a router (IR Recital 4).')}</div></div>`;
  h+=`<button class="opt${c.cat==='none'?' sel':''}" data-cat="none" style="margin-bottom:14px"><span class="dot"></span><span><b>${t('해당하는 범주가 없습니다','None of these categories')}</b><small>${t('대부분의 제품(예: 농기계, 일반 가전, 산업 장비)은 여기에 해당합니다.','Most products (e.g. agricultural machinery, ordinary appliances, industrial equipment) belong here.')}</small></span></button>`;
  h+=`<input type="search" id="cat-filter" placeholder="${t('범주 찾기 (예: 모뎀, 부트, MCU)','Find a category (e.g. modem, boot, MCU)')}" value="${esc(S.cf||'')}" aria-label="${t('범주 찾기','Find a category')}"><div class="cats">${catsHTML()}</div>`;
  if(c.cat&&c.cat!=='none'){
   h+=`<div style="height:14px"></div>`+q({t:t('그 기능이 제품 전체의 주된 목적입니까?','Is that function the main purpose of the product as a whole?'),ref:t('제7조 1항','Art. 7(1)'),help:t('제품 홍보 자료, 사용 설명서, 기술문서에서 이 제품을 무엇이라고 소개하는지 보면 판단이 쉽습니다.','Look at how the product is described in its marketing material, instructions for use and technical documentation.'),o:[['core',t('예, 그게 이 제품의 핵심 기능입니다','Yes, that is the core functionality of this product'),t('예: 라우터 제조사가 파는 라우터, MCU 제조사가 파는 보안 MCU','e.g. a router sold by a router maker, a secure MCU sold by an MCU maker')],['part',t('아니오, 더 큰 제품 안에 부품으로 들어 있을 뿐입니다','No, it is only a component inside a larger product'),t('예: 블랙박스 안의 통신 모듈, 기기 안의 RTOS','e.g. a communication module in a dashcam, an RTOS in a device')]]},c.role,'core.role');
  }
  const k=coreClass();
  const v=!k||k==='pending'?{v:'wait',h:t('범주를 고르면 등급이 나옵니다','Pick a category to see the class'),p:''}:k==='D'?{v:'ok',h:t('기본(일반) 제품입니다','Default product'),p:c.cat&&c.cat!=='none'?t('해당 기능이 부품으로만 들어 있으므로 제품 전체는 기본 등급입니다. 그래도 제품 전체가 필수 요구사항을 충족해야 하므로, 들어간 부품의 보안도 함께 평가하십시오(시행규칙 전문 3).','The function is only present as a component, so the product as a whole is a default product. The whole product must still meet the essential requirements, so assess the security of the integrated components too (IR Recital 3).'):t('부속서 III, IV 범주에 해당하지 않으므로 기본 등급입니다. 적합성 평가는 자체 평가(모듈 A)로 할 수 있습니다.','It is not in any Annex III or IV category, so it is a default product. Conformity can be assessed by self-assessment (Module A).')}:{v:'hot',h:t(K[k].t+'입니다',K[k].t),p:t('제품 자체의 핵심 기능이 '+esc(catName(CATS.find(x=>x.id===c.cat)))+'에 해당합니다. 다음 단계에서 쓸 수 있는 적합성 평가 절차를 확인하십시오.','The core functionality of the product itself matches "'+esc(catName(CATS.find(x=>x.id===c.cat)))+'". Check the available conformity assessment procedures in the next step.')};
  return h+`<div style="height:14px"></div>`+vbox(v)+nav(2);
 },
 conformity(){
  const k=coreClass(),c=S.conf,K=CLS();
  let h=`<h2>${t('4. 어떤 적합성 평가를 따라야 합니까?','4. Which conformity assessment applies?')}</h2><p class="lead">${t('CRA는 4가지 평가 절차를 정해 두고, 제품 등급에 따라 쓸 수 있는 것이 달라집니다(제32조, 부속서 VIII). 막대는 인증기관(제3자)이 얼마나 깊이 관여하는지를 나타냅니다.','The CRA sets four procedures, and which ones you may use depends on the product class (Art. 32, Annex VIII). The bar shows how deeply a notified body (third party) is involved.')}</p>`;
  if(!k||k==='pending')return h+vbox({v:'wait',h:t('먼저 3단계에서 등급을 정해 주십시오','First determine the class in step 3'),p:''})+nav(3);
  h+=`<div class="q"><h3>${t('판정된 등급','Determined class')} <span class="lvl ${K[k].c}">${K[k].t}</span></h3></div>`;
  if(k==='I'||k==='II')h+=q({t:t('무료 오픈소스 제품입니까?','Is it free and open-source software?'),ref:t('제32조 5항','Art. 32(5)'),help:t('무료 오픈소스(FOSS) 제품이면서 출시할 때 기술문서를 공개하면 자체 평가도 쓸 수 있습니다.','If the product is free and open-source software (FOSS) and its technical documentation is made public when placed on the market, self-assessment is also allowed.'),o:[['y',t('예, 무료 오픈소스이고 기술문서를 공개합니다','Yes, it is FOSS and we publish the technical documentation'),''],['n',t('아니오','No'),'']]},c.foss,'conf.foss');
  if(k==='I'&&c.foss!=='y')h+=q({t:t('조화 표준을 필수 요구사항 전체에 적용합니까?','Do you apply harmonised standards to all essential requirements?'),ref:t('제32조 2항, 제27조','Art. 32(2), Art. 27'),help:t('EU 관보(OJ)에 게재된 CRA 조화 표준, 위원회 공통 규격, 또는 EUCC(substantial 이상) 중 하나를 부속서 I 요구사항 전부에 적용하는지 묻습니다. 일부만 적용하거나 아직 표준이 없으면 "아니오"입니다. 2026년 12월 기준 EU 관보에 실린 CRA 조화 표준은 아직 없어서, 지금은 대부분 "아니오"가 되어 인증기관 평가를 받아야 합니다. 출시 시점에 관보 게재 여부를 다시 확인하십시오.','This asks whether CRA harmonised standards published in the Official Journal, Commission common specifications, or EUCC (at least "substantial") are applied to all Annex I requirements. If only partly applied, or no such standard exists yet, answer "No". As of December 2026 no CRA harmonised standard has been cited in the Official Journal, so for now the answer is mostly "No" and a notified body assessment is required. Check the Official Journal again at launch.'),o:[['y',t('예, 전부 적용합니다','Yes, applied in full'),''],['n',t('아니오, 일부만 적용하거나 적용할 표준이 없습니다','No, applied in part or no standard available'),'']]},c.hs,'conf.hs');
  const a=allowed(),M=MODS();
  h+=`<div class="mods">${M.map(m=>{const ok=a.m.includes(m.id);return `<div class="mod ${a.m.length?(ok?'yes':'nope'):''}"><div><h4>${ok?'✓ ':''}${m.t}</h4><p>${m.d}</p></div><div><div class="meter"><span style="width:${m.lv}%"></span></div><small>${m.lt}</small></div></div>`}).join('')}</div>`;
  h+=`<div style="height:14px"></div>`+vbox(a.m.length?{v:a.m.includes('A')?'ok':'hot',h:a.m.includes('A')?t('자체 평가(모듈 A)로 진행할 수 있습니다','Self-assessment (Module A) is allowed'):t('인증기관(제3자) 평가가 필요합니다','A notified body (third-party) assessment is required'),p:a.why+(a.m.includes('A')?'':`<br><br>${t('2026년 12월 28일 기준 EU 공식 목록에 등록된 CRA 인증기관은 아직 없습니다. 그래도 제3자 평가 의무가 없어지지는 않습니다(제32조 2항, 3항, 4항). 출시 일정을 잡을 때 목록을 다시 확인하십시오.','As of 28 December 2026 no CRA notified body is on the official EU list. This does not remove the third-party assessment requirement (Art. 32(2), (3), (4)). Check the list again when planning your launch.')} <a href="${NBURL}" target="_blank" rel="noopener">${t('CRA 인증기관 목록 보기','See the list of CRA notified bodies')}</a>`)}:{v:'wait',h:t('질문에 답하면 결과가 나옵니다','Answer the question to see the result'),p:a.why});
  return h+nav(3);
 },
 docs(){
  const a=allowed(),M=MODS(),D=S.docs||(S.docs={});
  const it=x=>`<label class="di${D[x.id]?' on':''}"><input type="checkbox" data-doc="${x.id}"${D[x.id]?' checked':''}><span><b>${x.t}</b><small>${x.e}</small>${x.tip?`<em>${x.tip}</em>`:''}</span></label>${evBox(x)}`;
  const grp=g=>`<div class="dg"><h3>${g.t}<span class="ref">${g.ref}</span></h3>${g.note?`<p class="help">${g.note}</p>`:''}${g.items.map(it).join('')}</div>`;
  let h=`<h2>${t('5. 기술문서 증적 목록표','5. Technical documentation evidence register')}</h2><p class="lead">${t('기술문서는 어떤 적합성 평가 절차로 가든 똑같이 갖춰야 하는 공통 증적입니다. 제31조와 부속서 VII이 정한 최소 항목을 제품 특성(하드웨어, RDPS 등)에 맞춰 보여 줍니다. 준비한 항목은 체크하고, 항목마다 문서 이름, 보관 위치, 담당자를 적어 증적 목록표로 쓰십시오. 기술문서는 출시 전에 만들고 지원 기간 동안 계속 갱신하며, EU 적합성 선언서와 함께 출시 후 10년 또는 지원 기간 중 더 긴 기간 동안 보관합니다(제31조 2항, 제13조 13항).','The technical documentation is the common evidence you need whichever conformity assessment procedure you use. Below are the minimum contents set by Article 31 and Annex VII, adjusted to your product (hardware, RDPS, etc.). Tick the items you have ready. Record the document name, location and owner under each item to use the list as an evidence register. It is drawn up before placing on the market, kept up to date during the support period, and kept with the EU declaration of conformity for 10 years after placing on the market or for the support period, whichever is longer (Art. 31(2), Art. 13(13)).')}</p>`;
  if(!inScope())return h+vbox({v:'wait',h:t('CRA 적용 대상 제품만 해당합니다','Applies only to products in scope of the CRA'),p:t('1단계 「적용 대상」의 질문에 답해 「CRA 적용 대상」으로 판정되면 증적 목록표가 여기에 나옵니다.','Answer the questions in step 1 (Scope). Once the product is in scope, the evidence register appears here.')+`<br><a class="btn pri" style="margin-top:12px" href="#scope">${t('1단계로 가기','Go to step 1')}</a>`})+nav(4);
  const G=docGroups(),all=G.flatMap(g=>g.items),n=all.filter(x=>D[x.id]).length;
  h+=`<div class="prog"><div class="meter"><span style="width:${all.length?Math.round(n*100/all.length):0}%"></span></div><b>${t(`기술문서 ${n} / ${all.length} 준비됨`,`Technical documentation: ${n} of ${all.length} ready`)}</b></div><p class="help">${t('항목 아래 「적기」를 누르면 문서 이름, 보관 위치, 담당자, 상태를 적을 수 있습니다. 맨 아래에서 엑셀 표로 내보냅니다.','Click "Edit" under an item to record the document name, location, owner and status. Export everything to Excel at the bottom.')}</p>`;
  h+=G.map(grp).join('');
  h+=`<h3 class="ext">${t('적합성 평가 절차별 추가 서류','Extra documents for the conformity assessment procedure')}</h3><p class="help">${t('기술문서와 별도로, 고른 평가 절차를 진행하면서 생기거나 인증기관에 내는 서류입니다. 기술문서 항목은 바뀌지 않습니다.','Separate from the technical documentation, these are the documents created during, or submitted for, the chosen procedure. The technical documentation items above do not change.')}</p>`;
  if(a&&a.m.length)h+=q({t:t('어떤 적합성 평가 절차로 진행할 예정입니까?','Which conformity assessment procedure will you use?'),ref:t('제32조, 부속서 VIII','Art. 32, Annex VIII'),help:t('4단계에서 쓸 수 있다고 나온 절차만 보입니다.','Only the procedures allowed in step 4 are shown.'),o:a.m.map(id=>[id,M.find(m=>m.id===id).t,''])},S.conf.mod||null,'conf.mod');
  else h+=vbox({v:'wait',h:t('4단계에서 적합성 평가 절차를 먼저 확인해 주십시오','Finish step 4 first'),p:''});
  if(G.mod)h+=grp(G.mod);
  h+=`<div class="nav"><button class="btn" data-act="copydocs">${t('목록 복사','Copy list')}</button><button class="btn pri" data-act="xlsdocs">${t('증적 목록표 엑셀로 내보내기','Export evidence register to Excel')}</button></div>`;
  return h+nav(4);
 },
 'make-tpl'(){
  const L=TPLS();
  return `<h2>${t('문서 템플릿','Document templates')}</h2><p class="lead">${t('CRA가 요구하거나 대응에 도움이 되는 문서의 초안을 만듭니다. 칸을 채우면 초안이 바로 만들어지고, 이미 입력한 판정, 계산기, 체크리스트, 선언서 값은 자동으로 가져옵니다. 모두 이 제품 이름으로 저장됩니다.','Drafts of documents the CRA requires or that help you comply. Fill in the fields and the draft is built instantly; values you already entered in the assessment, calculators, checklists and declaration are reused. Everything is saved under this product.')}</p>
  ${[['pub',t('사용자와 외부에 공개하는 문서','Documents for users and the public')],['int',t('당국 제출과 기술문서용','For authorities and the technical documentation')],['sup',t('부품사와 함께 쓰는 문서','Shared with component suppliers')]].map(([g,gt])=>`<h3 class="hsec">${gt}</h3><div class="hcards tcards">${[...(g==='int'?[{id:'make-doc',t:t('EU 적합성 선언서','EU declaration of conformity'),ref:t('부속서 V, 부속서 VI','Annex V, Annex VI')}]:[]),...L].filter(x=>TPM[x.id][0]===g).map(x=>{const n=Object.values(x.id==='make-doc'?(S.dc||{}):TP(x.id)).filter(Boolean).length;return `<a class="hcard" href="#${x.id}" style="--dc:${TPM[x.id][1]}"><span class="tth" aria-hidden="true"><span class="tpg"><span class="tpb"><svg viewBox="0 0 24 24">${TPM[x.id][2]}</svg></span><u></u><u></u><u></u><u></u></span></span><b>${x.t}</b><p>${x.ref}</p><p class="tds">${TDS()[x.id]}</p><span class="hgo">${n?t('이어서 작성','Continue'):t('만들기','Create')} →</span></a>`}).join('')}</div>`).join('')}`;
 },
 'make-report'(){
  const rp=S.rp||(S.rp={});
  const f=(k,l,ph)=>`<label class="dcf"><span>${l}</span><input type="text" data-rp="${k}" value="${esc(rp[k]||'')}" placeholder="${esc(ph||'')}" maxlength="120"></label>`;
  let h=`<h2>${t('판정 결과 보고서','Assessment report')}</h2><p class="lead">${t('이 제품의 판정 결과와 준비 현황을 회사 내부 검토용 보고서 양식으로 정리합니다. 아래 칸은 표지에 들어가며, 「인쇄 또는 PDF 저장」에서 프린터를 「PDF로 저장」으로 고르면 파일로 남길 수 있습니다.','The assessment results and readiness for this product in a formal report for internal review. The fields below go on the cover block. Use "Print or save as PDF" and choose "Save as PDF" to keep a file.')}</p>`;
  h+=`<div class="q dcform">${f('co',t('회사명','Company'))}${f('no',t('문서 번호','Document no.'),'CRA-RPT-001')}${f('by',t('작성자','Prepared by'))}${f('dept',t('작성 부서','Department'))}</div>`;
  h+=`<div class="nav" style="margin:0 0 16px"><span></span><button class="btn pri" data-act="printdoc">${t('인쇄 또는 PDF 저장','Print or save as PDF')}</button></div>`;
  return h+`<div id="rp-out">${rptHTML()}</div>`;
 },
 'make-doc'(){
  const d=S.dc||(S.dc={});if(d.pname==null&&P.items[P.cur].name)d.pname=P.items[P.cur].name;
  const L=d.lang||'en',k=coreClass(),sv=scopeVerdict();
  let h=`<p class="tback"><a href="#make-tpl">← ${t('템플릿 목록','All templates')}</a></p><h2>${t('EU 적합성 선언서(DoC) 초안','EU declaration of conformity (DoC) draft')}</h2><p class="lead">${t('부속서 V의 구성대로 EU 적합성 선언서 초안을 만듭니다. 칸을 채우면 아래 초안에 바로 반영되고, 이 제품 이름으로 자동 저장됩니다. 적합성 평가 절차는 판정 5단계에서 고른 절차를 씁니다. 선언서는 적합성 평가로 요구사항 충족이 입증된 뒤에 작성하며, 출시하는 회원국이 요구하는 언어로 제공해야 합니다(제13조 12항, 제28조 2항).','Build a draft EU declaration of conformity following the Annex V structure. What you type appears in the draft below and is saved under this product. The procedure comes from step 5 of the assessment. Draw up the declaration only after conformity has been demonstrated, and provide it in the languages required by the Member States where the product is placed or made available (Art. 13(12), Art. 28(2)).')}</p>`;
  if(sv.v==='no')h+=vbox({v:'warn',h:t('판정 결과 CRA 대상이 아닙니다','The assessment says the product is out of scope'),p:t('CRA 대상이 아니면 CRA에 따른 선언서는 필요 없습니다. 판정 1단계를 다시 확인하십시오.','No CRA declaration is needed for an out-of-scope product. Check step 1 again.')});
  else if(!S.conf||!S.conf.mod)h+=vbox({v:'wait',h:t('적합성 평가 절차가 아직 정해지지 않았습니다','No conformity assessment procedure chosen yet'),p:t('판정 5단계 「기술문서」에서 절차를 고르면 7번 항목이 자동으로 채워집니다.','Choose the procedure in step 5 (Technical documentation) to fill point 7 automatically.')});
  h+=`<div class="q"><h3>${t('초안 언어','Draft language')}</h3><div class="seg"><button type="button" data-dcl="en" aria-pressed="${L==='en'}">English</button><button type="button" data-dcl="ko" aria-pressed="${L==='ko'}">${t('한국어 (참고용 번역)','Korean (reference translation)')}</button></div><p class="help">${t('제출용은 영어 등 회원국이 요구하는 언어로 만드십시오. 한국어는 내용 확인용입니다.','Use English or another language required by the Member State for the real document. Korean is for internal review only.')}</p></div>`;
  h+=`<div class="q dcform">${DCF().map(([k,l,ph,ty])=>`<label class="dcf${ty===2?' wide':''}"><span>${l}</span>${ty===2?`<textarea data-dc="${k}" rows="2" placeholder="${esc(ph)}">${esc(d[k]||'')}</textarea>`:`<input type="${ty===3?'date':'text'}" data-dc="${k}" value="${esc(d[k]||'')}" placeholder="${esc(ph)}">`}</label>`).join('')}${sigBox()}</div>`;
  h+=`<h3 class="hsec">${t('초안 미리 보기','Draft preview')}</h3><div id="dc-out">${dcOut()}</div>`;
  h+=`<div class="nav"><button class="btn" data-act="clr" style="border-style:dashed">${t('입력 지우기','Clear inputs')}</button><button class="btn" data-act="printdoc">${t('인쇄 또는 PDF 저장','Print or save as PDF')}</button><button class="btn pri" data-act="copydc">${t('초안 복사','Copy draft')}</button></div>`;
  return h;
 },
 'chk-anx1'(){
  let h=`<h2>${t('부속서 I 필수 요구사항 체크리스트','Annex I essential requirements checklist')}</h2><p class="lead">${t('CRA가 모든 제품에 요구하는 보안 요구사항(제1부)과 취약점 처리 요구사항(제2부)을 하나씩 점검합니다. 항목마다 상태를 고르고 증적 위치를 적어 두면 이 제품 이름으로 자동 저장됩니다. 관보에 인용된 조화 표준이 아직 없어 표준 적용만으로 적합성을 추정받을 수 없으므로, 각 요구사항을 어떻게 충족했는지 기술문서에 직접 설명해야 합니다.','Check, one by one, the security requirements (Part I) and vulnerability handling requirements (Part II) that the CRA sets for every product. Choose a status and note where the evidence is; it is saved automatically under this product. As no harmonised standards are cited in the Official Journal yet, there is no presumption of conformity from standards, so the technical documentation must explain directly how each requirement is met.')}</p>`;
  h+=`<div id="chk-top">${chkTop()}</div>`;
  h+=ANX1().map(g=>`<div class="dg"><h3>${g.t}<span class="ref">${g.ref}</span></h3><p class="help">${g.note}</p>${g.items.map(chkItem).join('')}</div>`).join('');
  h+=`<div class="nav"><button class="btn" data-act="chkclr" style="border-style:dashed">${t('체크 모두 지우기','Clear all')}</button><span></span><button class="btn" data-act="copychk">${t('목록 복사','Copy list')}</button><button class="btn pri" data-act="xlschk">${t('엑셀로 내보내기','Export to Excel')}</button></div>`;
  return h;
 },
 'chk-anx2'(){
  let h=`<h2>${t('부속서 II 사용자 정보 체크리스트','Annex II user information checklist')}</h2><p class="lead">${t('제품과 함께 사용자에게 주어야 하는 정보와 안내(사용 설명서 등)에 부속서 II의 최소 항목이 다 들어 있는지 점검합니다. 이 정보는 출시 후 10년 또는 지원 기간 중 긴 기간 동안 사용자와 당국이 볼 수 있게 두어야 합니다(제13조 18항).','Check that the information and instructions supplied with the product (user manual, etc.) contain every minimum item of Annex II. Keep them available to users and authorities for 10 years after placing on the market or the support period, whichever is longer (Art. 13(18)).')}</p>`;
  h+=`<div id="chk-top">${chkTop()}</div>`;
  h+=ANX2().map(g=>`<div class="dg"><h3>${g.t}<span class="ref">${g.ref}</span></h3><p class="help">${g.note}</p>${g.items.map(chkItem).join('')}</div>`).join('');
  h+=`<div class="nav"><button class="btn" data-act="chkclr" style="border-style:dashed">${t('체크 모두 지우기','Clear all')}</button><span></span><button class="btn" data-act="copychk">${t('목록 복사','Copy list')}</button><button class="btn pri" data-act="xlschk">${t('엑셀로 내보내기','Export to Excel')}</button></div>`;
  return h;
 },
 'calc-cvss'(){return cvView()},
 'calc-change'(){
  const u=S.sm||(S.sm={}),v=smRes(),T=smTodo();
  let h=`<h2>${t('실질적 변경 판정','Substantial modification check')}</h2><p class="lead">${t('이미 출시한 제품을 업데이트하거나 고칠 때, 그 변경이 「실질적 변경」인지 판정합니다. 실질적 변경이면 새 제품을 출시하는 것과 같이 다시 평가해야 합니다. 기준은 제3조 30호와 <a href="https://eur-lex.europa.eu/eli/C/2026/6013/oj" target="_blank" rel="noopener" style="color:var(--pink)">위원회 가이던스 4장 ↗</a>입니다.','When you update or modify a product already on the market, check whether the change is a "substantial modification". If it is, the product must be assessed again like a new one. Based on Article 3(30) and <a href="https://eur-lex.europa.eu/eli/C/2026/6013/oj" target="_blank" rel="noopener" style="color:var(--pink)">section 4 of the Commission guidance ↗</a>.')}</p>`;
  h+=`<div class="q"><h3>${t('변경 내용','The change')}</h3><p class="help">${t('판정 기록에 남길 이름입니다. 변경마다 판정하고 결과를 복사해 보관하십시오.','A name for your record. Check each change separately, then copy and file the result.')}</p><div class="dcf"><input type="text" data-sm="nm" maxlength="200" value="${esc(u.nm||'')}" placeholder="${t('예: 펌웨어 v2.1, 원격 시동 기능 추가','e.g. firmware v2.1, remote start added')}" aria-label="${t('변경 내용','The change')}"></div></div>`;
  h+=smQs().map(x=>x.grp?`<div class="q"><h3>${x.t}<span class="ref">${x.ref}</span></h3><p class="help">${x.help}</p>${SMR().map(z=>`<div class="smr"><div><b>${z[1]}</b><small>${z[2]}</small></div><div class="seg" role="group" aria-label="${esc(z[1])}">${x.o.map(o=>`<button type="button" data-set="sm.${z[0]}" data-v="${o[0]}" aria-pressed="${u[z[0]]===o[0]}">${o[1]}</button>`).join('')}</div></div>`).join('')}</div>`:q(x,u[x.k]||null,'sm.'+x.k)).join('');
  h+=vbox(v);
  if(T.length)h+=`<div class="q"><h3>${t('해야 할 일','What to do')}</h3><ul class="plain">${T.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
  if(v.r==='yes'||v.r==='no')h+=`<div class="q"><h3>${t('판단 근거 메모','Reasoning')}</h3><p class="help">${t('당국이 물으면 설명할 수 있도록 왜 그렇게 답했는지 적어 두십시오. 복사할 때 함께 들어갑니다.','Note why you answered this way so you can explain it to an authority. Included when you copy the result.')}</p><div class="dcf"><textarea rows="3" data-sm="note" maxlength="2000" aria-label="${t('판단 근거 메모','Reasoning')}">${esc(u.note||'')}</textarea></div></div>`;
  h+=`<div class="nav"><button class="btn" data-act="clr" style="border-style:dashed">${t('입력 지우기','Clear inputs')}</button><button class="btn pri" data-act="copysm">${t('결과 복사','Copy result')}</button></div>`;
  return h;
 },
 'calc-support'(){
  const u=S.sup||(S.sup={});
  const inp=(k,lab,help,type,extra)=>`<div class="q"><h3>${lab}</h3>${help?`<p class="help">${help}</p>`:''}<div class="dtrow"><input type="${type}" data-sup="${k}" value="${esc(u[k]||'')}" aria-label="${lab}"${extra||''}>${type==='number'?`<span>${t('년','years')}</span>`:''}</div></div>`;
  let h=`<h2>${t('지원 기간, 보관 기한 계산기','Support period and retention calculator')}</h2><p class="lead">${t('출시일, 예상 사용 기간, 지원 기간을 넣으면 지원 종료 시점과 보안 업데이트, 기술문서, 사용자 정보를 언제까지 두어야 하는지 계산합니다. 입력값은 이 제품 이름으로 자동 저장됩니다.','Enter the placing date, expected use time and support period to see when support ends and how long to keep security updates, technical documentation and user information. Inputs are saved under this product.')}</p>`;
  h+=inp('start',t('지원 기간 시작일 (첫 출시일)','Start of the support period (first placing on the market)'),t('보통 제품을 EU 시장에 처음 내놓는 날입니다. 지원 기간을 다른 날부터 세기로 정했다면 그 날을 넣습니다.','Usually the date the product is first placed on the EU market. If you count the support period from another date, use that.'),'date');
  h+=inp('exp',t('예상 사용 기간','Expected use time'),t('사용자가 이 제품을 얼마나 오래 쓸 것으로 예상되는지입니다. 사용자의 합리적 기대, 제품 특성과 용도, 비슷한 제품을 고려합니다(제13조 8항).','How long users are expected to use the product, considering reasonable user expectations, the nature and purpose of the product and similar products (Art. 13(8)).'),'number',' min="1" max="50" step="1" inputmode="numeric"');
  h+=inp('sp',t('정한 지원 기간','Support period you set'),t('예상 사용 기간을 반영해 정합니다. 5년 이상 쓰일 제품은 최소 5년입니다.','Set it to reflect the expected use time. At least five years for products used for five years or more.'),'number',' min="1" max="50" step="1" inputmode="numeric"');
  h+=inp('last',t('마지막 제품 출시일 (선택, 예정일도 가능)','Last unit placed on the market (optional, can be planned)'),t('단종 등으로 마지막 제품을 내놓는 날입니다. 보관 기한 계산에 씁니다.','When the last unit is placed on the market, e.g. at end of production. Used for retention periods.'),'date');
  h+=`<div id="sup-out">${supOut()}</div>`+depHTML();
  h+=`<div class="nav"><button class="btn" data-act="clr" style="border-style:dashed">${t('입력 지우기','Clear inputs')}</button><button class="btn pri" data-act="copysup">${t('결과 복사','Copy results')}</button></div>`;
  return h;
 },
 'calc-report'(){
  const r=S.rep||(S.rep={});
  let h=`<h2>${t('신고 기한 계산기','Reporting deadline calculator')}</h2><p class="lead">${t('악용되는 취약점이나 심각한 사고를 알게 된 시각을 넣으면, 제14조의 조기 경보, 통지, 최종 보고 마감 시각을 계산합니다. 2026년 9월 11일부터 적용되며, 2027년 12월 11일 전에 이미 출시한 제품에도 적용됩니다(제71조 2항, 제69조 3항).','Enter when you became aware of an actively exploited vulnerability or a severe incident to get the Article 14 deadlines for the early warning, the notification and the final report. Applies from 11 September 2026, including to products placed on the market before 11 December 2027 (Art. 71(2), Art. 69(3)).')}</p>`;
  h+=q({t:t('무엇을 신고합니까?','What are you reporting?'),ref:t('제14조 1항, 3항','Art. 14(1), (3)'),help:t('둘 다 해당하면 각각 따로 신고합니다.','If both apply, report each one separately.'),
   o:[['vuln',t('실제로 악용되고 있는 취약점','Actively exploited vulnerability'),t('악의적 행위자가 시스템 소유자 허락 없이 실제로 악용했다는 믿을 만한 증거가 있는 경우(제3조 42호)','There is reliable evidence that a malicious actor has exploited it in a system without the owner\'s permission (Art. 3(42))')],
      ['inc',t('제품 보안에 영향을 주는 심각한 사고','Severe incident affecting product security'),t('중요 데이터나 기능의 가용성, 진정성, 무결성, 기밀성을 해치거나 해칠 수 있는 경우, 또는 제품이나 사용자 시스템에 악성 코드가 들어가거나 실행되었거나 그럴 수 있는 경우(제14조 5항)','It harms or can harm the availability, authenticity, integrity or confidentiality of sensitive or important data or functions, or it has led or can lead to malicious code in the product or in the user\'s systems (Art. 14(5))')]]},r.type||null,'rep.type');
  if(!r.type)return h+vbox({v:'wait',h:t('먼저 신고 대상을 골라 주십시오','Choose what you are reporting first'),p:''});
  const dt=(k,lab,help)=>`<div class="q"><h3>${lab}</h3>${help?`<p class="help">${help}</p>`:''}<div class="dtrow"><input type="datetime-local" data-rep="${k}" value="${esc(r[k]||'')}" aria-label="${lab}"><button type="button" class="btn sm" data-act="repnow" data-k="${k}">${t('지금 시각','Now')}</button>${r[k]?`<button type="button" class="btn sm" data-act="repclr" data-k="${k}" style="border-style:dashed">${t('지우기','Clear')}</button>`:''}</div></div>`;
  h+=dt('aware',t('알게 된 시각','When you became aware'),t('제조사가 그 사실을 알게 된 시각입니다. 내 PC 시간대로 넣으면 됩니다.','The time the manufacturer became aware of it, in your computer\'s time zone.'));
  if(r.type==='vuln')h+=dt('fix',t('조치(보안 업데이트 등)를 내놓은 시각 (나중에 넣어도 됨)','When a fix or mitigation became available (can be added later)'),t('최종 보고는 이 시각부터 14일 안에 냅니다.','The final report is due within 14 days of this.'));
  else h+=dt('notif',t('72시간 사고 통지를 실제로 낸 시각 (나중에 넣어도 됨)','When you actually submitted the 72-hour incident notification (can be added later)'),t('최종 보고는 이 통지를 낸 뒤 1개월 안에 냅니다. 비워 두면 72시간 마감에 냈다고 보고 가장 늦은 날짜를 보여 줍니다.','The final report is due within one month of that notification. If left empty, the latest possible date is shown, assuming it was submitted at the 72-hour deadline.'));
  h+=`<div id="rep-out">${repOut()}</div>`;
  h+=`<div class="q"><h3>${t('함께 챙길 것','Also remember')}</h3><ul class="plain">
   <li>${t('신고는 EU 단일 보고 플랫폼(제16조)으로, EU 내 주된 사업장이 있는 회원국의 조정자 CSIRT에 내며 ENISA도 동시에 받습니다(제14조 7항). EU 사업장이 없으면 대리인, 수입자, 유통업자, 사용자 수가 가장 많은 회원국 순서로 정합니다.','Submit via the EU single reporting platform (Art. 16) to the CSIRT coordinator of the Member State of your main EU establishment; ENISA receives it at the same time (Art. 14(7)). Without an EU establishment, follow the order: authorised representative, importer, distributor, then most users.')}</li>
   <li>${t('영향받는 사용자(필요하면 모든 사용자)에게도 알리고, 사용자가 할 수 있는 조치를 안내합니다(제14조 8항).','Inform the impacted users, and where appropriate all users, including mitigations they can apply (Art. 14(8)).')}</li>
   <li>${t('CSIRT가 요청하면 중간 보고를 냅니다(제14조 6항).','Submit an intermediate report if the CSIRT requests one (Art. 14(6)).')}</li>
   <li>${t('통지나 최종 보고에 들어갈 정보를 이미 냈다면 그 보고는 다시 내지 않아도 됩니다(제14조 2항 b, c, 4항 b, c "이미 제공한 경우 제외").','If the information has already been provided, that report need not be repeated (Art. 14(2)(b), (c) and 14(4)(b), (c): "unless the relevant information has already been provided").')}</li></ul></div>`;
  h+=`<div class="nav"><button class="btn" data-act="clr" style="border-style:dashed">${t('입력 지우기','Clear inputs')}</button><button class="btn pri" data-act="copyrep">${t('기한 복사','Copy deadlines')}</button></div>`;
  return h;
 },
 law(){
  if(LAWID)return lawArticle();
  return `<h2>${t('CRA 원문','CRA text')}</h2><p class="lead">${t('EU 공식 영어 원문(Regulation (EU) 2024/2847)을 조항별로 읽고 찾을 수 있습니다. 판정 화면의 근거 조항 표시를 누르면 여기로 바로 옵니다.','Read and search the official English text of Regulation (EU) 2024/2847 article by article. Click any legal basis badge in the assessment to jump here.')}</p>
  <div class="lsearch"><input type="search" id="lawq" value="${esc(LAWQ)}" placeholder="${t('조항 번호나 단어로 찾기 (예: 14, 제13조 8항, 지원 기간, support period)','Search by article number or word (e.g. 14, Art. 13(8), support period)')}" aria-label="${t('원문 찾기','Search the text')}"></div>
  <div id="lawres">${lawRes()}</div>`+lawSrc();
 },
 roles(){return rolesHTML()},
 home(){
  const cb=!isBlank(P.items[P.cur]),n=realIds().length;
  const card=(href,ic,ti,de,cta,soon)=>soon?`<div class="hcard soon"><span class="hic">${ic}</span><b>${ti}</b><p>${de}</p><em>${t('준비 중','Coming soon')}</em></div>`:`<a class="hcard" href="${href}"><span class="hic">${ic}</span><b>${ti}</b><p>${de}</p><span class="hgo">${cta} →</span></a>`;
  const today=new Date(new Date().toDateString());
  const KD=[['2026-06-11',t('인증기관 지정 규정 시행','Notified body rules apply'),t('제4장','Chapter IV'),'art-35'],['2026-09-11',t('취약점, 사고 신고 의무 시행','Reporting obligations apply'),t('제14조','Art. 14'),'art-14'],['2027-12-11',t('CRA 전면 적용','CRA applies in full'),t('제71조','Art. 71'),'art-71']];
  const kd=KD.map(([d,l,r,id])=>{const n=Math.round((new Date(d)-today)/864e5);const live=n<=0;return `<a class="kd${live?' live':''}" href="#law/${id}"><span class="kst">${live?t('시행 중','In force'):'D-'+n}</span><b class="num">${d.replace(/-/g,'.')}</b><span>${l}</span><small>${r}</small></a>`}).join('');
  let h=`<section class="hero"><p class="eyebrow">${t('EU 사이버 복원력법','EU Cyber Resilience Act')} (Regulation (EU) 2024/2847)</p>
  <h2 class="htitle">${t('내 제품의 CRA 대응,<br>근거 조항과 함께 차근차근','Your product\'s CRA journey,<br>step by step with the legal basis')}</h2>
  <p class="lead">${t('CRA 대상인지, 어떤 등급과 적합성 평가가 필요한지 판정하고, 기술문서와 신고 기한까지 안내합니다. 입력한 내용은 이 브라우저에만 저장됩니다.','Check whether the CRA applies, which class and conformity assessment you need, and what to prepare for technical documentation and reporting. What you enter stays in this browser.')}</p>
  <div class="hcta"><a class="btn pri big" href="#${lastJudge}">${cb?t('판정 이어서 하기','Continue assessment'):t('제품 판정 시작','Start an assessment')} →</a><a class="btn big" href="#guide">${t('CRA 알아보기','About the CRA')}</a></div>
  <form class="hsearch" id="hsearch" role="search"><input id="hq" type="search" placeholder="${t('조문 찾기: 제14조, SBOM, 지원 기간 …','Search the text: Art. 14, SBOM, support period …')}" aria-label="${t('조문 찾기','Search the text')}"><button type="submit" class="btn pri">${t('찾기','Search')}</button></form></section>
  <div class="kds">${kd}</div>
  <h3 class="hsec">${t('무엇을 하시겠습니까?','What would you like to do?')}</h3>`;
  h+=`<div class="hcards">`+
   card('#'+lastJudge,'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>',t('제품 판정','Product assessment'),t('적용 대상, RDPS, 핵심 기능(등급), 적합성 평가, 기술문서까지 6단계로 판정합니다.','Six steps: scope, RDPS, core functionality (class), conformity assessment and technical documentation.'),cb?t('이어서 하기','Continue'):t('시작하기','Start'))+
   card('#products','<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',t('내 제품','My products'),n?t(`저장된 제품 ${n}개의 판정 상태와 신고 기한을 한눈에 봅니다.`,`See the status and deadlines of your ${n} saved product(s).`):t('제품별로 판정을 저장하고, 파일로 저장해 팀원과 주고받습니다.','Save an assessment per product and share it with your team as a file.'),t('목록 보기','View list'))+
   card('#calc-report','<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>',t('계산기','Calculators'),t('제14조 신고 기한과 제13조 지원 기간, 보관 기한을 계산하고, 업데이트가 실질적 변경인지 판정합니다. 취약점의 CVSS 점수도 계산합니다.','Work out the Article 14 reporting deadlines and the Article 13 support and retention periods, check whether an update is a substantial modification, and score vulnerabilities with CVSS.'),t('계산하기','Calculate'))+
   card('#chk-anx1','<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/></svg>',t('체크리스트','Checklists'),t('부속서 I 필수 요구사항과 부속서 II 사용자 정보를 항목별로 점검하고 증적 위치를 적어 둡니다.','Check the Annex I essential requirements and Annex II user information item by item and note where the evidence is.'),t('점검하기','Check'))+
   card('#make-tpl','<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/></svg>',t('문서 만들기','Documents'),t('EU 적합성 선언서, 위험평가 요약서, 사용자 통지문, CVD 정책 등 CRA 문서 초안과 판정 결과 보고서를 만듭니다.','Draft the EU declaration of conformity, risk assessment summary, user notices, CVD policy and more, plus an assessment report.'),t('만들기','Create'))+
   card('#sbom','<svg viewBox="0 0 24 24"><path d="M12 3l8 4.500v9L12 21l-8-4.500v-9z"/><path d="M4 7.500l8 4.500 8-4.500M12 12v9"/></svg>','SBOM',t('SBOM이 무엇이고 왜 필요한지 근거 조항과 함께 보고, 엑셀 목록을 CycloneDX나 SPDX 파일로 바꿉니다.','See what an SBOM is and why the CRA requires it, and turn an Excel list into a CycloneDX or SPDX file.'),t('보기','Open'))+
   card('#guide','<svg viewBox="0 0 24 24"><path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z"/></svg>',t('CRA 알아보기','About the CRA'),t('그림으로 보는 개요, 원문(한국어 번역), 역할별 의무, 표준 현황, ISO 24882 설명, 용어집, 무료 도구 모음, 자주 묻는 질문을 한곳에서 봅니다.','Overview in pictures, the full text, obligations by role, standards status, a guide to ISO 24882, a glossary, free tools and an FAQ.'),t('열어 보기','Open'))+`</div>`;
  h+=`<div class="q"><h3>${t('처음이라면','First time?')}</h3><ol class="plain">
   <li>${t('「제품 판정 시작」을 누르고, 맨 위 「지금 판정 중인 제품」 칸에 제품 이름을 적습니다. 제품이 여러 개면 「＋ 다른 제품 새로 판정」으로 하나씩 만듭니다.','Click "Start an assessment" and name the product in the box at the top. Use "Assess another product" for each additional product.')}</li>
   <li>${t('「제품 판정」에서 질문에 답하며 6단계를 따라갑니다. 답마다 근거 조항이 함께 나옵니다.','Follow the six steps in "Product assessment". Each answer shows its legal basis.')}</li>
   <li>${t('결과 요약을 복사해 기술문서의 판정 근거로 쓰고, 「내 제품」의 「파일로 저장」으로 팀과 나눕니다.','Copy the summary as the basis in your technical documentation, and use "Save to file" under "My products" to share it.')}</li></ol></div>`;
  return h;
 },
 products(){
  const ids=Object.keys(P.items).sort((a,b)=>(P.items[b].upd||0)-(P.items[a].upd||0));
  let h=`<h2>${t('내 제품','My products')}</h2><p class="lead">${t('이 브라우저에 저장된 제품 목록입니다. 카드를 눌러 열고, 파일로 저장해 다른 PC나 팀원에게 옮길 수 있습니다.','Products saved in this browser. Open a card to continue, or save it to a file to move it to another computer or share it with your team.')}</p>`;
  h+=`<div class="plist-top"><input type="search" id="pfilter" value="${esc(PF)}" placeholder="${t('제품 이름 찾기','Search products')}" aria-label="${t('제품 이름 찾기','Search products')}"><button type="button" class="btn pri" data-act="pnew">＋ ${t('새 제품','New product')}</button><button type="button" class="btn" data-act="pimp">${t('파일 불러오기','Open file')}</button></div>`;
  return h+`<div class="pgrid" id="pgrid">${pgridHTML()}</div>`;
 },
 result(){
  const sv=scopeVerdict(),k=coreClass(),a=allowed(),K=CLS(),M=MODS();
  const rd=S.rdps.filter(r=>rdpsOne(r)==='ok');
  const pend=t('판정 미완료','Not yet determined'),wt=sv.v==='wait',na=wt?pend:t('해당 없음 (CRA 대상 아님)','Not applicable (out of CRA scope)'),no=wt?pend:t('해당 없음','Not applicable');
  const rows=[
   [t('적용 대상','Scope'),sv.v==='ok'?`<b>${sv.h}</b><div class="sl">${t('적용되는 의무','Obligations that apply')}</div><ul class="sv">${[t('부속서 I 사이버보안 요구사항','Annex I cybersecurity requirements'),t('기술문서','Technical documentation'),t('적합성 평가','Conformity assessment'),t('EU 적합성 선언, CE 마킹','EU declaration of conformity, CE marking'),t('취약점 처리와 신고','Vulnerability handling and reporting')].map(x=>`<li>${x}</li>`).join('')}</ul>`:`<b>${sv.h}</b>`+(sv.p?`<p class="why">${noNext(sv.p)}</p>`:'')],
   ['RDPS',!inScope()?na:rd.length?rd.map(r=>esc(r.name||t('이름 없음','Unnamed'))).join(', ')+t(' ('+rd.length+'개, 제품 범위에 포함)',' ('+rd.length+', included in the product scope)'):S.rdps.some(r=>rdpsOne(r)==='wait')?pend:t('제품에 포함할 RDPS 없음','No RDPS to include')],
   [t('등급','Class'),!inScope()?no:!k||k==='pending'?pend:K[k].t+(S.core.cat&&S.core.cat!=='none'?' ('+t('범주','category')+': '+esc(catName(CATS.find(x=>x.id===S.core.cat)))+(S.core.role==='part'?t(', 부품으로만 포함',', integrated as a component only'):'')+')':'')],
   [t('적합성 평가','Conformity assessment'),!inScope()?no:!a||!a.m.length?pend:(S.conf.mod&&a.m.includes(S.conf.mod)?`<div class="plan">${t('진행 예정','Planned')}: <b>${M.find(m=>m.id===S.conf.mod).t}</b></div>`:'')+`<div class="sl">${t('쓸 수 있는 절차','Allowed procedures')} (${a.m.length})</div><ul class="sv">${a.m.map(id=>`<li${id===S.conf.mod?' class="on"':''}>${M.find(m=>m.id===id).t}</li>`).join('')}</ul><p class="why">${a.why}</p>`],
   [t('기술문서','Technical documentation'),!inScope()?no:(()=>{const all=docGroups().flatMap(g=>g.items),n=all.filter(x=>S.docs[x.id]).length;const G=docGroups(),x=G.mod?G.mod.items.filter(i=>S.docs[i.id]).length:0;return t(`${all.length}개 항목 중 ${n}개 준비됨`,`${n} of ${all.length} items ready`)+(G.mod?`<p class="why">${t(`절차별 추가 서류: ${G.mod.items.length}개 중 ${x}개`,`Extra documents for the procedure: ${x} of ${G.mod.items.length}`)}</p>`:'')})()]];
  let h=`<h2>${t('판정 결과 요약','Summary of results')}</h2><p class="lead">${t('아래 내용을 복사해서 기술문서의 "CRA 적용 범위 판정" 근거로 쓰거나 팀과 공유하십시오.','Copy the summary below to use as the basis for the CRA scope determination in your technical documentation, or share it with your team.')}</p>`;
  h+=`<div class="sum">${rows.map(r=>`<div class="r"><div class="k">${r[0]}</div><div>${r[1]}</div></div>`).join('')}</div>`;
  h+=`<div class="nav"><button class="btn pri" data-act="copy">${t('결과 복사','Copy result')}</button></div>`;
  if(inScope())h+=`<h2 style="margin-top:30px;font-size:24px">${t('대상 제품이 공통으로 해야 할 일','What every in-scope product must do')}</h2><ul class="oblig">${t(
   `<li><b>위험평가</b>를 하고 그 결과로 부속서 I 제1부 보안 요구사항을 설계에 반영 (제13조 2~3항)</li>
   <li><b>취약점 처리 절차</b>(부속서 I 제2부): SBOM 작성, 취약점 신고 창구, 무료 보안 업데이트, 공개 정책</li>
   <li><b>지원 기간</b>을 정하고 최소 5년(사용 기간이 더 짧으면 그만큼) 동안 보안 업데이트 제공 (제13조 8항)</li>
   <li><b>기술문서</b> 작성, EU 적합성 선언서와 함께 출시 후 10년 또는 지원 기간 중 더 긴 기간 동안 보관 (제31조, 부속서 VII, 제13조 13항)</li>
   <li><b>EU 적합성 선언서</b> 작성과 <b>CE 마킹</b> (제28조, 제30조)</li>
   <li>악용된 취약점, 심각한 사고를 <b>24시간 안에 조기 경보</b>, 72시간 안에 통지, 최종 보고서는 취약점이면 시정 조치 후 14일, 사고면 통지 후 1개월 안에 제출 (제14조, 2026.09.11부터)</li>
   <li>사용자에게 <b>보안 정보와 사용 설명</b> 제공 (부속서 II)</li>
   <li>오픈소스 등 외부 부품을 넣을 때 <b>실사(due diligence)</b> (제13조 5항)</li>`,
   `<li>Carry out a <b>cybersecurity risk assessment</b> and reflect the Annex I Part I requirements in the design (Art. 13(2)-(3))</li>
   <li><b>Vulnerability handling</b> (Annex I Part II): SBOM, a contact point for reporting vulnerabilities, free security updates, a disclosure policy</li>
   <li>Set a <b>support period</b> of at least 5 years (or the expected use time if shorter) and provide security updates during it (Art. 13(8))</li>
   <li>Draw up the <b>technical documentation</b> and keep it, with the EU declaration of conformity, for 10 years after placing on the market or for the support period, whichever is longer (Art. 31, Annex VII, Art. 13(13))</li>
   <li>Draw up the <b>EU declaration of conformity</b> and affix the <b>CE marking</b> (Art. 28, Art. 30)</li>
   <li>Report actively exploited vulnerabilities and severe incidents with an <b>early warning within 24 hours</b>, a notification within 72 hours, and a final report within 14 days after a corrective measure (vulnerabilities) or one month after the notification (incidents) (Art. 14, from 11 September 2026)</li>
   <li>Provide users with <b>security information and instructions</b> (Annex II)</li>
   <li>Exercise <b>due diligence</b> when integrating third-party components, including open source (Art. 13(5))</li>`)}</ul>`;
  return h+nav(5);
 }
};

/* ---------- CRA original text viewer + roles ---------- */
let LAWD=null;const LAW=()=>LAWD||(LAWD=lawData);
const LAWI=()=>{const L=LAW();if(!L.map){L.map={};L.items.forEach((x,i)=>{x.i=i;L.map[x.id]=x})}return L.map};
let LAWID=null,LAWP=null,LAWQ='',ROLE='mfr',lawFrom=null,lawHL=true;
const CHK={I:'총칙',II:'경제 운영자의 의무와 무료 오픈소스 소프트웨어 관련 규정',III:'디지털 요소가 있는 제품의 적합성',IV:'적합성 평가 기관의 통보(지정)',V:'시장 감시와 집행',VI:'위임 권한과 위원회 절차',VII:'비밀 유지와 벌칙',VIII:'경과 규정과 최종 규정'};
const ROM={I:1,II:2,III:3,IV:4,V:5,VI:6,VII:7,VIII:8};
const KT={1:'목적',2:'적용 범위',3:'정의',4:'자유로운 이동',5:'디지털 요소가 있는 제품의 조달 또는 사용',6:'디지털 요소가 있는 제품의 요구사항',7:'중요 제품',8:'핵심 제품',9:'이해관계자 협의',10:'사이버 복원력이 있는 디지털 환경을 위한 역량 강화',11:'일반 제품 안전',12:'고위험 AI 시스템',13:'제조사의 의무',14:'제조사의 보고 의무',15:'자발적 보고',16:'단일 보고 플랫폼 구축',17:'보고 관련 그 밖의 규정',18:'EU 대리인(위임 대리인)',19:'수입자의 의무',20:'유통업자의 의무',21:'수입자와 유통업자에게 제조사 의무가 적용되는 경우',22:'제조사 의무가 적용되는 그 밖의 경우',23:'경제 운영자 식별',24:'오픈소스 소프트웨어 스튜어드의 의무',25:'무료 오픈소스 소프트웨어의 보안 증명',26:'가이던스',27:'적합성 추정',28:'EU 적합성 선언서',29:'CE 마킹의 일반 원칙',30:'CE 마킹 부착 규칙과 조건',31:'기술문서',32:'적합성 평가 절차',33:'중소기업(스타트업 포함) 지원 조치',34:'상호 인정 협정',35:'통보',36:'통보 당국',37:'통보 당국의 요건',38:'통보 당국의 정보 제공 의무',39:'인증기관의 요건',40:'인증기관의 적합성 추정',41:'인증기관의 자회사와 하도급',42:'통보 신청',43:'통보 절차',44:'인증기관 식별 번호와 목록',45:'통보 변경',46:'인증기관 역량에 대한 이의 제기',47:'인증기관의 운영 의무',48:'인증기관 결정에 대한 이의 신청',49:'인증기관의 정보 제공 의무',50:'경험 교류',51:'인증기관 간 조정',52:'EU 시장 제품의 시장 감시와 관리',53:'데이터와 문서 접근',54:'중대한 사이버보안 위험이 있는 제품에 대한 회원국 절차',55:'EU 보호 절차',56:'중대한 사이버보안 위험이 있는 제품에 대한 EU 차원 절차',57:'적합하지만 중대한 사이버보안 위험이 있는 제품',58:'형식상 부적합',59:'시장 감시 당국의 공동 활동',60:'일제 점검(스윕)',61:'위임 권한의 행사',62:'위원회 절차',63:'비밀 유지',64:'벌칙',65:'대표 소송',66:'규정 (EU) 2019/1020 개정',67:'지침 (EU) 2020/1828 개정',68:'규정 (EU) No 168/2013 개정',69:'경과 규정',70:'평가와 검토',71:'발효와 적용',
 'I':'필수 사이버보안 요구사항','II':'사용자에게 주는 정보와 사용 설명','III':'중요 제품','IV':'핵심 제품','V':'EU 적합성 선언서','VI':'간소화 EU 적합성 선언서','VII':'기술문서의 내용','VIII':'적합성 평가 절차'};
const KS=()=>({
 'art-2':t('CRA가 적용되는 제품과 적용되지 않는 제품(의료기기, 자동차, 선박 장비, 예비부품 등)을 정합니다.','Which products the CRA applies to, and which it does not (medical devices, motor vehicles, marine equipment, spare parts and more).'),
 'art-3':t('제품, 제조사, 수입자, 유통업자, 출시, 지원 기간, 취약점 같은 이 법의 용어 51개를 정의합니다.','Defines the 51 terms used in the Regulation, such as product, manufacturer, importer, distributor, placing on the market, support period and vulnerability.'),
 'art-6':t('제품은 부속서 I의 필수 요구사항을 지킬 때만 EU에 내놓을 수 있습니다.','Products may be made available only if they meet the essential requirements in Annex I.'),
 'art-7':t('핵심 기능이 부속서 III에 해당하면 중요 제품(등급 I, II)이고, 더 엄격한 적합성 평가를 받습니다.','A product whose core functionality is listed in Annex III is an important product (Class I or II) and faces stricter conformity assessment.'),
 'art-8':t('부속서 IV의 핵심 제품은 EU 사이버보안 인증이 요구될 수 있습니다.','Critical products in Annex IV may be required to obtain European cybersecurity certification.'),
 'art-13':t('제조사 의무의 중심 조항입니다. 위험평가, 실사, 지원 기간, 보안 업데이트, 기술문서, 적합성 평가, 사용자 정보, 기록 보관까지 정합니다.','The core article on manufacturers: risk assessment, due diligence, support period, security updates, technical documentation, conformity assessment, user information and record keeping.'),
 'art-14':t('실제로 악용되는 취약점과 심각한 사고를 24시간 안에 조기 경보, 72시간 안에 통지, 그다음 최종 보고서로 신고합니다. 2026.09.11부터 적용됩니다.','Actively exploited vulnerabilities and severe incidents must be reported: early warning within 24 hours, notification within 72 hours, then a final report. Applies from 11 September 2026.'),
 'art-18':t('EU 밖 제조사는 서면 위임으로 EU 대리인을 둘 수 있습니다. 설계, 위험평가, 기술문서 작성 같은 핵심 의무는 맡길 수 없습니다.','A manufacturer may appoint an authorised representative by written mandate. Core obligations such as design, risk assessment and drawing up technical documentation cannot be delegated.'),
 'art-19':t('수입자는 출시 전에 제조사의 적합성 평가, 기술문서, CE 마킹, 사용자 정보를 확인하고, 자기 연락처를 표시하며, 10년 동안 자료를 보관합니다.','Before placing a product on the market, importers check the manufacturer\'s conformity assessment, technical documentation, CE marking and user information, add their own contact details and keep records for 10 years.'),
 'art-20':t('유통업자(딜러, 판매점)는 팔기 전에 CE 마킹과 제조사, 수입자 의무 이행을 확인하고, 문제를 알면 판매를 멈추고 알립니다.','Distributors (dealers, retailers) check the CE marking and that the manufacturer and importer have met their obligations, and stop and report when they find a problem.'),
 'art-21':t('수입자나 유통업자가 자기 이름이나 상표로 팔거나 제품을 크게 바꾸면 제조사가 됩니다.','An importer or distributor becomes the manufacturer when it sells under its own name or trademark, or makes a substantial modification.'),
 'art-22':t('누구든 제품을 크게 바꿔(실질적 변경) 시장에 내놓으면 바뀐 부분에 대해 제조사 의무를 집니다.','Anyone who substantially modifies a product and makes it available becomes the manufacturer for the modified part.'),
 'art-23':t('누구에게서 받고 누구에게 공급했는지 10년 동안 당국에 알려 줄 수 있어야 합니다.','Economic operators must be able to tell authorities who supplied them and whom they supplied, for 10 years.'),
 'art-24':t('오픈소스 스튜어드는 사이버보안 정책을 두고 당국과 협력하며 취약점과 사고를 알립니다.','Open-source software stewards keep a cybersecurity policy, cooperate with authorities and report vulnerabilities and incidents.'),
 'art-27':t('EU 관보에 실린 조화 표준이나 공통 규격, 인증을 따르면 요구사항을 충족한 것으로 추정됩니다.','Following harmonised standards, common specifications or certification schemes gives a presumption of conformity.'),
 'art-28':t('EU 적합성 선언서는 요구사항 충족을 제조사가 책임지고 선언하는 문서입니다(부속서 V 양식).','The EU declaration of conformity is the manufacturer\'s statement, under its responsibility, that the requirements are met (Annex V).'),
 'art-30':t('CE 마킹은 출시 전에 눈에 잘 띄게 붙이고, 인증기관이 관여했다면 그 번호를 함께 적습니다.','The CE marking is affixed visibly before placing on the market, with the notified body\'s number where one is involved.'),
 'art-31':t('기술문서는 출시 전에 만들고 지원 기간 동안 계속 고칩니다. 내용은 부속서 VII에 있습니다.','Technical documentation is drawn up before placing on the market and kept up to date during the support period. Contents are in Annex VII.'),
 'art-32':t('제품 등급에 따라 고를 수 있는 적합성 평가 절차(모듈 A, B+C, H, EU 인증)를 정합니다.','Which conformity assessment procedures (modules A, B+C, H, EU certification) are available for each product class.'),
 'art-33':t('중소기업을 위한 지원(교육, 수수료 고려, 간소화된 기술문서 양식 등)입니다.','Support for SMEs, such as awareness raising, fees that reflect their needs and a simplified technical documentation form.'),
 'art-64':t('벌칙입니다. 필수 요구사항과 제13조, 제14조 위반은 최대 1,500만 유로 또는 전 세계 매출의 2.5% 중 큰 금액입니다.','Penalties. Breaching the essential requirements or Articles 13 and 14 can cost up to EUR 15 million or 2.5% of worldwide annual turnover, whichever is higher.'),
 'art-69':t('2027.12.11 전에 출시된 제품은 그 뒤 실질적 변경이 있을 때만 대상이 됩니다. 단, 제14조 신고 의무는 이전 제품에도 적용됩니다.','Products placed on the market before 11 December 2027 are covered only if substantially modified afterwards. The Article 14 reporting obligations apply to them anyway.'),
 'art-71':t('2024.12.10 발효, 2027.12.11 전면 적용, 신고 의무(제14조)는 2026.09.11, 인증기관 관련(제4장)은 2026.06.11부터입니다.','Entered into force on 10 December 2024 and applies from 11 December 2027. Article 14 applies from 11 September 2026 and Chapter IV from 11 June 2026.'),
 'anx-I':t('1부는 제품이 갖춰야 할 보안 속성(알려진 취약점 없이 출시, 안전한 기본 설정, 접근 통제, 암호화 등), 2부는 취약점 처리(SBOM, 보안 업데이트, 공개 정책 등)입니다.','Part I sets security properties of the product (no known exploitable vulnerabilities, secure by default, access control, encryption and more). Part II sets vulnerability handling (SBOM, security updates, disclosure policy and more).'),
 'anx-II':t('제품과 함께 사용자에게 줘야 할 정보입니다. 제조사 연락처, 취약점 신고 창구, 지원 종료일, 안전한 사용법 등.','Information that must accompany the product: manufacturer contact, vulnerability contact point, end of support date, secure use instructions and more.'),
 'anx-III':t('중요 제품 목록입니다. 등급 I(19개)과 등급 II(4개).','The list of important products: Class I (19 categories) and Class II (4 categories).'),
 'anx-IV':t('핵심 제품 목록입니다(보안 박스가 있는 HW 장치, 스마트 미터 게이트웨이, 스마트카드).','The list of critical products (hardware devices with security boxes, smart meter gateways, smartcards).'),
 'anx-V':t('EU 적합성 선언서에 들어갈 항목입니다.','What the EU declaration of conformity must contain.'),
 'anx-VII':t('기술문서에 들어갈 8가지 항목입니다(제품 설명, 설계와 개발, 위험평가, 지원 기간 근거, 표준, 시험 보고서, 적합성 선언서 사본, SBOM).','The eight elements of the technical documentation (description, design and development, risk assessment, support period basis, standards, test reports, DoC copy, SBOM).'),
 'anx-VIII':t('적합성 평가 절차 4가지: 모듈 A(내부 통제), B(EU 형식 시험), C(형식 적합성), H(완전 품질 보증).','The four conformity assessment procedures: module A (internal control), B (EU-type examination), C (conformity to type) and H (full quality assurance).')
});
const capT=s=>(s.charAt(0)+s.slice(1).toLowerCase()).replace(/\beu\b/g,'EU');
const lawTitle=x=>LG==='ko'?(KT[x.n]||x.t):(x.k==='anx'?capT(x.t).replace(/^Eu /,'EU '):x.t);
const lawNo=x=>x.k==='anx'?t('부속서 '+x.n,'Annex '+x.n):t('제'+x.n+'조','Article '+x.n);
const chName=c=>t('제'+ROM[c.n]+'장 '+CHK[c.n],'Chapter '+c.n+' '+capT(c.t));
/* group paragraphs: articles by "N." (or "(N)" for definitions), annexes by § sections */
function lawGroups(x){
 if(x._g)return x._g;
 const g=[];let c=null;
 if(x.k==='anx'){let s=0;x.p.forEach((l,i)=>{if(l.startsWith('§')){c={s:++s,h:l.slice(1),hi:i,l:[],ix:[]};g.push(c)}else{if(!c){c={s:0,l:[],ix:[]};g.push(c)}c.l.push(l);c.ix.push(i)}});return x._g=g}
 const re=x.p.some(l=>/^\d+\. /.test(l))?/^(\d+)\. /:/^\((\d+)\) /;
 x.p.forEach((l,i)=>{const m=l.match(re);if(m){c={n:+m[1],l:[l],ix:[i]};g.push(c)}else{if(!c){c={n:0,l:[],ix:[]};g.push(c)}c.l.push(l);c.ix.push(i)}});
 return x._g=g;
}
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const KW=[['지원 기간','support period'],['지원기간','support period'],['취약점','vulnerabilit'],['악용','actively exploited'],['사고','incident'],['기술문서','technical documentation'],['적합성 선언','declaration of conformity'],['선언서','declaration of conformity'],['CE 마킹','CE marking'],['SBOM','software bill of materials'],['소프트웨어 자재','software bill of materials'],['보관','10 years'],['신고','report'],['보고','report'],['수입자','importer'],['유통','distributor'],['딜러','distributor'],['대리인','authorised representative'],['부품','component'],['오픈소스','open-source'],['보안 업데이트','security update'],['업데이트','update'],['벌칙','penalt'],['과징금','fine'],['인증기관','notified bod'],['시장 감시','market surveillance'],['위험평가','risk assessment'],['위험 평가','risk assessment'],['원격','remote data processing'],['실사','due diligence'],['연락 창구','single point of contact'],['실질적 변경','substantial modification'],['중소기업','microenterprises'],['표준','harmonised standard'],['예비부품','spare parts'],['출시','placing on the market'],['기본 설정','secure by default'],['암호','encrypt']];
function lawTerms(q){q=q.trim();if(q.length<2)return[];const out=[q];const ql=q.toLowerCase();KW.forEach(([k,e])=>{if(ql.includes(k.toLowerCase())&&!out.includes(e))out.push(e)});return out}
function hlHTML(h,terms){if(!terms.length)return h;const re=new RegExp('('+terms.map(x=>reEsc(esc(x))).join('|')+')','gi');return h.split(/(<[^>]+>)/).map(s=>s.startsWith('<')?s:s.replace(re,'<mark>$1</mark>')).join('')}
/* link "Article N" / "Annex X" mentions inside the official text */
function lawLinks(h){
 const NOT=/^[^.;]{0,40}?\b(of|to) (Regulation|Directive|Decision|Implementing|Delegated|the Treaty|TFEU)\b/;
 h=h.replace(/\b(Articles?) (\d{1,2}(?!\d)(?:\(\d+\))*(?:\([a-z]\))?(?:(?:, |,? and |,? or | to )\d{1,2}(?!\d)(?:\(\d+\))*(?:\([a-z]\))?)*)/g,(m,w,list,off,all)=>{
  if(NOT.test(all.slice(off+m.length)))return m;
  const lr=list.replace(/\b(\d{1,2})(?!\d)((?:\((\d+)\))?[^,\s]*)/g,(mm,n,rest,p)=>+n>=1&&+n<=71?`<a class="lk" href="#law/art-${n}${p?'.'+p:''}">${n}${rest}</a>`:mm);return lr.startsWith('<a ')?lr.replace(/^(<a [^>]*>)/,'$1'+w+' '):w+' '+lr});
 h=h.replace(/\bAnnex (VIII|VII|VI|IV|V|III|II|I)\b/g,(m,n,off,all)=>NOT.test(all.slice(off+m.length))?m:`<a class="lk" href="#law/anx-${n}">${m}</a>`);
 return h;
}
let KOD=null;const LAWKO=()=>KOD||(KOD=lawKo);
const LVK='cra-pf-lawv';let LV='ko';try{const v=localStorage.getItem(LVK);if(['ko','en','both'].includes(v))LV=v}catch(e){}
const lawMode=x=>LG!=='ko'||!LAWKO()[x.id]?'en':LV;
function koLinks(h){
 h=h.replace(/(\((?:EU|EC)\)[^제부]{0,14}|(?<!이 )규정 |지침 )?제(\d{1,2})조(?:제(\d+)항)?/g,(m,pre,n,p)=>pre||+n>71?m:`<a class="lk" href="#law/art-${n}${p?'.'+p:''}">${m}</a>`);
 return h.replace(/(\((?:EU|EC)\)[^제부]{0,14}|(?<!이 )규정 |지침 )?부속서 (VIII|VII|VI|IV|V|III|II|I)(?![A-Z])/g,(m,pre,n)=>pre?m:`<a class="lk" href="#law/anx-${n}">${m}</a>`)}
const koLine=l=>{let h=esc(l);const m=h.match(/^(\(\w{1,5}\)|\d+(?:\.\d+)*\.)\s/);const sub=/^\((?:[a-z]|[ivx]+)\)\s/.test(l);if(m)h=`<b class="mk">${m[1]}</b> `+h.slice(m[0].length);return `<p class="${sub?'sub':''}">${actTips(koLinks(h))}</p>`};
const lvBar=x=>LG!=='ko'?'':!LAWKO()[x.id]?`<span class="lvn">${t('이 조항은 아직 번역 전이라 영어 원문으로 보여 드립니다.','')}</span>`:`<span class="seg lv" role="group" aria-label="보기 방식">${[['ko','한국어'],['en','영어 원문'],['both','같이 보기']].map(([k,l])=>`<button data-lv="${k}" aria-pressed="${LV===k}">${l}</button>`).join('')}</span>`;
const KB=()=>({
 'art-2':[[t('적용 대상','Covered'),t('기기나 네트워크와 직접 또는 간접으로 데이터를 주고받도록 만들어진 디지털 제품을 EU 시장에 공급하면 적용됩니다.','Products made available in the EU whose intended or foreseeable use includes a direct or indirect data connection to a device or network.'),[1]],
  [t('다른 법이 다루는 제품','Covered by other laws'),t('의료기기(MDR), 체외진단 의료기기(IVDR), 자동차 일반 안전 규정(GSR), 항공 인증 제품, 선박용 장비는 빠집니다.','Medical devices (MDR), in vitro diagnostics (IVDR), motor vehicles (GSR), certified aviation products and marine equipment are excluded.'),[2,3,4]],
  [t('부문별 규칙','Sector rules'),t('다른 EU 규칙이 같거나 더 높은 보호 수준을 주면 위임법으로 적용을 제한하거나 뺄 수 있습니다.','Delegated acts may limit or exclude the CRA where other EU rules give the same or a higher level of protection.'),[5]],
  [t('예비부품, 국방','Spare parts, defence'),t('같은 사양의 동일 부품을 바꾸는 예비부품, 국가 안보나 국방 전용 제품, 비밀 정보 처리 전용 제품은 빠집니다.','Identical spare parts made to the same specifications, products exclusively for national security or defence, and products designed for classified information are excluded.'),[6,7]]],
 'art-13':[[t('위험평가','Risk assessment'),t('위험평가를 하고 결과를 설계부터 유지보수까지 반영하며, 기록해서 기술문서에 넣습니다.','Assess cybersecurity risks, apply the results from design to maintenance, document them and include them in the technical documentation.'),[2,3,4]],
  [t('부품 실사','Component due diligence'),t('오픈소스를 포함한 외부 부품이 보안을 해치지 않는지 확인하고, 부품 취약점은 관리자에게 알립니다.','Check that third-party components, including open source, do not undermine security, and report component vulnerabilities to their maintainers.'),[5,6]],
  [t('지원 기간','Support period'),t('예상 사용 기간을 반영해 정하고 원칙적으로 최소 5년입니다. 그동안 취약점을 처리합니다.','Set to reflect the expected use time, in principle at least five years, and handle vulnerabilities throughout.'),[8]],
  [t('보안 업데이트 보관','Keeping updates available'),t('각 보안 업데이트는 나온 뒤 10년 또는 남은 지원 기간 중 긴 기간 동안 받을 수 있어야 합니다.','Each security update stays available for 10 years or the rest of the support period, whichever is longer.'),[9]],
  [t('출시 전 서류','Before placing on the market'),t('기술문서, 적합성 평가, EU 적합성 선언서, CE 마킹을 마칩니다.','Technical documentation, conformity assessment, EU declaration of conformity and CE marking.'),[12]],
  [t('제품과 함께','With the product'),t('식별 번호, 제조사 연락처, 단일 연락 창구, 사용자 정보, 지원 종료일, 적합성 선언서를 줍니다.','Identification, manufacturer contact, single point of contact, user information, end of support date and the declaration of conformity.'),[15,16,17,18,19,20]],
  [t('출시 후','After placing on the market'),t('양산품 적합성을 유지하고, 부적합은 바로 시정하며, 서류는 10년 이상 보관합니다.','Keep series production compliant, correct non-conformities immediately and keep records for at least 10 years.'),[13,14,21]]],
 'art-14':[[t('무엇을','What'),t('실제로 악용되는 취약점과 제품 보안에 영향을 주는 심각한 사고를 신고합니다.','Actively exploited vulnerabilities and severe incidents affecting product security.'),[1,3]],
  [t('언제','When'),t('조기 경보 24시간, 통지 72시간, 최종 보고서는 취약점이면 조치 후 14일, 사고면 통지 후 1개월 안에 냅니다.','Early warning within 24 hours, notification within 72 hours, final report 14 days after a fix (vulnerabilities) or one month after the notification (incidents).'),[2,4]],
  [t('어디로','Where'),t('단일 보고 플랫폼으로 주된 사업장이 있는 나라의 조정자 CSIRT와 ENISA에 동시에 냅니다. EU에 사업장이 없으면 정해진 순서로 나라를 정합니다.','Through the single reporting platform to the coordinating CSIRT of the main establishment country and ENISA. Without an EU establishment, a set order decides the country.'),[7]],
  [t('사용자에게','Users'),t('영향받는 사용자에게 알리고 할 수 있는 조치를 안내합니다.','Inform impacted users and the mitigations they can apply.'),[8]]],
 'art-19':[[t('출시 전 확인','Checks'),t('적합성 평가, 기술문서, CE 마킹, 적합성 선언서, 사용자 정보, 제조사 연락처와 지원 종료일 표시를 확인합니다.','Conformity assessment, technical documentation, CE marking, DoC, user information, manufacturer contact and end of support date.'),[1,2]],
  [t('자기 표시','Own details'),t('제품이나 포장, 첨부 문서에 수입자 이름과 연락처를 넣습니다.','Put the importer name and contact on the product, packaging or accompanying document.'),[4]],
  [t('문제가 생기면','Problems'),t('부적합이면 내놓지 않거나 시정하고, 취약점은 제조사에, 중대한 위험은 당국에 알립니다.','Hold back or correct non-compliant products, tell the manufacturer about vulnerabilities and the authorities about significant risks.'),[3,5]],
  [t('보관','Records'),t('적합성 선언서 사본을 10년 또는 지원 기간 중 긴 기간 보관합니다.','Keep a DoC copy for 10 years or the support period, whichever is longer.'),[6]]],
 'art-20':[[t('팔기 전 확인','Checks'),t('CE 마킹과 제조사, 수입자의 표시 의무 이행, 필요한 서류를 확인합니다.','CE marking, the labelling obligations of manufacturer and importer, and the documents.'),[2]],
  [t('문제가 생기면','Problems'),t('부적합이면 팔지 않거나 시정되게 하고, 취약점은 제조사에, 중대한 위험은 당국에 알립니다.','Do not sell or ensure correction, tell the manufacturer about vulnerabilities and the authorities about significant risks.'),[3,4]],
  [t('당국 대응','Authorities'),t('요청하면 자료를 내고, 제조사가 문을 닫으면 알립니다.','Provide documents on request and report if the manufacturer ceases operations.'),[5,6]]],
 'art-24':[[t('정책','Policy'),t('취약점 처리를 돕는 사이버보안 정책을 문서로 갖춥니다.','A documented cybersecurity policy that supports vulnerability handling.'),[1]],
  [t('협력','Cooperation'),t('당국이 요청하면 협력하고 정책 문서를 냅니다.','Cooperate with authorities and provide the policy on request.'),[2]],
  [t('신고','Reporting'),t('개발에 관여한 범위에서 악용 취약점을, 자기 개발 인프라 사고는 심각한 사고로 신고합니다. 과징금은 없습니다(제64조 10항).','Report exploited vulnerabilities to the extent involved in development, and severe incidents affecting its development infrastructure. No fines apply (Art. 64(10)).'),[3]]],
 'art-28':[[t('무엇','What'),t('필수 요구사항 충족이 입증되었다고 제조사가 책임지고 선언하는 문서입니다.','The manufacturer\'s statement, under its responsibility, that the requirements are met.'),[1,4]],
  [t('형식','Form'),t('부속서 V 구조(간소화본은 부속서 VI)를 따르고, 판매 국가가 요구하는 언어로 냅니다.','Follows Annex V (simplified: Annex VI), in the languages required where the product is sold.'),[2]],
  [t('다른 법도 적용되면','Several laws'),t('CE 선언이 필요한 법이 여럿이면 하나로 합칩니다.','One single declaration for all EU acts that require one.'),[3]]],
 'art-31':[[t('내용','Contents'),t('요구사항 충족 수단을 모두 담고, 최소한 부속서 VII 항목을 넣습니다.','All means used to meet the requirements, at least the Annex VII elements.'),[1]],
  [t('시기','Timing'),t('출시 전에 만들고 최소 지원 기간 동안 계속 고칩니다.','Before placing on the market, kept up to date at least during the support period.'),[2]],
  [t('언어','Language'),t('인증기관이 관여하면 그 나라 공용어나 인증기관이 받는 언어로 씁니다.','Where a notified body is involved, in a language it accepts.'),[4]]],
 'art-32':[[t('기본 제품','Default products'),t('모듈 A(자체 평가), B+C, H, EU 인증 중 고릅니다.','Module A (self-assessment), B+C, H or EU certification.'),[1]],
  [t('등급 I','Class I'),t('조화 표준 등을 전부 적용하면 모듈 A도 되고, 아니면 B+C나 H입니다.','Module A only with full use of harmonised standards or equivalent, otherwise B+C or H.'),[2]],
  [t('등급 II, 핵심 제품','Class II, critical'),t('등급 II는 B+C, H, EU 인증. 핵심 제품은 EU 인증, 조건이 안 되면 등급 II 절차입니다.','Class II: B+C, H or EU certification. Critical: EU certification, otherwise the Class II procedures.'),[3,4]],
  [t('오픈소스, 중소기업','Open source, SMEs'),t('오픈소스는 기술문서를 공개하면 모듈 A도 됩니다. 중소기업 수수료는 감액됩니다.','Open source may use module A if the technical documentation is public. Fees are reduced for SMEs.'),[5,6]]],
 'art-64':[[t('최대 1,500만 유로','Up to EUR 15 million'),t('필수 요구사항(부속서 I), 제13조, 제14조 위반. 또는 전 세계 연 매출의 2.5% 중 큰 금액.','Breach of Annex I, Article 13 or 14, or 2.5% of worldwide turnover if higher.'),[2]],
  [t('최대 1,000만 유로','Up to EUR 10 million'),t('수입자, 유통업자 의무, 적합성 선언서, CE 마킹, 기술문서, 적합성 평가 등 위반. 또는 매출 2% 중 큰 금액.','Breach of importer and distributor duties, DoC, CE marking, technical documentation, conformity assessment and more, or 2% if higher.'),[3]],
  [t('최대 500만 유로','Up to EUR 5 million'),t('당국이나 인증기관에 틀리거나 오해를 부르는 정보를 낸 경우. 또는 매출 1% 중 큰 금액.','Incorrect or misleading information to authorities or notified bodies, or 1% if higher.'),[4]],
  [t('예외','Exceptions'),t('영세, 소기업의 24시간 조기 경보 기한 위반과 오픈소스 스튜어드에는 과징금이 없습니다.','No fines for micro and small enterprises missing the 24-hour early warning, nor for open-source stewards.'),[10]]],
 'art-69':[[t('이전 출시 제품','Products already on the market'),t('2027.12.11 전에 출시된 제품은 그 뒤 실질적 변경이 있을 때만 대상입니다.','Products placed on the market before 11 December 2027 are covered only after a substantial modification.'),[2]],
  [t('신고는 예외','Reporting applies'),t('제14조 신고 의무는 이전에 출시된 제품에도 적용됩니다.','Article 14 reporting applies to them anyway.'),[3]],
  [t('기존 인증서','Existing certificates'),t('다른 EU 법에 따라 받은 사이버보안 관련 형식 시험 인증서는 2028.06.11까지 유효합니다(따로 정하지 않은 경우).','EU-type examination certificates under other EU law remain valid until 11 June 2028, unless provided otherwise.'),[1]]],
 'art-71':[[t('전면 적용','Applies'),t('2027년 12월 11일부터 적용됩니다.','From 11 December 2027.'),[2]],
  [t('먼저 적용','Earlier dates'),t('제14조 신고는 2026.09.11, 제4장 인증기관 관련은 2026.06.11부터입니다.','Article 14 from 11 September 2026, Chapter IV from 11 June 2026.'),[2]]]
});
const ACTS=()=>({
 '2016/943':[t('영업비밀 보호 지침','Trade Secrets Directive'),t('공개되지 않은 노하우와 영업 정보를 부정한 취득, 사용, 공개로부터 보호하는 EU 지침입니다.','Protects undisclosed know-how and business information against unlawful acquisition, use and disclosure.')],
 '2019/944':[t('전력 시장 지침','Electricity Market Directive'),t('EU 전력 시장 공통 규칙입니다. 스마트 미터링 시스템의 정의가 여기 있습니다.','Common rules for the internal electricity market, including the definition of smart metering systems.')],
 '2020/1828':[t('대표 소송 지침','Representative Actions Directive'),t('소비자 단체가 소비자의 집단 이익을 위해 소송을 낼 수 있게 하는 지침입니다. CRA 위반도 대상에 추가되었습니다.','Lets qualified entities bring actions for the collective interests of consumers. The CRA was added to its scope.')],
 '2022/2555':[t('NIS2 지침','NIS2 Directive'),t('필수, 중요 분야 기관의 사이버보안 위험 관리와 사고 보고 의무를 정한 지침입니다. CSIRT, CSIRT 네트워크, 협력그룹의 근거입니다.','Cybersecurity risk management and incident reporting for essential and important entities. Basis for CSIRTs, the CSIRTs network and the Cooperation Group.')],
 '2009/48':[t('장난감 안전 지침','Toy Safety Directive'),t('장난감의 안전 요구사항을 정한 EU 지침입니다.','Safety requirements for toys.')],
 '2014/90':[t('선박용 장비 지침','Marine Equipment Directive'),t('선박에 싣는 장비의 요구사항을 정한 지침입니다. 이 지침의 장비는 CRA에서 빠집니다.','Requirements for equipment on board ships. Such equipment is outside the CRA.')],
 '765/2008':[t('인정 및 시장 감시 규정','Accreditation and market surveillance Regulation'),t('적합성 평가 기관의 인정 제도와 CE 마킹의 일반 원칙(제30조)을 정한 규정입니다.','Accreditation of conformity assessment bodies and the general principles of the CE marking (Article 30).')],
 '2016/679':[t('GDPR','GDPR'),t('EU 일반 개인정보 보호 규정입니다.','The EU General Data Protection Regulation.')],
 '2017/745':[t('의료기기 규정 (MDR)','Medical Devices Regulation (MDR)'),t('의료기기에 관한 EU 규정입니다. 이 규정이 적용되는 제품은 CRA에서 빠집니다.','EU rules on medical devices. Products covered by it are outside the CRA.')],
 '2017/746':[t('체외진단 의료기기 규정 (IVDR)','In Vitro Diagnostic Regulation (IVDR)'),t('체외진단 의료기기에 관한 EU 규정입니다. 이 규정이 적용되는 제품은 CRA에서 빠집니다.','EU rules on in vitro diagnostic devices. Products covered by it are outside the CRA.')],
 '2018/1139':[t('민간 항공 규정 (EASA 기본 규정)','Civil Aviation Regulation (EASA Basic Regulation)'),t('민간 항공 공통 규칙과 EU 항공안전청(EASA)을 정한 규정입니다. 이 규정으로 인증받은 제품은 CRA에서 빠집니다.','Common rules for civil aviation and EASA. Products certified under it are outside the CRA.')],
 '2019/1020':[t('시장 감시 규정','Market Surveillance Regulation'),t('EU 제품의 시장 감시와 적합성 확인의 기본 틀입니다. CRA 시장 감시도 이 규정을 따릅니다.','The general framework for market surveillance and product compliance, which CRA market surveillance follows.')],
 '2019/2144':[t('자동차 일반 안전 규정 (GSR)','General Safety Regulation (GSR)'),t('자동차와 트레일러 등의 형식 승인 안전 요구사항입니다. 이 규정이 적용되는 제품은 CRA에서 빠집니다.','Type-approval safety requirements for motor vehicles and trailers. Products covered by it are outside the CRA.')],
 '2019/881':[t('사이버보안법 (Cybersecurity Act)','Cybersecurity Act'),t('ENISA의 역할과 EU 사이버보안 인증 체계(EUCC 등)의 근거가 되는 규정입니다.','Sets ENISA\'s mandate and the framework for European cybersecurity certification schemes such as EUCC.')],
 '2023/988':[t('일반 제품 안전 규정 (GPSR)','General Product Safety Regulation (GPSR)'),t('소비자 제품의 일반 안전 요구사항을 정한 규정입니다.','General safety requirements for consumer products.')],
 '2024/1689':[t('AI법 (AI Act)','AI Act'),t('인공지능 시스템에 관한 EU 규정입니다. 고위험 AI 시스템은 CRA 제12조와 연결됩니다.','EU rules on artificial intelligence. High-risk AI systems link to CRA Article 12.')],
 '2024/2847':[t('CRA (이 규정)','CRA (this Regulation)'),t('사이버 복원력법, 바로 이 규정입니다.','The Cyber Resilience Act itself.')],
 '1025/2012':[t('유럽 표준화 규정','European Standardisation Regulation'),t('집행위원회가 표준을 요청하고 조화 표준을 관보에 싣는 절차를 정한 규정입니다.','How the Commission requests standards and publishes harmonised standards.')],
 '168/2013':[t('L 카테고리 차량 형식 승인 규정','L-category vehicles type-approval'),t('2륜, 3륜 차량과 4륜 경차의 형식 승인 규정입니다. CRA 제68조로 개정되었습니다.','Type-approval of two- or three-wheel vehicles and quadricycles. Amended by CRA Article 68.')],
 '182/2011':[t('시행권 통제 규정','Comitology Regulation'),t('집행위원회가 시행법을 만들 때 회원국이 통제하는 절차(심사 절차 등)를 정한 규정입니다.','How Member States control the Commission\'s implementing powers, including the examination procedure.')]
});
function actTips(h){const A=ACTS();
 return h.replace(/((?:Regulation|Directive|Decision|규정|지침|결정) (?:\((?:EU|EC|EEC)\) )?(?:No )?(\d+\/\d{4}|\d{4}\/\d+)(?:\/(?:EC|EU|EEC))?)/g,(m,all,num)=>{const a=A[num];if(!a)return m;return `<span class="act" tabindex="0">${m}<span class="tip" role="tooltip"><b>${a[0]}</b>${a[1]}</span></span>`})}
function kbHTML(x){const B=KB()[x.id];if(!B)return '';
 return `<div class="lsum"><b>${t('요약','Summary')}</b><ul>${B.map(([l,d,ps])=>`<li><b>${l}</b>: ${d} ${ps&&ps.length?'('+ps.map((p,i)=>`<a class="lk" href="#law/${x.id}.${p}">${i?(x.n===3?p+'호':t(p+'항','('+p+')')):refLab(x.id,[p])}</a>`).join(', ')+')':''}</li>`).join('')}</ul></div>`}

const trB=x=>LG==='ko'&&LAWKO()[x.id]?'<i class="trb">한국어</i>':'';
const lawLine=l=>{let h=esc(l);const m=h.match(/^(\(\w{1,5}\)|\d+(?:\.\d+)*\.)\s/);const sub=/^\((?:[a-z]|[ivx]+)\)\s/.test(l);if(m)h=`<b class="mk">${m[1]}</b> `+h.slice(m[0].length);return `<p class="${sub?'sub':''}">${actTips(lawLinks(h))}</p>`};
function lawGroupHTML(x,gr,terms){
 const id=x.k==='anx'?`lp-${x.id}-s${gr.s}`:`lp-${x.id}-${gr.n}`;
 const hd=gr.h?`<h4>${esc(gr.h)}</h4>`:'';
 const ln=x.k==='art'&&gr.n?`<a class="pl" href="#law/${x.id}.${gr.n}" title="${t('이 항으로 가는 링크','Link to this paragraph')}">¶</a>`:'';
 const md=lawMode(x),K=md!=='en'?LAWKO()[x.id]:null;
 const en=hlHTML(gr.l.map(lawLine).join(''),terms);
 if(md==='en')return `<div class="lp" id="${id}">${ln}${hd}${en}</div>`;
 const kh=gr.h?`<h4>${esc(K[gr.hi].replace(/^§/,''))}</h4>`:'',ko=hlHTML(gr.ix.map(i=>koLine(K[i])).join(''),terms);
 if(md==='ko')return `<div class="lp" id="${id}" lang="ko">${ln}${kh}${ko}</div>`;
 return `<div class="lp bi" id="${id}">${ln}<div lang="ko">${kh}${ko}</div><div lang="en">${hd}${en}</div></div>`;
}
const refLab=(id,ps,s)=>{const x=LAWI()[id];if(x.k==='anx')return t('부속서 '+x.n+(s?' '+s+'부':''),'Annex '+x.n+(s?' Part '+['','I','II','III','IV'][s]:''));
 return ps&&ps.length?t('제'+x.n+'조 '+ps.join(', ')+(x.n===3?'호':'항'),'Art. '+x.n+ps.map(p=>'('+p+')').join(', ')):t('제'+x.n+'조','Art. '+x.n)};
function lawExcerpt(id,ps,s){const x=LAWI()[id];const G=lawGroups(x).filter(g=>x.k==='anx'?(!s||g.s===s):(!ps||!ps.length||ps.includes(g.n)));return G.map(g=>lawGroupHTML(x,g,[])).join('')}
function lawRes(){
 const q=LAWQ.trim();if(q.length<2&&!/^\d$/.test(q))return lawTOC();
 const L=LAW(),terms=lawTerms(q);const res=[];
 const jm=q.match(/^(?:제\s*|art(?:icle)?\.?\s*)?(\d{1,2})\s*조?(?:\s*(\d+)\s*[항호]|\s+(\d+)|\((\d+)\))?$/i),am=q.match(/^(?:부속서|annex)\s*(viii|vii|vi|iv|v|iii|ii|i|[1-8])$/i);
 let jump='';
 if(jm&&+jm[1]>=1&&+jm[1]<=71){const x=LAWI()['art-'+jm[1]],p=jm[2]||jm[3]||jm[4];jump=`<a class="lres jump" href="#law/${x.id}${p?'.'+p:''}"><b>${lawNo(x)}${p?t(' '+p+'항','('+p+')'):''}</b> ${esc(lawTitle(x))} <span>→</span></a>`}
 if(am){const r=isNaN(+am[1])?am[1].toUpperCase():['','I','II','III','IV','V','VI','VII','VIII'][+am[1]];const x=LAWI()['anx-'+r];if(x)jump=`<a class="lres jump" href="#law/${x.id}"><b>${lawNo(x)}</b> ${esc(lawTitle(x))} <span>→</span></a>`}
 const re=new RegExp(terms.map(reEsc).join('|'),'gi');let total=0;
 L.items.forEach(x=>{const head=(x.t+' '+(KT[x.n]||'')+' '+(KS()[x.id]||''));let n=(head.match(re)||[]).length;const sn=[];
  const KX=LG==='ko'?LAWKO()[x.id]:null;lawGroups(x).forEach(g=>g.l.map((l,j)=>KX?KX[g.ix[j]]+' '+l:l).forEach(l=>{const m=l.match(re);if(m){n+=m.length;if(sn.length<2){const i=l.search(re);const st=i>70?l.indexOf(' ',i-70)+1:0;sn.push({g,s:(st?'… ':'')+l.slice(st,i+150)+(i+150<l.length?' …':'')})}}}));
  if(n){total+=n;res.push({x,n,sn})}});
 res.sort((a,b)=>b.n-a.n);
 const extra=terms.length>1?`<p class="help">${t('영어 원문에서 '+terms.slice(1).map(x=>'「'+x+'」').join(', ')+'(으)로도 찾았습니다.','Also searched the English text for '+terms.slice(1).map(x=>'"'+x+'"').join(', ')+'.')}</p>`:'';
 if(!res.length&&!jump)return `${extra}<p class="empty">${t('찾는 내용이 없습니다. 원문은 영어라서 영어 단어(예: support period)로 찾아 보십시오.','No matches. Try another word, for example "support period".')}</p>`;
 return jump+extra+`<p class="help">${t(`조항 ${res.length}개에서 ${total}번 나옵니다.`,`${total} matches in ${res.length} articles or annexes.`)}</p>`+res.slice(0,60).map(r=>`<a class="lres" href="#law/${r.x.id}${r.sn[0]&&r.sn[0].g.n?'.'+r.sn[0].g.n:''}"><b>${lawNo(r.x)}</b> ${hlHTML(esc(lawTitle(r.x)),terms)}<em>${r.n}</em>${r.sn.map(s=>`<small>${hlHTML(esc(s.s),terms)}</small>`).join('')}</a>`).join('');
}
function lawTOC(){
 const L=LAW(),I=LAWI();
 const quick=['art-2','art-3','art-13','art-14','art-31','art-32','art-69','art-71','anx-I','anx-II','anx-III','anx-VII'];
 let h=`<h3 class="lh">${t('자주 찾는 조항','Most used')}</h3><div class="chips">${quick.map(id=>`<a class="chip" href="#law/${id}"><b>${lawNo(I[id])}</b> ${esc(lawTitle(I[id]))}</a>`).join('')}</div>`;
 h+=L.chs.map(c=>`<h3 class="lh">${esc(chName(c))}</h3><div class="ltoc">${c.arts.map(n=>{const x=I['art-'+n];return `<a href="#law/${x.id}"><b>${lawNo(x)}</b>${esc(lawTitle(x))}${trB(x)}</a>`}).join('')}</div>`).join('');
 h+=`<h3 class="lh">${t('부속서','Annexes')}</h3><div class="ltoc">${L.items.filter(x=>x.k==='anx').map(x=>`<a href="#law/${x.id}"><b>${lawNo(x)}</b>${esc(lawTitle(x))}${trB(x)}</a>`).join('')}</div>`;
 return h;
}
const lawSrc=()=>`<p class="lsrc">${t('출처: EUR-Lex, Regulation (EU) 2024/2847, OJ L, 2024/2847, 20.11.2024, © European Union. 본문은 EU 공식 영어 원문에 이후 관보 정정 3건(2024.12.5, 2025.7.2, 2025.10.17)을 반영한 것이고, 한국어 제목과 설명은 이해를 돕기 위해 이 사이트에서 쓴 것이라 공식 번역이 아닙니다. 법적 효력은 EU 관보 원문에 있습니다.','Source: EUR-Lex, Regulation (EU) 2024/2847, OJ L, 2024/2847, 20.11.2024, © European Union. The text is the official English version with the three later corrigenda (5.12.2024, 2.7.2025, 17.10.2025) applied. Summaries are written by this site to help reading and are not legal text. Only the version published in the Official Journal is authentic.')} <a href="https://eur-lex.europa.eu/eli/reg/2024/2847/oj" target="_blank" rel="noopener">EUR-Lex ↗</a></p>`;
const AMEND=()=>{const src=`<a class="lk" href="https://eur-lex.europa.eu/eli/reg/2025/327/oj" target="_blank" rel="noopener">${t('규정 (EU) 2025/327 (유럽 건강 데이터 공간, EHDS) 제104조','Regulation (EU) 2025/327 (European Health Data Space, EHDS), Art. 104')} ↗</a>`;return {
 'art-13':[t('제4항이 바뀝니다. 위험평가를 다른 EU 법령의 위험평가 안에 넣을 수 있는 제품에 제12조 제품 말고도 제32조 5a항의 전자 건강 기록(EHR) 시스템이 더해집니다. 요구사항을 적용하지 않는 경우 기술문서에 이유를 밝히는 내용은 그대로입니다.','Paragraph 4 is replaced: besides Article 12 products, electronic health record (EHR) systems under Article 32(5a) may also include the risk assessment in the one required by other Union law. The duty to justify non-applicable requirements in the technical documentation stays.'),src],
 'art-31':[t('제3항이 바뀝니다. 다른 EU 법령도 기술문서를 요구할 때 하나의 기술문서로 만드는 대상에 제12조 제품 말고도 제32조 5a항의 EHR 시스템이 더해집니다.','Paragraph 3 is replaced: the single set of technical documentation also applies to EHR systems under Article 32(5a), not only Article 12 products.'),src],
 'art-32':[t('제5a항이 새로 들어갑니다. EHDS 규정의 EHR 시스템에 해당하는 디지털 요소가 있는 제품의 제조사는 EHDS 규정 제3장의 적합성 평가 절차로 부속서 I 요구사항 적합성을 입증합니다.','A new paragraph 5a is inserted: manufacturers of products with digital elements that are EHR systems under the EHDS Regulation demonstrate conformity with Annex I using the conformity assessment procedure in Chapter III of the EHDS Regulation.'),src]}};
const CORR=()=>({
 'art-64':[t('제10항 첫 문장은 처음에 「제3항부터 제9항까지」로 실렸다가 2025년 7월 2일 관보에서 「제2항부터 제9항까지」로 정정되었습니다. 아래 본문은 정정한 내용입니다.','The opening words of paragraph 10 were first published as "paragraphs 3 to 9" and corrected to "paragraphs 2 to 9" in the Official Journal of 2 July 2025. The text below is the corrected version.'),'2025-07-02'],
 'art-67':[t('추가되는 호의 번호는 처음에 69로 실렸다가 2025년 10월 17일 관보에서 72로 정정되었습니다. 아래 본문은 정정한 내용입니다.','The number of the added point was first published as 69 and corrected to 72 in the Official Journal of 17 October 2025. The text below is the corrected version.'),'2025-10-17']});
const corrHTML=x=>{const a=CORR()[x.id];return a?`<div class="amend"><b>${t('정정 반영','Corrected')}</b> ${a[0]} <a class="lk" href="https://eur-lex.europa.eu/eli/reg/2024/2847/corrigendum/${a[1]}/oj" target="_blank" rel="noopener">${t('정정문','Corrigendum')} ↗</a></div>`:''};
const amendHTML=x=>{const a=AMEND()[x.id];return a?`<div class="amend"><b>${t('개정 예정 (2027.3.26부터)','Amendment ahead (from 26.3.2027)')}</b> ${a[0]} ${t('근거','Source')}: ${a[1]}. ${t('아래 본문은 개정 전 원문입니다.','The text below is the current version, before the change.')}</div>`:''};
function lawArticle(){
 const L=LAW(),x=LAWI()[LAWID];
 const ch=x.k==='art'?L.chs.find(c=>c.arts.includes(x.n)):null;
 const terms=lawHL?lawTerms(LAWQ):[];
 const prev=L.items[x.i-1],next=L.items[x.i+1];
 let h=`<div class="lcrumb"><a href="#law">${t('CRA 원문','CRA text')}</a> › ${ch?esc(chName(ch)):t('부속서','Annexes')}</div>`;
 h+=`<h2><span class="lno">${lawNo(x)}</span> ${esc(lawTitle(x))}</h2>`;
 if(LG==='ko')h+=`<p class="len">${x.k==='anx'?'Annex '+x.n+' ':'Article '+x.n+' '}${esc(x.k==='anx'?capT(x.t):x.t)}</p>`;
 const ks=KS()[x.id];if(KB()[x.id])h+=kbHTML(x);else if(ks)h+=`<div class="lsum"><b>${t('한 줄 요약','In short')}</b> ${esc(ks)}</div>`;
 h+=corrHTML(x)+amendHTML(x);
 h+=`<div class="lbar">${lvBar(x)}${lawFrom?`<a class="btn" href="${esc(lawFrom)}">← ${t('보던 화면으로','Back')}</a>`:''}<button class="btn" data-act="lawcopy">${t('본문 복사','Copy text')}</button>${terms.length?`<button class="btn" data-act="lawhl">${t('검색어 표시 끄기','Hide highlights')} (${esc(LAWQ.trim())})</button>`:''}</div>`;
 h+=`${lawMode(x)!=='en'?`<p class="lvn">${t('한국어는 이 사이트에서 직접 옮긴 비공식 번역입니다. 법적 효력은 EU 관보의 공식 원문에 있습니다.','')}</p>`:''}<article class="ltext${lawMode(x)==='both'?' wide':''}">${lawGroups(x).map(g=>lawGroupHTML(x,g,terms)).join('')}</article>`;
 h+=`<div class="nav">${prev?`<a class="btn" href="#law/${prev.id}">← ${lawNo(prev)}</a>`:'<span></span>'}${next?`<a class="btn pri" href="#law/${next.id}">${lawNo(next)} →</a>`:''}</div>`;
 return h+lawSrc();
}
function asideLaw(){
 const L=LAW(),I=LAWI(),x=LAWID?I[LAWID]:null;
 const cur=x?(x.k==='art'?L.chs.find(c=>c.arts.includes(x.n)).n:'anx'):null;
 const it=y=>`<a href="#law/${y.id}" class="${y.id===LAWID?'on':''}"${y.id===LAWID?' aria-current="page"':''}><b>${y.n}</b>${esc(lawTitle(y))}${trB(y)}</a>`;
 return `<div class="box ltocs"><h3>${t('목차','Contents')}</h3>${L.chs.map(c=>`<details${c.n===cur?' open':''}><summary>${esc(chName(c))}</summary>${c.arts.map(n=>it(I['art-'+n])).join('')}</details>`).join('')}<details${cur==='anx'?' open':''}><summary>${t('부속서 I~VIII','Annexes I to VIII')}</summary>${L.items.filter(y=>y.k==='anx').map(it).join('')}</details></div>
 <div class="box"><h3>${t('역할별로 보기','By role')}</h3><p class="help" style="margin:0 0 10px">${t('제조사, 부품사, 수입자, 유통업자(딜러), EU 대리인마다 지켜야 할 조항을 원문과 함께 모아 보았습니다.','The articles each role must follow, with the original text: manufacturer, component supplier, importer, distributor (dealer), authorised representative.')}</p><a class="btn" href="#roles/${ROLE}">${t('역할별 의무 보기','Obligations by role')} →</a></div>`;
}
/* ---------- roles ---------- */
const ROLES=()=>[
 {id:'mfr',ic:'🏭',t:t('제조사 (OEM, 완성품)','Manufacturer (OEM)'),def:['art-3',[13]],
  intro:t('디지털 요소가 있는 제품을 개발하거나 만들어, 또는 남에게 설계나 제조를 맡겨서 <b>자기 이름이나 상표로</b> EU 시장에 내놓는 회사입니다. 의무가 가장 많고, 제품 전체(들어간 부품, 오픈소스, RDPS 포함)를 책임집니다.','A company that develops or manufactures a product with digital elements, or has it designed or manufactured, and markets it <b>under its own name or trademark</b>. It has the most obligations and is responsible for the whole product, including integrated components, open source and RDPS.'),
  g:[[t('출시 전: 설계와 개발','Before placing on the market: design and development'),[
    ['art-13',[1],t('부속서 I 제1부 요구사항에 맞게 설계, 개발, 생산합니다.','Design, develop and produce the product in line with Annex I Part I.')],
    ['art-13',[2,3,4],t('사이버보안 위험평가를 하고 기록하며, 지원 기간 동안 고칩니다. 결과는 기술문서에 넣습니다.','Carry out and document a cybersecurity risk assessment, update it during the support period and include it in the technical documentation.')],
    ['art-13',[5],t('오픈소스를 포함한 외부 부품이 제품 보안을 해치지 않는지 실사합니다.','Exercise due diligence on third-party components, including open source.')],
    ['anx-I',null,t('제품이 갖춰야 할 보안 속성(제1부)입니다.','Security properties the product must have (Part I).'),1]]],
   [t('출시 전: 적합성 입증','Before placing on the market: proving conformity'),[
    ['art-13',[12],t('출시 전에 기술문서를 만들고 적합성 평가를 한 뒤 EU 적합성 선언서와 CE 마킹을 합니다.','Draw up the technical documentation, carry out conformity assessment, then draw up the EU declaration of conformity and affix the CE marking.')],
    ['art-32',null,t('제품 등급에 맞는 적합성 평가 절차를 고릅니다.','Choose the conformity assessment procedure for the product class.')],
    ['art-31',null,t('기술문서의 원칙입니다. 내용은 부속서 VII.','Principles of the technical documentation. Contents in Annex VII.')],
    ['anx-VII',null,t('기술문서에 넣을 8가지 항목입니다.','The eight elements of the technical documentation.')],
    ['art-28',null,t('EU 적합성 선언서(부속서 V 양식)를 씁니다.','Draw up the EU declaration of conformity (Annex V).')],
    ['art-30',null,t('CE 마킹을 붙이는 규칙입니다.','Rules for affixing the CE marking.')]]],
   [t('출시할 때: 제품과 함께 주는 것','When placing on the market: what goes with the product'),[
    ['art-13',[15,16,17],t('제품 식별 정보(형식, 배치, 일련번호), 제조사 이름과 연락처, 취약점 신고용 단일 연락 창구를 표시합니다.','Show product identification (type, batch, serial number), manufacturer name and contact, and a single point of contact for vulnerabilities.')],
    ['art-13',[18,19,20],t('부속서 II 사용자 정보, 지원 종료일(최소 월, 연도), EU 적합성 선언서 사본이나 주소를 줍니다.','Provide Annex II user information, the end date of the support period (at least month and year) and a copy of, or link to, the EU declaration of conformity.')],
    ['anx-II',null,t('사용자에게 줘야 할 정보 목록입니다.','The list of user information.')]]],
   [t('출시 후: 지원 기간 동안','After placing on the market: during the support period'),[
    ['art-13',[8],t('지원 기간을 정하고(원칙적으로 최소 5년) 그동안 취약점을 처리합니다.','Set the support period (in principle at least five years) and handle vulnerabilities throughout it.')],
    ['anx-I',null,t('취약점 처리 요구사항(제2부): SBOM, 무료 보안 업데이트, 공개 정책, 신고 창구 등.','Vulnerability handling requirements (Part II): SBOM, free security updates, disclosure policy, contact address and more.'),2],
    ['art-13',[6,7],t('부품 취약점을 찾으면 그 부품 관리자에게 알리고, 취약점과 사이버보안 관련 사항을 꾸준히 기록합니다.','Report vulnerabilities found in components to whoever maintains them, and systematically document relevant cybersecurity aspects.')],
    ['art-13',[9],t('보안 업데이트는 나온 뒤 최소 10년 또는 남은 지원 기간 중 긴 기간 동안 받을 수 있게 둡니다.','Keep each security update available for at least 10 years after issue or for the rest of the support period, whichever is longer.')],
    ['art-13',[14,21],t('양산품도 계속 적합하게 관리하고, 부적합을 알면 바로 시정 조치(필요하면 회수)합니다.','Keep series production in conformity, and take corrective action (including withdrawal or recall) as soon as non-conformity is known.')],
    ['art-14',null,t('실제로 악용되는 취약점과 심각한 사고를 신고합니다(2026.09.11부터).','Report actively exploited vulnerabilities and severe incidents (from 11 September 2026).')]]],
   [t('기록 보관과 당국 대응','Records and authorities'),[
    ['art-13',[13],t('기술문서와 적합성 선언서를 출시 후 10년 또는 지원 기간 중 긴 기간 동안 보관합니다.','Keep the technical documentation and the DoC for 10 years or the support period, whichever is longer.')],
    ['art-13',[22,23],t('당국이 요청하면 자료를 내고 협력합니다. 사업을 접으면 당국과 사용자에게 알립니다.','Provide information to authorities on request and cooperate. Inform authorities and users before ceasing operations.')],
    ['art-23',null,t('공급받은 곳과 공급한 곳을 10년 동안 알려 줄 수 있게 둡니다.','Be able to identify suppliers and customers for 10 years.')]]]]},
 {id:'comp',ic:'🧩',t:t('부품사 (HW, SW 부품)','Component supplier'),def:['art-3',[1,6]],
  intro:t('완성품에 들어가는 HW, SW 부품(통신 모듈, ECU, 펌웨어, SW 라이브러리 등)을 만드는 회사입니다. <b>부품을 어떻게 내놓느냐</b>에 따라 의무가 갈립니다.','A company that makes hardware or software components (communication modules, controllers, firmware, software libraries and so on) that go into other products. <b>How the component is supplied</b> decides the obligations.'),
  cases:[
   {h:t('A. 부품을 따로 판매합니다','A. We sell the component separately'),d:t('카탈로그에 올려 누구나 살 수 있게 팔거나, 라이선스로 따로 제공하는 경우입니다. 따로 내놓는 부품도 그 자체로 "디지털 요소가 있는 제품"이므로(제3조 1호), <b>그 부품의 제조사</b>로서 제조사 의무를 모두 집니다.','You list it in a catalogue, anyone can buy it, or you license it on its own. A component placed on the market separately is itself a "product with digital elements" (Art. 3(1)), so <b>you are its manufacturer</b> with all manufacturer obligations.'),go:'mfr'},
   {h:t('B. 특정 완성품 회사에만 맞춤으로 공급합니다','B. We supply it only to an OEM for its product'),d:t('부품이 따로 출시되지 않고 완성품의 일부로만 시장에 나가면, 판정과 적합성 평가는 완성품 단위로 하고 완성품 회사(OEM)가 제품 전체를 책임집니다(위원회 가이던스 120, 145). 대신 OEM은 실사(제13조 5항)와 부품 취약점 알림(제13조 6항) 의무가 있어서, 계약으로 SBOM, 보안 시험 결과, 취약점 정보, 지원 기간 동안의 보안 업데이트를 요구합니다. 같은 부품을 여러 회사에 팔거나 따로 출시된 것으로 볼 여지가 있으면 A 기준으로 준비하는 것이 안전합니다. 두 회사가 할 일을 나눌 때는 <a class="lk" href="#tp-cdia">사이버보안 개발 인터페이스 협약서(CDIA)</a>를 쓸 수 있습니다.','If the component is never placed on the market on its own and only reaches the market inside the OEM\'s product, the assessment is done for the final product and the OEM is responsible for it as a whole (Commission guidance, points 120 and 145). The OEM must still exercise due diligence (Art. 13(5)) and report component vulnerabilities (Art. 13(6)), so expect contracts asking for an SBOM, security test results, vulnerability information and security updates for the support period. If you supply the same component to several companies, or it could be seen as placed on the market separately, prepare as in case A. To split the work between the two companies you can use the <a class="lk" href="#tp-cdia">Cybersecurity Development Interface Agreement (CDIA)</a>.')}],
  g:[[t('OEM이 부품사에 요구하게 되는 근거','Why OEMs will ask you for these'),[
    ['art-13',[5],t('OEM은 부품이 제품 보안을 해치지 않는지 실사해야 합니다.','The OEM must exercise due diligence on components.')],
    ['art-13',[6],t('OEM은 부품 취약점을 찾으면 부품 관리자(부품사)에게 알리고, 고친 코드를 함께 줄 수 있습니다.','The OEM reports vulnerabilities in a component to the person maintaining it, and may share the fix.')],
    ['anx-I',null,t('부품도 완성품 요구사항(SBOM, 보안 업데이트 등)을 채우는 데 쓰입니다.','Your component helps the final product meet these requirements (SBOM, security updates and more).'),2],
    ['art-3',[1,6,13],t('제품, 부품, 제조사의 정의입니다.','Definitions of product, component and manufacturer.')]]]]},
 {id:'imp',ic:'🚢',t:t('수입자','Importer'),def:['art-3',[16]],
  intro:t('EU 밖 회사의 이름이나 상표가 붙은 제품을 EU 시장에 처음 내놓는 EU 안의 회사입니다. 예: EU 밖 제조사의 제품을 들여와 파는 유럽 법인.','A company established in the EU that places on the EU market a product bearing the name or trademark of a company established outside the EU, for example a European entity importing products from a non-EU manufacturer.'),
  warn:t('자기 이름이나 상표로 팔거나 제품을 크게 바꾸면 수입자가 아니라 <b>제조사</b>가 됩니다(제21조).','If you sell under your own name or trademark, or make a substantial modification, you become the <b>manufacturer</b> (Art. 21).'),
  g:[[t('출시 전 확인','Before placing on the market'),[
    ['art-19',[1,2],t('요구사항을 지킨 제품만 내놓고, 적합성 평가, 기술문서, CE 마킹, 적합성 선언서, 사용자 정보, 연락처, 지원 종료일을 확인합니다.','Place only compliant products on the market, and check conformity assessment, technical documentation, CE marking, DoC, user information, contact details and support end date.')],
    ['art-19',[3],t('부적합이 의심되면 바로잡힐 때까지 내놓지 않습니다.','Do not place a product on the market while you suspect non-conformity.')],
    ['art-19',[4],t('제품(또는 포장, 첨부 문서)에 수입자 이름과 연락처를 표시합니다.','Show your name and contact details on the product, its packaging or accompanying document.')]]],
   [t('출시 후','After placing on the market'),[
    ['art-19',[5],t('부적합을 알면 시정 조치하고, 취약점을 알면 제조사에 지체 없이 알립니다.','Take corrective action on non-conformity, and inform the manufacturer of vulnerabilities without undue delay.')],
    ['art-19',[6,7],t('적합성 선언서 사본을 10년 또는 지원 기간 중 긴 기간 보관하고, 당국 요청에 자료를 냅니다.','Keep a copy of the DoC for 10 years or the support period, whichever is longer, and provide documents on request.')],
    ['art-19',[8],t('제조사가 사업을 접으면 당국에, 가능하면 사용자에게도 알립니다.','If the manufacturer ceases operations, inform authorities and, as far as possible, users.')],
    ['art-21',null,t('자기 이름으로 팔거나 크게 바꾸면 제조사가 됩니다.','You become the manufacturer if you sell under your own name or substantially modify.')],
    ['art-23',null,t('공급받은 곳과 공급한 곳을 10년 동안 알려 줄 수 있게 둡니다.','Be able to identify suppliers and customers for 10 years.')]]]]},
 {id:'dist',ic:'🏪',t:t('유통업자 (딜러, 판매점)','Distributor (dealer)'),def:['art-3',[17]],
  intro:t('공급망에서 제조사도 수입자도 아니면서 제품을 EU 시장에 공급하는 회사입니다. 대리점, 딜러, 판매점, 온라인 판매처가 여기에 해당합니다.','Any company in the supply chain, other than the manufacturer or importer, that makes a product available on the EU market: dealers, resellers, shops and online sellers.'),
  warn:t('자기 이름이나 상표로 팔거나 제품을 크게 바꾸면(예: 보안 기능을 바꾸는 SW 수정) <b>제조사</b> 의무를 집니다(제21조).','If you sell under your own name or trademark, or substantially modify the product (for example software changes that affect security), you take on the <b>manufacturer\'s</b> obligations (Art. 21).'),
  g:[[t('팔기 전 확인','Before selling'),[
    ['art-20',[1,2],t('CE 마킹이 있는지, 제조사와 수입자가 표시와 정보 제공 의무를 지켰는지 확인합니다.','Check the CE marking and that the manufacturer and importer have met their labelling and information obligations.')],
    ['art-20',[3],t('부적합이 의심되면 바로잡힐 때까지 팔지 않습니다. 중대한 사이버보안 위험이 있으면 제조사와 당국에 알립니다.','Do not sell while you suspect non-conformity. If there is a significant cybersecurity risk, inform the manufacturer and the authorities.')]]],
   [t('판 뒤','After selling'),[
    ['art-20',[4],t('부적합을 알면 시정 조치를 확인하고, 취약점을 알면 제조사에 알립니다.','Make sure corrective action is taken, and inform the manufacturer of vulnerabilities.')],
    ['art-20',[5,6],t('당국 요청에 자료를 내고, 제조사가 사업을 접으면 당국에, 가능하면 사용자에게도 알립니다.','Provide documents on request. If the manufacturer ceases operations, inform authorities and, as far as possible, users.')],
    ['art-21',null,t('자기 이름으로 팔거나 크게 바꾸면 제조사가 됩니다.','You become the manufacturer if you sell under your own name or substantially modify.')],
    ['art-23',null,t('공급받은 곳과 공급한 곳을 10년 동안 알려 줄 수 있게 둡니다.','Be able to identify suppliers and customers for 10 years.')]]]]},
 {id:'rep',ic:'🤝',t:t('EU 대리인','Authorised representative'),def:['art-3',[15]],
  intro:t('EU 밖 제조사가 서면 위임으로 정한 EU 안의 대리인입니다. <b>위임받은 일만</b> 하며, 설계, 위험평가, 기술문서 작성 같은 제조사의 핵심 의무는 맡을 수 없습니다(제18조 2항).','A person in the EU appointed by a manufacturer by written mandate. It does <b>only what the mandate says</b>, and cannot take over core obligations such as design, risk assessment or drawing up the technical documentation (Art. 18(2)).'),
  g:[[t('위임 범위와 최소 업무','Mandate and minimum tasks'),[
    ['art-18',null,t('위임에 최소한 들어가야 할 일: 적합성 선언서와 기술문서를 출시 후 10년 또는 지원 기간 중 긴 기간 보관, 당국 요청에 자료 제공, 위험 제거 조치 협력.','The mandate must at least cover: keeping the DoC and technical documentation for 10 years after placing on the market or for the support period, whichever is longer, providing information to authorities, and cooperating on risk measures.')],
    ['art-23',null,t('공급받은 곳과 공급한 곳을 10년 동안 알려 줄 수 있게 둡니다.','Be able to identify suppliers and customers for 10 years.')]]]]}];
function rolesHTML(){
 const R=ROLES(),r=R.find(x=>x.id===ROLE)||R[0];
 let h=`<h2>${t('역할별 의무','Obligations by role')}</h2><p class="lead">${t('우리 회사가 어떤 역할인지 고르면, 지켜야 할 조항을 쉬운 설명과 EU 공식 원문으로 보여 드립니다. 한 회사가 제품마다 다른 역할일 수 있습니다.','Pick your role to see the articles you must follow, with a plain summary and the official text. A company can have different roles for different products.')}</p>`;
 if(LG==='ko')h+=`<div class="lbar"><span class="seg lv" role="group" aria-label="보기 방식">${[['ko','한국어'],['en','영어 원문'],['both','같이 보기']].map(([k,l])=>`<button data-lv="${k}" aria-pressed="${LV===k}">${l}</button>`).join('')}</span></div>`;
 h+=`<div class="rtabs" role="tablist">${R.map(x=>`<a role="tab" href="#roles/${x.id}" class="${x.id===r.id?'on':''}" aria-selected="${x.id===r.id}"><span>${x.ic}</span>${x.t}</a>`).join('')}</div>`;
 h+=`<div class="q"><h3>${r.ic} ${r.t}<span class="ref">${refSplit(refLab(r.def[0],r.def[1]))}</span></h3><p class="help" style="margin-bottom:0">${r.intro}</p>${r.warn?`<div class="lwarn">⚠️ ${r.warn}</div>`:''}</div>`;
 if(r.cases)h+=`<div class="rcases">${r.cases.map(c=>`<div><b>${c.h}</b><p>${c.d}</p>${c.go?`<a class="btn" href="#roles/${c.go}">${t('제조사 의무 보기','See manufacturer obligations')} →</a>`:''}</div>`).join('')}</div>`;
 let k=0;
 h+=r.g.map(([gt,items])=>`<h3 class="lh">${gt}</h3>`+items.map(([id,ps,d,s])=>{k++;const lab=refLab(id,ps,s);const href='#law/'+id+(ps&&ps.length?'.'+ps[0]:s?'.s'+s:'');return `<div class="ob"><div class="obh"><span class="obn">${k}</span><div><p>${d}</p><span class="ref" style="margin-left:0">${s?`<a class="lk" href="${href}">${lab}</a>`:refSplit(lab)}</span></div></div><details><summary>${t('원문 보기','Show official text')} <small>(${lab})</small></summary><div class="ltext" lang="en">${lawExcerpt(id,ps,s)}</div></details></div>`}).join('')).join('');
 h+=`<div class="nav"><button class="btn" data-act="rolexp">${t('원문 모두 펼치기','Expand all')}</button><button class="btn pri" data-act="rolecopy">${t('목록 복사','Copy list')}</button></div>`;
 return h+lawSrc();
}
function asideRoles(){
 return `<div class="box"><h3>${t('내 역할 찾기','Which role am I?')}</h3><ul>${t(
 `<li>내 이름이나 상표로 팔면 <b>제조사</b>(직접 만들지 않아도)</li><li>EU 밖 회사 제품을 EU에 처음 들여오면 <b>수입자</b></li><li>이미 EU에 나온 제품을 받아 팔면 <b>유통업자</b></li><li>제품을 크게 바꿔 다시 내놓으면 바뀐 부분(또는 제품 전체)의 <b>제조사</b></li><li>EU 밖 제조사를 대신해 서면 위임을 받으면 <b>EU 대리인</b></li>`,
 `<li>You sell under your own name or trademark: <b>manufacturer</b> (even if someone else makes it)</li><li>You bring a non-EU company's product into the EU first: <b>importer</b></li><li>You resell a product already on the EU market: <b>distributor</b></li><li>You substantially modify and re-market a product: <b>manufacturer</b> of the modified part (or the whole product)</li><li>You act for a non-EU manufacturer under a written mandate: <b>authorised representative</b></li>`)}</ul></div>
 <div class="box"><h3>${t('함께 보면 좋은 조항','Related articles')}</h3><ul><li>${refSplit(t('제3조 12~17호 (역할 정의)','Art. 3(12)-(17) (role definitions)'))}</li><li>${refSplit(t('제21조, 제22조 (제조사가 되는 경우)','Art. 21, 22 (when you become the manufacturer)'))}</li><li><a class="lk" href="#law/art-24">${t('제24조 (오픈소스 스튜어드)','Art. 24 (open-source stewards)')}</a></li></ul></div>`;
}
/* split a legal-basis label into one link per provision, e.g. "Art. 64(5), (10)" */
const RKO=/제(\d{1,2})조(?:\s*\(?(\d+)(?:~(\d+))?(?:(?:항|호)(?: ([a-z])(?![a-z]))?|\)|(?=(?:, \d+)+(?:항|호))))?|부속서 (VIII|VII|VI|IV|V|III|II|I)(?![A-Za-z])(?: 제?(\d)부)?(?: \(?(\d+)(?:~(\d+))?(?:\)|호(?: ([a-z])(?![a-z]))?|(?=(?:, \d+)*호|, |$)))?/y,
 RKC=/(?:제(\d)부)(?: (\d+)호(?: ([a-z])(?![a-z]))?)?|\(?(\d+)(?:~(\d+))?(?:(?:항|호)(?: ([a-z])(?![a-z]))?|\)|(?=(?:, \d+)+(?:항|호)))/y,
 REN=/Art(?:icles?|\.) ?(\d{1,2})(?!\d)(?:\((\d+)\)(?:-\((\d+)\))?(?:\(([a-z])\))?)?|Annex(?:es)? (VIII|VII|VI|IV|V|III|II|I)(?![A-Za-z])(?: Parts? (IV|III|II|I)(?![A-Za-z]))?(?:(?:,? points?)? ?\((\d+)\)(?:\(([a-z])\))?|(?: points?)? (\d+)(?!\d)(?:\(([a-z])\))?)?/y,
 REC=/Part (IV|III|II|I)(?![A-Za-z])(?:(?:,? points?)? \((\d+)\)(?:\(([a-z])\))?)?|\((\d+)\)(?:-\((\d+)\))?(?:\(([a-z])\))?|(\d{1,2})(?!\d)(?:\(([a-z])\))?/y,
 RPO=/Part (IV|III|II|I) of Annex (VIII|VII|VI|IV|V|III|II|I)(?![A-Za-z])/y,
 RAP=/(\d{1,2})\((\d+)\)(?:\(([a-z])\))?/y, RRO=/(VIII|VII|VI|IV|V|III|II|I)(?![A-Za-z])/y, RLE=/\(([a-z])\)|([a-z])(?![A-Za-z0-9])/y, RSE=/, and |, | and | or |\//y;
/* provisions of other EU acts must stay plain text */
const OTHA=/^[^.;]{0,40}?\b(?:of|to) (?:Regulation|Directive|Decision|Implementing|Delegated|the Treaty|TFEU)\b(?![^.;]{0,16}2024\/2847)/,
 OTHB=/(?:규정|지침|결정|시행규칙|Regulation|Directive|Decision) \((?:EU|EC)\)(?![^가-힣]{0,6}2024\/2847)[^가-힣.,;(]{0,18}$/;
const RFROM={I:1,II:2,III:3,IV:4};
function refSplit(h){return h.split(/(<[^>]+>)/).map(x=>x[0]==='<'?x:refSplitTx(x)).join('')}
function refSplitTx(x,B='',Z=''){let o='',i=0,c=null;
 const at=(re)=>{re.lastIndex=i;return re.exec(x)},ko=/[가-힣]/.test(x),
 A=(m,c)=>{const I=LAWI()[(c.k==='art'?'art-':'anx-')+c.a];if(!I)return m;
  const sf=c.n?(c.k==='art'?(ko?' '+c.n+(c.to?'~'+c.to:'')+(+c.a===3?'호':'항')+(c.l?' '+c.l:''):`(${c.n})`+(c.to?`-(${c.to})`:'')+(c.l?`(${c.l})`:'')):(ko?' '+c.n+(c.to?'~'+c.to:'')+'호'+(c.l?' '+c.l:''):(c.s?` (${c.n})`:' '+c.n)+(c.l?`(${c.l})`:''))):'',
  lab=c.k==='art'?(ko?`제${c.a}조`:`Art. ${c.a}`)+sf:(ko?`부속서 ${c.a}`+(c.s?` 제${c.s}부`:''):`Annex ${c.a}`+(c.s?` Part ${Object.keys(RFROM)[c.s-1]}`:''))+sf;
  return `<a class="lk" href="#law/${I.id}${c.k==='art'?(c.n?'.'+c.n:''):(c.s?'.s'+c.s:'')}" data-n="${c.n||''}" data-to="${c.to||''}" data-l="${c.l||''}" data-lab="${lab}">${m}</a>`},
 cont=(sp)=>{let m;
  if(c.l&&(m=at(RLE))&&(m[1]||ko))return [m,{...c,l:m[1]||m[2]}];
  if(c.k==='anx'&&!c.n&&(m=at(RRO)))return [m,c.s?{k:'anx',a:c.a,s:RFROM[m[1]]}:{k:'anx',a:m[1],s:0}];
  if(c.k==='art'&&(m=at(RAP))&&+m[1]<=71)return [m,{k:'art',a:m[1],n:m[2],l:m[3]}];
  if(m=at(RKC)){if(m[1])return c.k==='anx'&&[m,{k:'anx',a:c.a,s:+m[1],n:m[2],l:m[3]}];return c.n&&[m,{k:c.k,a:c.a,s:c.s,n:m[4],to:m[5],l:m[6]}]}
  if(m=at(REC)){if(m[1])return c.k==='anx'&&[m,{k:'anx',a:c.a,s:RFROM[m[1]],n:m[2],l:m[3]}];
   if(m[4])return c.n&&[m,{k:c.k,a:c.a,s:c.s,n:m[4],to:m[5],l:m[6]}];
   if(c.k==='anx'&&c.n&&!c.s)return [m,{k:'anx',a:c.a,s:0,n:m[7],l:m[8]}];
   if(c.k==='art'&&!c.n&&+m[7]<=71&&!ko&&(c.pl||sp===', '))return [m,{k:'art',a:m[7],pl:c.pl}]}
  return null};
 while(i<x.length){let m,d=null;
  if(m=refX(x,i)){o+=m[0];i=m[1];c=null;continue}
  if(i&&/[A-Za-z]/.test(x[i-1])&&/[A-Z]/.test(x[i])){c=null;o+=x[i++];continue}
  if(m=at(RPO))d={k:'anx',a:m[2],s:RFROM[m[1]]};
  else if(m=at(RKO))d=m[1]?{k:'art',a:m[1],n:m[2],to:m[3],l:m[4]}:{k:'anx',a:m[5],s:+m[6]||0,n:m[7],to:m[8],l:m[9]};
  else if(m=at(REN))d=m[1]?{k:'art',a:m[1],n:m[2],to:m[3],l:m[4]}:{k:'anx',a:m[5],s:RFROM[m[6]]||0,n:m[7]||m[9],l:m[8]||m[10]};
  if(d){const no=d.k==='art'&&+d.a>71||OTHA.test(x.slice(i+m[0].length)+Z)||OTHB.test(B+x.slice(0,i));
   o+=no?m[0]:A(m[0],d);d.pl=/^Articles/.test(m[0]);c=no?null:d;i+=m[0].length}
  else if(c&&(m=at(RSE))){o+=m[0];i+=m[0].length;const z=cont(m[0]);if(z){c=z[1];o+=A(z[0][0],c);i+=z[0][0].length}else c=null}
  else{c=null;o+=x[i++]}}
 return o}
/* recitals, Commission guidance points and examples: preview only, the text is in #refx */
const REFX=()=>refTexts;
const RXH=/(시행규칙 전문|IR Recitals?|전문|Recitals?|(?:위원회 )?가이던스(?: 사례)?|사례|(?:Commission )?[Gg]uidance,? (?:points?|examples?)|[Pp]oints?(?= 1\d\d(?!\d))|[Ee]xamples?(?= \d\d(?!\d))) (?=\d)/y,
 RXN=/(\d+)(?:(?:~|-)(\d+))?항?(?![\d조장절])/y,RXS=/, and |, | and /y;
function refX(x,i){RXH.lastIndex=i;const h=RXH.exec(x);if(!h||i&&/[A-Za-z]/.test(x[i-1])&&/[A-Za-z]/.test(x[i]))return null;
 const w=h[1],k=/시행규칙|^IR/.test(w)?'i':/전문|Recital/.test(w)?'r':/사례|xample/.test(w)?'x':'g';let p=i+h[0].length,o='',pre=h[0],any=0;
 for(;;){RXN.lastIndex=p;const m=RXN.exec(x);if(!m){if(!any)return null;o+=pre;break}
  const ks=[];for(let n=+m[1];n<=+(m[2]||m[1]);n++)if(REFX()[k+n])ks.push(k+n);
  p+=m[0].length;const j=any?0:1;o+=any?pre:'';o+=ks.length?`<span class="lq" data-x="${ks.join()}">${j?pre:''}${m[0]}</span>`:(j?pre:'')+m[0];any=1;
  RXS.lastIndex=p;const z=RXS.exec(x);if(!z||!/\d/.test(x[p+z[0].length]||''))break;pre=z[0];p+=pre.length}
 return [o,p]}
function refXPop(ks){const T=k=>{const n=k.slice(1);return{r:t('전문 '+n+'항','Recital '+n),i:t('시행규칙 (EU) 2025/2392 전문 '+n+'항','Implementing Regulation (EU) 2025/2392, Recital '+n),g:t('위원회 가이던스 '+n+'항','Commission guidance, point '+n),x:t('위원회 가이던스 사례 '+n,'Commission guidance, example '+n)}[k[0]]};
 const U={r:'eli/reg/2024/2847/oj#rct_'+ks[0].slice(1),i:'eli/reg_impl/2025/2392/oj#rct_'+ks[0].slice(1)}[ks[0][0]]||'eli/C/2026/6013/oj',one=ks.length===1;
 return `<b class="rph">${one?T(ks[0]):T(ks[0])+' ~ '+T(ks[ks.length-1])}</b><div class="rpb">${ks.map(k=>(one?'':`<b>${T(k)}</b><br>`)+esc(REFX()[k][LG==='ko'?1:0]).replace(/\n/g,'<br>')).join('<br><br>')}</div><small class="rps">${t('이해를 돕기 위한 비공식 번역입니다. 출처: EUR-Lex, © European Union','Source: EUR-Lex, © European Union')}</small><a class="rpgo" href="https://eur-lex.europa.eu/${U}" target="_blank" rel="noopener">${t('EU 원문 보기','Open on EUR-Lex')} ↗</a>`}
const RXQ='button,summary,label,.printable';
const rxTab=()=>document.querySelectorAll('.lq[data-x]:not([tabindex])').forEach(e=>{if(!e.closest(RXQ)){e.tabIndex=0;e.setAttribute('role','button')}});
document.addEventListener('click',e=>{const a=e.target.closest('.lq[data-x]');if(a&&!a.closest(RXQ))showRefPop(a)});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('.lq[data-x]')){e.preventDefault();showRefPop(e.target)}});
/* provisions mentioned inside ordinary sentences: same preview and link as the badges */
const PRQ=/제\d{1,2}조|부속서 [IV]|Art(?:icles?|\.) ?\d|Annex(?:es)? [IV]|(?:전문|가이던스|사례|Recitals?|[Pp]oints?|[Ee]xamples?) \d/,PRX='a,.ref,.lq,.ltext,.lsum,textarea,input,select,script,style,pre,code,svg,button:not(.opt)';
function proseRefs(root){if(cur==='law')return;
 const T=[];if(root.nodeType===3)T.push(root);else if(root.nodeType===1){const w=document.createTreeWalker(root,4);let n;while(n=w.nextNode())T.push(n)}
 T.forEach(n=>{const e=n.parentElement;if(!e||!PRQ.test(n.data)||e.closest(PRX))return;
  const h=refSplitTx(esc(n.data),n.previousSibling?.textContent||'',n.nextSibling?.textContent||'');if(!/<a |<span class="lq"/.test(h))return;
  /* inside an answer button, a fold-out title or a printable document: preview only, no navigation */
  const q=e.closest('button,summary,label,.printable'),f=document.createElement('template');
  f.innerHTML=q?h.replace(/<a class="lk" href=/g,'<span class="lq" data-href=').replace(/<\/a>/g,'</span>'):h.replace(/<a class="lk"/g,'<a class="lk lq"');n.replaceWith(f.content)})}
const PRO=new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.isConnected)proseRefs(n)}));rxTab();PRO.takeRecords()});
['panel','aside'].forEach(i=>PRO.observe($(i),{childList:true,subtree:true}));
/* lines of one numbered item, and optionally one lettered point */
function refItem(g,x,n,l){let on=!x||false,ix=[];const L=g.ix.map(i=>[i,x.p[i]]);
 if(n){const a=L.findIndex(([,p])=>p.startsWith(`(${n}) `)||p.startsWith(n+'. '));if(a<0)return [];let b=a+1;while(b<L.length&&!/^(\(\d+\)|\d+\.) /.test(L[b][1]))b++;ix=L.slice(a,b)}else ix=L;
 if(l){const a=ix.findIndex(([,p])=>p.startsWith(`(${l}) `));if(a>=0){let b=a+1;while(b<ix.length&&!/^\([a-z]\) /.test(ix[b][1]))b++;ix=ix.slice(a,b)}}
 return ix.map(z=>z[0])}
/* turn ".ref" badges in the assessment screens into links to the text */
function linkRefs(root){
 root.querySelectorAll('.ref').forEach(el=>{if(el.dataset.lk||el.querySelector('a'))return;el.dataset.lk=1;
  el.innerHTML=refSplit(el.innerHTML)});
}

let cur='scope';
function chrome(){
 $('crp').lang=LG;
 $('menu').setAttribute('aria-label',t('메뉴','Menu'));
 
  $('ttl').querySelector('a').title=t('처음 화면으로','Home');$('sub').textContent=t('CRA 대응 길잡이','Your guide to CRA compliance');
 $('steps').setAttribute('aria-label',t('판정 단계','Assessment steps'));
 for(const b of document.querySelectorAll('[data-lang]'))b.setAttribute('aria-pressed',b.dataset.lang===LG);
 $('foot').innerHTML=`<p>${t('근거','Sources')}: <a href="https://eur-lex.europa.eu/eli/reg/2024/2847/oj" target="_blank" rel="noopener">Regulation (EU) 2024/2847 (CRA)</a>, <a href="https://eur-lex.europa.eu/eli/reg_impl/2025/2392/oj" target="_blank" rel="noopener">${t('Implementing Regulation (EU) 2025/2392 (중요, 핵심 제품 기술 설명)','Implementing Regulation (EU) 2025/2392 (technical descriptions of important and critical products)')}</a>, <a href="https://eur-lex.europa.eu/eli/C/2026/6013/oj" target="_blank" rel="noopener">${t('EU 집행위원회 CRA 적용 가이던스 C/2026/6013 (2026.07.27 채택, 2026.11.17 관보 게재)','Commission guidance on the application of Regulation (EU) 2024/2847 (Cyber Resilience Act), C/2026/6013 (adopted 27 July 2026, published in the Official Journal 17 November 2026)')}</a>, <a href="https://digital-strategy.ec.europa.eu/en/factpages/cyber-resilience-act-implementation" target="_blank" rel="noopener">${t('EU 집행위원회 CRA 이행 현황','European Commission CRA implementation page')}</a>.</p><p>${t('이 사이트는 이해를 돕기 위한 참고용이며 법률 자문이 아닙니다. 최종 판단은 원문과 최신 위원회 가이던스, 필요하면 전문가 검토로 확인하십시오. 입력 내용은 이 브라우저에만 저장되고 어디로도 전송되지 않습니다.','This site is for reference only and is not legal advice. Confirm the final decision against the legal text, the latest Commission guidance and, where needed, expert review. Your answers are stored only in this browser and are not sent anywhere.')}</p><p class="cpr"><b>© 2026 Se-Han Lee. All rights reserved.</b> ${t('이 사이트의 무단 수정, 복제 및 재배포를 금지합니다. 단, EU 법령 원문의 저작권은 © European Union에 있습니다.','Unauthorised modification, copying or redistribution of this site is prohibited. EU legal texts are © European Union.')}</p>`;
}
function render(){
 if(document.activeElement?.id!=='pname'){const pb=pbarHTML();$('pbar').innerHTML=pb;$('pbar').hidden=!pb}
 $('menu').innerHTML=menuHTML();
 if(sec()==='home'){$('steps').innerHTML='';$('panel').innerHTML=VIEWS.home();$('aside').innerHTML=asideHome();return}
 if(sec()==='products'){$('steps').innerHTML='';$('panel').innerHTML=VIEWS.products();$('aside').innerHTML=`<div class="box"><h3>${t('알아 두기','Good to know')}</h3><ul><li>${t('제품은 이 PC의 이 브라우저에만 저장됩니다.','Products are stored only in this browser on this computer.')}</li><li>${t('다른 PC로 옮기거나 팀원에게 줄 때는 「파일로 저장」한 파일을 「파일 불러오기」로 엽니다.','To move a product or share it, use Save to file, then Open file on the other side.')}</li><li>${t('브라우저 기록을 지우면 사라질 수 있으니, 중요한 제품은 파일로도 저장해 두십시오.','Clearing browser data can remove them, so save important products to files too.')}</li></ul></div>`;return}
 if(sec()==='make'){
  const mc=cur==='make-doc'||TPL_IDS.includes(cur)?'make-tpl':cur;$('steps').innerHTML=MAKE().map(c=>`<a href="#${c.id}" class="${c.id===mc?'on':''}"${c.id===mc?' aria-current="page"':''}><i>✎</i>${c.t}</a>`).join('');
  $('panel').innerHTML=TPL_IDS.includes(cur)?tplView(cur):VIEWS[cur]();linkRefs($('panel'));$('aside').innerHTML=asideMake();return}
 if(sec()==='sbom'){
  $('steps').innerHTML=SBOM().map(c=>`<a href="#${c.id}" class="${c.id===cur?'on':''}"${c.id===cur?' aria-current="page"':''}><i>${c.i}</i>${c.t}</a>`).join('');
  $('panel').innerHTML=cur==='sbom'?sbomOver():sbomHTML();linkRefs($('panel'));$('aside').innerHTML=asideSbom();return}
 if(sec()==='check'){
  $('steps').innerHTML=CHECK().map(c=>`<a href="#${c.id}" class="${c.id===cur?'on':''}"${c.id===cur?' aria-current="page"':''}><i>✓</i>${c.t}</a>`).join('');
  $('panel').innerHTML=VIEWS[cur]();linkRefs($('panel'));$('aside').innerHTML=asideCheck();return}
 if(sec()==='calc'){
  $('steps').innerHTML=CALC().map(c=>`<a href="#${c.id}" class="${c.id===cur?'on':''}"${c.id===cur?' aria-current="page"':''}><i>⏱</i>${c.t}</a>`).join('');
  $('panel').innerHTML=VIEWS[cur]();linkRefs($('panel'));$('aside').innerHTML=asideCalc();return}
 if(sec()==='law'){
  $('steps').innerHTML=guideTabs();
  if(GUIDE_IDS.includes(cur)){$('panel').innerHTML=cur==='guide'?guideHTML():cur==='refs'?refsHTML():cur==='stds'?stdsHTML():cur==='iso24882'?isoHTML():cur==='tools'?toolsHTML():cur==='faq'?faqHTML():termsHTML();$('aside').innerHTML=asideGuide();return}
  $('panel').innerHTML=VIEWS[cur]();$('aside').innerHTML=cur==='roles'?asideRoles():asideLaw();return}
 const st=STEPS();
 const done={scope:!!(scopeVerdict().v!=='wait'),rdps:S.rdps.every(r=>rdpsOne(r)!=='wait'),core:!!(coreClass()&&coreClass()!=='pending'),conformity:!!(allowed()&&allowed().m.length),docs:inScope()&&docGroups().flatMap(g=>g.items).every(x=>S.docs[x.id]),result:false};
 $('steps').innerHTML=st.map(s=>`<a href="#${s.id}" class="${s.id===cur?'on':''} ${done[s.id]&&s.id!==cur?'done':''}" ${s.id===cur?'aria-current="step"':''}><i>${done[s.id]&&s.id!==cur?'✓':s.n}</i>${s.t}</a>`).join('');
 const fx=document.activeElement&&document.activeElement.id;
 const sp=fx==='cat-filter'||fx&&fx.startsWith('rd-name')?[document.activeElement.selectionStart]:null;
 $('panel').innerHTML=VIEWS[cur]();linkRefs($('panel'));
 if(fx&&sp){const e=$(fx);if(e){e.focus();try{e.setSelectionRange(sp[0],sp[0])}catch(_){}}}
 const sv=scopeVerdict(),k=coreClass(),K=CLS();
 $('aside').innerHTML=`<div class="box"><h3>${t('지금까지의 판정','Results so far')}</h3><ul>
  <li>${t('제품','Product')}: <b>${esc(pn(P.cur))}</b></li>
  <li>${t('적용 대상','Scope')}: <b>${sv.v==='wait'?t('판정 전','Pending'):sv.h}</b></li>
  <li>RDPS: <b>${offScope()?t('해당 없음','Not applicable'):(n=>n||!S.rdps.some(r=>rdpsOne(r)==='wait')?n+t('개',''):t('판정 전','Pending'))(S.rdps.filter(r=>rdpsOne(r)==='ok').length)}</b></li>
  <li>${t('등급','Class')}: <b>${offScope()?t('해당 없음','Not applicable'):!k||k==='pending'?t('판정 전','Pending'):K[k].t}</b></li>
  <li>${t('평가','Assessment')}: <b>${(()=>{if(offScope())return t('해당 없음','Not applicable');const a=allowed();return !a||!a.m.length?t('판정 전','Pending'):a.m.includes('A')?t('자체 평가 가능','Self-assessment allowed'):t('인증기관 평가 필요','Notified body required')})()}</b></li>
  ${inScope()?`<li>${t('기술문서','Technical documentation')}: <b>${(()=>{const all=docGroups().flatMap(g=>g.items);return all.filter(x=>S.docs[x.id]).length+' / '+all.length})()}</b></li>`:''}</ul></div>
  <div class="box"><h3>${t('용어 쉽게 보기','Key terms')}</h3><ul>${t(
  `<li><b>디지털 요소가 있는 제품</b>: 데이터를 주고받는 HW, SW 제품과 그 원격 처리 부분</li>
  <li><b>RDPS</b>: 제품 기능에 꼭 필요한, 제조사가 만든 원격 데이터 처리(서버, 클라우드)</li>
  <li><b>핵심 기능</b>: 제품을 사는 주된 이유가 되는 기능</li>
  <li><b>조화 표준</b>: EU 관보에 실린 표준. 지키면 요구사항 충족으로 추정됨</li>
  <li><b>인증기관</b>: EU 회원국이 지정한 제3자 적합성 평가 기관(Notified Body)</li>`,
  `<li><b>Product with digital elements</b>: a hardware or software product that exchanges data, and its remote data processing</li>
  <li><b>RDPS</b>: remote data processing (server, cloud) built by or for the manufacturer that the product needs to perform its functions</li>
  <li><b>Core functionality</b>: the main function, the reason people buy the product</li>
  <li><b>Harmonised standard</b>: a standard cited in the EU Official Journal; following it gives a presumption of conformity</li>
  <li><b>Notified body</b>: a third-party conformity assessment body designated by an EU Member State</li>`)}</ul></div>`;
}
let lastHash=null;
// 메뉴를 옮기면 창 맨 위로. 이미 그보다 위에 있으면 그대로 둠 (사이트 상단바 높이만큼 여유)
function toTop(){const y=$('crp-win').getBoundingClientRect().top+scrollY-80;if(scrollY>y)window.scrollTo({top:y,behavior:'instant'})}
function route(){const h=location.hash.slice(1);const was=lastHash===null?null:sec();
 if(/^law(\/|$)/.test(h)){const m=h.slice(4).split('.');if(m[0]&&LAWI()[m[0]]){LAWID=m[0];LAWP=m[1]||null}else{LAWID=null;LAWP=null}cur='law'}
 else if(/^roles(\/|$)/.test(h)){const r=h.slice(6);if(ROLES().some(x=>x.id===r))ROLE=r;cur='roles'}
 else if(GUIDE_IDS.includes(h))cur=h;
 else cur=STEP_IDS.includes(h)||CALC_IDS.includes(h)||CHECK_IDS.includes(h)||MAKE_IDS.includes(h)||SBOM_IDS.includes(h)||h==='products'?h:'home';
 if(STEP_IDS.includes(cur))lastJudge=cur;
 if(sec()!=='law')lawFrom=null;else if(was&&was!=='law'||GUIDE_IDS.some(g=>lastHash==='#'+g)&&!GUIDE_IDS.includes(cur))lawFrom=lastHash||'#home';
 lastHash='#'+h;render();fx();
 const el=cur==='law'&&LAWID&&LAWP?$('lp-'+LAWID+'-'+LAWP):null;
 if(el){el.classList.add('hit');el.scrollIntoView({block:'start'})}else toTop()}
function fx(){const p=$('panel');if(!p)return;p.classList.remove('fx-in');void p.offsetWidth;p.classList.add('fx-in');clearTimeout(fx.t);fx.t=setTimeout(()=>p.classList.remove('fx-in'),800);
 if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 fx.io?.disconnect();fx.io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');fx.io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
 p.querySelectorAll('.gfig,.rgrp,.g4').forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight)return;el.classList.add('rv');fx.io.observe(el)})}
function setPath(path,v){const [a,b]=path.split('.');S[a][b]=S[a][b]===v?null:v;save();render()}
function toast(m){const e=$('toast');e.textContent=m;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),1800)}

document.addEventListener('toggle',e=>{const d=e.target.dataset&&e.target.dataset.evd;if(d)e.target.open?EVOPEN.add(d):EVOPEN.delete(d)},true);
document.addEventListener('submit',e=>{if(e.target.id==='hsearch'){e.preventDefault();const v=($('hq').value||'').trim();LAWQ=v;lawHL=true;LAWID=null;location.hash='#law';if(location.hash==='#law')route()}});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 
 if(b.dataset.lang){LG=b.dataset.lang;cdLang('');try{localStorage.setItem(LKEY,LG)}catch(_){}chrome();render();return}
 if(b.dataset.lv){LV=b.dataset.lv;try{localStorage.setItem(LVK,LV)}catch(_){}render();return}
 if(b.dataset.set)return setPath(b.dataset.set,b.dataset.v);
 if(b.dataset.rd!==undefined){const r=S.rdps[+b.dataset.rd],v=b.dataset.v==='1';r[b.dataset.k]=r[b.dataset.k]===v?null:v;save();return render()}
 if(b.dataset.del!==undefined){S.rdps.splice(+b.dataset.del,1);save();return render()}
 if(b.dataset.cat){S.core.cat=S.core.cat===b.dataset.cat?null:b.dataset.cat;S.core.role=null;S.conf={hs:null,foss:null};save();return render()}
 if(b.dataset.tradd){const [id,k]=b.dataset.tradd.split('|'),a=TR(id,k);if(!a.length)a.push({});a.push({});TP(id)[k]=a;save();render();const z=document.querySelectorAll(`[data-tr^="${id}|${k}|${a.length-1}|"]`)[0];if(z)z.focus();return}
 if(b.dataset.trdel){const [id,k,i]=b.dataset.trdel.split('|'),a=TR(id,k);if(Object.values(a[+i]||{}).some(Boolean)&&b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent=t('한 번 더 누르면 삭제','Click again to delete');setTimeout(()=>{if(b.isConnected){b.dataset.arm='';b.textContent=t('삭제','Delete')}},3000);return}a.splice(+i,1);if(a.length)TP(id)[k]=a;else delete TP(id)[k];save();return render()}
 if(b.dataset.depadd){const a=DEPS();if(!a.length)a.push({});a.push({});(S.sup||(S.sup={})).dep=a;save();render();const z=document.querySelector(`[data-dep="${a.length-1}|n"]`);if(z)z.focus();return}
 if(b.dataset.depdel){const a=DEPS();a.splice(+b.dataset.depdel,1);if(a.length)S.sup.dep=a;else delete S.sup.dep;save();return render()}
 if(b.dataset.tplL){if(cur==='tp-cdia')cdLang(b.dataset.tplL);else S.tpL=b.dataset.tplL;save();return render()}
 if('cdj' in b.dataset){$('cdmk').scrollIntoView({behavior:'smooth',block:'start'});return}
 if(b.dataset.cdv){CDV=b.dataset.cdv;try{localStorage.setItem(CDK,CDV)}catch(e){}const q=document.querySelector('.cdq');if(q){const y=b.getBoundingClientRect().top;q.outerHTML=cdRole();const n=document.querySelector('.cdq');linkRefs(n);const z=n.querySelector(`[data-cdv="${CDV}"]`);z.focus({preventScroll:true});scrollBy(0,z.getBoundingClientRect().top-y)}return}
 if(b.dataset.cdr){const [k,w,v]=b.dataset.cdr.split('|'),R=CDR(),x=[...R.d,...R.p].find(z=>z[0]===k),j=w==='s'?1:0;TP('tp-cdia')['q_'+k+w]=cdQ(x)[j]===v?'-':v;save();const q=cdQ(x)[j];b.parentNode.querySelectorAll('button').forEach(z=>z.setAttribute('aria-pressed',z.dataset.cdr.endsWith('|'+q)));b.closest('.cdrw').querySelector('.cdww').innerHTML=cdWarn(x);const o=$('tp-out');if(o)o.innerHTML=tplOut('tp-cdia');return}
 if(b.dataset.tps){const [id,k,v]=b.dataset.tps.split('|');TP(id)[k]=v;save();return render()}
 if(b.dataset.dcl){(S.dc||(S.dc={})).lang=b.dataset.dcl;save();return render()}
 if(b.dataset.chk){const C=S.chk||(S.chk={}),k=b.dataset.chk,c=C[k]||(C[k]={});c.v=c.v===b.dataset.v?'':b.dataset.v;save();const el=$('ci-'+k),x=allChk().find(i=>i[0]===k);if(el&&x){el.outerHTML=chkItem(x);linkRefs($('ci-'+k))}const tp=$('chk-top');if(tp)tp.innerHTML=chkTop();$('aside').innerHTML=asideCheck();$('menu').innerHTML=menuHTML();return}
 const act=b.dataset.act;
 if(act==='lawhl'){lawHL=false;render();return}
 if(act==='rolexp'){const ds=[...document.querySelectorAll('#panel .ob details')],o=!ds.every(d=>d.open);ds.forEach(d=>d.open=o);b.textContent=o?t('원문 모두 접기','Collapse all'):t('원문 모두 펼치기','Expand all');return}
 if(act==='lawcopy'||act==='rolecopy'){let tx;
  if(act==='lawcopy'){const x=LAWI()[LAWID];const KC=lawMode(x)==='ko'?LAWKO()[x.id]:null;tx=KC?lawNo(x)+' '+lawTitle(x)+'\n\n'+KC.map(l=>l.startsWith('§')?'\n'+l.slice(1):l).join('\n')+'\n\n('+t('비공식 번역, 원문: Regulation (EU) 2024/2847','')+')':(x.k==='anx'?'Annex '+x.n+' ':'Article '+x.n+' ')+x.t+'\n\n'+x.p.map(l=>l.startsWith('§')?'\n'+l.slice(1):l).join('\n')+'\n\n(Regulation (EU) 2024/2847, OJ L, 2024/2847, 20.11.2024)'}
  else{const r=ROLES().find(x=>x.id===ROLE);let k=0;tx=t('[CRA 역할별 의무]','[CRA obligations by role]')+' '+r.t.replace(/<[^>]+>/g,'')+'\n'+r.g.map(([gt,it])=>'\n'+gt+'\n'+it.map(([id,ps,d,s])=>'  '+(++k)+'. '+d+' ('+refLab(id,ps,s)+')').join('\n')).join('\n')}
  copyTx(tx).then(()=>toast(t('복사했습니다','Copied'))).catch(()=>toast(t('복사가 막혀 있습니다. 직접 선택해서 복사해 주십시오','Copying is blocked. Please select and copy the text manually.')));return}
 if(act==='clr'){const k=cur;if(k==='docs'&&Object.values(S.ev||{}).some(o=>Object.values(o).some(Boolean))){if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent=t('한 번 더 누르면 문서 기록까지 지웁니다','Click again to clear, including document records');setTimeout(()=>{if(b.isConnected){b.dataset.arm='';b.textContent=t('이 단계 답 지우기','Clear this step')}},3500);return}S.ev={}}if(k==='scope')S.scope={};if(k==='rdps')S.rdps=[{name:'',a:null,b:null,c:null}];if(k==='core'){S.core={cat:null,role:null};S.conf={hs:null,foss:null};S.cf=''}if(k==='conformity')S.conf={hs:null,foss:null};if(k==='docs'){S.docs={};S.conf.mod=null}if(k==='calc-report')S.rep={};if(k==='calc-support')S.sup={};if(k==='calc-change')S.sm={};if(k==='calc-cvss')S.cv={v:(S.cv||{}).v};if(k==='make-doc')S.dc={lang:(S.dc||{}).lang};save();render();toast(t('이 단계 답을 지웠습니다','Answers for this step cleared'))}
 if(act==='chkclr'){if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent=t('한 번 더 누르면 모두 지웁니다','Click again to clear all');setTimeout(()=>{if(b.isConnected){b.dataset.arm='';b.textContent=t('체크 모두 지우기','Clear all')}},3000);return}CLISTS[cur]().forEach(g=>g.items.forEach(x=>delete S.chk[x[0]]));save();render();toast(t('체크를 모두 지웠습니다','Checklist cleared'));return}
 if(act==='copychk'){const C=S.chk||{},L={done:t('완료','Done'),wip:t('진행 중','In progress'),na:t('해당 없음','Not applicable')};const tx=(cur==='chk-anx2'?t('[CRA 부속서 II 사용자 정보 체크리스트]','[CRA Annex II user information checklist]'):t('[CRA 부속서 I 체크리스트]','[CRA Annex I checklist]'))+'\n'+t('제품','Product')+': '+pn(P.cur)+'\n\n'+CLISTS[cur]().map(g=>g.t+'\n'+g.items.map(x=>{const c=C[x[0]]||{};return '- ['+(L[c.v]||t('미확인','Open'))+'] '+x[1]+' ('+x[4]+')'+(c.n?'\n    '+c.n:'')}).join('\n')).join('\n\n');copyTx(tx).then(()=>toast(t('복사했습니다','Copied'))).catch(()=>toast(t('복사가 막혀 있습니다. 직접 선택해서 복사해 주십시오','Copying is blocked. Please select and copy the text manually.')));return}
 if(act==='copydocs'){const GG=docGroups();const tx=[...GG,...(GG.mod?[Object.assign({},GG.mod,{t:t('[적합성 평가 절차별 추가 서류] ','[Extra documents for the procedure] ')+GG.mod.t})]:[])].map(g=>g.t+' ('+g.ref+')\n'+g.items.map(x=>(S.docs[x.id]?'[v] ':'[ ] ')+x.t+': '+x.e+(()=>{const e=evO(x.id),a=[e.n,e.l,e.o].filter(Boolean),s=evSt(x.id);return a.length||s==='wip'||s==='rev'?'\n    '+EVS()[s]+(a.length?', '+a.join(', '):''):''})()).join('\n')).join('\n\n');
  copyTx(t('[CRA 기술문서 목록]','[CRA technical documentation list]')+'\n'+t('제품','Product')+': '+pn(P.cur)+'\n\n'+tx).then(()=>toast(t('복사했습니다','Copied'))).catch(()=>toast(t('복사가 막혀 있습니다. 직접 선택해서 복사해 주십시오','Copying is blocked. Please select and copy the text manually.')))}
 if(act==='pnew'){if(isBlank(P.items[P.cur])){if(location.hash==='#scope')render();else location.hash='#scope';setTimeout(()=>$('pname')?.focus(),0);toast(t('새 제품을 시작했습니다. 이름을 입력해 주십시오','New product started. Please enter a name'));return}const id=newId();P.items[id]={name:'',upd:Date.now(),S:blank()};P.cur=id;S=P.items[id].S;save();$('pbar').innerHTML=pbarHTML();if(location.hash==='#scope')render();else location.hash='#scope';setTimeout(()=>$('pname')?.focus(),0);toast(t('새 제품을 만들었습니다. 이름을 입력해 주십시오','New product created. Please enter a name'));return}
 if(act==='popen'){P.cur=b.dataset.id;S=P.items[P.cur].S;try{localStorage.setItem(PKEY,JSON.stringify(P))}catch(_){}location.hash='#'+lastJudge;toast(t(`「${pn(P.cur)}」을(를) 열었습니다`,`Opened "${pn(P.cur)}"`));return}
 if(act==='pdel'){if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent=t('정말 삭제하시겠습니까?','Really delete?');b.classList.add('warn');setTimeout(()=>{if(b.isConnected){b.dataset.sure='';b.textContent=t('삭제','Delete');b.classList.remove('warn')}},4000);return}
  const did=b.dataset.id||P.cur,nm=pn(did);delete P.items[did];if(P.items[P.cur]){S=P.items[P.cur].S;try{localStorage.setItem(PKEY,JSON.stringify(P))}catch(_){}$('pbar').innerHTML=pbarHTML();render();toast(t(`「${nm}」을(를) 삭제했습니다`,`Deleted "${nm}"`));return}const ids=Object.keys(P.items).sort((a,c)=>(P.items[c].upd||0)-(P.items[a].upd||0));if(!ids.length){const id=newId();P.items[id]={name:'',upd:Date.now(),S:blank()};ids.push(id)}P.cur=ids[0];S=P.items[P.cur].S;try{localStorage.setItem(PKEY,JSON.stringify(P))}catch(_){}$('pbar').innerHTML=pbarHTML();render();toast(t(`「${nm}」을(를) 삭제했습니다`,`Deleted "${nm}"`));return}
 if(act==='pexp'){save();const eid=b.dataset.id||P.cur;const nm=P.items[eid].name||'product';const data={app:'CRA Pathfinder',format:1,name:P.items[eid].name||'',saved:new Date().toISOString(),S:{...P.items[eid].S,dc:{...(P.items[eid].S.dc||{}),sig:undefined}}};const fn=nm.replace(/[\\/:*?"<>|]+/g,'_')+'_CRA Pathfinder.json',js=JSON.stringify(data,null,1);
  const u=URL.createObjectURL(new Blob([js],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);toast(t('파일로 저장했습니다','Saved to a file'));return}
 if(act==='pimp'){$('pfile').click();return}
 if(act==='repnow'){const n=new Date(),z=v=>String(v).padStart(2,'0');S.rep[b.dataset.k]=`${n.getFullYear()}-${z(n.getMonth()+1)}-${z(n.getDate())}T${z(n.getHours())}:${z(n.getMinutes())}`;save();render();return}
 if(act==='repclr'){delete S.rep[b.dataset.k];save();render();return}
 if(act==='copytp'){copyTx(tplText(cur)).then(()=>toast(t('복사했습니다','Copied'))).catch(()=>toast(t('복사가 막혀 있습니다. 직접 선택해서 복사해 주십시오','Copying is blocked. Please select and copy the text manually.')));return}
 if(act==='tpclr'){if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent=t('한 번 더 누르면 지웁니다','Click again to clear');setTimeout(()=>{if(b.isConnected){b.dataset.arm='';b.textContent=t('입력 지우기','Clear inputs')}},3000);return}(S.tp||(S.tp={}))[cur]={};save();render();toast(t('입력을 지웠습니다','Inputs cleared'));return}
 if(act==='sigup'){$('sigfile').click();return}
 if(act==='sigdel'){delete S.dc.sig;save();render();toast(t('서명을 지웠습니다','Signature removed'));return}
 if(act==='copydc'){const L=(S.dc||{}).lang||'en';copyTx(dcText(L)+'\n\n---\n'+dcSimple(L)).then(()=>toast(t('복사했습니다','Copied'))).catch(()=>toast(t('복사가 막혀 있습니다. 직접 선택해서 복사해 주십시오','Copying is blocked. Please select and copy the text manually.')));return}
 if(act==='printdoc'){document.body.classList.add('pr');const done=()=>{document.body.classList.remove('pr');removeEventListener('afterprint',done)};addEventListener('afterprint',done);try{window.print()}catch(_){done();toast(t('이 화면에서는 인쇄가 막혀 있습니다','Printing is blocked here'))}setTimeout(done,60000);return}
 if(act==='copysm'){copyTx(smText()).then(()=>toast(t('복사했습니다','Copied'))).catch(()=>toast(t('복사가 막혀 있습니다. 직접 선택해서 복사해 주십시오','Copying is blocked. Please select and copy the text manually.')));return}
 if(act==='xlschk'){dlFile(pn(P.cur)+t('_CRA 체크리스트','_CRA checklists')+'.xlsx',xlsChk(),XMIME);return}
 if(act==='xlsdocs'){dlFile(pn(P.cur)+t('_CRA 기술문서 증적 목록표','_CRA evidence register')+'.xlsx',xlsDocs(),XMIME);return}
 if(act==='copysup'){const R=supRows();if(!R){toast(t('시작일과 지원 기간을 먼저 넣어 주십시오','Enter the start date and the support period first'));return}const tx=t('[CRA 지원 기간, 보관 기한]','[CRA support and retention periods]')+'\n'+t('제품','Product')+': '+pn(P.cur)+'\n'+t('예상 사용 기간','Expected use time')+': '+(S.sup.exp||'-')+t('년',' years')+'\n\n'+R.map(x=>'- '+x.k+' ('+x.ref+'): '+x.v+(x.b?'\n  '+x.b:'')).join('\n')+(()=>{const u=supCalc(),D=DEPS().filter(o=>o.n||o.e);return D.length?'\n\n'+t('부품 지원 종료 점검','Component end-of-support check')+'\n'+D.map(o=>'- '+(o.n||'-')+' ('+(o.e||'-')+'): '+depRes(o,u.end).x).join('\n'):''})();copyTx(tx).then(()=>toast(t('복사했습니다','Copied'))).catch(()=>toast(t('복사가 막혀 있습니다. 직접 선택해서 복사해 주십시오','Copying is blocked. Please select and copy the text manually.')));return}
 if(act==='copyrep'){const rows=repRows();if(!rows){toast(t('알게 된 시각을 먼저 넣어 주십시오','Enter when you became aware first'));return}
  const tx=t('[CRA 제14조 신고 기한]','[CRA Article 14 reporting deadlines]')+'\n'+t('제품','Product')+': '+pn(P.cur)+'\n'+t('대상','Subject')+': '+(S.rep.type==='vuln'?t('실제로 악용되고 있는 취약점','Actively exploited vulnerability'):t('심각한 사고','Severe incident'))+'\n'+t('알게 된 시각','Became aware')+': '+fmtD(new Date(S.rep.aware))+'\n\n'+rows.map(x=>'- '+x.k+' ('+x.ref+'): '+(x.d?fmtD(x.d)+' / '+t('브뤼셀','Brussels')+' '+fmtD(x.d,'Europe/Brussels'):t('날짜 미정','Date not set'))+'\n  '+x.base).join('\n');
  copyTx(tx).then(()=>toast(t('복사했습니다','Copied'))).catch(()=>toast(t('복사가 막혀 있습니다. 직접 선택해서 복사해 주십시오','Copying is blocked. Please select and copy the text manually.')));return}
 if(act==='addrd'){S.rdps.push({name:'',a:null,b:null,c:null});save();render()}
 if(act==='reset'){S=blank();save();location.hash='#scope';render()}
 if(act==='copy'){const pt=el=>[...el.childNodes].map(n=>n.nodeType===3?n.textContent:n.tagName==='LI'?'\n  - '+pt(n):/^(DIV|P|UL)$/.test(n.tagName)?'\n  '+pt(n).replace(/^\n\s*/,''):pt(n)).join('');const tx=[...document.querySelectorAll('.sum .r')].map(r=>r.children[0].textContent+': '+pt(r.children[1]).replace(/\n\s*\n/g,'\n')).join('\n');
  copyTx(t('[CRA 판정 결과]','[CRA assessment result]')+'\n'+t('제품','Product')+': '+pn(P.cur)+'\n'+tx).then(()=>toast(t('복사했습니다','Copied'))).catch(()=>toast(t('복사가 막혀 있습니다. 직접 선택해서 복사해 주십시오','Copying is blocked. Please select and copy the text manually.')))}
});
document.addEventListener('input',e=>{
 const x=e.target;
 if(x.dataset.name!==undefined){S.rdps[+x.dataset.name].name=x.value;save()}
 if(x.id==='pname'){P.items[P.cur].name=x.value.slice(0,80);save();return}
 if(x.id==='lawq'){LAWQ=x.value;lawHL=true;const g=$('lawres');if(g)g.innerHTML=lawRes();return}
 if(x.id==='pfilter'){PF=x.value;const g=$('pgrid');if(g)g.innerHTML=pgridHTML();return}
 if(x.dataset.chknote){const C=S.chk||(S.chk={}),c=C[x.dataset.chknote]||(C[x.dataset.chknote]={});c.n=x.value.slice(0,300);save();return}
 if(x.dataset.sup){const u=S.sup||(S.sup={});u[x.dataset.sup]=x.value;save();const o=$('sup-out');if(o){o.innerHTML=supOut();linkRefs(o)}const dp=$('dep-out');if(dp)dp.innerHTML=depOut();return}
 if(x.dataset.dep){const [i,k]=x.dataset.dep.split('|'),a=DEPS();while(a.length<=+i)a.push({});a[+i][k]=x.value.slice(0,120);(S.sup||(S.sup={})).dep=a;save();const o=$('dep-out');if(o)o.innerHTML=depOut();return}
 if(x.dataset.sm){(S.sm||(S.sm={}))[x.dataset.sm]=x.value;save();return}
 if(x.dataset.ev){const [id,k]=x.dataset.ev.split('|');EV(id)[k]=x.value.slice(0,200);save();const o=$('evs-'+id);if(o)o.innerHTML=evSum(id);return}
 if(x.dataset.tr){const [id,k,i,c]=x.dataset.tr.split('|'),a=TR(id,k);while(a.length<=+i)a.push({});a[+i][c]=x.value.slice(0,1000);TP(id)[k]=a;save();const o=$('tp-out');if(o)o.innerHTML=tplOut(id);return}
 if(x.dataset.tp){const [id,k]=x.dataset.tp.split('|');TP(id)[k]=x.value.slice(0,3000);save();const o=$('tp-out');if(o)o.innerHTML=tplOut(id);return}
 if(x.dataset.rp){(S.rp||(S.rp={}))[x.dataset.rp]=x.value.slice(0,120);save();const o=$('rp-out');if(o)o.innerHTML=rptHTML();return}
 if(x.dataset.dc){const d=S.dc||(S.dc={});d[x.dataset.dc]=x.value.slice(0,2000);save();const o=$('dc-out');if(o){o.innerHTML=dcOut();linkRefs(o)}return}
 if(x.dataset.rep){S.rep[x.dataset.rep]=x.value;save();const o=$('rep-out');if(o)o.innerHTML=repOut();return}
 if(x.id==='cat-filter'){S.cf=x.value;const el=document.querySelector('.cats');if(el)el.innerHTML=catsHTML()}
});
document.addEventListener('change',e=>{const x=e.target;
 if(x.id==='psel'){P.cur=x.value;S=P.items[P.cur].S;try{localStorage.setItem(PKEY,JSON.stringify(P))}catch(_){}$('pbar').innerHTML=pbarHTML();render();toast(t(`「${pn(P.cur)}」로 바꿨습니다`,`Switched to "${pn(P.cur)}"`));return}
 if(x.id==='sigfile'){const f=x.files&&x.files[0];if(!f)return;const d=S.dc||(S.dc={});sigLoad(f).then(u=>{const old=d.sig;d.sig=u;try{localStorage.setItem(PKEY,JSON.stringify(P))}catch(_){if(old)d.sig=old;else delete d.sig;toast(t('브라우저 저장 공간이 모자라 서명을 저장하지 못했습니다','Not enough browser storage to save the signature'));return}save();render();toast(t('서명을 넣었습니다','Signature added'))}).catch(()=>{x.value='';toast(t('서명을 읽을 수 없습니다. PNG나 JPG 파일인지, 빈 그림이 아닌지 확인해 주십시오','Could not read the signature. Use a PNG or JPG that is not blank'))});return}
 if(x.id==='pfile'){const f=x.files&&x.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);const src=d&&d.S?d.S:d;if(!src||typeof src!=='object'||!src.scope)throw 0;const id=newId();let nm=String((d&&d.name)||f.name.replace(/(_CRA Pathfinder)?\.json$/i,'')).slice(0,70);const used=Object.values(P.items).map(v=>v.name);if(used.includes(nm)){let i=2;while(used.includes(nm+' ('+i+')'))i++;nm+=' ('+i+')'}P.items[id]={name:nm,upd:Date.now(),S:fixS(src)};P.cur=id;S=P.items[id].S;save();$('pbar').innerHTML=pbarHTML();render();toast(t(`「${pn(id)}」을(를) 불러왔습니다`,`Opened "${pn(id)}"`))}catch(_){toast(t('CRA Pathfinder 파일이 아닙니다','This is not a CRA Pathfinder file'))}x.value=''};r.readAsText(f);return}
if(x.dataset.evs){const id=x.dataset.evs;S.docs[id]=x.value==='done';EV(id).s=x.value==='done'?'':x.value;save();const y=scrollY;render();window.scrollTo({top:y,behavior:'instant'});const f=document.querySelector(`[data-evs="${id}"]`);if(f)f.focus();return}if(x.dataset.doc){S.docs[x.dataset.doc]=x.checked;save();render();const f=document.querySelector(`[data-doc="${x.dataset.doc}"]`);if(f)f.focus();return}if(x.dataset.name!==undefined)render()});

/* hover preview of legal basis */
function refPopHTML(href,D={}){if(D.x)return refXPop(D.x.split(','));
 const m=href.match(/^#law\/([a-zA-Z]+-[0-9IVX]+)(?:\.(s?\d+))?$/);if(!m)return '';
 const x=LAWI()[m[1]];if(!x)return '';const p=m[2]||null;
 const K=LG==='ko'?LAWKO()[x.id]:null;const G=lawGroups(x);
 let g=null;if(p)g=x.k==='anx'?G.find(y=>'s'+y.s===p):G.find(y=>y.n===+p);
 let ix=g?g.ix:!p&&!KS()[x.id]?x.p.map((_,i)=>i):[];
 if(D.n&&x.k==='art'&&D.to)ix=G.filter(y=>y.n>=+D.n&&y.n<=+D.to).flatMap(y=>y.ix);
 else if(D.n&&(x.k==='anx'||D.l))ix=refItem(g||(x.k==='anx'&&G.length===1?G[0]:{ix:[]}),x,+D.n,D.l);
 const full=!!(D.n&&ix.length),lines=ix.map(i=>K?K[i]:x.p[i]);
 let body=lines.join('\n');if(!full&&body.length>700)body=body.slice(0,700).replace(/\s\S*$/,'')+' …';
 const sum=!g&&!full?(KS()[x.id]||''):'';
 const lab=D.lab?D.lab:p&&x.k==='art'?refLab(x.id,[+p]):lawNo(x);
 return `<b class="rph">${lab} ${esc(lawTitle(x))}</b>${body?`<div class="rpb"${K?'':' lang="en"'}>${esc(body).replace(/\n/g,'<br>')}</div>`:''}${sum?`<div class="rpb">${esc(sum)}</div>`:''}${!K&&LG==='ko'&&body?`<small>${'아직 번역 전이라 영어 원문으로 보여 드립니다.'}</small>`:''}<a class="rpgo" href="${href}">${t('원문 전체 보기','Open full text')} →</a>`;
}
let rpT=null;
function showRefPop(a){const pop=$('refpop'),h=refPopHTML(a.dataset.href||a.getAttribute('href'),a.dataset);if(!h)return;clearTimeout(rpT);pop.innerHTML=h;pop.hidden=false;
 const r=a.getBoundingClientRect(),w=Math.min(420,innerWidth-24);pop.style.width=w+'px';
 let left=Math.min(Math.max(12,r.left),innerWidth-w-12);pop.style.left=left+scrollX+'px';
 const ph=pop.offsetHeight;const below=r.bottom+8+ph<innerHeight||r.top<ph+8;pop.style.top=(below?r.bottom+8:r.top-ph-8)+scrollY+'px'}
function hideRefPop(d){clearTimeout(rpT);rpT=setTimeout(()=>{$('refpop').hidden=true},d??150)}
// 휴대폰에서 링크를 탭한 직후 브라우저가 만들어 보내는 mouseover로 미리보기가 닫히지 않게
let tapT=0;document.addEventListener('touchstart',e=>{tapT=e.target.closest('.lq')?Date.now():0},{passive:true});
document.addEventListener('mouseover',e=>{const a=e.target.closest('#panel a.lk[href^="#law/"], #panel .w a[href^="#law/"], #aside a.lk[href^="#law/"], .lq');if(a&&(cur!=='law'||a.closest('.lsum,.ltext'))){showRefPop(a);return}if(e.target.closest('#refpop')){clearTimeout(rpT);return}if(!$('refpop').hidden&&Date.now()-tapT>600)hideRefPop()});
let rpF=0;document.addEventListener('focusin',e=>{rpF=Date.now();const a=e.target.closest('#panel a.lk[href^="#law/"], #panel .w a[href^="#law/"], #aside a.lk[href^="#law/"], .lq[data-x]');if(a&&(cur!=='law'||a.closest('.ltext')))showRefPop(a)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideRefPop(0)});
addEventListener('scroll',()=>{if(Date.now()-rpF>400&&!$('refpop').hidden&&!$('refpop').matches(':hover'))hideRefPop(0)},{passive:true});
addEventListener('hashchange',()=>hideRefPop(0));
addEventListener('hashchange',route);
setInterval(()=>{if(cur==='calc-report'){const o=$('rep-out');if(o&&!o.contains(document.activeElement))o.innerHTML=repOut()}},30000);
/* ===== CRA 알아보기: 개요, 하위 규정과 해석, 표준, 용어집 ===== */
const GUIDE_IDS=['guide','refs','stds','iso24882','terms','tools','faq'];
let TERMQ='',TERMF='all';
const L=(id,p,txt)=>`<a href="#law/${id}${p?'.'+p:''}">${txt}</a>`;
const RF=(id,p,txt)=>{const h=refSplit(txt);return `<span class="ref">${h!==txt?h:`<a class="lk" href="#law/${id}${p?'.'+p:''}">${txt}</a>`}</span>`};
const ASOF=()=>t('2026년 12월 28일 기준','As of 28 December 2026');
const NBURL='https://webgate.ec.europa.eu/single-market-compliance-space/notified-bodies/notified-body-list?filter=legislationId:167953,notificationStatusId:1';
function guideTabs(){return [['guide','#guide','🧭',t('개요','Overview')],['law','#law'+(LAWID?'/'+LAWID:''),'📖',t('원문','Text')],['roles','#roles/'+ROLE,'👥',t('역할별 의무','By role')],['refs','#refs','📚',t('하위 규정과 해석','Acts and guidance')],['stds','#stds','📐',t('표준','Standards')],['iso24882','#iso24882','🚜','ISO 24882'],['terms','#terms','🔤',t('용어집','Glossary')],['tools','#tools','🧰',t('도구 모음','Tools')],['faq','#faq','💬',t('자주 묻는 질문','FAQ')]].map(c=>`<a href="${c[1]}" class="${c[0]===cur?'on':''}"${c[0]===cur?' aria-current="page"':''}><i>${c[2]}</i>${c[3]}</a>`).join('')}
const SRCS=(L_)=>`<div class="rgrp"><h3>${t('참고 자료 (레퍼런스)','References')}</h3><ul style="margin:6px 0 10px;padding-left:20px;font-size:14.5px">${L_.map(([u,ti,de])=>`<li><a href="${u}" target="_blank" rel="noopener">${ti}</a>${de?` <span style="color:var(--muted);font-size:13px">${de}</span>`:''}</li>`).join('')}</ul></div>`;
const REF_LAW=()=>[['https://eur-lex.europa.eu/eli/reg/2024/2847/oj',t('CRA 원문 (EUR-Lex)','CRA text (EUR-Lex)'),'Regulation (EU) 2024/2847'],['https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act',t('집행위원회 CRA 소개 페이지','Commission CRA policy page'),''],['https://digital-strategy.ec.europa.eu/en/factpages/cyber-resilience-act-implementation',t('집행위원회 CRA 이행 현황 (하위 규정, 가이던스, FAQ, 표준화 일정)','Commission CRA implementation page (acts, guidance, FAQ, standards timeline)'),''],['https://digital-strategy.ec.europa.eu/en/policies/cra-reporting',t('CRA 신고 안내 (ENISA 단일 보고 플랫폼)','CRA reporting (ENISA single reporting platform)'),''],['https://eur-lex.europa.eu/eli/reg_impl/2025/2392/oj',t('시행규칙 (EU) 2025/2392','Implementing Regulation (EU) 2025/2392'),''],['https://eur-lex.europa.eu/eli/reg_del/2025/1535/oj',t('위임규정 (EU) 2025/1535','Delegated Regulation (EU) 2025/1535'),''],['https://eur-lex.europa.eu/eli/reg_del/2026/881/oj',t('위임규정 (EU) 2026/881','Delegated Regulation (EU) 2026/881'),''],[NBURL,t('NANDO (CRA 인증기관 목록)','NANDO (CRA notified bodies)'),'']];
const REF_STD=()=>[['https://standards.cencenelec.eu/',t('CEN/CENELEC 표준 검색 (EN 40000 시리즈, prEN 50770 등 진행 단계)','CEN/CENELEC standards search (EN 40000 series, prEN 50770 status)'),''],['https://www.etsi.org/standards',t('ETSI 표준 검색 (EN 304 6xx 수직 표준)','ETSI standards search (EN 304 6xx)'),''],['https://digital-strategy.ec.europa.eu/en/factpages/cyber-resilience-act-implementation',t('집행위원회 CRA 이행 현황 (표준화 요청 M/606 일정)','Commission CRA implementation page (M/606 timeline)'),''],['https://eur-lex.europa.eu/oj/direct-access.html',t('EU 관보 (조화 표준 인용 여부)','Official Journal (citations of harmonised standards)'),'']];
function guideHTML(){
 const TODAY=new Date();const past=d=>new Date(d)<=TODAY;
 let h=`<h2>${t('CRA 한눈에 보기','The CRA at a glance')}</h2><p class="lead">${t('EU 사이버 복원력법(CRA)이 무엇이고, 누가, 언제까지, 무엇을 해야 하는지 그림으로 정리했습니다. 그림 속 조항 번호를 누르면 원문으로 갑니다.','What the EU Cyber Resilience Act is, who must do what, and by when, in pictures. Click any article number to open the text.')}</p>`;
 h+=`<div class="ghero"><b style="font-size:17px">${t('CRA는 EU에서 파는 「디지털 요소가 있는 제품」의 사이버보안을 법으로 정한 규정입니다.','The CRA is an EU regulation that sets cybersecurity rules for "products with digital elements" sold in the EU.')}</b>
 <p>${t('소프트웨어나 네트워크에 연결되는 하드웨어라면 대부분 해당됩니다. 설계 단계부터 보안을 넣고, 출시 후에도 정해진 지원 기간 동안 취약점을 고치고 업데이트를 내줘야 합니다. 지키면 CE 마킹을 붙여 EU 어디서나 팔 수 있습니다.','Most software and connected hardware is covered. Security must be built in from the design stage, and vulnerabilities must be fixed and updates provided for a set support period after release. Compliant products carry the CE marking and can be sold anywhere in the EU.')}</p>
 <div class="gfacts">
  <div class="gfact"><b>${t('정식 이름','Official name')}</b><span>Regulation (EU) 2024/2847</span></div>
  <div class="gfact"><b>${t('법의 형태','Legal form')}</b><span>${t('규정: 회원국에 그대로 적용','Regulation: applies directly in every Member State')}</span></div>
  <div class="gfact"><b>${t('전면 적용','Full application')}</b><span>${t('2027년 12월 11일','11 December 2027')} ${RF('art-71',2,t('제71조','Art. 71'))}</span></div>
  <div class="gfact"><b>${t('구성','Structure')}</b><span>${t('8장 71개 조, 부속서 8개','8 chapters, 71 articles, 8 annexes')}</span></div>
 </div></div>`;
 h+=`<h3 class="gsec">${t('① 네 가지 질문으로 보는 CRA','① The CRA in four questions')}</h3><div class="g4">
  <div><span class="gi">📦</span><h4>${t('무엇이 대상입니까?','What is covered?')}</h4><p>${t('기기나 네트워크에 데이터를 연결할 수 있는 소프트웨어와 하드웨어, 그리고 따로 파는 부품. 원격 데이터 처리(RDPS)도 제품의 일부입니다.','Software and hardware that can connect to a device or network, including separately sold components. Remote data processing (RDPS) is part of the product.')} ${RF('art-2',1,t('제2조','Art. 2'))}</p></div>
  <div><span class="gi">🏭</span><h4>${t('누가 지킵니까?','Who must comply?')}</h4><p>${t('제조사가 가장 많은 의무를 지고, 수입자와 유통업자는 확인 의무를 집니다. 오픈소스 스튜어드는 가벼운 의무만 있습니다.','Manufacturers carry most obligations; importers and distributors must check. Open-source stewards have light duties.')} ${RF('art-13','',t('제13조','Art. 13'))}</p></div>
  <div><span class="gi">🛡️</span><h4>${t('무엇을 해야 합니까?','What must be done?')}</h4><p>${t('부속서 I의 보안 요구사항 충족, 취약점 처리, 기술문서 작성, 적합성 평가, CE 마킹, 그리고 악용되는 취약점과 심각한 사고 신고.','Meet the Annex I requirements, handle vulnerabilities, write technical documentation, pass conformity assessment, affix CE marking, and report exploited vulnerabilities and severe incidents.')} ${RF('anx-I','',t('부속서 I','Annex I'))}</p></div>
  <div><span class="gi">⚖️</span><h4>${t('지키지 않으면?','What if not?')}</h4><p>${t('최대 1,500만 유로 또는 전 세계 연 매출의 2.5% 중 큰 금액의 과징금, 그리고 판매 금지, 회수까지 갈 수 있습니다.','Fines up to EUR 15 million or 2.5% of worldwide turnover, whichever is higher, plus sales bans and recalls.')} ${RF('art-64',2,t('제64조','Art. 64'))}</p></div>
 </div>`;
 const TL=[['2024-11-20',t('관보 게재','Published in OJ'),'art-71',1,0],['2024-12-10',t('발효','Entry into force'),'art-71',1,0],['2026-06-11',t('인증기관 지정 규정(제4장) 적용','Notified body rules (Ch. IV) apply'),'art-71',2,1],['2026-09-11',t('신고 의무(제14조) 적용. 이미 판 제품도 포함','Reporting (Art. 14) applies, also to products already sold'),'art-71',2,1],['2026-12-11',t('회원국 인증기관 확보 목표일','Target for enough notified bodies'),'art-35',2,0],['NOW',t('지금','Today'),'',0,0],['2027-12-11',t('전면 적용. 이날부터 출시하는 제품은 모두 준수','Full application: every product placed on the market must comply'),'art-71',2,1],['2028-06-11',t('다른 EU 법에 따른 기존 사이버보안 인증서 유효 기한','Existing certificates under other EU laws expire'),'art-69',1,0],['2030-12-11',t('집행위원회 첫 평가 보고서, 이후 4년마다','First Commission review, then every 4 years'),'art-70',1,0]];
 const fmt=d=>d.replace(/-/g,'.');
 h+=`<h3 class="gsec">${t('② 언제부터입니까?','② When does it apply?')}</h3><figure class="gfig" style="margin:0 0 16px"><div class="tl">${TL.map(([d,w,id,p,big])=>d==='NOW'?`<div class="tp now"><span class="dot"></span><span class="d">${TODAY.getFullYear()}.${String(TODAY.getMonth()+1).padStart(2,'0')}.${String(TODAY.getDate()).padStart(2,'0')}</span><span class="w">${w}</span></div>`:`<div class="tp ${big?'big':''} ${past(d)?'past':''}"><span class="dot"></span><span class="d">${fmt(d)}</span><span class="w">${w}<br>${L(id,p,id.startsWith('art')?t('제'+id.slice(4)+'조','Art. '+id.slice(4)):id)}</span></div>`).sort((a,b)=>0).join('')}</div>
 <div class="tlkey"><span><i style="background:var(--ok)"></i>${t('지난 일정','Passed')}</span><span><i style="background:var(--pink)"></i>${t('꼭 기억할 날','Key dates')}</span><span><i style="background:var(--warnSoft);border:2px solid var(--warn)"></i>${t('오늘','Today')}</span></div>
 <figcaption>${t('2027년 12월 11일 전에 이미 출시한 제품은 그 뒤에 실질적 변경을 할 때만 CRA 요구사항이 적용됩니다. 다만 신고 의무(제14조)는 이미 출시한 제품에도 적용됩니다.','Products placed on the market before 11 Dec 2027 are subject to the CRA only if substantially modified afterwards. The reporting duty (Art. 14) applies to them too.')} ${RF('art-69',2,t('제69조','Art. 69'))}</figcaption></figure>`;
 h+=`<h3 class="gsec">${t('③ 제품 등급과 적합성 평가','③ Product classes and conformity assessment')}</h3><p class="gsub">${t('위로 갈수록 위험이 큰 제품이고, 평가가 엄격해집니다.','Higher up means riskier products and stricter assessment.')}</p>
 <figure class="gfig"><div class="pyr">
  <div class="lv l4"><b>${t('핵심 제품','Critical')}</b><span>${t('부속서 IV, 3종 (스마트카드 등)','Annex IV, 3 categories (smartcards etc.)')}<br>${t('유럽 사이버보안 인증 또는 인증기관 평가','European certification or notified body')}</span></div>
  <div class="lv l3"><b>${t('중요 제품 등급 II','Important, Class II')}</b><span>${t('부속서 III 제2부, 4종 (방화벽 등)','Annex III Part II, 4 categories (firewalls etc.)')}<br>${t('인증기관 평가 (모듈 B+C 또는 H) 또는 유럽 사이버보안 인증','Notified body (Module B+C or H) or European certification')}</span></div>
  <div class="lv l2"><b>${t('중요 제품 등급 I','Important, Class I')}</b><span>${t('부속서 III 제1부, 19종 (OS, 라우터, 브라우저 등)','Annex III Part I, 19 categories (OS, routers, browsers etc.)')}<br>${t('조화 표준, 공통 규격, EU 인증 중 하나를 완전히 적용하면 자체 평가, 아니면 인증기관','Self-assessment only if a harmonised standard, common specification or EU certification is fully applied; otherwise notified body')}</span></div>
  <div class="lv l1"><b>${t('기본 제품 (대부분)','Default (most products)')}</b><span>${t('위 목록에 없는 모든 제품','Everything not listed above')}<br>${t('제조사 자체 평가 가능 (모듈 A)','Manufacturer self-assessment allowed (Module A)')}</span></div>
 </div>
 <div class="pyrside"><div>${t('등급은 제품의 「핵심 기능」으로 정합니다. 부품으로 들어 있다고 완제품 등급이 올라가지는 않습니다.','The class follows the product\'s core functionality. Merely integrating a listed component does not raise the class.')} ${RF('art-7',1,t('제7조','Art. 7'))}</div><div>${t('2026년 12월 기준 관보에 인용된 CRA 조화 표준이 없어서, 등급 I도 지금은 사실상 인증기관 평가가 필요합니다. EU 인증도 집행위원회가 위임법으로 지정한 뒤에 쓸 수 있습니다(제27조 9항).','As of Dec 2026 no CRA harmonised standard is cited in the OJ, so Class I currently needs a notified body in practice. EU certification also becomes usable only once the Commission designates a scheme by delegated act (Art. 27(9)).')} ${RF('art-32',2,t('제32조','Art. 32'))}</div><div>${t('어느 등급인지 헷갈리면 「판정」 메뉴의 3단계에서 확인해 보십시오.','Not sure? Check step 3 of the Assessment.')} <a href="#core">${t('판정 3단계로','Go to step 3')} →</a></div></div>
 <figcaption>${t('구체적인 제품 정의는 시행규칙 (EU) 2025/2392에 있습니다.','Detailed product definitions are in Implementing Regulation (EU) 2025/2392.')} <a href="#refs">${t('하위 규정 보기','See the acts')} →</a></figcaption></figure>`;
 const st=(b,d,id,p,lab)=>`<div class="st"><b>${b}</b>${d}${id?`<br>${RF(id,p,lab)}`:''}</div>`;const ar=`<div class="ar" aria-hidden="true">→</div>`;
 h+=`<h3 class="gsec">${t('④ 제조사는 무엇을 합니까?','④ What does a manufacturer do?')}</h3><figure class="gfig">
  <div class="phase"><div class="ph">${t('출시 전','BEFORE')}</div><div class="flow">${[
   st(t('1. 위험평가','1. Risk assessment'),t('제품의 사이버보안 위험을 평가하고 문서로 남깁니다','Assess and document cybersecurity risks'),'art-13',2,t('제13조 2항','Art. 13(2)')),
   st(t('2. 보안 설계','2. Secure design'),t('부속서 I 제1부의 보안 요구사항을 넣습니다','Build in the Annex I Part I requirements'),'anx-I','s1',t('부속서 I 제1부','Annex I Pt I')),
   st(t('3. 취약점 처리 체계','3. Vulnerability handling'),t('SBOM, 취약점 신고 창구, 업데이트 체계','SBOM, disclosure policy, update process'),'anx-I','s2',t('부속서 I 제2부','Annex I Pt II')),
   st(t('4. 기술문서','4. Technical documen&shy;tation'),t('부속서 VII 항목을 모읍니다','Compile the Annex VII items'),'art-31','',t('제31조','Art. 31')),
   st(t('5. 적합성 평가','5. Conformity assessment'),t('등급에 맞는 절차로 평가','Assess under the right procedure'),'art-32','',t('제32조','Art. 32')),
   st(t('6. 선언서와 CE 마킹','6. DoC and CE'),t('EU 적합성 선언서를 쓰고 CE 마킹을 붙입니다','Draw up the DoC and affix CE'),'art-28','',t('제28조','Art. 28'))].join(ar)}</div></div>
  <div class="phase after"><div class="ph">${t('출시 후','AFTER')}</div><div class="flow">${[
   st(t('사용자 정보 제공','User information'),t('지원 기간, 연락처, 안전한 사용법 등','Support period, contact, secure use'),'anx-II','',t('부속서 II','Annex II')),
   st(t('지원 기간 동안 취약점 처리','Handle vulnerabilities'),t('원칙적으로 5년 이상, 보안 업데이트는 무료','At least 5 years as a rule; free security updates'),'art-13',8,t('제13조 8항','Art. 13(8)')),
   st(t('신고','Reporting'),t('악용되는 취약점, 심각한 사고를 24시간 안에','Exploited vulnerabilities and severe incidents within 24 h'),'art-14','',t('제14조','Art. 14')),
   st(t('보관','Retention'),t('기술문서와 선언서를 10년 또는 지원 기간 중 긴 기간','Docs and DoC for 10 years or the support period, whichever is longer'),'art-13',13,t('제13조 13항','Art. 13(13)'))].join(ar)}</div></div>
  <figcaption>${t('단계별로 직접 해 보려면 「판정」 메뉴를 쓰십시오. 기술문서 체크리스트도 있습니다.','To work through these steps, use the Assessment menu, which includes a technical documentation checklist.')}</figcaption></figure>`;
 h+=`<h3 class="gsec">${t('⑤ 신고 기한','⑤ Reporting deadlines')}</h3><figure class="gfig"><div class="rep">
  <div><b>${t('알게 된 순간','Becoming aware')}</b>${t('악용되는 취약점이나 제품 보안에 영향을 주는 심각한 사고','An actively exploited vulnerability or a severe incident')}</div>
  <div><b>${t('24시간 안','Within 24 h')}</b>${t('조기 경보','Early warning')} ${RF('art-14',2,t('제14조 2항','Art. 14(2)'))}</div>
  <div><b>${t('72시간 안','Within 72 h')}</b>${t('통지 (내용, 조치 등)','Notification (details, measures)')}</div>
  <div><b>${t('최종 보고','Final report')}</b>${t('취약점: 수정 조치 가능해진 뒤 14일 안 / 사고: 통지 뒤 1개월 안','Vulnerability: 14 days after a fix is available / Incident: 1 month after notification')} ${RF('art-14',2,t('제14조 2항, 4항','Art. 14(2), (4)'))}</div>
 </div><figcaption>${t('신고는 ENISA의 단일 보고 플랫폼으로 조정자 CSIRT에 보내고, 영향받는 사용자에게도 알려야 합니다. 기한 계산은 계산기 메뉴에서 할 수 있습니다.','Reports go through ENISA\'s single reporting platform to the coordinator CSIRT; affected users must be informed too. Use the calculator for exact deadlines.')} <a href="#calc-report">${t('신고 기한 계산기','Deadline calculator')} →</a></figcaption></figure>`;
 h+=`<h3 class="gsec">${t('⑥ 누가 어떤 역할입니까?','⑥ Who plays which role?')}</h3><figure class="gfig">
  <div class="chain"><span class="n m">${t('제조사','Manufacturer')}</span>→<span class="n">${t('수입자 (EU 밖 제품)','Importer (non-EU products)')}</span>→<span class="n">${t('유통업자','Distributor')}</span>→<span class="n">${t('사용자','User')}</span></div>
  <div class="roles">
   <a href="#roles/mfr"><b>${t('제조사','Manufacturer')}</b><span>${t('설계부터 지원 종료까지 모든 의무','All duties from design to end of support')}</span></a>
   <a href="#roles/comp"><b>${t('부품사','Component supplier')}</b><span>${t('따로 팔면 그 부품의 제조사','Manufacturer of the part if sold separately')}</span></a>
   <a href="#roles/imp"><b>${t('수입자','Importer')}</b><span>${t('EU 밖 제품이 CRA를 지켰는지 확인','Checks non-EU products comply')}</span></a>
   <a href="#roles/dist"><b>${t('유통업자 (딜러)','Distributor (dealer)')}</b><span>${t('CE 마킹과 서류 확인','Checks CE marking and documents')}</span></a>
   <a href="#roles/rep"><b>${t('EU 대리인','Authorised representative')}</b><span>${t('위임받은 일만 제조사 대신','Acts for the manufacturer within the mandate')}</span></a>
  </div>
  <figcaption>${t('수입자나 유통업자도 자기 이름으로 팔거나 실질적으로 바꾸면 제조사가 됩니다.','Importers and distributors become manufacturers if they sell under their own name or substantially modify the product.')} ${RF('art-21','',t('제21조','Art. 21'))} ${RF('art-22','',t('제22조','Art. 22'))}</figcaption></figure>`;
 h+=`<h3 class="gsec">${t('⑦ CRA가 적용되지 않는 제품','⑦ Products outside the CRA')}</h3><div class="q"><div class="excl">${[t('의료기기, 체외진단 의료기기','Medical and in vitro diagnostic devices'),t('형식승인 자동차 (EU 2019/2144)','Type-approved motor vehicles (EU 2019/2144)'),t('L 카테고리 차량 (위임규정 2025/1535)','L-category vehicles (Delegated Reg. 2025/1535)'),t('민간 항공 장비','Civil aviation equipment'),t('선박 장비','Marine equipment'),t('국방, 국가 안보 전용 제품','Products solely for defence or national security'),t('같은 사양으로 만든 교체용 예비 부품','Identical spare parts'),t('상업 활동 없는 오픈소스','Open source outside commercial activity')].map(x=>`<span>${x}</span>`).join('')}</div><p style="margin:10px 0 0;font-size:14px;color:var(--muted)">${t('예외에도 조건이 있습니다. 판정 1단계에서 하나씩 확인해 보십시오.','Each exclusion has conditions. Check them in step 1 of the Assessment.')} ${RF('art-2',2,t('제2조','Art. 2'))} <a href="#scope">${t('판정 1단계로','Go to step 1')} →</a></p></div>`;
 const CH=LAW().chs;
 h+=`<h3 class="gsec">${t('⑧ 법 구성 지도','⑧ Map of the regulation')}</h3><div class="chmap">${CH.map(c=>{const a=c.arts||[];const f=a[0],l=a[a.length-1];return `<a href="#law/art-${f}"><b>${t('제'+ROM[c.n]+'장','Ch. '+c.n)}</b>${esc(t(CHK[c.n],capT(c.t)))}<span>${t(`제${f}조~제${l}조`,`Art. ${f}–${l}`)}</span></a>`}).join('')}<a href="#law/anx-I"><b>${t('부속서','Annexes')}</b>${t('I 요구사항, II 사용자 정보, III, IV 제품 목록, V, VI 선언서, VII 기술문서, VIII 평가 절차','I requirements, II user info, III-IV product lists, V-VI declarations, VII technical documentation, VIII procedures')}<span>${t('8개','8 annexes')}</span></a></div>`;
 h+=`<p class="src" style="margin-top:16px;font-size:13px;color:var(--muted)">${t('이 개요는 이해를 돕기 위한 요약입니다. 법적 판단은 원문과 공식 문서를 기준으로 하십시오.','This overview is a simplified summary. Rely on the official text for legal decisions.')} (${ASOF()})</p>`;
 h+=SRCS([...REF_LAW().slice(0,4),...REF_STD().slice(0,2)]);return h}
function refsHTML(){
 const row=(no,ti,de,st,lk,ref)=>`<tr><td>${lk?`<a href="${lk}" target="_blank" rel="noopener">${no}</a>`:no}</td><td><b>${ti}</b><br><span style="color:var(--muted);font-size:13.5px">${de}</span>${ref?' '+ref:''}</td><td>${st}</td></tr>`;
 const S_=(c,x)=>`<span class="stt ${c}">${x}</span>`;const th=`<tr><th>${t('번호','Number')}</th><th>${t('내용','What it does')}</th><th>${t('상태','Status')}</th></tr>`;
 let h=`<h2>${t('하위 규정과 해석','Implementing acts and guidance')}</h2><p class="lead">${t('CRA 본문만으로는 세부 사항이 다 정해지지 않습니다. 집행위원회가 위임법, 시행법으로 내용을 채우고, 가이던스로 해석을 알려 줍니다.','The CRA text leaves details to the Commission, which fills them in with delegated and implementing acts and explains them in guidance.')} (${ASOF()})</p>`;
 h+=`<figure class="gfig"><div class="flow">
  <div class="st" style="background:var(--pinkSoft)"><b>${t('CRA 규정','The CRA')}</b>${t('의회와 이사회가 정한 법. 구속력 있음','Adopted by Parliament and Council. Binding')}</div><div class="ar">→</div>
  <div class="st" style="background:var(--pinkSoft)"><b>${t('위임법, 시행법','Delegated and implementing acts')}</b>${t('집행위원회가 CRA가 맡긴 범위에서 세부 규칙을 정함. 구속력 있음','Commission rules within powers given by the CRA. Binding')}</div><div class="ar">→</div>
  <div class="st"><b>${t('가이던스, FAQ','Guidance, FAQ')}</b>${t('해석을 알려 주는 문서. 구속력은 없지만 당국 판단의 기준','Interpretation. Not binding, but authorities follow it')}</div><div class="ar">→</div>
  <div class="st"><b>${t('조화 표준','Harmonised standards')}</b>${t('자발적. 관보에 인용되면 적합성 추정','Voluntary. Presumption of conformity once cited in the OJ')}</div></div>
  <figcaption>${t('표준은 「표준」 탭에서 따로 정리했습니다.','Standards are covered in the Standards tab.')} <a href="#stds">${t('표준 보기','See standards')} →</a></figcaption></figure>`;
 h+=`<div class="rgrp"><h3>${t('본 규정','The regulation')}</h3><table class="rtab">${th}${row('(EU) 2024/2847',t('사이버 복원력법 (CRA)','Cyber Resilience Act'),t('2024.10.23 채택, 2024.11.20 관보 게재, 2024.12.10 발효','Adopted 23.10.2024, OJ 20.11.2024, in force 10.12.2024'),S_('ok',t('시행 중','In force')),'https://eur-lex.europa.eu/eli/reg/2024/2847/oj',RF('art-1','',t('원문','Text')))}</table></div>`;
 h+=`<div class="rgrp"><h3>${t('채택된 하위 규정','Adopted acts')}</h3><table class="rtab">${th}
  ${row(t('시행규칙','Impl. Reg.')+' (EU) 2025/2392',t('중요 제품, 핵심 제품의 기술 설명','Technical descriptions of important and critical products'),t('부속서 III, IV 각 제품 범주가 정확히 무엇인지 정의. 2025.11.28 채택','Defines each Annex III and IV product category. Adopted 28.11.2025'),S_('ok',t('채택','Adopted')),'https://eur-lex.europa.eu/eli/reg_impl/2025/2392/oj',RF('art-7',4,t('제7조 4항','Art. 7(4)')))}
  ${row(t('위임규정','Del. Reg.')+' (EU) 2025/1535',t('L 카테고리 차량 적용 제외','Exclusion of L-category vehicles'),t('Regulation (EU) No 168/2013 대상(이륜, 삼륜차 등) 일부 제품 제외. 2025.7.29 채택','Excludes certain products under Regulation (EU) No 168/2013 (two- and three-wheelers etc.). Adopted 29.7.2025'),S_('ok',t('채택','Adopted')),'https://eur-lex.europa.eu/eli/reg_del/2025/1535/oj',RF('art-2',5,t('제2조 5항','Art. 2(5)')))}
  ${row(t('위임규정','Del. Reg.')+' (EU) 2026/881',t('신고 전파를 늦출 수 있는 조건','Conditions for delaying dissemination of notifications'),t('조정자 CSIRT가 보안상 이유로 다른 CSIRT 전파를 미룰 수 있는 조건. 2026.4.20 관보 게재','When a coordinator CSIRT may delay passing notifications on for cybersecurity reasons. OJ 20.4.2026'),S_('ok',t('채택','Adopted')),'https://eur-lex.europa.eu/eli/reg_del/2026/881/oj',RF('art-14',9,t('제14조 9항','Art. 14(9)')))}
  ${row('2024/90780, 2025/90555, 2025/90828',t('CRA 정정 3건','Three corrigenda to the CRA'),t('제목의 규정 번호 표기, 제64조 10항의 범위(제2항부터 제9항까지), 제67조의 호 번호(72)를 바로잡음. 이 사이트의 원문에 반영했습니다','Correct a regulation number in the title, the scope of Art. 64(10) (paragraphs 2 to 9) and the point number in Art. 67 (72). Applied to the text on this site'),S_('ok',t('반영','Applied')),'https://eur-lex.europa.eu/eli/reg/2024/2847/corrigendum/2025-07-02/oj',RF('art-64',10,t('제64조 10항','Art. 64(10)')))}
  ${row(t('규정','Reg.')+' (EU) 2025/327',t('EHDS 규정의 CRA 개정','CRA amendments by the EHDS Regulation'),t('제104조가 CRA 제13조 4항, 제31조 3항을 바꾸고 제32조 5a항(EHR 시스템 적합성 평가)을 넣음. 2027.3.26부터 적용','Art. 104 replaces CRA Art. 13(4) and 31(3) and inserts Art. 32(5a) on EHR systems. Applies from 26.3.2027'),S_('ok',t('채택 (적용 전)','Adopted (not yet applicable)')),'https://eur-lex.europa.eu/eli/reg/2025/327/oj',RF('art-32',null,t('제32조','Art. 32')))}
   ${row('M/606 (C(2025) 618)',t('표준화 요청','Standardisation request'),t('CEN, CENELEC, ETSI에 CRA 조화 표준 작성을 요청. 2026.11.10 시행결정 C(2026) 7861로 기한 일부 연장','Asks CEN, CENELEC and ETSI to draft CRA standards. Deadlines partly extended by C(2026) 7861 of 10.11.2026'),S_('ok',t('채택','Adopted')),'https://digital-strategy.ec.europa.eu/en/factpages/cyber-resilience-act-implementation',RF('art-27',1,t('제27조 1항','Art. 27(1)')))}
 </table></div>`;
 h+=`<div class="rgrp"><h3>${t('해석 지침과 공식 서비스','Guidance and official services')}</h3><table class="rtab">${th}
  ${row('C/2026/6013',t('CRA 적용 가이던스 (집행위원회)','Commission guidance on applying the CRA'),t('적용 범위, 원격 데이터 처리, 출시와 공급, 예비 부품, 오픈소스, 실질적 변경, 지원 기간 등을 해석. 2026.7.27 채택, 2026.11.17 관보 게재','Interprets scope, RDPS, placing on the market, spare parts, open source, substantial modification, support period and more. Adopted 27.7.2026, OJ 17.11.2026'),S_('ok',t('발행','Published')),'https://eur-lex.europa.eu/eli/C/2026/6013/oj',RF('art-26','',t('제26조','Art. 26')))}
  ${row('FAQ',t('적합성 평가 FAQ (집행위원회)','Commission FAQ on conformity assessment'),t('적합성 평가 절차와 인증기관에 관한 질문과 답. 제조사, 인증기관, 회원국 당국용. 2026.12.11 발행','Questions on conformity assessment procedures and notified bodies, for manufacturers, assessment bodies and authorities. Published 11.12.2026'),S_('ok',t('발행','Published')),'https://digital-strategy.ec.europa.eu/en/library/frequently-asked-questions-implementation-conformity-assessment-regime-under-cyber-resilience-act',RF('art-32','',t('제32조','Art. 32')))}
  ${row('FAQ',t('CRA 이행 FAQ (집행위원회)','Commission FAQ on CRA implementation'),t('CRA 이행 전반에 관한 질문과 답. 수시로 갱신','General questions on implementing the CRA. Updated over time'),S_('ok',t('수시 갱신','Living')),'https://digital-strategy.ec.europa.eu/en/factpages/cyber-resilience-act-implementation','')}
  ${row('SRP',t('ENISA 단일 보고 플랫폼 안내','ENISA single reporting platform'),t('제14조 신고를 넣는 곳과 방법. 2026.12.15 버전 1.6으로 바뀌었고 안내 문서는 갱신 중이므로, 신고 전에 최신 설명서를 확인하십시오','Where and how to file Art. 14 reports. Upgraded to version 1.6 on 15.12.2026; the documentation is being updated, so check the latest manual before filing'),S_('ok',t('운영 중','Live')),'https://www.enisa.europa.eu/topics/product-security/vulnerability-services/eu-incident-response-and-cyber-crisis-management/single-reporting-platform-srp',RF('art-16','',t('제16조','Art. 16')))}
  ${row('NANDO',t('CRA 인증기관 공식 목록','Official list of CRA notified bodies'),t('회원국은 2026.12.11까지 인증기관을 충분히 확보하도록 노력해야 하지만, 2026.12.28 확인 결과 등록된 곳이 없음','Member States were to strive for enough notified bodies by 11.12.2026, but none was listed when checked on 28.12.2026'),S_('no',t('아직 0곳','None yet')),NBURL,RF('art-35',2,t('제35조 2항','Art. 35(2)')))}
 </table></div>`;
 h+=`<div class="rgrp"><h3>${t('앞으로 나올 것','Still to come')}</h3><p>${t('CRA가 집행위원회에 맡겼지만 아직 채택되지 않은 주요 항목입니다.','Key items the CRA leaves to the Commission that are not adopted yet.')}</p><table class="rtab">${th}
  ${row(t('위임법','Del. act'),t('핵심 제품의 유럽 사이버보안 인증 의무화','Mandatory European certification for critical products'),t('채택되면 핵심 제품은 EUCC 등 인증을 받아야 합니다. 그 전에는 등급 II와 같은 절차','Once adopted, critical products need e.g. EUCC certification; until then Class II procedures apply'),S_('wip',t('미채택','Not adopted')),'',RF('art-8',1,t('제8조 1항','Art. 8(1)')))}
  ${row(t('위임법','Del. act'),t('EUCC 인증의 적합성 추정','Presumption of conformity for EUCC'),t('어떤 인증 체계를 받으면 CRA 요구사항을 충족한 것으로 볼지 지정. 집행위원회 계획상 2026년 4분기','Which certification schemes give presumption of conformity. Planned for Q4 2026'),S_('wip',t('확인 필요','To be confirmed')),'',RF('art-27',9,t('제27조 9항','Art. 27(9)')))}
  ${row(t('시행법','Impl. act'),t('영세, 소기업용 간소 기술문서 양식','Simplified technical documentation form for micro and small enterprises'),'',S_('wip',t('준비 중','Pending')),'',RF('art-33',5,t('제33조 5항','Art. 33(5)')))}
  ${row(t('결정','Decision'),t('조화 표준의 관보 인용','Citation of harmonised standards in the OJ'),t('인용돼야 표준이 적합성 추정 효력을 가집니다','Standards give presumption only once cited'),S_('no',t('아직 0건','None yet')),'',RF('art-27',1,t('제27조','Art. 27')))}
 </table></div>`;
 h+=`<p style="font-size:13px;color:var(--muted)">${t('공식 문서 목록은 집행위원회 CRA 이행 페이지에서 확인할 수 있습니다.','The official list is on the Commission CRA implementation page.')} <a href="https://digital-strategy.ec.europa.eu/en/factpages/cyber-resilience-act-implementation" target="_blank" rel="noopener">digital-strategy.ec.europa.eu</a> (${ASOF()})</p>`;
 h+=SRCS(REF_LAW());return h}
// useful tools
const TOOLS=()=>[
 {t:t('SBOM 만들고 관리하기','Create and manage SBOMs'),ref:RF('anx-I','',t('부속서 I 제2부 1호','Annex I Part II (1)')),d:t('제품에 들어간 소프트웨어 부품 목록을 만들고, 그 목록으로 취약점을 계속 살핍니다.','List the software components in your product and keep watching them for vulnerabilities.'),l:[
  ['Syft','https://github.com/anchore/syft','o',t('소스 폴더나 컨테이너 이미지를 읽어 SBOM을 만듭니다. CycloneDX, SPDX 형식을 지원합니다.','Creates an SBOM from a source folder or container image. Supports CycloneDX and SPDX.')],
  ['cdxgen','https://github.com/cdxgen/cdxgen','o',t('C, Java, Python, Go 등 여러 언어의 프로젝트에서 CycloneDX SBOM을 만듭니다.','Creates CycloneDX SBOMs for projects in C, Java, Python, Go and many other languages.')],
  ['Dependency-Track','https://dependencytrack.org/','o',t('여러 제품의 SBOM을 한곳에 모아 새 취약점을 계속 확인합니다. 사내 서버에 설치해 쓰며 VEX도 내보냅니다.','Collects the SBOMs of all your products and keeps checking them for new vulnerabilities. Runs on your own server and exports VEX.')]]},
 {t:t('알려진 취약점 찾기','Find known vulnerabilities'),ref:RF('anx-I','',t('부속서 I 제1부 2호 a, 제2부 2호','Annex I Part I (2)(a), Part II (2)')),d:t('출시 전에 알려진 취약점이 남아 있는지 확인하고, 출시한 뒤에도 계속 확인합니다.','Check for known vulnerabilities before release and keep checking afterwards.'),l:[
  ['Grype','https://github.com/anchore/grype','o',t('SBOM이나 컨테이너 이미지를 넣으면 알려진 취약점을 찾아 줍니다. Syft로 만든 SBOM을 그대로 쓸 수 있습니다.','Finds known vulnerabilities from an SBOM or container image. Works directly with SBOMs made by Syft.')],
  ['OSV-Scanner','https://google.github.io/osv-scanner/','o',t('오픈소스 부품의 취약점을 OSV 데이터베이스와 비교해 찾습니다. 소스에 복사해 넣은 C/C++ 코드도 찾습니다.','Checks open-source dependencies against the OSV database, including C/C++ code copied into your source.')],
  ['EMBA','https://github.com/e-m-b-a/emba','o',t('장비 펌웨어 파일을 분석해 취약한 부품과 설정을 찾고 SBOM도 만듭니다. 임베디드 제품에 알맞습니다.','Analyses device firmware for vulnerable components and settings and builds an SBOM. Well suited to embedded products.')],
  ['EUVD','https://euvd.enisa.europa.eu/','f',t('ENISA가 운영하는 유럽 취약점 데이터베이스입니다. 부품 실사 때 확인할 곳으로 전문 34항이 들고 있습니다.','The European vulnerability database run by ENISA. Recital 34 names it as a place to check components.')],
  ['CISA KEV','https://www.cisa.gov/known-exploited-vulnerabilities-catalog','f',t('실제로 악용된 취약점 목록(미국 CISA)입니다. 제14조 신고 대상인지 살필 때 참고가 됩니다.','A list of vulnerabilities known to be exploited (US CISA). Helpful when checking whether Article 14 may apply.')],
  ['CVSS 4.0','https://www.first.org/cvss/calculator/4.0','f',t('취약점의 심각도 점수를 계산하는 FIRST의 공식 계산기입니다. 이 사이트의 「계산기」에서 나온 점수를 다시 확인하거나, 사용 환경에 맞춰 조정할 때 쓰십시오.','The official FIRST calculator for vulnerability severity scores. Use it to double-check a score from "Calculators" on this site or to adjust it to a specific environment.')]]},
 {t:t('위험평가 하기','Assess risks'),ref:RF('art-13','2',t('제13조 2항, 3항','Art. 13(2), (3)')),d:t('제품 구조를 그려 놓고 어떤 위협이 있는지 찾습니다. 결과는 「문서 만들기」의 위험평가 요약서로 정리할 수 있습니다.','Draw the product architecture and look for threats. Summarise the result with the risk assessment summary under Documents.'),l:[
  ['OWASP Threat Dragon','https://owasp.org/projects/threat-dragon','o',t('데이터 흐름도를 그리고 위협과 대책을 적는 도구입니다. PC에 설치해 쓸 수 있습니다.','Draw data flow diagrams and record threats and mitigations. Available as a desktop app.')],
  ['Microsoft SecureDesignStudio','https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool','o',t('데이터 흐름도로 보안과 개인정보 위험을 함께 살피는 새 도구입니다. 정식 배포판이 아직 없어 소스에서 설치하며, AI 기능을 켜면 내용이 외부로 전송되므로 주의하십시오.','A newer tool to review security and privacy risks from data flow diagrams. It has no packaged release yet and is installed from source. Its optional AI features send content to an outside provider.')]]},
 {t:t('보안 시험하기','Test security'),ref:RF('anx-I','',t('부속서 I 제2부 3호','Annex I Part II (3)')),d:t('제품 보안을 정기적으로 시험하고 그 결과를 시험 보고서로 남깁니다. 자기 제품이나 허락받은 대상에만 쓰십시오.','Test the product regularly and keep the results as test reports. Use these only on your own products or with permission.'),l:[
  ['Cppcheck','https://cppcheck.sourceforge.io/','o',t('C/C++ 코드를 실행하지 않고 읽어 오류를 찾습니다. 기능을 넓힌 유료판도 있습니다.','Finds errors in C/C++ code without running it. A paid edition with more features also exists.')],
  ['AFL++','https://aflplus.plus/','o',t('비정상 입력을 대량으로 넣어 프로그램이 멈추는지 보는 퍼징 도구입니다.','A fuzzer: feeds large amounts of malformed input to a program to see if it breaks.')],
  ['ZAP','https://www.zaproxy.org/','o',t('웹 화면과 서버 API의 취약점을 검사합니다. 관리 서버나 앱 서버 점검에 알맞습니다.','Tests web pages and server APIs for vulnerabilities. Suited to back-end and management servers.')],
  ['testssl.sh','https://testssl.sh/','o',t('서버의 암호화 통신(TLS) 설정이 안전한지 점검합니다.','Checks whether a server\'s TLS configuration is secure.')]]},
 {t:t('보안 업데이트 배포하기','Deliver security updates'),ref:RF('anx-I','',t('부속서 I 제2부 7호','Annex I Part II (7)')),d:t('서명으로 위조를 막으면서 업데이트를 안전하게 전달합니다.','Distribute updates securely, using signatures to prevent tampering.'),l:[
  ['SWUpdate','https://sbabic.github.io/swupdate/','o',t('임베디드 리눅스 장비용 업데이트 도구입니다. 서명 확인, 암호화, 이전 버전 설치 방지를 지원합니다.','Update framework for embedded Linux devices with signature checks, encryption and downgrade protection.')]]},
 {t:t('취약점 신고받고 알리기','Receive reports and publish advisories'),ref:RF('anx-I','',t('부속서 I 제2부 4호, 5호, 6호','Annex I Part II (4), (5), (6)')),d:t('신고 창구를 열고, 고친 취약점을 사람과 기계가 모두 읽을 수 있게 알립니다.','Open a reporting contact and publish fixed vulnerabilities in human- and machine-readable form.'),l:[
  ['Secvisogram','https://secvisogram.github.io/','o',t('보안 권고문을 CSAF 형식으로 작성하고 검사하는 웹 편집기입니다.','A web editor to write and check security advisories in CSAF format.')],
  ['vexctl','https://github.com/openvex/vexctl','o',t('「이 취약점은 우리 제품에 영향이 없다」는 내용을 기계가 읽는 VEX 문서로 만듭니다.','Creates VEX documents stating in machine-readable form that a vulnerability does not affect your product.')],
  ['securitytxt.org','https://securitytxt.org/','f',t('취약점 신고 창구를 알리는 security.txt 파일의 설명과 작성 도구가 있습니다.','Explains the security.txt contact file and includes a builder.')]]},
 {t:t('신고하고 배우기','Report and learn'),ref:RF('art-14','',t('제14조, 제16조','Art. 14, Art. 16')),d:t('당국 신고 창구와 공부할 수 있는 자료입니다.','The official reporting portal and learning material.'),l:[
  ['ENISA '+t('단일 보고 플랫폼','Single Reporting Platform'),'https://portal.cra-srp.enisa.europa.eu','f',t('제14조 신고를 내는 공식 창구입니다. 영어만 지원하며, 담당자 개인의 EU Login 계정과 다중 인증이 필요하므로 사고가 나기 전에 미리 등록해 두십시오.','The official portal for Article 14 reports. English only. Each representative needs a personal EU Login account with multi-factor authentication, so register before an incident happens.')],
  [t('ENISA 플랫폼 자주 묻는 질문','ENISA platform FAQ'),'https://www.enisa.europa.eu/topics/product-security/single-reporting-platform-srp/frequently-asked-questions','f',t('등록 방법, 대표 담당자, EU 밖 제조사의 신고처를 설명합니다.','Explains registration, representatives and where manufacturers outside the EU report.')],
  [t('OpenSSF CRA 무료 강의 (LFEL1001)','OpenSSF free CRA course (LFEL1001)'),'https://training.linuxfoundation.org/blog/new-free-course-understanding-the-eu-cyber-resilience-act-cra-lfel1001/','f',t('리눅스 재단의 90분짜리 온라인 강의입니다. 영어이며 수료증을 줍니다.','A 90-minute self-paced course from the Linux Foundation, with a certificate.')],
  ['endoflife.date','https://endoflife.date/','f',t('운영체제, 라이브러리 등의 지원 종료일을 찾아봅니다. 「계산기」의 부품 지원 종료 점검에 쓰십시오.','Look up end-of-support dates for operating systems, libraries and more. Use them in the component check under Calculators.')]]}];
function toolsHTML(){const T=TOOLS();
 return `<h2>${t('CRA 도구 모음','CRA tools')}</h2><p class="lead">${t('CRA 업무에 쓸 수 있는 무료 도구와 공식 서비스를 할 일별로 모았습니다.','Free tools and official services for CRA work, grouped by task.')} (${t('2026년 12월 23일 기준','As of 23 December 2026')})</p>
 <div class="ghero" style="border-color:var(--warn)"><b>${t('쓰기 전에 확인하십시오','Before you use them')}</b><ul class="plain"><li>${t('도구를 쓴다고 CRA를 지킨 것으로 인정되지는 않습니다. 결과를 검토하고 증적으로 남겨야 합니다.','Using a tool does not make a product compliant. Review the results and keep them as evidence.')}</li><li>${t('반드시 공식 사이트에서 받고, 설치 전에 사내 보안 규정과 라이선스를 확인하십시오.','Download only from the official site and check your company\'s security rules and the licence first.')}</li><li>${t('SBOM, 펌웨어, 소스 코드를 외부 온라인 서비스에 올리지 않도록 주의하십시오.','Be careful not to upload SBOMs, firmware or source code to external online services.')}</li><li>${t('이 목록은 예시이며 특정 도구를 보증하거나 광고하지 않습니다.','The list gives examples and is not an endorsement or advertisement.')}</li></ul></div>`+
 T.map(g=>`<div class="rgrp"><h3>${g.t} ${g.ref}</h3><p>${g.d}</p><div class="tools">${g.l.map(([n,u,k,d])=>`<a class="tool" href="${u}" target="_blank" rel="noopener"><b>${n}<span aria-hidden="true"> ↗</span></b><em class="${k}">${k==='o'?t('오픈소스','Open source'):t('무료 이용','Free to use')}</em><p>${d}</p></a>`).join('')}</div></div>`).join('')}
// FAQ
const FAQS=()=>{const A=(h,x)=>`<a href="${h}">${x}</a>`;return[
 [t('적용 대상','Scope'),[
  [t('이미 판매한 제품도 CRA 대상입니까?','Does the CRA apply to products we already sold?'),t('2027년 12월 11일 전에 출시한 제품은 그날부터 실질적으로 변경할 때만 CRA 요구사항이 적용됩니다. 다만 악용되는 취약점과 심각한 사고의 신고 의무(제14조)는 이미 출시한 제품에도 2026년 9월 11일부터 적용됩니다.','Products placed on the market before 11 December 2027 are covered only if they are substantially modified from that date. The reporting obligations in Article 14, however, have applied to them since 11 September 2026.')+' '+A('#calc-change',t('실질적 변경 판정하기','Check for a substantial modification')),RF('art-69','2',t('제69조 2항, 3항','Art. 69(2), (3)'))],
  [t('EU 밖에 있는 회사도 지켜야 합니까?','We are outside the EU. Do we have to comply?'),t('네. 회사 위치가 아니라 제품이 EU 시장에 나오는지가 기준입니다. EU 대리인 지정은 의무가 아니라 선택입니다. EU에 사업장이 없으면 대리인, 수입자, 유통업자, 사용자 위치의 순서로 신고할 회원국을 정합니다.','Yes. What matters is whether the product is made available on the EU market, not where you are. Appointing an authorised representative is optional. Without an EU establishment, the Member State you report to is determined by your authorised representative, importer, distributor or users, in that order.'),RF('art-2','1',t('제2조 1항','Art. 2(1)'))+RF('art-18','1',t('제18조 1항','Art. 18(1)'))+RF('art-14','7',t('제14조 7항','Art. 14(7)'))],
  [t('부품만 납품하는 회사도 제조사입니까?','We only supply components. Are we a manufacturer?'),t('부품을 자기 이름으로 따로 출시하면 그 부품의 제조사입니다. 완성품 회사의 주문에 맞춰 만들어 그 제품에만 들어가는 부품이면 완성품 회사가 제품 전체를 책임집니다.','If you place the component on the market separately under your own name, you are its manufacturer. If it is made to order for one manufacturer\'s product, that manufacturer is responsible for the product as a whole.')+' '+A('#roles/comp',t('부품사 의무 보기','See component suppliers')),RF('art-3','13',t('제3조 13호','Art. 3(13)'))],
  [t('무료 오픈소스 부품도 우리가 책임집니까?','Are we responsible for free open-source components we use?'),t('네. 상업 활동 없이 공개된 오픈소스라도 제품에 넣으면 제조사가 실사를 하고 취약점을 처리해야 합니다. 취약점을 찾으면 유지 관리자에게도 알립니다.','Yes. When you integrate open-source software, even if it was not supplied commercially, you must exercise due diligence and handle its vulnerabilities. If you find one, you also report it to the maintainer.')+' '+A('#tp-dd',t('외부 부품 실사 기록 만들기','Create a due diligence record')),RF('art-13','5',t('제13조 5항, 6항','Art. 13(5), (6)'))],
  [t('시험판이나 전시용 시제품도 CRA를 지켜야 합니까?','Do beta versions and trade fair prototypes have to comply?'),t('시험 목적으로 정해진 기간에만 제공하는 미완성 소프트웨어는, CRA를 지키지 않으며 시험 외 용도로는 제공하지 않는다고 눈에 띄게 표시하면 됩니다. 전시회 시제품도 비슷한 표시를 하면 보여 줄 수 있습니다. 단, 다른 EU 법의 안전 부품에는 시험판 예외가 적용되지 않습니다.','Unfinished software may be made available for a limited testing period if it carries a visible sign that it does not comply and is for testing only. Prototypes may be shown at trade fairs with a similar sign. The testing exception does not cover safety components under other EU law.'),RF('art-4','2',t('제4조 2항, 3항, 4항','Art. 4(2), (3), (4)'))]]],
 [t('평가와 문서','Assessment and documents'),[
  [t('인증기관 평가를 꼭 받아야 합니까?','Do we need a notified body?'),t('기본 제품은 제조사가 스스로 평가할 수 있습니다. 중요 제품 등급 I은 조화 표준 등을 전부 적용해야 스스로 평가할 수 있는데, 2026년 12월 기준 관보에 인용된 CRA 조화 표준이 없어 사실상 인증기관이 필요합니다. 등급 II와 핵심 제품은 인증기관 평가가 필요합니다. EU 인증도 법에 있는 방법이지만, 쓸 수 있는 인증 체계를 정하는 위임법이 아직 확인되지 않습니다(2026년 12월 기준). 기술문서를 공개하는 무료 오픈소스 중요 제품은 스스로 평가할 수 있습니다.','Default products can be self-assessed. Important products of class I can be self-assessed only if harmonised standards or equivalents are fully applied; as of December 2026 none is cited for the CRA, so in practice a notified body is needed. Class II and critical products need a notified body. EU certification is another route in the law, but we found no delegated act yet that makes a scheme usable (December 2026). Important products that are free and open-source can be self-assessed if their technical documentation is public.')+' '+A('#core',t('내 제품 등급 확인하기','Check your product class')),RF('art-32','1',t('제32조 1~5항','Art. 32(1)-(5)'))+RF('art-27','9',t('제27조 9항','Art. 27(9)'))],
  [t('등록된 CRA 인증기관이 없으면 제3자 평가를 안 받아도 됩니까?','If no CRA notified body exists yet, can we skip third-party assessment?'),t('아닙니다. 등록된 인증기관이 없어도 의무는 그대로입니다. 2026년 12월 28일 기준 EU 공식 목록에 CRA 인증기관은 한 곳도 없습니다. 인증기관은 제조사가 있는 나라와 상관없이 EU 어디에서든 고를 수 있으므로, 지금은 기술문서를 먼저 갖추고 목록을 주기적으로 확인하십시오.','No. The requirement stays even when no notified body is listed. As of 28 December 2026 the official EU list has no CRA notified body. You can choose a notified body in any Member State, so prepare the technical documentation now and check the list regularly.')+` <a href="${NBURL}" target="_blank" rel="noopener">${t('CRA 인증기관 목록 보기','See the list of CRA notified bodies')}</a>`,RF('art-32','2',t('제32조 2항, 3항, 4항','Art. 32(2), (3), (4)'))+RF('art-35','2',t('제35조 2항','Art. 35(2)'))],
  [t('ISO/SAE 21434나 IEC 62443을 지키면 CRA도 지킨 것입니까?','If we follow ISO/SAE 21434 or IEC 62443, do we comply with the CRA?'),t('자동으로 인정되지는 않습니다. 적합성 추정은 관보에 인용된 조화 표준, 위원회의 공통 규격, 지정된 EU 사이버보안 인증에만 주어집니다. 그래도 그 과정에서 만든 위험평가, 시험 결과는 CRA 기술문서의 근거로 쓸 수 있습니다.','Not automatically. A presumption of conformity comes only from harmonised standards cited in the Official Journal, Commission common specifications or recognised EU cybersecurity certification. The risk assessments and test results you produced can still serve as evidence in the CRA technical documentation.')+' '+A('#stds',t('표준 현황 보기','See the standards status')),RF('art-27','1',t('제27조 1항, 5항, 8항','Art. 27(1), (5), (8)'))],
  [t('SBOM을 공개해야 합니까?','Do we have to publish the SBOM?'),t('아닙니다. SBOM은 만들어서 기술문서에 넣어 두고, 시장 감시 당국이 이유를 밝혀 요청하면 제출합니다. 사용자에게 제공하기로 했다면 어디에서 볼 수 있는지 안내합니다.','No. Create the SBOM, keep it in the technical documentation and provide it to a market surveillance authority on a reasoned request. If you choose to make it available to users, tell them where to find it.'),RF('anx-I','',t('부속서 I 제2부 1호','Annex I Part II (1)'))+RF('anx-II','',t('부속서 II 9호','Annex II (9)'))+RF('anx-VII','',t('부속서 VII 8호','Annex VII (8)'))],
  [t('기계류나 무선기기처럼 다른 EU 법도 적용되면 선언서를 따로 만듭니까?','If other EU laws also apply, do we need separate declarations?'),t('아닙니다. 적용되는 모든 EU 법을 적은 하나의 EU 적합성 선언서를 만듭니다. 기술문서도 하나로 합칠 수 있는 경우가 있습니다.','No. Draw up a single EU declaration of conformity covering all the applicable EU acts. In some cases a single set of technical documentation is drawn up as well.')+' '+A('#make-doc',t('선언서 만들기','Create a declaration')),RF('art-28','3',t('제28조 3항','Art. 28(3)'))+RF('art-31','3',t('제31조 3항','Art. 31(3)'))],
  [t('문서는 어떤 언어로 만듭니까?','Which language should the documents be in?'),t('사용자 정보는 사용자와 시장 감시 당국이 쉽게 이해하는 언어로, 적합성 선언서는 출시하는 회원국이 요구하는 언어로 냅니다. 인증기관과 주고받는 기술문서는 그 기관이 있는 회원국의 공용어나 기관이 받아들이는 언어로 작성합니다.','User information must be in a language easily understood by users and authorities, and the declaration of conformity in the languages required by the Member State concerned. Technical documentation for a notified body must be in an official language of its Member State or one it accepts.'),RF('art-13','18',t('제13조 18항','Art. 13(18)'))+RF('art-28','2',t('제28조 2항','Art. 28(2)'))+RF('art-31','4',t('제31조 4항','Art. 31(4)'))]]],
 [t('출시한 뒤','After release'),[
  [t('취약점을 찾으면 모두 당국에 신고해야 합니까?','Do we have to report every vulnerability to the authorities?'),t('아닙니다. 의무 신고 대상은 실제로 악용되고 있는 취약점과 제품 보안에 영향을 주는 심각한 사고입니다. 그 밖의 취약점은 자발적으로 신고할 수 있습니다. 신고 대상이 아니어도 취약점은 지체 없이 고쳐야 합니다.','No. Only actively exploited vulnerabilities and severe incidents affecting product security must be reported. Others may be reported voluntarily. Vulnerabilities still have to be fixed without delay.')+' '+A('#calc-report',t('신고 기한 계산하기','Work out the deadlines')),RF('art-14','1',t('제14조 1항, 3항','Art. 14(1), (3)'))+RF('art-15','1',t('제15조 1항','Art. 15(1)'))],
  [t('지원 기간은 몇 년으로 해야 합니까?','How long must the support period be?'),t('제품이 쓰일 것으로 예상되는 기간을 반영해 정하며, 원칙적으로 5년 이상입니다. 예상 사용 기간이 5년보다 짧은 제품만 그 기간에 맞춥니다. 5년 넘게 쓸 제품이면 지원 기간도 그만큼 길어야 합니다(전문 60항).','It must reflect how long the product is expected to be in use, and be at least five years. Only products expected to be used for less than five years have a shorter period, equal to that time. Products expected to be used for longer need a correspondingly longer one (Recital 60).')+' '+A('#calc-support',t('지원 기간 계산하기','Work out the support period')),RF('art-13','8',t('제13조 8항','Art. 13(8)'))],
  [t('보안 업데이트에 돈을 받아도 됩니까?','May we charge for security updates?'),t('원칙적으로 무료로 제공해야 합니다. 기업 고객을 위한 맞춤형 제품에 대해 서로 다르게 합의한 경우만 예외입니다.','They must be free of charge. The only exception is a tailor-made product where you have agreed otherwise with the business user.'),RF('anx-I','',t('부속서 I 제2부 8호','Annex I Part II (8)'))],
  [t('소프트웨어를 업데이트할 때마다 다시 평가합니까?','Do we have to reassess after every software update?'),t('실질적 변경일 때만 새 제품처럼 다시 평가합니다. 위험을 줄이는 보안 업데이트는 보통 실질적 변경이 아닙니다. 다만 위험평가와 기술문서는 늘 최신으로 유지합니다.','Only a substantial modification requires a new assessment. Security updates that reduce risk usually do not count. The risk assessment and technical documentation must always be kept up to date.')+' '+A('#calc-change',t('실질적 변경 판정하기','Check for a substantial modification')),RF('art-3','30',t('제3조 30호','Art. 3(30)'))]]],
 [t('시행과 벌칙','Dates and penalties'),[
  [t('언제부터 적용됩니까?','When does it apply?'),t('인증기관 관련 규정은 2026년 6월 11일, 취약점과 사고 신고 의무는 2026년 9월 11일부터 이미 적용되고 있습니다. 나머지 의무는 2027년 12월 11일부터 적용됩니다.','The rules on notified bodies have applied since 11 June 2026 and the reporting obligations since 11 September 2026. Everything else applies from 11 December 2027.'),RF('art-71','2',t('제71조 2항','Art. 71(2)'))],
  [t('지키지 않으면 어떻게 됩니까?','What happens if we do not comply?'),t('부속서 I 요구사항과 제13조, 제14조를 어기면 최대 1,500만 유로 또는 전 세계 연 매출의 2.5% 중 큰 금액까지 과징금을 물 수 있습니다. 그 밖의 여러 의무 위반은 최대 1,000만 유로 또는 2%, 당국에 틀린 정보를 주면 최대 500만 유로 또는 1%입니다. 제품의 판매 중단이나 회수를 요구받을 수도 있습니다.','Breaching Annex I or Articles 13 and 14 can lead to fines of up to EUR 15 million or 2.5% of worldwide annual turnover, whichever is higher. Many other breaches carry up to EUR 10 million or 2%, and giving authorities incorrect information up to EUR 5 million or 1%. Authorities can also require the product to be withdrawn or recalled.'),RF('art-64','2',t('제64조 2항, 3항, 4항','Art. 64(2), (3), (4)'))+RF('art-54','',t('제54조','Art. 54'))],
  [t('작은 회사는 예외가 있습니까?','Are there exceptions for small companies?'),t('의무 자체는 같습니다. 다만 소기업과 영세기업은 24시간 조기 경보 기한을 놓쳤다는 이유로는 과징금을 물지 않습니다. 과징금을 정할 때 회사 규모도 고려합니다. 간소화된 기술문서 양식도 쓸 수 있게 되지만, 집행위원회가 양식을 아직 준비하고 있습니다.','The obligations are the same. However, micro and small enterprises are not fined for missing the 24-hour early warning deadline, and company size is taken into account when setting fines. They will also be able to use a simplified technical documentation form, which the Commission is still preparing.'),RF('art-64','10',t('제64조 5항, 10항','Art. 64(5), (10)'))+RF('art-33','5',t('제33조 5항','Art. 33(5)'))]]]]};
function faqHTML(){return `<h2>${t('자주 묻는 질문','Frequently asked questions')}</h2><p class="lead">${t('질문을 누르면 답과 근거 조항이 나옵니다.','Click a question to see the answer and its legal basis.')} (${ASOF()})</p>`+FAQS().map(([g,Q])=>`<div class="rgrp"><h3>${g}</h3>${Q.map(([q_,a,r])=>`<details class="faq"><summary>${q_}</summary><div><p>${a}</p><p class="frf">${t('근거','Basis')} ${r}</p></div></details>`).join('')}</div>`).join('')+`<p class="help">${t('이 사이트는 이해를 돕기 위한 참고용이며 법률 자문이 아닙니다.','This site is for reference only and is not legal advice.')}</p>`}
function stdsHTML(){
 const S_=(c,x)=>`<span class="stt ${c}">${x}</span>`;
 const row=(no,ti,cov,st)=>`<tr><td>${no}</td><td><b>${ti}</b><br><span style="color:var(--muted);font-size:13.5px">${cov}</span></td><td>${st}</td></tr>`;const th=`<tr><th>${t('번호','Number')}</th><th>${t('내용과 다루는 요구사항','Subject and coverage')}</th><th>${t('상태','Status')}</th></tr>`;
 let h=`<h2>${t('CRA 표준','CRA standards')}</h2><p class="lead">${t('조화 표준은 법의 요구사항을 「이렇게 하면 된다」는 기술 방법으로 풀어 쓴 문서입니다. 관보에 인용된 표준을 지키면 그 범위에서 CRA를 지킨 것으로 추정됩니다.','Harmonised standards turn the legal requirements into concrete technical methods. Following a standard cited in the OJ gives a presumption of conformity for what it covers.')} ${RF('art-27',1,t('제27조','Art. 27'))} (${ASOF()})</p>`;
 h+=`<div class="ghero" style="border-color:var(--warn)"><b>⚠️ ${t('2026년 12월 기준 관보에 인용된 CRA 조화 표준은 아직 없습니다.','As of December 2026, no CRA harmonised standard is cited in the OJ.')}</b><p>${t('그래서 지금은 표준을 따라도 적합성 추정이 안 되고, 중요 제품 등급 I도 사실상 인증기관 평가가 필요합니다. 그래도 나온 초안을 미리 따라 두면 나중에 맞추기 쉽습니다.','So following a standard does not yet give presumption of conformity, and Class I products in practice need a notified body. Aligning with the drafts now still makes later compliance easier.')}</p></div>`;
 h+=`<h3 class="gsec">${t('표준이 부속서 I에 어떻게 대응합니까?','How do the standards map to Annex I?')}</h3><figure class="gfig"><div class="stdmap">
  <div><h4>${t('수평 표준 (모든 제품 공통)','Horizontal (all products)')}</h4><ul><li><b>EN 40000-1-1</b> ${t('용어','Vocabulary')}</li><li><b>EN 40000-1-2</b> ${t('원칙, 위험 관리, 수명주기','Principles, risk management, life cycle')}</li><li><b>FprEN 40000-1-3</b> ${t('취약점 처리 → 부속서 I 제2부','Vulnerability handling → Annex I Part II')}</li><li><b>prEN 40000-1-4</b> ${t('일반 보안 요구사항 → 부속서 I 제1부','Generic security requirements → Annex I Part I')}</li></ul></div>
  <div><h4>${t('수직 표준 (제품군별)','Vertical (product-specific)')}</h4><ul><li><b>ETSI EN 304 6xx</b> ${t('브라우저, 운영체제, VPN, 라우터 등 부속서 III, IV 제품군 17종','17 drafts for Annex III/IV categories such as browsers, OS, VPN, routers')}</li><li><b>CEN/CENELEC prEN 4000x</b> ${t('그 밖의 중요 제품군','Other important product categories')}</li><li><b>prEN 50770</b> ${t('보안 기능이 있는 반도체 (CLC/TC 47X)','Semiconductors with security functions (CLC/TC 47X)')}</li></ul></div>
 </div><figcaption>${t('수평 표준으로 모든 제품의 기본을 잡고, 부속서 III, IV 제품은 수직 표준으로 제품군별 세부를 더하는 구조입니다.','Horizontal standards set the baseline for every product; vertical standards add detail for Annex III and IV categories.')}</figcaption></figure>`;
 h+=`<div class="rgrp"><h3>${t('수평 표준','Horizontal standards')}</h3><table class="rtab">${th}
  ${row('EN 40000-1-1:2026',t('용어, 정의, 약어','Vocabulary'),t('2026.11 발행. 관보 인용 대상 아님','Published Nov 2026. Not intended for OJ citation'),S_('ok',t('발행','Published')))}
  ${row('EN 40000-1-2:2026',t('원칙, 제품 위험 관리, 수명주기 활동','Principles, product risk management and life-cycle activities'),t('2026.11 발행. 관보 인용 대상 아님. 위험평가(제13조 2항) 방법 참고에 좋음','Published Nov 2026. Not intended for citation. Useful for the Art. 13(2) risk assessment'),S_('ok',t('발행','Published')))}
  ${row('FprEN 40000-1-3',t('취약점 처리','Vulnerability handling'),t('부속서 I 제2부 대응. 최종 초안(FprEN)이며 2027.1.18 승인, 2027.2.24 배포 예정. 관보에 인용돼야 적합성 추정 효력이 생김','Covers Annex I Part II. Final draft (FprEN); ratification planned for 18 Jan 2027, availability for 24 Feb 2027. Presumption of conformity only once cited in the OJ'),S_('wip',t('승인 중','In approval')))}
  ${row('prEN 40000-1-4',t('일반 보안 요구사항','Generic security requirements'),t('부속서 I 제1부 대응. 목표 2027.10.30','Covers Annex I Part I. Target 30 Oct 2027'),S_('no',t('작성 중','Drafting')))}
 </table></div>`;
 h+=`<div class="rgrp"><h3>${t('수직 표준 (제품군별)','Vertical standards')}</h3><table class="rtab">${th}
  ${row('ETSI EN 304 6xx',t('IT 제품군 17종','17 IT product categories'),t('부속서 III, IV 제품군별. 의견 수렴을 마치고 공식 투표 대기','Per Annex III/IV category. Enquiry finished, awaiting formal vote'),S_('wip',t('투표 대기','Awaiting vote')))}
  ${row('CEN/CENELEC',t('14종 (prEN 4000x, prEN 50770 등)','14 deliverables (prEN 4000x, prEN 50770 etc.)'),t('2026.12 기준 공식 투표 5종, 의견 수렴 3종, 최종 초안 6종. 반도체 표준 일부는 2027년 초 발행 예상','Dec 2026: 5 at formal vote, 3 at enquiry, 6 final drafts. Some semiconductor standards expected early 2027'),S_('wip',t('진행 중','In progress')))}
 </table><p>${t('표준화 요청(M/606)의 수직 표준 목표 기한은 2027.1.31인데, 더 늦어질 수 있다는 전망이 많습니다.','The M/606 deadline for vertical standards is 31 Jan 2027, and delays are widely expected.')}</p></div>`;
 h+=`<div class="rgrp"><h3>${t('참고할 만한 다른 표준','Other useful standards')}</h3><p>${t('CRA 조화 표준은 아니지만, 요구사항을 채우는 방법으로 많이 쓰입니다. 이 표준들을 따랐다고 적합성이 추정되지는 않습니다.','Not CRA harmonised standards, but widely used to meet the requirements. They do not give presumption of conformity.')}</p><table class="rtab">${th}
  ${row('IEC 62443-4-1, -4-2',t('산업 제어 제품의 보안 개발 수명주기, 부품 보안 요구사항','Secure development life cycle and component requirements for industrial products'),t('부속서 I 제1부, 제2부 전반','Annex I Parts I and II'),S_('no',t('참고','Reference')))}
  ${row('<a class="lk" href="#iso24882">ISO/FDIS 24882</a>',t('농기계, 트랙터, 건설기계 사이버보안','Agricultural machinery, tractors and earth-moving machinery cybersecurity'),t('위험평가, 기술 요구사항, 취약점 처리. 번호를 누르면 설명과 21434 WP 매핑이 나옵니다','Risk assessment, technical requirements, vulnerability handling. Click the number for an explanation and the 21434 WP mapping'),S_('wip',t('승인 중','In approval')))}
  ${row('ISO/SAE 21434',t('차량 사이버보안 엔지니어링','Road vehicle cybersecurity engineering'),t('위험평가(TARA), 개발, 생산 후 활동','Risk assessment (TARA), development, post-production'),S_('no',t('참고','Reference')))}
  ${row('EN 18031-1, -2, -3',t('무선 기기 사이버보안 (무선기기지침 위임법용)','Radio equipment cybersecurity (for the RED delegated act)'),t('무선 기기 사이버보안 요구사항(위임규정 2022/30)은 2025.8부터 적용 중','Radio equipment cybersecurity rules (Delegated Reg. 2022/30) apply since Aug 2025'),S_('no',t('참고','Reference')))}
  ${row('ISO/IEC 29147, 30111',t('취약점 공개, 취약점 처리 절차','Vulnerability disclosure and handling'),t('부속서 I 제2부 (5), (6) 등','Annex I Part II (5), (6) etc.'),S_('no',t('참고','Reference')))}
  ${row('SPDX, CycloneDX',t('SBOM 형식','SBOM formats'),t('부속서 I 제2부 (1)의 SBOM 작성','SBOM under Annex I Part II (1)'),S_('no',t('참고','Reference')))}
 </table></div>`;
 h+=`<p style="font-size:13px;color:var(--muted)">${t('표준 현황은 자주 바뀝니다. 최신 상태는 CEN/CENELEC, ETSI 프로젝트 페이지와 관보에서 확인하십시오.','Standards status changes often. Check CEN/CENELEC and ETSI project pages and the OJ for the latest.')} (${ASOF()})</p>`;
 h+=SRCS(REF_STD());return h}
// ISO 24882 설명과 ISO/SAE 21434 작업산출물(WP) 매핑. 번호와 대응 관계만 표준을 따르고, 이름과 설명은 직접 씀
const I2M=()=>[
 ['5.2-01','risk',t('시스템 경계 그림/설명','System boundary (diagram or text)'),t('분석할 시스템이 어디까지인지, 바깥과 무엇으로 이어지는지','What is inside the analysed system and how it connects outside'),['09-01']],
 ['5.2-02','risk',t('기능 그림/설명','Functions (diagram or text)'),t('시스템이 무슨 일을 하는지','What the system is meant to do'),['09-01']],
 ['5.2-03','risk',t('데이터 흐름 그림/설명','Data flow (diagram or text)'),t('보안과 관련된 데이터가 어디로 오가는지','Where security-relevant data travels'),['09-01']],
 ['5.3-01','risk',t('자산 목록','Asset list'),t('지켜야 할 데이터, 명령, 부품과 그 보안 속성','Data, commands and parts to protect, with their security properties'),['09-02','15-02']],
 ['5.3-02','risk',t('피해 시나리오 목록','Damage scenario list'),t('사용자에게 생길 수 있는 나쁜 결과','Bad outcomes for the user'),['15-01']],
 ['5.3-03','risk',t('자산과 피해 시나리오 연결표','Assets linked to damage scenarios'),t('어떤 자산이 뚫리면 어떤 피해가 나는지','Which compromised asset leads to which damage'),['15-02']],
 ['5.4-01','risk',t('위협 시나리오 목록','Threat scenario list'),t('어떤 공격이나 오류로 피해가 생기는지','Attacks or errors that could cause the damage'),['15-03','09-02']],
 ['5.4-02','risk',t('자산, 위협, 피해 연결표','Assets, threats and damage linked'),t('WP-5.3-03에 위협까지 더한 표. 한 문서로 만들어도 됨','WP-5.3-03 extended with threats; one document can cover both'),['15-01','15-02','15-03']],
 ['5.5-01','risk',t('영향 등급 결과','Impact ratings'),t('피해마다 안전, 금전, 개인정보, 가용성 영향을 매긴 결과','Safety, financial, privacy and availability impact of each damage scenario'),['15-04','09-02']],
 ['5.6-01','risk',t('발생 가능성 등급 결과','Likelihood ratings'),t('위협마다 공격이 얼마나 쉬운지 점수로 매긴 결과','Scored rating of how easy each attack is'),['15-06']],
 ['5.7-01','risk',t('위험 등급 결과','Risk ratings'),t('영향과 발생 가능성을 합쳐 1~5로 매긴 결과','Impact and likelihood combined into 1 to 5'),['15-07']],
 ['5.8-01','risk',t('위험 보고서','Risk report'),t('위험마다 줄일지, 나눌지, 피할지, 받아들일지와 그 이유','Whether each risk is mitigated, shared, avoided or accepted, and why'),['09-02','15-08','09-03','09-04']],
 ['5.9-01','risk',t('사이버보안 요구사항 명세서','Cybersecurity requirements specification'),t('위험을 줄이려고 제품에 넣을 구체적인 요구사항','Concrete requirements that reduce the risks'),['09-06']],
 ['7.2-01','dev',t('검증 시험 보고서','Verification test report'),t('요구사항대로 만들어졌는지 시험한 결과','Test results showing the requirements are implemented'),['10-07','10-05']],
 ['7.2-02','dev',t('유효성 확인 보고서','Validation report'),t('완성된 제품이 보안 목표를 이루는지 확인한 결과','Confirms that the finished product meets the security goals'),['11-01']],
 ['7.2-03','dev',t('적합성 평가 보고서','Conformity assessment report'),t('절차를 제대로 밟았고 요구사항을 다 다뤘는지 평가한 결과','Checks that the process was followed and every requirement addressed'),['06-03']],
 ['7.3-01','prod',t('생산 계획서','Production plan'),t('인증서 넣기, 개발용 포트 잠그기 등 공장에서 할 보안 작업','Security steps in the factory, such as loading certificates and locking debug ports'),['12-01']],
 ['7.3-02','prod',t('생산 확인 보고서','Production validation report'),t('생산 계획대로 했는지 확인한 결과','Confirms that the production plan was carried out'),[]],
 ['7.4-01','ops',t('보안 지원 기간 계획','Support period plan'),t('취약점을 언제까지 지켜보고 고쳐 줄지','How long vulnerabilities are monitored and handled'),[]],
 ['7.4-02','ops',t('지원 종료 알림 계획','End-of-support notice plan'),t('지원이 끝난다는 사실을 사용자에게 알리는 방법','How users learn that support has ended'),['14-01']],
 ['7.5-01','end',t('사용자 데이터 삭제 절차','User data removal procedure'),t('사용자가 데이터, 암호 키, 설정을 지우는 방법 (예: 공장 초기화)','How users erase data, keys and settings (e.g. factory reset)'),[],'RQ-14-02'],
 ['7.5-02','end',t('사용자 데이터 이전 절차','User data transfer procedure'),t('다른 제품으로 데이터를 안전하게 옮기는 방법. 선택 사항','How to move data safely to another product. Optional'),[]],
 ['8.3-01','ops',t('취약점 모니터링 계획','Vulnerability monitoring plan'),t('어디를, 누가 지켜보고, 신고는 어떻게 받는지','Sources, responsibilities and how reports are received'),['08-01','06-01']],
 ['8.3-02','ops',t('분석할 이벤트와 취약점 목록','Events and vulnerabilities to analyse'),t('모니터링에서 걸러 낸, 분석이 필요한 항목','Items found by monitoring that need analysis'),['08-03','08-04']],
 ['8.3-03','ops',t('모니터링 확인 보고서','Monitoring validation report'),t('모니터링 체계가 실제로 갖춰졌는지 확인한 결과','Confirms that monitoring is in place'),[]],
 ['8.4-01','ops',t('위험 등급을 매긴 취약점 목록','Vulnerabilities with risk rating'),t('제품에 미치는 영향을 분석해 등급을 매긴 결과','Analysed effect on the product, with a rating'),['08-05','08-06','13-01']],
 ['8.5-01','ops',t('취약점 처리 절차서','Vulnerability handling process'),t('처리 방법, 소통 계획, 일정을 정한 문서','How vulnerabilities are treated, communicated and scheduled'),['08-06','07-01']],
 ['8.5-02','ops',t('취약점 처리 증적','Evidence of handling'),t('업데이트, 취약점 설명, 알림 등 실제로 처리한 기록','Records such as updates, descriptions and notices'),['08-06','13-01']],
 ['8.5-03','ops',t('취약점 처리 확인 보고서','Handling validation report'),t('처리 절차가 실제로 갖춰졌는지 확인한 결과','Confirms that the handling process is in place'),[]],
 ['8.6-01','ops',t('취약점 공개 정책 (CVD)','Vulnerability disclosure policy (CVD)'),t('신고받은 취약점을 고치고 공개하는 원칙. 사용자가 볼 수 있어야 함','Rules for fixing and disclosing reported issues; available to users'),['13-01'],'RQ-13-01'],
 ['8.6-02','ops',t('취약점 소통 계획','Vulnerability communications plan'),t('고친 취약점의 내용, 영향, 조치 방법을 사용자에게 알리는 계획','How users are told about fixed vulnerabilities, impact and remedies'),['13-01'],'RQ-13-01'],
 ['9-01','sup',t('사이버보안 개발 인터페이스 협약서 (CDIA)','Cybersecurity development interface agreement (CDIA)'),t('제작사와 부품사가 보안 업무를 나누는 약속. 개발을 맡긴 부품마다','Splits security tasks with the supplier, for each component they develop'),['07-01']],
 ['9-02','sup',t('기성 부품 보안 통합 문서','Off-the-shelf component integration record'),t('사서 쓰는 부품을 넣어도 제품 보안이 유지된다는 근거','Shows that a bought component keeps the product secure'),['06-01']],
 ['9-03','sup',t('오픈소스 부품 실사 보고서','Open-source due diligence report'),t('유지보수가 되는지, 알려진 취약점이 있는지 조사한 결과','Checks on maintenance and known vulnerabilities'),['06-01']]];
const I21=()=>[
 ['05-01',t('사이버보안 정책, 규칙, 프로세스','Cybersecurity policy, rules and processes')],['05-02',t('역량, 인식 관리 증적','Evidence of competence and awareness management')],['05-03',t('경영 시스템 증적','Evidence of management systems')],['05-04',t('도구 관리 증적','Evidence of tool management')],['05-05',t('조직 사이버보안 심사 보고서','Organizational cybersecurity audit report')],
 ['06-01',t('사이버보안 계획서','Cybersecurity plan')],['06-02',t('사이버보안 케이스','Cybersecurity case')],['06-03',t('사이버보안 평가 보고서','Cybersecurity assessment report')],['06-04',t('개발 후 단계 이관(릴리스) 보고서','Release for post-development report')],
 ['07-01',t('사이버보안 인터페이스 협약서 (CIA)','Cybersecurity interface agreement (CIA)')],
 ['08-01',t('사이버보안 정보 출처','Sources for cybersecurity information')],['08-02',t('트리거','Triggers')],['08-03',t('사이버보안 이벤트','Cybersecurity events')],['08-04',t('이벤트에서 찾은 약점','Weaknesses from cybersecurity events')],['08-05',t('취약점 분석','Vulnerability analysis')],['08-06',t('취약점 관리 증적','Evidence of managed vulnerabilities')],
 ['09-01',t('아이템 정의','Item definition')],['09-02',t('TARA 결과','TARA')],['09-03',t('사이버보안 목표','Cybersecurity goals')],['09-04',t('사이버보안 클레임','Cybersecurity claims')],['09-05',t('사이버보안 목표 검증 보고서','Verification report for cybersecurity goals')],['09-06',t('사이버보안 컨셉','Cybersecurity concept')],['09-07',t('사이버보안 컨셉 검증 보고서','Verification report for the cybersecurity concept')],
 ['10-01',t('사이버보안 사양서','Cybersecurity specifications')],['10-02',t('개발 후 단계 사이버보안 요구사항','Cybersecurity requirements for post-development')],['10-03',t('설계, 프로그래밍 언어와 코딩 가이드라인','Design and programming languages, coding guidelines')],['10-04',t('사이버보안 사양 검증 보고서','Verification report for the specifications')],['10-05',t('개발 중 찾은 약점','Weaknesses found during development')],['10-06',t('통합, 검증 사양서','Integration and verification specification')],['10-07',t('통합, 검증 보고서','Integration and verification report')],
 ['11-01',t('유효성 확인(Validation) 보고서','Validation report')],['12-01',t('생산 관리 계획서','Production control plan')],['13-01',t('사이버보안 사고 대응 계획','Cybersecurity incident response plan')],['14-01',t('지원 종료 알림 절차','Procedures to communicate the end of support')],
 ['15-01',t('피해 시나리오','Damage scenarios')],['15-02',t('자산과 보안 속성','Assets with cybersecurity properties')],['15-03',t('위협 시나리오','Threat scenarios')],['15-04',t('영향 등급','Impact ratings')],['15-05',t('공격 경로','Attack paths')],['15-06',t('공격 실현 가능성 등급','Attack feasibility ratings')],['15-07',t('위험 값','Risk values')],['15-08',t('위험 처리 결정','Risk treatment decisions')]];
const I2C=()=>({'05':t('5장 조직','Clause 5 Organization'),'06':t('6장 프로젝트 관리','Clause 6 Project management'),'07':t('7장 협력사와 나누는 업무','Clause 7 Distributed activities'),'08':t('8장 상시 활동','Clause 8 Continual activities'),'09':t('9장 컨셉','Clause 9 Concept'),'10':t('10장 제품 개발','Clause 10 Product development'),'11':t('11장 유효성 확인','Clause 11 Validation'),'12':t('12장 생산','Clause 12 Production'),'13':t('13장 운영과 유지보수','Clause 13 Operations and maintenance'),'14':t('14장 지원 종료와 폐기','Clause 14 End of support and decommissioning'),'15':t('15장 위협 분석과 위험평가 방법','Clause 15 TARA methods')});
const i2g=w=>w[5]?'part':w[4].length?'use':'new',I2G=()=>({use:[t('21434 활용','Reuse 21434'),'ok'],part:[t('일부만 대응','Partly covered'),'wip'],new:[t('새로 작성','New'),'nw']});
const IX=k=>RF('anx-I','',t('부속서 I '+k[0],'Annex I '+k[1]));
const I2S=()=>[
 {k:'risk',x:92,c:t('5장','Clause 5'),n:t('위험평가','Risk assessment'),i:'<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21M10.500 7.500v3.500M10.500 13.500v.01"/>',
  p:t('시스템의 경계를 정하고, 무엇이 뚫리면 사용자에게 어떤 피해가 나는지 찾습니다. 영향과 발생 가능성을 표로 매겨 위험을 1~5로 정한 뒤, 줄일지 나눌지 피할지 받아들일지 결정합니다.','Set the system boundary and find which compromise would harm the user, and how. Rate impact and likelihood with fixed tables to get a risk of 1 to 5, then decide to mitigate, share, avoid or accept it.'),
  r:RF('art-13',2,t('제13조 2항','Art. 13(2)'))+RF('art-13',3,t('제13조 3항','Art. 13(3)')),q:t('CRA가 요구하는 사이버보안 위험평가를 실제로 하는 방법으로 쓸 수 있습니다.','A practical way to carry out the cybersecurity risk assessment the CRA asks for.')},
 {k:'req',x:206,c:t('6장','Clause 6'),n:t('기술 요구사항','Technical requirements'),i:'<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2.200 2.200L15.500 10"/>',
  p:t('위험을 줄일 때 넣을 보안 기능 25개와, 제대로 넣었는지 확인하는 기준이 정리되어 있습니다. 대부분 위험평가 결과에 따라 필요한 것을 고릅니다.','Lists 25 security functions that reduce risk, each with criteria to check it was done properly. Most are chosen according to the risk assessment.'),
  r:IX(['제1부','Part I']),q:t('CRA의 제품 요구사항을 어떤 기능으로 채울지 정할 때 참고하기 좋습니다.','Helps you decide which functions meet the CRA product requirements.')},
 {k:'dev',x:320,c:t('7.2','Clause 7.2'),n:t('개발과 시험','Development and testing'),i:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.800 3h10.400A2 2 0 0 0 19 18l-5-9V3M7.500 15h9"/>',
  p:t('요구사항대로 만들고, 시험으로 검증하고, 완성된 제품이 보안 목표를 이루는지 확인합니다. 마지막으로 절차를 다 지켰는지 평가합니다.','Build to the requirements, verify by testing and validate the finished product against the goals. Finally, assess whether the process was followed.'),
  r:RF('art-13',1,t('제13조 1항','Art. 13(1)'))+IX(['제2부 3호','Part II (3)']),q:t('여기서 말하는 적합성 평가는 제조사가 표준을 지켰는지 스스로 보는 것입니다. CRA의 적합성 평가 절차(제32조)는 따로 거쳐야 합니다.','The conformity assessment here is the manufacturer checking its own work against the standard. The CRA conformity assessment procedure (Art. 32) is separate.')},
 {k:'prod',x:434,c:t('7.3','Clause 7.3'),n:t('생산','Production'),i:'<path d="M3 21V10l6 4v-4l6 4V5h4l2 16zM7 17.500h2M12 17.500h2M17 17.500h1"/>',
  p:t('보안 기본 설정을 켜고, 인증서를 넣고, 개발용 연결을 막은 상태로 출하합니다. 최신 보안 업데이트가 들어간 소프트웨어를 설치하고, 계획대로 했는지 확인합니다.','Ship with secure defaults on, certificates loaded and development interfaces closed. Install the latest released software with security updates, and confirm the plan was followed.'),
  r:RF('art-13',14,t('제13조 14항','Art. 13(14)')),q:t('계속 생산하는 제품이 CRA에 맞는 상태로 유지되게 하는 절차와 이어집니다.','Links to the CRA duty to keep series production in conformity.')},
 {k:'ops',x:548,c:t('7.4, 8장','Clauses 7.4, 8'),n:t('운영과 취약점 처리','Operation and vulnerabilities'),i:'<path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="9"/>',
  p:t('지원 기간을 정해 알리고, 그동안 취약점을 지켜보고, 분석하고, 고치고, 공개합니다. 출시할 때 알려진 악용 가능 취약점이 없어야 한다는 점은 CRA와 같습니다.','Define and announce the support period. During it, monitor, analyse, fix and disclose vulnerabilities. Like the CRA, products must have no known exploitable vulnerabilities at market introduction.'),
  r:RF('art-13',8,t('제13조 8항','Art. 13(8)'))+IX(['제2부','Part II'])+RF('art-14','',t('제14조','Art. 14')),q:t('24882에는 당국에 신고하는 기한이 없습니다. CRA의 24시간, 72시간 신고 절차를 따로 만들어야 합니다.','The standard sets no deadlines for reporting to authorities. You still need a process for the CRA 24-hour and 72-hour reports.')},
 {k:'end',x:662,c:t('7.5','Clause 7.5'),n:t('폐기','Decommis&shy;sioning'),i:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
  p:t('사용자가 기계를 팔거나 버리기 전에 데이터, 암호 키, 설정을 지울 수 있게 합니다. 다른 제품으로 옮기는 절차는 선택입니다.','Let users erase data, keys and settings before selling or scrapping the machine. A procedure to move data to another product is optional.'),
  r:IX(['제1부 2호 m','Part I (2)(m)']),q:t('CRA의 데이터 영구 삭제 요구사항과 이어집니다.','Links to the CRA requirement on permanently removing data.')},
 {k:'sup',c:t('9장','Clause 9'),n:t('부품사와 외부 부품','Suppliers and components'),i:'<path d="M3 12l4-5h4l2 2 2-2h4l2 5-5 6-2-1-2 2-3-1z"/><path d="M9 12l3-3 5 5"/>',
  p:t('전 과정에 걸친 일입니다. 개발을 맡긴 부품은 부품사와 CDIA를 맺고, 사서 쓰는 부품은 문서를 확인하고, 오픈소스는 유지보수와 취약점을 조사합니다.','Runs across the whole life cycle. Sign a CDIA for components a supplier develops, review the documents of off-the-shelf parts, and check open-source parts for maintenance and known vulnerabilities.'),
  r:RF('art-13',5,t('제13조 5항','Art. 13(5)')),q:t('CRA의 외부 부품 실사와 이어집니다. 협약서는 <a class="lk" href="#tp-cdia">CDIA 만들기</a>에서 만들 수 있습니다.','Links to CRA due diligence on third-party components. You can draft the agreement in <a class="lk" href="#tp-cdia">CDIA</a>.')},
 {k:'doc',c:t('10장','Clause 10'),n:t('문서','Documentation'),i:'<path d="M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h5"/>',
  p:t('제품이 안전하다는 것을 보여 줄 문서 목록입니다. 설계, 생산, 취약점 처리, 출시의 네 묶음이며 SBOM, 사용자 안내, 적합성 선언서도 들어 있습니다.','Lists the documents that show the product is secure, in four sets: design, production, vulnerability handling and release. It includes the SBOM, user information and the declaration of conformity.'),
  r:RF('art-31','',t('제31조','Art. 31'))+RF('anx-VII','',t('부속서 VII','Annex VII')),q:t('CRA 기술문서와 많이 겹칩니다. 빠진 것이 없는지는 「판정」의 기술문서 목록으로 확인하십시오.','Overlaps heavily with the CRA technical documentation. Use the documentation step in the Assessment to check for gaps.')}];
const I26=()=>[[t('소프트웨어 업데이트','Software updates'),'6.2, 6.3',t('업데이트의 진위와 무결성 확인, 설치 버전 확인, 업데이트 알림','Check updates are authentic and intact, show the installed version, notify users'),['제1부 2호 c','Part I (2)(c)']],
 [t('소프트웨어 변조 방지','Software integrity'),'6.4',t('실행하는 소프트웨어가 바뀌지 않았는지 확인','Check that running software has not been altered'),['제1부 2호 f','Part I (2)(f)']],
 [t('안전한 출하 상태','Secure delivery state'),'6.5, 6.6',t('보안 기능을 켠 채로, 개발용 기능은 막은 채로 출하','Security on by default, development functions locked'),['제1부 2호 b, j','Part I (2)(b), (j)']],
 [t('기록과 탐지','Logging and detection'),'6.7~6.11',t('접근 시도, 이상 동작, 변조를 기록하고 로그를 보호하며, 가능하면 제조사로 전송','Record access, anomalies and tampering, protect the logs, send them to the manufacturer where possible'),['제1부 2호 l','Part I (2)(l)']],
 [t('사용자와 진단 접근 통제','User and diagnostic access'),'6.12~6.15',t('사용자와 정비 기술자를 인증하고 역할에 맞는 기능만 허용','Authenticate users and technicians, allow only what their role needs'),['제1부 2호 d','Part I (2)(d)']],
 [t('데이터 보호','Data protection'),'6.16~6.19',t('저장 중이거나 전송 중인 데이터의 기밀성과 무결성 보호','Keep stored and transmitted data confidential and intact'),['제1부 2호 e, f','Part I (2)(e), (f)']],
 [t('데이터 최소화','Data minimisation'),'6.20',t('필요한 데이터만 모으고, 사용자가 지울 수 있게 함','Collect only what is needed and let users erase it'),['제1부 2호 g, m','Part I (2)(g), (m)']],
 [t('멈추지 않는 기계','Availability'),'6.21, 6.22',t('사고나 서비스 거부 공격에도 기본 기능을 유지하거나 복구','Keep or restore basic functions during incidents and denial-of-service attacks'),['제1부 2호 h','Part I (2)(h)']],
 [t('외부 네트워크 보호','Protecting other networks'),'6.23',t('이 제품이 다른 기기나 네트워크를 방해하지 않게 함','Keep the product from disrupting other devices or networks'),['제1부 2호 i','Part I (2)(i)']],
 [t('설계 원칙과 암호','Design principles and cryptography'),'6.24~6.26',t('처음부터 보안을 넣어 설계, 여러 겹으로 방어, 검증된 암호 사용','Secure by design, several layers of defence, proven cryptography'),['제1부 1호, 2호 e, k','Part I (1), (2)(e), (k)']]];
let I2V='risk',I2D='24',I2F='all',I2Q='';
// 24882 체험 그림: 공격 하나를 골라 8단계에서 직접 막아 보는 그림 (공격과 피해는 직접 만든 예시)
let I2K='ota';const I2O=new Set();
const I2A=()=>({
 ota:{n:t('가짜 업데이트','Fake update'),h:t('작업 중 기계가 잘못 움직임','Machine misbehaves at work'),o:[334,60],i:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  risk:[t('공격자가 제조사인 척 가짜 소프트웨어 업데이트를 보내려고 합니다. 아직 막는 장치가 없습니다.','An attacker poses as the manufacturer and tries to send a fake software update. Nothing stops it yet.'),t('가짜 업데이트가 설치되어 작업 중에 기계가 잘못 움직일 수 있습니다. 피해가 얼마나 큰지, 얼마나 쉬운 공격인지 따져 위험 등급을 매깁니다.','The fake update is installed and the machine may misbehave during work. Rate how bad the damage is and how easy the attack is to get the risk rating.')],
  req:[t('위험이 크다고 나왔으니 막을 기능을 고를 차례입니다.','The risk is high, so it is time to choose a function that stops it.'),t('제조사가 만든 것이 맞는 업데이트만 설치하게 했습니다. 가짜 업데이트는 거부됩니다. (6.2)','Only updates that really come from the manufacturer are installed now. The fake one is refused. (6.2)')],
  dev:[t('방어 기능을 만들었습니다. 정말 막는지 시험해야 합니다.','The protection is built. Now test that it really works.'),t('시험하는 사람이 가짜 업데이트를 일부러 넣어 보고, 거부되는 것을 확인했습니다. 결과는 시험 보고서로 남깁니다.','A tester deliberately sent a fake update and confirmed it was refused. The result goes into a test report.')],
  ops:[t('출시한 뒤 업데이트 확인 기능에서 새 취약점이 발견되었습니다.','After release, a new vulnerability is found in the update check.')]},
 app:{n:t('훔친 계정','Stolen account'),h:t('위치와 작업 기록 유출','Location and work records leaked'),o:[340,116],i:'<circle cx="8.500" cy="12" r="4"/><path d="M12.500 12H21M17.500 12v4M20.500 12v3"/>',
  risk:[t('공격자가 훔친 계정으로 트랙터의 원격 서비스에 들어오려고 합니다. 아직 막는 장치가 없습니다.','An attacker tries to enter the tractor\'s remote service with a stolen account. Nothing stops it yet.'),t('농장의 위치와 작업 기록이 새어 나갈 수 있습니다. 피해가 얼마나 큰지, 얼마나 쉬운 공격인지 따져 위험 등급을 매깁니다.','The farm\'s location and work records may leak. Rate how bad the damage is and how easy the attack is to get the risk rating.')],
  req:[t('위험이 크다고 나왔으니 막을 기능을 고를 차례입니다.','The risk is high, so it is time to choose a function that stops it.'),t('로그인할 때 본인이 맞는지 확인하고, 역할에 맞는 기능만 쓰게 했습니다. 훔친 비밀번호만으로는 들어올 수 없습니다. (6.12~6.15)','Users now have to prove who they are and can only use what their role needs. A stolen password alone is not enough. (6.12 to 6.15)')],
  dev:[t('방어 기능을 만들었습니다. 정말 막는지 시험해야 합니다.','The protection is built. Now test that it really works.'),t('시험하는 사람이 훔친 계정인 척 로그인해 보고, 막히는 것을 확인했습니다. 결과는 시험 보고서로 남깁니다.','A tester logged in as if with a stolen account and confirmed it was blocked. The result goes into a test report.')],
  ops:[t('출시한 뒤 로그인 기능에서 새 취약점이 발견되었습니다.','After release, a new vulnerability is found in the login function.')]},
 port:{n:t('정비 포트 침입','Service port'),h:t('안전 설정이 몰래 바뀜','Safety settings secretly changed'),o:[452,196],i:'<path d="M9 3v5M15 3v5M6 8h12v4a6 6 0 0 1-12 0zM12 18v4"/>',
  risk:[t('공격자가 정비 포트에 노트북을 꽂아 설정을 바꾸려고 합니다. 아직 막는 장치가 없습니다.','An attacker plugs a laptop into the service port to change settings. Nothing stops it yet.'),t('안전과 관련된 설정이 몰래 바뀔 수 있습니다. 피해가 얼마나 큰지, 얼마나 쉬운 공격인지 따져 위험 등급을 매깁니다.','Safety-related settings may be changed in secret. Rate how bad the damage is and how easy the attack is to get the risk rating.')],
  req:[t('위험이 크다고 나왔으니 막을 기능을 고를 차례입니다.','The risk is high, so it is time to choose a function that stops it.'),t('허가받은 정비 기술자만 정비 포트를 쓰게 했습니다. 다른 사람이 꽂으면 거부됩니다. (6.12~6.15)','Only authorised service technicians can use the service port now. Anyone else is refused. (6.12 to 6.15)')],
  dev:[t('방어 기능을 만들었습니다. 정말 막는지 시험해야 합니다.','The protection is built. Now test that it really works.'),t('시험하는 사람이 허가 없이 정비 포트에 접속해 보고, 거부되는 것을 확인했습니다. 결과는 시험 보고서로 남깁니다.','A tester connected to the service port without permission and confirmed it was refused. The result goes into a test report.')],
  ops:[t('출시한 뒤 정비 기능에서 새 취약점이 발견되었습니다.','After release, a new vulnerability is found in the service function.')]}});
const I2E=()=>({risk:[t('공격해 보기','Try the attack')],req:[t('방어 기능 켜기','Turn on the protection')],dev:[t('시험해 보기','Run the test')],
 prod:[t('출하 준비하기','Prepare for shipping'),t('공장에서 만드는 중입니다. 개발할 때 쓰던 연결이 아직 열려 있고, 인증서도 들어 있지 않습니다.','The tractor is on the production line. The development connection is still open and no certificate is installed.'),t('인증서를 넣고, 개발용 연결을 잠그고, 보안 기능을 켠 채로 출하합니다.','The certificate is installed, the development connection is locked, and the tractor ships with security on.'),t('출하 준비 끝','Ready to ship')],
 ops:[t('패치 보내기','Send the patch'),'',t('취약점을 분석해 고친 업데이트를 보내고, 사용자에게 무엇이 문제였고 어떻게 해야 하는지 알렸습니다.','The vulnerability was analysed, a fixed update was sent, and users were told what was wrong and what to do.'),t('취약점 해결','Vulnerability fixed')],
 end:[t('데이터 지우기','Erase the data'),t('중고로 팔려는 트랙터에 위치 기록, 암호 키, 개인 설정이 남아 있습니다.','A tractor about to be sold still holds location records, keys and personal settings.'),t('데이터를 모두 지웠습니다. 다음 주인은 이전 주인의 정보를 볼 수 없습니다.','All data is erased. The next owner cannot see the previous owner\'s information.'),t('초기화 완료','Reset complete')],
 sup:[t('부품 확인하기','Check the parts'),t('트랙터에는 다른 곳에서 만든 부품도 들어갑니다. 그 부품이 안전한지 아직 모릅니다.','The tractor also contains parts and software made by others. Nobody has checked yet whether they are secure.'),t('개발을 맡긴 부품은 CDIA로 역할을 나누고, 사 온 부품은 보안 문서를 확인하고, 오픈소스는 유지보수와 알려진 취약점을 조사했습니다.','Tasks for the outsourced part are split in a CDIA, the bought part\'s security documents are checked, and the open-source library is checked for maintenance and known vulnerabilities.'),t('부품 3개 확인 완료','3 parts checked')],
 doc:[t('문서 모으기','Collect the documents'),t('단계마다 만든 문서가 여기저기 흩어져 있습니다.','The documents from each stage are scattered.'),t('설계, 생산, 취약점 처리, 출시 문서를 한데 모았습니다. 제품이 안전하다는 근거가 됩니다.','Design, production, vulnerability handling and release documents are now in one place, as evidence that the product is secure.'),t('문서 4묶음 정리 완료','4 document sets collected')]});
const I2AT=['risk','req','dev','ops'],i2At=k=>I2AT.includes(k),i2Ok=k=>I2O.has(i2At(k)?I2K+k:k);
const i2Ic=(x,y,i,c,r=17)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${c}" stroke="#fff" stroke-width="3"/><svg x="-10" y="-10" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round">${i}</svg></g>`;
const I2CK='<path d="M5 12.500l4.500 4.500L19 7.500"/>',I2SH='<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2.200 2.200L15.500 10"/>';
const i2Man=(x,y,bad)=>`<g transform="translate(${x} ${y})">${bad?'<path d="M-30 40q0-32 30-32t30 32z" fill="#2b2f45"/><path d="M-19 0q0-29 19-29T19 0q0 15-19 15T-19 0z" fill="#3b4063"/><ellipse cy="1" rx="12" ry="11" fill="#161927"/><path d="M-7 0l5 2M7 0l-5 2" stroke="#ff6b6b" stroke-width="3" stroke-linecap="round"/>':'<path d="M-28 40q0-30 28-30t28 30z" fill="#4361ee"/><path d="M-8 10l8 10 8-10" fill="#fff"/><circle cy="-4" r="15" fill="#f3cfae"/><path d="M-17-6q0-15 17-15T17-6z" fill="#ffd66b"/><path d="M-20-6h40" stroke="#e0ac2b" stroke-width="4" stroke-linecap="round"/><path d="M-5 0v1M5 0v1" stroke="#24323d" stroke-width="3" stroke-linecap="round"/>'}
 <rect x="-20" y="22" width="40" height="26" rx="4" fill="#dfe6ee" stroke="#24323d" stroke-width="2.500"/><path d="M-26 49h52" stroke="#24323d" stroke-width="4" stroke-linecap="round"/><circle cy="35" r="4" fill="${bad?'#d6336c':'#4361ee'}"/></g>`;
const i2Tag=(x,y,w,i,l,c)=>`<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="-21" width="${w}" height="42" rx="12" fill="#fff" stroke="${c}" stroke-width="2.500"/><svg x="${-w/2+8}" y="-10" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${i}</svg><text x="${-w/2+33}" y="5">${l}</text></g>`;
const I2TR='<g class="i2body"><path d="M196 172v-42q0-6 6-6" fill="none" stroke="#33424e" stroke-width="7" stroke-linecap="round"/><path d="M80 112h70l16 74H72z" fill="#cfe3ff" stroke="#24323d" stroke-width="5" stroke-linejoin="round"/><path d="M118 112v74" stroke="#24323d" stroke-width="4"/><path d="M68 104q0-8 8-8h80q8 0 8 8v6H68z" fill="#24323d"/><path d="M150 178h84q18 0 20 20l3 44H92v-56h58z" fill="url(#i2bd)"/><path d="M52 206q26-34 74-20l14 50H60z" fill="url(#i2bd)"/><path d="M241 208h11l1 13h-12z" fill="#fff3bf"/><path d="M92 96V76" stroke="#24323d" stroke-width="4" stroke-linecap="round"/><g class="sfw" fill="none" stroke="#4361ee" stroke-width="3.500" stroke-linecap="round"><path d="M84 70a11 11 0 0 1 16 0"/><path d="M77 62a21 21 0 0 1 30 0"/></g><rect class="i2chip" x="164" y="190" width="38" height="30" rx="6" fill="#fff" stroke="#24323d" stroke-width="3"/><path d="M174 198h18M174 205h18M174 212h11" stroke="#4361ee" stroke-width="3" stroke-linecap="round"/></g>'+[[98,256,50],[226,272,33]].map(([x,y,r])=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#24323d"/><g class="i2wh"><circle r="${r-6}" fill="none" stroke="#3b4c59" stroke-width="6" stroke-dasharray="8 7"/><circle r="${r/2}" fill="#ffd66b"/><path d="M0 ${-r/2+4}V${r/2-4}M${-r/2+4} 0H${r/2-4}" stroke="#d9a92f" stroke-width="4"/></g><circle r="${r/6}" fill="#24323d"/></g>`).join('');
const I2BG={field:'<rect width="760" height="300" fill="url(#i2sky)"/><circle cx="560" cy="42" r="19" fill="#ffd66b"/><g fill="#fff"><ellipse cx="130" cy="52" rx="34" ry="10"/><ellipse cx="150" cy="44" rx="21" ry="10"/><ellipse cx="640" cy="66" rx="30" ry="9"/></g><path d="M0 190q120-50 260-20t250-14 250 0v144H0z" fill="#cfe9d6"/><path d="M0 218q200-30 380-10t380-8v100H0z" fill="#b5dcc0"/><path d="M0 244h760v56H0z" fill="#b98a5e"/><path d="M0 262h760M0 284h760" stroke="#a27449" stroke-width="4"/>',
 lab:'<rect width="760" height="300" fill="#eef3fb"/><path d="M0 60h760M0 120h760M0 180h760M80 0v244M180 0v244M280 0v244M380 0v244M480 0v244M580 0v244M680 0v244" stroke="#dbe4f3" stroke-width="2"/><path d="M0 244h760v56H0z" fill="#c9d4e2"/><path d="M0 250h760" stroke="#f0b429" stroke-width="7" stroke-dasharray="22 16"/>',
 fac:'<rect width="760" height="300" fill="#e9eef5"/><path d="M0 0h760v26H0z" fill="#9fb0c3"/><g fill="#d3e4fb" stroke="#b4c3d6" stroke-width="3"><rect x="40" y="50" width="90" height="56" rx="4"/><rect x="630" y="50" width="90" height="56" rx="4"/></g><path d="M150 26v44l26 22M610 26v44l-26 22" fill="none" stroke="#f0a020" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 252h760v14H0z" fill="#5b6b7a"/><g class="i2belt" stroke="#c4ced8" stroke-width="4"><path d="M-40 259h840" stroke-dasharray="4 36"/></g><path d="M0 266h760v34H0z" fill="#b9c5d1"/>',
 eve:'<rect width="760" height="300" fill="url(#i2eve)"/><circle cx="560" cy="176" r="30" fill="#ffb25e"/><path d="M0 200q160-40 330-16t430-6v122H0z" fill="#c8d6b9"/><path d="M60 236v-76l56-36 56 36v76z" fill="#c2524a"/><path d="M50 164l66-44 66 44" fill="none" stroke="#7d2f2a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M92 236v-46h48v46z" fill="#fff3e4"/><path d="M0 236h760v64H0z" fill="#b98a5e"/>',
 desk:'<rect width="760" height="300" fill="#f1f5ff"/><circle cx="380" cy="140" r="128" fill="#e2e9ff"/><path d="M0 250h760v50H0z" fill="#d5ddef"/>'};
// 공격 장면: 공격자 화면(모니터)과 트랙터가 순서대로 바뀜. 내용은 이해를 돕는 예시
const i2T=(x,y,s,c='#fff',w=700,a='middle')=>`<text x="${x}" y="${y}" style="fill:${c};font-weight:${w};text-anchor:${a}">${s}</text>`;
const i2Sv=(x,y,c)=>`<g transform="translate(${x} ${y})"><rect x="-24" y="-30" width="48" height="58" rx="7" fill="#eef2fb" stroke="${c}" stroke-width="3"/>${[-18,-3,12].map(q=>`<path d="M-15 ${q}H4" stroke="#9aa8c4" stroke-width="4" stroke-linecap="round"/><circle cx="14" cy="${q}" r="3.500" fill="${c}"/>`).join('')}</g>`;
const I2M_=()=>{const rd='#ff6b6b',gn='#51cf9a',bl='#8ea6ff',gy='#b9c3e6',row=(y,i,l,r)=>`<g class="rw" style="--i:${i}"><rect x="16" y="${y}" width="208" height="30" rx="7" fill="#2a3050"/>${i2T(27,y+20,l,'#fff',600,'start')}${r}</g>`,ck=(y,c=gn)=>`<path d="M198 ${y+15}l5 5 9-10" fill="none" stroke="${c}" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>`,sw=(y,i)=>`<g class="sw" style="--i:${i}"><rect x="180" y="${y+6}" width="36" height="18" rx="9"/><circle cx="207" cy="${y+15}" r="7" fill="#fff"/></g>`;
 return {
 ota:{1:`<g class="cp">${i2Sv(178,62,rd)}</g>${i2Sv(62,62,bl)}<path d="M98 62h40M130 54l9 8-9 8" fill="none" stroke="${gy}" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>${i2T(62,116,t('진짜 서버','Real server'),bl)}${i2T(178,116,t('가짜 서버','Fake server'),rd)}`,
  2:`<rect x="18" y="20" width="204" height="84" rx="12" fill="#fff"/><circle cx="44" cy="48" r="14" fill="#4361ee"/><path d="M44 41v11M39 48l5 5 5-5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${i2T(66,45,t('업데이트가 있습니다','Update available'),'#24323d',700,'start')}${i2T(66,63,t('보낸 곳: 제조사(?)','From: maker (?)'),'#c92a2a',600,'start')}<rect class="tap" x="66" y="73" width="80" height="24" rx="12" fill="#4361ee"/>${i2T(106,90,t('설치','Install'))}`,
  3:`${i2T(120,36,t('가짜 업데이트 설치 중','Installing fake update'))}<rect x="22" y="52" width="196" height="20" rx="10" fill="#2a3050"/><rect class="pb" x="22" y="52" width="196" height="20" rx="10" fill="${rd}"/>${i2T(120,102,t('누가 만들었는지 확인 안 함','Nobody checks who made it'),rd,600)}`,
  4:`${i2T(120,30,t('기계 조종 중','In control of the machine'),rd)}<g transform="translate(120 100)"><rect x="-46" y="4" width="92" height="22" rx="10" fill="#3b4366"/><g class="joy"><path d="M0 4V-32" stroke="#dfe6ee" stroke-width="8" stroke-linecap="round"/><circle cy="-38" r="13" fill="${rd}"/></g></g><path d="M50 62l-14 10 14 10M190 62l14 10-14 10" fill="none" stroke="${rd}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,x:t('제조사가 만든 것이 아님','Not from the maker')},
 app:{1:`<rect x="18" y="16" width="150" height="54" rx="12" fill="#fff"/>${i2T(30,39,t('계정 확인 필요','Verify account'),'#24323d',700,'start')}${i2T(30,58,t('비밀번호 입력','Enter password'),'#4361ee',600,'start')}<g class="hk"><path d="M196-10V74a16 16 0 0 1-32 0l-7 9M164 74l8 8" fill="none" stroke="#dfe6ee" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="110" y="88" width="104" height="28" rx="8" fill="#ffd66b"/>${[128,146,164,182,200].map(x=>`<circle cx="${x-2}" cy="102" r="5" fill="#24323d"/>`).join('')}</g>`,
  l:`${i2T(120,24,t('원격 서비스 로그인','Remote service login'))}<rect x="24" y="36" width="192" height="28" rx="7" fill="#fff"/>${i2T(36,55,'farm-owner','#24323d',600,'start')}<rect x="24" y="70" width="192" height="28" rx="7" fill="#fff"/><g class="pw">${[0,1,2,3,4,5].map(i=>`<circle style="--i:${i}" cx="${42+i*17}" cy="84" r="5" fill="#24323d"/>`).join('')}</g>`,
  2:`<rect x="24" y="104" width="192" height="28" rx="14" fill="#0b7a5c" class="lo"/><g class="lo">${i2T(120,123,t('로그인 성공','Logged in'))}</g>`,
  3:`${i2T(120,24,t('내려받는 중','Downloading'))}${row(36,0,t('위치 기록','Location history'),ck(36,rd))}${row(70,1,t('작업 기록','Work records'),ck(70,rd))}${row(104,2,t('사용자 정보','User details'),ck(104,rd))}`,
  4:`<rect x="14" y="10" width="212" height="124" rx="8" fill="#cfe9d6"/><path d="M14 58l84-20 34 96H22q-8 0-8-8z" fill="#a9d8b5"/><path d="M98 38l74-28h46q8 0 8 8v52l-104 34z" fill="#f3e3a8"/><path class="rt" d="M34 118Q70 60 112 84T186 46" fill="none" stroke="#c92a2a" stroke-width="4" stroke-linecap="round"/><g class="pn"><path d="M186 48s-15-13-15-26a15 15 0 0 1 30 0c0 13-15 26-15 26z" fill="#e03131" stroke="#fff" stroke-width="2.500"/><circle cx="186" cy="22" r="5" fill="#fff"/></g><rect x="24" y="98" width="${t(112,136)}" height="28" rx="6" fill="#c92a2a"/>${i2T(t(80,92),117,t('농장 위치 유출','Farm location leak'))}`,x:t('휴대폰 승인이 없음','No approval on the phone')},
 port:{1:`<g class="plg"><rect x="70" y="40" width="54" height="42" rx="8" fill="#dfe6ee"/><path d="M124 51h16M124 71h16" stroke="#dfe6ee" stroke-width="7" stroke-linecap="round"/><path d="M70 61H18" stroke="#8a97ad" stroke-width="8" stroke-linecap="round"/></g><path d="M156 34h26q10 0 10 10v34q0 10-10 10h-26z" fill="#3b4366" stroke="${gy}" stroke-width="3"/>${i2T(120,118,t('정비 포트에 연결','Connected to service port'),gn)}`,
  2:`<g transform="translate(120 58)"><path class="ul" d="M-15 0v-14a15 15 0 0 1 30 0V0" fill="none" stroke="#dfe6ee" stroke-width="6"/><rect x="-25" y="-2" width="50" height="36" rx="7" fill="${rd}"/><circle cy="14" r="5" fill="#1b1f33"/></g>${i2T(120,120,t('정비 모드 열림','Service mode open'),rd)}`,
  3:`${i2T(120,28,t('안전 설정','Safety settings'))}${row(42,0,t('속도 제한','Speed limit'),sw(42,0))}${row(80,1,t('경고음','Warning sound'),sw(80,1))}`,
  4:`<g transform="translate(120 88)"><path d="M-62 0A62 62 0 0 1 0-62" fill="none" stroke="${gn}" stroke-width="13"/><path d="M0-62A62 62 0 0 1 62 0" fill="none" stroke="${rd}" stroke-width="13"/><g class="nd"><path d="M0 0H-46" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g><circle r="8" fill="#fff"/></g>${i2T(120,124,t('속도 제한 꺼짐','Speed limit off'),rd)}`,x:t('정비 기술자 확인 실패','Not a service technician')}}};
const I2ST=()=>({
 ota:[[1,t('가짜 서버 준비','Set up fake server'),t('공격자가 제조사 서버인 척하는 가짜 서버를 만듭니다.','The attacker sets up a server that pretends to be the manufacturer\'s.')],[2,t('가짜 알림','Fake notice'),t('트랙터에 업데이트 알림이 뜹니다. 운전자는 진짜라고 믿고 설치를 누릅니다.','The tractor shows an update notice. The driver believes it is real and taps Install.')],[3,t('설치','Install'),t('트랙터는 누가 만든 업데이트인지 확인하지 않고 설치합니다.','The tractor installs it without checking who made it.')],[4,t('오작동','Malfunction')]],
 app:[[1,t('비밀번호 훔치기','Steal the password'),t('공격자가 가짜 문자를 보내 농장주의 비밀번호를 알아냅니다.','The attacker sends a fake message and gets the farm owner\'s password.')],[2,t('로그인','Log in'),t('훔친 비밀번호로 원격 서비스에 들어갑니다. 비밀번호만 맞으면 통과입니다.','The stolen password opens the remote service. Nothing else is checked.')],[3,t('기록 내려받기','Download records'),t('트랙터에 쌓인 위치와 작업 기록이 공격자에게 넘어갑니다.','Location and work records stored on the tractor go to the attacker.')],[4,t('위치 유출','Location leaked')]],
 port:[[1,t('노트북 꽂기','Plug in a laptop'),t('공격자가 세워 둔 트랙터의 정비 포트에 노트북을 꽂습니다.','The attacker plugs a laptop into the service port of a parked tractor.')],[2,t('정비 모드 열기','Open service mode'),t('트랙터는 정비 기술자가 맞는지 묻지 않고 정비 모드를 엽니다.','The tractor opens service mode without asking whether this is a technician.')],[3,t('설정 끄기','Switch settings off'),t('속도 제한과 경고음 같은 안전 설정을 끕니다.','Safety settings such as the speed limit and warning sound are switched off.')],[4,t('위험한 운행','Unsafe driving')]]});
function i2Steps(){const S=I2ST()[I2K],A=I2A()[I2K],w={ota:2,app:'l',port:1}[I2K];
 if(I2V==='risk')return S.map(s=>s[0]===4?[4,s[1],A.risk[1]]:s);
 if(I2V==='req')return [S[0],...(I2K==='ota'?[[2,S[1][1],t('트랙터에 똑같은 가짜 알림이 뜨고, 운전자가 설치를 누릅니다.','The same fake notice appears and the driver taps Install.')]]:I2K==='app'?[['l',S[1][1],t('훔친 비밀번호로 로그인을 시도합니다.','The attacker tries to log in with the stolen password.')]]:[]),['x',t('거부','Refused'),A.req[1]]];
 return [[w,t('공격 흉내 내기','Act like the attacker'),t('시험하는 사람이 공격자와 똑같은 방법을 써 봅니다.','A tester tries the same method the attacker used.')],['x',t('거부 확인','Check it is refused'),t('방어 기능이 막는지, 막은 이유가 맞는지 확인합니다.','Check that the protection stops it, and for the right reason.')],['d',t('결과 기록','Record the result'),A.dev[1]]]}
function i2Atk(){const v=I2V,M=I2M_()[I2K],dv=v==='dev',P={ota:[206,57],app:[226,117],port:[331,191]},[tx,ty]=P[I2K],pa={ota:'M362 74Q300 6 206 57',app:'M362 104Q296 82 226 117',port:'M362 178Q336 222 331 191'}[I2K],doc='<path d="M-9-12h12l7 7v17H-9z" fill="#fff" stroke="#c92a2a" stroke-width="2.500" stroke-linejoin="round"/><path d="M-4 0h9M-4 5h9" stroke="#c92a2a" stroke-width="2"/>';
 const okr=(y,i,l)=>`<g class="rw" style="--i:${i}"><rect x="12" y="${y}" width="216" height="30" rx="7" fill="#2a3050"/><path d="M22 ${y+15}l5 5 9-10" fill="none" stroke="#51cf9a" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>${i2T(45,y+20,l,'#fff',600,'start')}</g>`;
 return `<path class="${I2K==='port'?'i2cb':'i2at'}" d="${pa}"${I2K==='port'?' pathLength="1"':''}/><path class="i2pt" d="${pa}" fill="none"/>
 <g class="fx sm">${[0,1,2,3].map(i=>`<circle style="--i:${i}" cx="302" cy="92" r="9" fill="#5b6470"/>`).join('')}</g><g class="fx sp" stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M106 150h42M88 184h56M112 216h34"/></g>
 <g class="fx bb"><path d="M174 6h78q10 0 10 10v22q0 10-10 10h-34l-8 9-4-9h-32q-10 0-10-10V16q0-10 10-10z" fill="#fff" stroke="#4361ee" stroke-width="2.500"/>${i2T(213,33,t('업데이트!','Update!'),'#3550d6')}</g>
 <g class="fx pin"><circle class="rg" cx="226" cy="117" r="20" fill="none" stroke="#e03131" stroke-width="4"/><circle class="rg b" cx="226" cy="117" r="20" fill="none" stroke="#e03131" stroke-width="4"/></g>
 <g class="fx mu">${i2Ic(226,117,'<path d="M6 10v4h3l5 4V6L9 10zM17 9l4 6M21 9l-4 6"/>','#e8590c',19)}</g>
 ${v==='risk'?Object.entries(I2A()).map(([k,z])=>`<g class="i2hs${k===I2K?' on':''}" data-i2k="${k}"><title>${z.n}</title><circle class="pu" cx="${P[k][0]}" cy="${P[k][1]}" r="13"/><circle class="ht" cx="${P[k][0]}" cy="${P[k][1]}" r="22"/><circle class="dt" cx="${P[k][0]}" cy="${P[k][1]}" r="8"/></g>`).join(''):`<g transform="translate(${tx} ${ty})" class="i2sh${dv?' up':''}"><circle class="wv" r="26" fill="none" stroke="#12a37a" stroke-width="5"/><g class="i2shp">${i2Ic(0,0,I2SH,'#0b7a5c',25)}</g></g>`}
 <g class="i2hit"><path transform="translate(${tx} ${ty})" d="M0-30l7 17 18-8-8 18 17 7-17 7 8 18-18-8-7 17-7-17-18 8 8-18-17-7 17-7-8-18 18 8z" fill="#e03131" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M${tx} ${ty-8}v10M${tx} ${ty+9}v.1" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>
 <g class="i2pk">${i2Ic(0,0,I2A()[I2K].i,dv?'#4361ee':'#e03131',14)}</g>${[0,1,2].map(()=>`<g class="i2df">${doc}</g>`).join('')}
 <g class="i2mn"><path d="M466 200h28l8 42h-44z" fill="#4a5270"/><rect x="354" y="24" width="240" height="180" rx="13" fill="${dv?'#2f45a8':'#24283f'}"/><rect x="359" y="50" width="230" height="149" rx="7" fill="${dv?'#1d2a63':'#1b1f33'}"/><g fill="${dv?'#8ea6ff':'#ff6b6b'}"><circle cx="370" cy="37" r="4.500"/><circle cx="384" cy="37" r="4.500" opacity=".6"/><circle cx="398" cy="37" r="4.500" opacity=".35"/></g>${dv?i2T(474,42,t('시험 화면','Test screen'),'#e6ebff'):`<g class="ta">${i2T(474,42,t('공격자 화면','Attacker\'s screen'),'#e6ebff')}</g>${I2K==='port'?'':`<g class="tb">${i2T(474,42,I2K==='ota'?t('트랙터 화면','Tractor screen'):t('농장주 휴대폰','Owner\'s phone'),'#e6ebff')}</g>`}`}
 <svg x="354" y="52" width="240" height="146" viewBox="0 0 240 146"><g class="m m0"><circle cx="120" cy="52" r="27" fill="none" stroke="${dv?'#8ea6ff':'#ff6b6b'}" stroke-width="3.500"/><path class="aim" d="M120 14v22M120 68v22M82 52h22M136 52h22" stroke="${dv?'#8ea6ff':'#ff6b6b'}" stroke-width="3.500" stroke-linecap="round"/>${i2T(120,116,t('대상: 트랙터 ABC-100','Target: tractor ABC-100'),'#e6ebff')}</g>
 ${[1,2,3,4].map(k=>`<g class="m m${k}">${k===2&&I2K==='app'?M.l:''}${M[k]}</g>`).join('')}${M.l?`<g class="m ml">${M.l}</g>`:''}
 <g class="m mx"><g class="xx" transform="translate(120 48)"><circle r="29" fill="#e03131"/><path d="M-11-11l22 22M11-11l-22 22" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>${i2T(120,102,t('거부됨','Refused'),'#ff8787')}${i2T(120,125,M.x,'#e6ebff',600)}</g>
 <g class="m md">${okr(12,0,t('공격을 막음','Attack stopped'))}${okr(50,1,t('막은 기록이 남음','Attempt logged'))}${okr(88,2,t('정상 사용은 그대로 됨','Normal use still works'))}</g></svg>
 <g transform="translate(562 214) scale(.92)">${i2Man(0,0,!dv)}</g></g><rect class="i2rd" width="760" height="300" fill="#e03131"/>`}
function i2Scene(){const v=I2V,a=I2A()[I2K],[tx,ty]=a.o,at=['risk','req','dev'].includes(v),ok=i2Ok(v),bg={dev:'lab',prod:'fac',end:'eve',sup:'desk',doc:'desk'}[v]||'field';let o='';
 if(at)o=i2Atk();
 else if(v==='prod')o=`<g class="i2key">${i2Ic(222,150,'<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v4"/>','#c98a00',22)}</g><g transform="translate(452 190)"><circle r="23" fill="#fff" stroke="#24323d" stroke-width="2.500"/><path class="i2shk" d="M-6 0v-6a6 6 0 0 1 12 0v6" fill="none" stroke="#24323d" stroke-width="3.500"/><rect class="i2lk" x="-10" y="-1" width="20" height="14" rx="3"/></g><g class="i2pop">${i2Ic(545,120,I2CK,'#0b7a5c',26)}</g>`;
 else if(v==='ops')o=`<g transform="translate(545 96)"><path d="M-30 22q-16 0-16-15t16-15q2-19 21-19 16 0 20 13 23-2 23 18 0 18-18 18z" fill="#fff" stroke="#4361ee" stroke-width="3"/><path d="M-3 13V-7M-11 1l8-8 8 8" fill="none" stroke="#4361ee" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g><path class="i2at ok" d="M508 96Q440 80 402 164"/><path class="i2pt" d="M508 96Q440 80 402 164" fill="none"/><g class="i2al"><g class="i2alp">${i2Ic(tx,ty,'<path d="M12 5v9M12 19v.1"/>','#e8590c',19)}</g></g><g class="i2pop">${i2Ic(tx,ty,I2CK,'#0b7a5c',19)}</g><g class="i2pk">${i2Ic(0,0,'<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>','#4361ee',16)}</g>
 <g transform="translate(222 160)"><rect x="-25" y="-44" width="50" height="88" rx="9" fill="#24323d"/><rect x="-20" y="-36" width="40" height="70" rx="4" fill="#eef3ff"/><g class="i2ph"><rect x="-16" y="-30" width="32" height="26" rx="5" fill="#4361ee"/><path d="M-10-21h20M-10-13h13" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/></g></g>`;
 else if(v==='end')o=[[231,82,t('위치 기록','Location'),'<path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>','M283 88L350 140'],[231,192,t('암호 키','Keys'),'<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v4"/>','M283 186L320 166'],[529,110,t('내 설정','Settings'),'<circle cx="12" cy="12" r="3.500"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2 2M16.400 16.400l2 2M18.400 5.600l-2 2M7.600 16.400l-2 2"/>','M477 116L424 160']].map((z,i)=>`<g class="i2da" style="--i:${i};transform-origin:405px 168px"><path d="${z[4]}" stroke="#4361ee" stroke-width="2.500" stroke-dasharray="5 5"/>${i2Tag(z[0],z[1],104,z[3],z[2],'#3550d6')}</g>`).join('')+`<g class="i2pop">${i2Ic(405,168,I2CK,'#0b7a5c',24)}</g>`;
 else if(v==='sup')o=[[230,74,t('제어기','Controller'),'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>','M288 84L396 158','CDIA'],[230,196,'GPS','<path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>','M288 180L326 66',t('보안 문서','Security docs')],[530,74,t('오픈소스','Library'),'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>','M476 90L424 160',t('취약점 조사','Vuln. check')]].map((z,i)=>`<g style="--i:${i}"><path class="i2ln" d="${z[4]}"/>${i2Tag(z[0],z[1],124,z[3],z[2],'#3550d6')}<g transform="translate(${z[0]+55} ${z[1]-21})"><g class="i2q">${i2Ic(0,0,'<path d="M9 9a3 3 0 1 1 4.500 2.600c-1 .6-1.500 1.200-1.500 2.400M12 18v.1"/>','#e8590c',13)}</g><g class="i2pop">${i2Ic(0,0,I2CK,'#0b7a5c',13)}</g></g><text class="i2nt" x="${z[0]}" y="${z[1]+38}">${z[5]}</text></g>`).join('');
 else o=[[222,66,-9,t('설계','Design'),'#4361ee'],[212,180,7,t('생산','Production'),'#c98a00'],[545,62,8,t('취약점 처리','Vuln. fixes'),'#c2417c'],[470,40,-6,t('출시','Release'),'#0b7a5c']].map((z,i)=>`<g class="i2dc" style="--i:${i};--x:${535-z[0]}px;--y:${196-z[1]}px"><g transform="translate(${z[0]} ${z[1]}) rotate(${z[2]})"><path d="M-27-35h38l16 16v54h-54z" fill="#fff" stroke="${z[4]}" stroke-width="3" stroke-linejoin="round"/><path d="M-17-13h30M-17-2h34M-17 9h26" stroke="#d5dde5" stroke-width="4" stroke-linecap="round"/></g><text class="i2nt on" x="${z[0]}" y="${z[1]+55}">${z[3]}</text></g>`).join('')+`<g transform="translate(535 204)"><path d="M-46-30h32l9 11h51v52h-92z" fill="#f0b429" stroke="#a87400" stroke-width="3" stroke-linejoin="round"/><path d="M-46 33l10-38h96l-14 38z" fill="#ffd66b" stroke="#a87400" stroke-width="3" stroke-linejoin="round"/></g><g class="i2pop">${i2Ic(540,214,I2CK,'#0b7a5c',20)}</g>`;
 const dr=v==='doc'||v==='sup';
 return `<svg class="i2sv v-${v}${at?' at k-'+I2K:''}${ok?' done':''}" data-m="${at?(ok?i2Steps().slice(-1)[0][0]:0):''}" viewBox="0 0 760 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="i2sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfdcff"/><stop offset="1" stop-color="#f6f9ff"/></linearGradient><linearGradient id="i2eve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdd3f6"/><stop offset="1" stop-color="#ffe6cf"/></linearGradient><linearGradient id="i2bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b78ff"/><stop offset="1" stop-color="#3550d6"/></linearGradient></defs>
 ${I2BG[bg]}<g transform="translate(${at?127:248} -8) scale(.86)"><g class="i2tr${dr?' st':''}">${I2TR}</g></g>${o}</svg>`}
const i2Nx=()=>{const k=I2S().map(s=>s.k),i=k.indexOf(I2V);return k.slice(i+1).concat(k.slice(0,i)).find(z=>!i2Ok(z))};
const i2Sp=c=>['risk','req','dev'].includes(I2V)?`<div class="i2st" role="group" aria-label="${t('진행 순서','Steps')}">${i2Steps().map((s,i,a)=>{const on=c===i||(c===99&&i===a.length-1);return `<button type="button" data-i2g="${i}" class="${on?'on':i<c?'pa':''}"${on?' aria-current="step"':''}><i>${i+1}</i>${s[1]}</button>`}).join('')}</div>`:'';
function i2Bar(){const v=I2V,A=I2A()[I2K],E=I2E()[v],ok=i2Ok(v),S=I2S(),M=I2M(),n=M.filter(w=>i2Ok(w[1])).length,nx=i2Nx();
 const tx=ok?(v==='risk'||v==='req'||v==='dev'?A[v][1]:E[2]):(i2At(v)?A[v][0]:E[1]);
 return {pl:ok?(v==='risk'?t('피해: ','Damage: ')+A.h:v==='req'||v==='dev'?t('공격 차단','Attack blocked'):E[3]):'',
  bar:`${i2Sp(ok?99:-1)}<p id="i2msg">${tx}</p><div class="i2go">${ok?(nx?`<button type="button" class="btn pri" data-i2v="${nx}">${t('다음: ','Next: ')+S.find(s=>s.k===nx).n}<span class="ar">&nbsp;→</span></button>`:`<b class="i2fin">${t('8단계를 모두 마쳤습니다!','All 8 stages done!')}</b>`)+`<button type="button" class="btn" data-i2r>${t('다시 해 보기','Try again')}</button>`:`<button type="button" class="btn pri" data-i2o>${E[0]}</button>`}</div>`,
  wp:`<span>${t('모은 WP','WPs collected')} <b>${n}</b>/${M.length}</span><i><i style="width:${n/M.length*100}%"></i></i>`}}
function i2Stage(){const S=I2S(),a=S.find(x=>x.k===I2V),W=I2M().filter(w=>w[1]===I2V),B=i2Bar();
 return `<div class="i2top"><div class="i2ks">${i2At(I2V)?`<div class="i2kr" role="group" aria-label="${t('따라가 볼 공격','Attack to follow')}">${Object.entries(I2A()).map(([k,z])=>`<button type="button" data-i2k="${k}" aria-pressed="${k===I2K}"><svg viewBox="0 0 24 24" aria-hidden="true">${z.i}</svg>${z.n}</button>`).join('')}</div>`:`<p>${t('이 단계는 어떤 공격이든 똑같이 합니다.','This stage is the same for every attack.')}</p>`}</div><div class="i2wp" id="i2wp">${B.wp}</div></div>
 <div class="i2sc">${i2Scene()}<span class="i2pl ${I2V==='risk'?'bad':'ok'}${B.pl?' on':''}" id="i2pl">${B.pl}</span></div><div class="i2act" id="i2act" aria-live="polite">${B.bar}</div>
 <div class="i2b" role="group" aria-label="${t('단계 고르기','Choose a stage')}">${S.map(z=>`<button type="button" data-i2v="${z.k}" aria-pressed="${z.k===I2V}"${i2Ok(z.k)?' class="ok"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${z.i}</svg><span><small>${z.c}</small><b>${z.n}</b></span></button>`).join('')}</div>
 <div class="i2p"><h4>${a.n} <small>${a.c}</small></h4><p>${a.p}</p>${I2V==='req'?`<div class="i26">${I26().map(g=>`<div><b>${g[0]} <small>${g[1]}</small></b><p>${g[2]}</p>${IX(g[3])}</div>`).join('')}</div><p class="help">${t('CRA 부속서 I과의 연결은 두 문서를 비교해 이 사이트가 정리한 것이며, 표준이 정한 대응표가 아닙니다.','The links to CRA Annex I are this site\'s own comparison, not a table from the standard.')}</p>`:''}
 ${W.length?`<p class="i2w"><b>${t('여기서 나오는 작업산출물(WP)','Work products from this stage')}</b>${W.map(w=>`<button type="button" class="i2c" data-i2j="24|${w[0]}">WP-${w[0]} ${w[2]}</button>`).join('')}</p>`:''}
 <div class="i2cra"><b>${t('CRA와 이어지는 곳','Link to the CRA')}</b> ${a.r}<p>${a.q}</p></div></div>`}
let I2N=0;
function i2Fin(s,me){if(me!==I2N||!s.isConnected)return;const f=$('i2fig'),v=I2V;I2O.add(i2At(v)?I2K+v:v);s.classList.remove('run');s.classList.add('done');const B=i2Bar(),p=$('i2pl');if(s.dataset.m!==''){const l=String(i2Steps().slice(-1)[0][0]);if(s.dataset.m!==l)s.dataset.m=l}
 p.innerHTML=B.pl;p.classList.add('on');$('i2wp').innerHTML=B.wp;const had=f.contains(document.activeElement);$('i2act').innerHTML=B.bar;f.querySelector(`.i2b [data-i2v="${v}"]`).classList.add('ok');if(had){const n=$('i2act').querySelector('.i2go button');if(n)n.focus({preventScroll:true})}}
function i2Fly(s,els,me,o){const pt=s.querySelector('.i2pt'),L=pt.getTotalLength(),T0=performance.now()+(o.w||0);els.forEach(e=>e.style.opacity=0);
 const go=n=>{if(me!==I2N||!s.isConnected){els.forEach(e=>e.style.opacity=0);return}let live=false;els.forEach((e,i)=>{const x=(n-T0-i*(o.g||0))/o.d;if(x<1)live=true;e.style.opacity=x>0&&x<1?1:0;const y=Math.max(0,Math.min(1,x)),q=pt.getPointAtLength(L*(o.r?1-y:y));e.style.transform=`translate(${q.x}px,${q.y}px)`});live?requestAnimationFrame(go):o.f&&o.f()};requestAnimationFrame(go)}
function i2Run(i,auto){const s=document.querySelector('#i2fig .i2sv'),S=i2Steps(),me=++I2N,still=matchMedia('(prefers-reduced-motion:reduce)').matches,x=S[i],done=i2Ok(I2V);
 s.classList.add('run');s.classList.remove('done');s.dataset.m=x[0];$('i2msg').innerHTML=x[2];const o=document.querySelector('#i2act .i2st'),foc=o.contains(document.activeElement);o.outerHTML=i2Sp(i);if(foc)document.querySelector(`#i2act [data-i2g="${i}"]`).focus({preventScroll:true});$('i2pl').classList.toggle('on',done&&i===S.length-1);if(done&&i===S.length-1)s.classList.add('done');
 if(!still){const pk=[s.querySelector('.i2pk')];if(I2K==='ota'&&x[0]===2)i2Fly(s,pk,me,{d:900,w:100});else if(I2K==='app'&&(x[0]===2||x[0]==='l'))i2Fly(s,pk,me,{d:900,w:700});else if(I2K==='app'&&x[0]===3)i2Fly(s,[...s.querySelectorAll('.i2df')],me,{d:850,g:380,r:1})}
 if(auto)setTimeout(()=>{if(me!==I2N||!s.isConnected)return;i<S.length-1?i2Run(i+1,1):i2Fin(s,me)},i<S.length-1?2300:1100)}
function i2Play(){const s=document.querySelector('#i2fig .i2sv'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,b=document.querySelector('#i2act [data-i2o]');if(!b)return;
 if(s.dataset.m!==''){if(still)return i2Fin(s,++I2N);b.outerHTML=`<button type="button" class="btn" data-i2s>${t('건너뛰기','Skip')}</button>`;document.querySelector('[data-i2s]').focus({preventScroll:true});const me=++I2N;s.classList.add('run');setTimeout(()=>{if(me===I2N&&s.isConnected)i2Run(0,1)},I2V==='req'?700:0);return}
 const me=++I2N;b.setAttribute('aria-disabled','true');b.classList.add('wait');if(!s.querySelector('.i2pt')||still)return i2Fin(s,me);s.classList.add('run');i2Fly(s,[s.querySelector('.i2pk')],me,{d:1100,w:100,f:()=>i2Fin(s,me)})}
function i2Draw(foc){I2N++;$('i2fig').innerHTML=i2Stage();const x=foc&&$('i2fig').querySelector(foc);if(x)x.focus({preventScroll:true})}
function i2List(){const M=I2M(),N=Object.fromEntries(I21()),G=I2G(),q=I2Q.trim().toLowerCase().replace(/^wp-?/,''),ex=(I2D==='24'?M:I21()).some(z=>z[0]===q),hit=(...v)=>!q||(ex?v[0]===q:v.join(' ').toLowerCase().includes(q));let o='',n=0;
 if(I2D==='24'){const S=I2S().filter(s=>M.some(w=>w[1]===s.k));const by=S.map(s=>[s,M.filter(w=>w[1]===s.k&&(I2F==='all'||i2g(w)===I2F)&&hit(w[0],w[2],w[3],...w[4].map(k=>k+' '+N[k])))]).filter(x=>x[1].length);
  o=by.map(([s,L])=>`<h4 class="i2gh">${s.n} <small>${s.c}</small></h4>`+L.map(w=>{n++;const g=i2g(w);return `<div class="i2r"><div class="i2l"><small>WP-${w[0]}</small><b>${w[2]}</b><p>${w[3]}</p></div><i class="i2a ${g}" aria-hidden="true"></i><div class="i2t"><span class="stt ${G[g][1]}">${G[g][0]}</span>${w[4].map(k=>`<button type="button" class="i2c" data-i2j="21|${k}"><small>WP-${k}</small> ${N[k]}</button>`).join('')}${w[5]?`<p>${w[4].length?t(`21434의 ${w[5]}과 일부만 겹칩니다. 모자란 내용을 채우십시오.`,`Only partly overlaps with ${w[5]} of 21434. Add what is missing.`):t(`21434에 맞는 WP는 없고, 요구사항 ${w[5]}와 일부만 겹칩니다.`,`No matching WP in 21434; it partly overlaps with requirement ${w[5]}.`)}</p>`:g==='new'?`<p>${t('21434에 대응하는 WP가 없습니다.','No corresponding WP in 21434.')}</p>`:''}</div></div>`}).join('')).join('')}
 else{const C=I2C(),L=I21().map(z=>[z,M.filter(w=>w[4].includes(z[0]))]).filter(([z,m])=>(I2F==='all'||(I2F==='use'?m.length:!m.length))&&hit(z[0],z[1],...m.map(w=>w[0]+' '+w[2])));let c='';
  o=L.map(([z,m])=>{n++;const k=z[0].slice(0,2),h=k!==c?`<h4 class="i2gh">${C[c=k]}</h4>`:'';return h+`<div class="i2r"><div class="i2l"><small>WP-${z[0]}</small><b>${z[1]}</b></div><i class="i2a ${m.length?'use':'new'}" aria-hidden="true"></i><div class="i2t">${m.length?m.map(w=>`<button type="button" class="i2c" data-i2j="24|${w[0]}"><small>WP-${w[0]}</small> ${w[2]}</button>`).join(''):`<span class="stt no">${t('매핑 없음','Not mapped')}</span><p>${t('24882 부속서 D에 나오지 않는 WP입니다.','Not listed in Annex D of 24882.')}</p>`}</div></div>`}).join('')}
 return `<p class="i2n">${t(`${n}개`,`${n} shown`)}${I2Q||I2F!=='all'?` <button type="button" class="i2x" data-i2x>${t('전체 보기','Show all')}</button>`:''}</p>`+(o||`<p class="empty">${t('찾는 WP가 없습니다.','No matching WP.')}</p>`)}
function i2Map(){const M=I2M(),c=k=>M.filter(w=>i2g(w)===k).length,m21=I21().filter(z=>M.some(w=>w[4].includes(z[0]))).length,al=I21().length;
 const F=I2D==='24'?[['all',t('전체','All'),M.length],['use',t('21434 활용','Reuse 21434'),c('use')],['part',t('일부만 대응','Partly covered'),c('part')],['new',t('새로 작성','New'),c('new')]]:[['all',t('전체','All'),al],['use',t('24882에 활용','Used in 24882'),m21],['new',t('매핑 없음','Not mapped'),al-m21]];
 return `<div class="i2ctl"><div class="seg" role="group" aria-label="${t('찾는 방향','Direction')}"><button type="button" data-i2d="24" aria-pressed="${I2D==='24'}">${t('24882에서 찾기','From 24882')}</button><button type="button" data-i2d="21" aria-pressed="${I2D==='21'}">${t('21434에서 찾기','From 21434')}</button></div>
 <div class="lsearch"><input type="search" id="i2q" value="${esc(I2Q)}" placeholder="${t('번호나 이름으로 찾기 (예: 09-02, 자산)','Search by number or name (e.g. 09-02, asset)')}" aria-label="${t('WP 찾기','Find a WP')}"></div></div>
 <div class="i2f" role="group" aria-label="${t('거르기','Filter')}">${F.map(f=>`<button type="button" class="${f[0]}" data-i2f="${f[0]}" aria-pressed="${I2F===f[0]}"><b>${f[2]}</b>${f[1]}</button>`).join('')}</div><div id="i2l">${i2List()}</div>`}
function isoHTML(){const ISO='https://www.iso.org/standard/88353.html',row=(h,...c)=>`<tr><th scope="row">${h}</th>${c.map(x=>`<td>${x}</td>`).join('')}</tr>`;
 let h=`<h2>${t('ISO 24882 알아보기','Understanding ISO 24882')}</h2><p class="lead">${t('ISO 24882는 농기계, 트랙터, 건설기계 같은 작업 기계를 위한 사이버보안 표준입니다. 자동차 쪽에 ISO/SAE 21434가 있다면, 작업 기계 쪽에는 24882가 있습니다. CRA 의무를 실제 업무로 옮길 때 참고하기 좋습니다. 아래에서 CRA, 21434와 다른 점, 단계마다 할 일, 21434 WP를 활용하는 방법을 차례로 볼 수 있습니다.','ISO 24882 is a cybersecurity standard for working machines such as agricultural machinery, tractors and construction equipment. It is to these machines what ISO/SAE 21434 is to road vehicles, and it helps turn CRA duties into day-to-day work. Below, see how it differs from the CRA and 21434, what to do at each stage, and how to reuse your 21434 work products.')}</p>
 <div class="ghero" style="border-color:var(--warn)"><b>⚠️ ${t('아직 최종본이 아닙니다. 이 화면은 초안(ISO/DIS 24882:2025) 기준입니다.','Not final yet. This page is based on the draft ISO/DIS 24882:2025.')}</b><p>${t('2026년 12월 기준 최종 승인 단계(FDIS)이며 아직 발행되지 않았습니다. 최종본에서 번호나 내용이 바뀔 수 있으니 발행되면 다시 확인하십시오.','As of December 2026 it is at the final approval stage (FDIS) and not yet published. Numbers and content may change, so check again once it is published.')} <a href="${ISO}" target="_blank" rel="noopener">${t('ISO에서 진행 단계 보기','See the stage at ISO')}</a></p></div>
 <h3 class="gsec">${t('CRA, 24882, 21434는 어떻게 다릅니까?','How do the CRA, 24882 and 21434 differ?')}</h3><div class="i2ts"><table class="i2cmp"><tr><td></td><th scope="col">CRA</th><th scope="col">ISO 24882</th><th scope="col">ISO/SAE 21434</th></tr>
 ${row(t('종류','Type'),t('EU 법','EU law'),t('국제 표준 (초안)','International standard (draft)'),t('국제 표준 (2021년 발행)','International standard (2021)'))}
 ${row(t('대상','Covers'),t('EU에 출시하는 디지털 제품 대부분','Most digital products placed on the EU market'),t('농업, 건설, 광산, 임업 기계와 트랙터, 그 부품','Agricultural, construction, mining and forestry machinery, tractors and their components'),t('도로를 달리는 자동차의 전기전자 시스템과 부품','Electrical and electronic systems and components of road vehicles'))}
 ${row(t('꼭 지켜야 합니까?','Mandatory?'),t('예. 어기면 과징금','Yes, with fines'),t('아니오. CRA를 채우는 방법으로 참고','No. A way to help meet the CRA'),t('아니오. 고객사와의 계약 등으로 요구될 수 있음','No, though contracts may require it'))}
 ${row(t('정해 둔 것','What it sets'),t('지켜야 할 결과','The results to achieve'),t('일하는 절차와 WP 34개, 보안 기능 25개','The process, 34 work products and 25 security functions'),t('일하는 절차와 WP 42개. 특정 기술은 정하지 않음','The process and 42 work products, without prescribing technology'))}
 ${row(t('위험을 볼 때','Risk is rated for'),t('제품의 용도와 사용 환경에 맞춰 평가','The product\'s purpose and conditions of use'),t('소유자, 운전자, 주변 사람의 안전, 금전, 개인정보, 가용성','Safety, financial, privacy and availability impact on owners, operators and bystanders'),t('도로 이용자의 안전, 금전, 운행, 개인정보','Safety, financial, operational and privacy impact on road users'))}</table></div>
 <div class="ghero"><b>${t('24882를 지키면 CRA도 지킨 것입니까?','Does following 24882 mean we comply with the CRA?')}</b><p>${t('아닙니다. 초안이 짝지어 둔 EU 법은 CRA가 아니라 기계류 규정 (EU) 2023/1230입니다. CRA의 적합성 추정은 CRA용으로 관보에 인용된 표준에만 생깁니다(제27조 1항). 제품 등급 판정, 당국 신고(제14조), CE 마킹(제30조)은 CRA에 따라 따로 해야 합니다.','No. The draft is matched to the Machinery Regulation (EU) 2023/1230, not to the CRA. Presumption of conformity with the CRA comes only from standards cited in the Official Journal for the CRA (Art. 27(1)). Product classification, reporting to authorities (Art. 14) and CE marking (Art. 30) must be done separately under the CRA.')}</p></div>
 <h3 class="gsec">${t('24882는 무엇을 하라고 합니까?','What does 24882 ask you to do?')}</h3><p class="help">${t('공격 하나를 고르고 8단계를 따라가며 직접 막아 보십시오. 단계마다 할 일, 만들 WP, 이어지는 CRA 조항도 나옵니다. 공격과 피해는 이해를 돕기 위한 예시입니다.','Pick an attack and stop it yourself through the 8 stages. Each stage also shows what to do, the work products to create and the related CRA provisions. The attacks and damage are examples.')}</p><figure class="gfig i2fig" id="i2fig">${i2Stage()}</figure>
 <h3 class="gsec" id="i2mk">${t('24882 WP와 21434 WP는 어떻게 이어집니까?','How do the 24882 and 21434 work products map?')}</h3><p>${t('WP(work product, 작업산출물)는 일을 했다는 것을 보여 주는 결과물입니다. 21434로 만든 자료가 있으면 24882의 WP를 만들 때 활용할 수 있고, 그 대응 관계가 24882 부속서 D에 정리되어 있습니다. 이름표를 누르면 반대쪽에서 찾아 줍니다.','A work product (WP) is the result that shows the work was done. What you already have from 21434 can help you create the 24882 work products; Annex D of 24882 sets out the correspondence. Click a label to look it up from the other side.')}</p>
 <div class="ghero"><b>${t('활용한다고 자동으로 충족되지는 않습니다.','Reuse does not mean automatic compliance.')}</b><p>${t('21434는 자동차, 24882는 작업 기계가 대상이라 위험을 보는 기준이 다릅니다. 있는 자료를 바탕으로 쓰되 24882가 요구하는 내용이 다 있는지 확인하십시오.','21434 is about road vehicles and 24882 about working machines, so risk is judged differently. Build on what you have, then check that it covers everything 24882 asks for.')}</p></div>
 <div id="i2map">${i2Map()}</div>
 <p style="font-size:13px;color:var(--muted);margin-top:16px">${t('WP 번호와 대응 관계는 ISO/DIS 24882:2025 부속서 D를 따랐고, 이름과 설명은 이해를 돕기 위해 직접 쓴 것입니다. 정확한 문구는 ISO에서 구입한 표준으로 확인하십시오.','WP numbers and their correspondence follow Annex D of ISO/DIS 24882:2025; names and descriptions are written by this site to aid understanding. Check the exact wording in the standards available from ISO.')} (${ASOF()})</p>`;
 return h+SRCS([[ISO,t('ISO 24882 (ISO, 진행 단계와 구매)','ISO 24882 (ISO, stage and purchase)'),''],['https://www.iso.org/standard/70918.html',t('ISO/SAE 21434:2021 (ISO, 구매)','ISO/SAE 21434:2021 (ISO, purchase)'),'']])}
document.addEventListener('click',e=>{const b=e.target.closest('[data-i2v],[data-i2k],[data-i2o],[data-i2r],[data-i2g],[data-i2s],[data-i2d],[data-i2f],[data-i2j],[data-i2x]');if(!b)return;const D=b.dataset;
 if(D.i2v){const nx=b.closest('.i2act');I2V=D.i2v;return i2Draw(nx?'#i2act [data-i2o]':`.i2b [data-i2v="${I2V}"]`)}
 if(D.i2k){I2K=D.i2k;return i2Draw(`.i2kr [data-i2k="${I2K}"]`)}
 if('i2o' in D)return i2Play();
 if('i2s' in D)return i2Fin(document.querySelector('#i2fig .i2sv'),++I2N);
 if(D.i2g){const g=+D.i2g;return i2Run(g,!i2Ok(I2V)&&!matchMedia('(prefers-reduced-motion:reduce)').matches)}
 if('i2r' in D){I2O.delete(i2At(I2V)?I2K+I2V:I2V);return i2Draw('#i2act [data-i2o]')}
 if(D.i2d){I2D=D.i2d;I2F='all';I2Q=''}else if(D.i2f)I2F=D.i2f;else if('i2x' in D){I2F='all';I2Q=''}else{const[d,q]=D.i2j.split('|');I2D=d;I2F='all';I2Q='WP-'+q}
 $('i2map').innerHTML=i2Map();if(D.i2j)$('i2mk').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});
 const g=D.i2d?`[data-i2d="${I2D}"]`:D.i2f?`[data-i2f="${I2F}"]`:D.i2j?`[data-i2d="${I2D}"]`:'#i2q',x=$('i2map').querySelector(g);if(x)x.focus({preventScroll:true})});
document.addEventListener('input',e=>{if(e.target.id!=='i2q')return;I2Q=e.target.value;$('i2l').innerHTML=i2List()});
const ABBR=()=>[
 ['CRA','Cyber Resilience Act',t('사이버 복원력법. Regulation (EU) 2024/2847','Regulation (EU) 2024/2847'),'art-1',''],
 ['CE','Conformité Européenne',t('EU 요구사항을 지켰다는 표시. 제품에 붙임','Marking showing conformity with EU requirements'),'art-30',''],
 ['DoC','EU declaration of conformity',t('EU 적합성 선언서. 제조사가 요구사항을 지켰다고 선언하는 문서','Manufacturer\'s declaration that requirements are met'),'art-28',''],
 ['SBOM','Software bill of materials',t('소프트웨어 자재 명세서. 제품에 든 구성요소와 의존성 목록','List of components and dependencies in the product'),'anx-I','s2'],
 ['RDPS','Remote data processing solution',t('원격 데이터 처리. 제조사가 만들거나 맡겨 만든 것으로, 없으면 제품의 어떤 기능이 안 되는 원격 처리(서버, 클라우드 등)','Remote processing, designed by or for the manufacturer, without which the product cannot perform one of its functions'),'art-3',2],
 ['CSIRT','Computer security incident response team',t('컴퓨터 보안 사고 대응팀. 회원국마다 「조정자 CSIRT」가 신고를 받음','Incident response team; each Member State has a coordinator CSIRT'),'art-14',''],
 ['ENISA','EU Agency for Cybersecurity',t('EU 사이버보안청. 단일 보고 플랫폼 운영','Runs the single reporting platform'),'art-16',''],
 ['SRP','Single reporting platform',t('단일 보고 플랫폼. 제14조 신고를 넣는 곳','Where Art. 14 reports are filed'),'art-16',''],
 ['CVD','Coordinated vulnerability disclosure',t('조정된 취약점 공개. 신고 받은 취약점을 고친 뒤 공개하는 정책','Policy for receiving, fixing and then disclosing vulnerabilities'),'anx-I','s2'],
 ['CDIA','Cybersecurity development interface agreement',t('사이버보안 개발 인터페이스 협약. 제작사와 부품사가 보안 업무를 나누는 약속으로, CRA 의무가 아닌 권장 문서','Agreement splitting security tasks between OEM and supplier. Recommended, not required by the CRA'),'art-13',5],
 ['EUCC','EU Common Criteria scheme',t('유럽 공통평가기준 사이버보안 인증 체계 (Regulation (EU) 2019/881에 따름)','European Common Criteria certification scheme under Regulation (EU) 2019/881'),'art-27',9],
 ['NB','Notified body',t('인증기관. 회원국이 지정해 집행위원회에 통보한 적합성 평가 기관','Conformity assessment body notified by a Member State'),'art-43',''],
 ['NANDO','New Approach Notified and Designated Organisations',t('인증기관 목록을 볼 수 있는 집행위원회 정보 시스템','Commission database listing notified bodies'),'art-43',2],
 ['MSA','Market surveillance authority',t('시장 감시 당국. 제품을 점검하고 회수 등을 명령','Checks products and can order recalls'),'art-52',''],
 ['ADCO','Administrative cooperation group',t('시장 감시 당국의 행정협력그룹','Administrative cooperation group of market surveillance authorities'),'art-52',15],
 ['OJ','Official Journal of the EU',t('EU 관보. 법과 인용 표준이 여기에 실림','Where laws and cited standards are published'),'',''],
 ['hEN','Harmonised standard',t('조화 표준. 관보에 인용되면 적합성 추정','Gives presumption of conformity once cited in the OJ'),'art-27',1],
 ['NIS2','Directive (EU) 2022/2555',t('네트워크 정보 보안 지침 2. 필수, 중요 기관의 사이버보안 의무','Cybersecurity duties for essential and important entities'),'',''],
 ['RED','Radio Equipment Directive 2014/53/EU',t('무선기기지침. 무선 기기의 사이버보안은 위임규정 2022/30으로 먼저 적용 중','Radio equipment; cybersecurity applies via Delegated Reg. 2022/30'),'',''],
 ['FOSS','Free and open-source software',t('무료 오픈소스 소프트웨어. 소스 코드를 공개하고 누구나 자유롭게 쓰고, 고치고, 다시 나눌 수 있게 한 소프트웨어','Software whose source code is openly shared and that anyone may freely use, modify and redistribute'),'art-3',48],
 ['SME',t('중소기업','Small and medium-sized enterprises'),t('영세기업, 소기업, 중기업. 지원 조치가 있고, 영세기업과 소기업은 일부 과징금이 면제됨','Micro, small and medium-sized enterprises. Support measures apply, and micro and small enterprises are exempt from some fines'),'art-33','']];
function termsData(){
 const x=LAWI()['art-3'],K=LAWKO()['art-3']||[];const out=[];
 x.p.forEach((l,i)=>{const m=l.match(/^\((\d+)\)\s*[‘'"]([^’'"]+)[’'"]\s*(?:means\s*)?(.*)$/);if(!m)return;const Z=m[1]==='19'?l.match(/^\(19\)\s*(.*?)\s+mean,?\s*(.*)$/):null,kz=Z?(K[i]||'').match(/^\(19\)\s*(.*?)(?:이란|란)\s*(.*)$/):null;if(Z){out.push({ty:'def',n:19,en:Z[1].replace(/[‘’]/g,''),ko:kz?kz[1].replace(/[「」]/g,''):'',d:LG==='ko'&&kz?kz[2]:Z[2].replace(/;$/,''),id:'art-3',p:'19'});return}const k=(K[i]||'').match(/^\(\d+\)\s*「([^」]+)」(?:이란|란)\s*(.*)$/);
  out.push({ty:'def',n:+m[1],en:m[2],ko:k?k[1]:'',d:LG==='ko'&&k?k[2]:m[3].replace(/[;.]$/,''),id:'art-3',p:m[1]})});
 ABBR().forEach(a=>out.push({ty:'abbr',en:a[0],ko:'',full:a[1],d:a[2],id:a[3],p:a[4]}));return out}
function termsList(){const q=TERMQ.trim().toLowerCase();const D=termsData().filter(x=>(TERMF==='all'||x.ty===TERMF)&&(!q||[x.en,x.ko,x.full||'',x.d].join(' ').toLowerCase().includes(q)));
 if(!D.length)return `<p class="empty">${t('찾는 용어가 없습니다.','No matching terms.')}</p>`;
 return D.map(x=>`<div class="term"><h4>${x.ty==='abbr'?esc(x.en)+`<small>${esc(x.full)}</small>`:(LG==='ko'&&x.ko?esc(x.ko)+`<small>${esc(x.en)}</small>`:esc(x.en))}</h4><p>${esc(x.d)} ${x.id?RF(x.id,x.p,x.id==='art-3'?t('제3조 ('+x.p+')','Art. 3('+x.p+')'):refShort(x.id,x.p)):''}</p></div>`).join('')}
function refShort(id,p){const n=id.slice(4);if(id.startsWith('anx'))return t('부속서 '+n,'Annex '+n);return p&&/^\d+$/.test(String(p))?t(`제${n}조 ${p}항`,`Art. ${n}(${p})`):t(`제${n}조`,`Art. ${n}`)}
function termsHTML(){const n=termsData(),a=n.filter(x=>x.ty==='abbr').length;
 return `<h2>${t('용어집','Glossary')}</h2><p class="lead">${t(`CRA 제3조의 정의 ${n.length-a}개와 자주 쓰는 약어 ${a}개입니다. 정의는 원문을 우리말로 옮긴 비공식 번역입니다.`,`${n.length-a} definitions from Article 3 and ${a} common abbreviations.`)}</p>
 <div class="lsearch"><input type="search" id="termq" value="${esc(TERMQ)}" placeholder="${t('용어 찾기 (예: 지원 기간, SBOM, manufacturer)','Find a term (e.g. support period, SBOM)')}" aria-label="${t('용어 찾기','Find a term')}"></div>
 <div class="tfil">${[['all',t('전체','All')],['def',t('제3조 정의','Art. 3 definitions')],['abbr',t('약어','Abbreviations')]].map(([k,l])=>`<button data-tf="${k}" aria-pressed="${TERMF===k}">${l}</button>`).join('')}</div>
 <div class="tlist" id="tlist">${termsList()}</div>`}
function asideGuide(){return `<div class="box"><h3>${t('CRA 알아보기','About the CRA')}</h3><ul>
 <li><a href="#guide">${t('개요: 그림으로 보는 CRA','Overview in pictures')}</a></li><li><a href="#law">${t('원문: 조항별 읽기와 찾기','Text: read and search')}</a></li><li><a href="#roles/mfr">${t('역할별 의무','Obligations by role')}</a></li><li><a href="#refs">${t('하위 규정과 해석','Acts and guidance')}</a></li><li><a href="#stds">${t('표준 현황','Standards status')}</a></li><li><a href="#iso24882">${t('ISO 24882 알아보기','Understanding ISO 24882')}</a></li><li><a href="#terms">${t('용어집','Glossary')}</a></li><li><a href="#tools">${t('도구 모음','Tools')}</a></li><li><a href="#faq">${t('자주 묻는 질문','FAQ')}</a></li></ul></div>
 <div class="box"><h3>${t('알아 두기','Good to know')}</h3><ul><li>${t('이 사이트는 이해를 돕기 위한 참고용이며 법률 자문이 아닙니다.','This site is for reference only and is not legal advice.')}</li><li>${t('하위 규정과 표준 현황은 자주 바뀝니다.','Acts and standards change often.')} ${ASOF()}.</li></ul></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tf]');if(!b)return;TERMF=b.dataset.tf;document.querySelectorAll('[data-tf]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.tf===TERMF));const l=$('tlist');if(l)l.innerHTML=termsList()});
document.addEventListener('input',e=>{if(e.target.id!=='termq')return;TERMQ=e.target.value;const l=$('tlist');if(l)l.innerHTML=termsList()});

const start=d=>{load(d);chrome();route()};
start(null);
}
