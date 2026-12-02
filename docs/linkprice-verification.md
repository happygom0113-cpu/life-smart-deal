# 링크프라이스 머천트 신청·딥링크 검증 기록

- 확인 시각: 2026-12-02 22:2x~23:0x, 2026-12-03 00:0x~00:3x (KST)
- 계정: `arcana60` / 사이트 `arcana_60` (제휴코드 `A100704225`) · `https://ac.linkprice.net`
- 방식: 어필리에이트 센터에서 **자동승인 머천트 13곳 신청**, 19곳 대표 링크·딥링크를
  실제 서버로 호출해 리다이렉트와 검색어 전달을 확인했어요.
  (브라우저 확인: G마켓 검색결과 · 아이허브 홈/검색)

## 1. 이번에 자동승인 신청한 곳 (13)

| 파트너 | 코드 | 결과 |
|---|---|---|
| 클리오 | clubclio | 승인 요청 완료 |
| 렌즈뱅크 | lensbank | 승인 요청 완료 |
| 네이처리퍼블릭 | naturerep | 승인 요청 완료 (2026-12-03 앱에서 제외) |
| 대상웰라이프 | dswellife | 승인 요청 완료 |
| CJ더마켓 | cjbrand | 승인 요청 완료 |
| #풀무원 | pulmuone | 승인 요청 완료 |
| 아이허브 | iherb | 승인 요청 완료 |
| 샥즈 공식 온라인스토어 | shockzkr | 승인 요청 완료 |
| G마켓 | gmarket | 승인 요청 완료 |
| 옥션 | auction | 승인 요청 완료 |
| 레노버코리아 | lenovo | 승인 요청 완료 |
| 뉴퍼마켓 | newper | 승인 요청 완료 (2026-12-03 앱에서 제외) |
| 이마트인터넷쇼핑몰 | emart | 승인 요청 완료 (자동승인, 2026-12-03) |
| 롯데온 | lotteon | 승인 요청 완료 (자동승인, 2026-12-03) |
| woot | woot | 승인 요청 완료 |

이전에 승인돼 있던 6곳(하이마트·리퍼연구소·앱스토리몰·Surfshark·NordVPN·ExpressVPN)과
합쳐 **19곳**을 앱에 넣었어요.

## 2. 딥링크 변환 결과 (제휴 클릭 주소)

| 파트너 | 클릭 주소 틀 | 목적지에 검색어가 실리는지 |
|---|---|---|
| 하이마트 | `https://lpweb.kr/click.php?m=himart&a=A100704225&l=9999&l_cd1=3&l_cd2=0&tu=` | ✅ `url=…/app/search/totalSearch?query=노트북` |
| 리퍼연구소 | `https://lase.kr/click.php?m=refurlab&a=A100704225&l=0000` | ❌ 딥링크 미지원 → 첫 화면 |
| 샥즈 | `https://lase.kr/click.php?m=shockzkr&…&tu=` | ✅ `shokz.co.kr/shop/search.php?q=이어폰` |
| 레노버 | `https://lase.kr/click.php?m=lenovo&…&tu=` | ✅ `lenovo.com/kr/ko/search?text=노트북` |
| 대상웰라이프 | `https://lase.kr/click.php?m=dswellife&…&tu=` | ✅ `wellife.co.kr/products/result?query=홍삼` |
| 풀무원 | `https://lase.kr/click.php?m=pulmuone&…&tu=` | 검색 주소 미확인 → 첫 화면 |
| CJ더마켓 | `https://lase.kr/click.php?m=cjbrand&…&tu=` | ✅ `cjthemarket.com/the/search?searchWord=김치` |
| 아이허브 | `https://lase.kr/click.php?m=iherb&…&tu=` | ⚠️ 검색 딥링크는 오류 페이지 → 첫 화면 |
| G마켓 | `https://lase.kr/click.php?m=gmarket&…&tu=` | ✅ `target-url=browse.gmarket.co.kr/search?keyword=노트북` |
| 옥션 | `https://lase.kr/click.php?m=auction&…&tu=` | ✅ `target-url=auction.co.kr/n/search?keyword=노트북` |
| 뉴퍼마켓 | `https://linkmoa.kr/click.php?m=newper&…&tu=` | ✅ `newpermarket.com/product/search?keyword=생수` (앱에서 제외) |
| woot | `https://lase.kr/click.php?m=woot&…&tu=` | 검색 주소 미확인 → 첫 화면 |
| 렌즈뱅크 | `https://lase.kr/click.php?m=lensbank&…&tu=` | ✅ `rd.lensbank.com/?s=렌즈` |
| 네이처리퍼블릭 | `https://linkmoa.kr/click.php?m=naturerep&…&tu=` | ✅ `naturerepublic.com/goods/goods/search?kwd=선크림` (앱에서 제외) |
| 이마트몰 | `https://lase.kr/click.php?m=emart&…&tu=` | ⚠️ 검색어는 SSG 게이트까지 전달되지만 최종 랜딩은 `emart.ssg.com` 첫 화면 |
| 롯데온 | `https://lase.kr/click.php?m=lotteon&…&tu=` | ✅ `lotteon.com/csearch/search/search?render=search&q=노트북&mallId=1&sort=ranking` (제휴 파라미터 `ch_no`·`ch_mem_no` 붙어 상품 목록 노출) |
| 클리오 | `https://lase.kr/click.php?m=clubclio&…&tu=` | 검색 주소 미확인 → 첫 화면 |
| Surfshark | `https://lase.kr/click.php?m=surfshark&…&tu=` | 해당 없음(구독) |
| NordVPN | `https://lase.kr/click.php?m=nordvpn2&a=A100704225&l=0000` | 해당 없음(구독) |
| ExpressVPN | `https://lase.kr/click.php?m=exvpn&…&tu=` | 해당 없음(구독) |
| 앱스토리몰 | `https://lase.kr/click.php?m=cappstory&…&tu=` | 검색 주소 미확인 → 첫 화면 |

## 3. 실제 호출로 확인한 것

- 19곳 모두 `click.php` → 파트너사 게이트(`/linkprice/gateway`, `/common/lpfront`,
  `ipfront.jsp` 등)를 거쳐 목적지로 200 응답 (아이허브·NordVPN은 Cloudflare가 curl을 403으로
  막지만 브라우저에서는 정상).
- **G마켓**: 브라우저에서 제휴 주소로 열어 `G마켓 - 노트북 검색결과`
  (`https://www.gmarket.co.kr/n/search?keyword=노트북`) 랜딩 확인 → 실제 상품 목록 노출.
- **아이허브**: 제휴 파라미터가 붙은 **검색** 주소(`/search?kw=비타민&clickref=…`)는
  `iHerb.com - Error / Something Went Wrong`이 떠요. 파라미터 없는 검색 주소는 정상,
  제휴 파라미터가 붙은 **홈** 주소는 정상(utm_source=linkprice1). → 앱에서는 홈으로 연결.
- **하이마트**: 제휴 주소가 `ipfront.jsp`에서 앱 설치 유도 스크립트를 먼저 실행하고,
  앱이 없으면 `http://www.e-himart.co.kr`로 떨어져요. 토스 웹뷰에서도 같은 화면을 볼 수
  있으니 검수 시 한 번 확인이 필요해요.

### 2026-12-03 추가 확인 (이마트몰·롯데온)

- 두 곳 모두 `ac.linkprice.net`에서 **자동승인 신청 → 즉시 승인완료**를 확인했어요.
  대표 링크 도메인은 통일해서 `lase.kr`로 받았어요.
  - 이마트몰: `https://lase.kr/click.php?m=emart&a=A100704225&l=0000`
  - 롯데온: `https://lase.kr/click.php?m=lotteon&a=A100704225&l=0000`
- **이마트몰 검색 딥링크**: `click.php`가 302로
  `http://m.emart.ssg.com/channel/affiliate.ssg?…&redirect_url=https://emart.ssg.com/search.ssg?query=노트북&gateYn=Y…`
  까지 넘기는 것은 확인했는데, 이 데스크톱 브라우저에서는 최종 랜딩이 `emart.ssg.com`
  첫 화면이었어요. `redirect_url`이 인코딩되지 않아 `&` 뒤가 잘리는 것으로 보여요.
  모바일 웹뷰에서는 다를 수 있지만 확인하지 못했으므로 앱에서는 첫 화면으로만 연결했어요.
  (이마트몰 자체 검색 주소 `https://emart.ssg.com/search.ssg?query=노트북`은 브라우저에서
  정상 동작하는 것을 확인했어요.)
- **롯데온 검색 딥링크**: `platform` 값을 넣지 않으면 롯데온이 접속 기기에 맞춰 붙여 줘요
  (`platform=pc`가 자동 추가되는 것 확인). 제휴 파라미터가 붙은 검색 결과 페이지가
  실제 상품 목록과 함께 열려서 검색어 전달까지 확인했어요.
- **유의**: 이마트몰은 머천트 정보에 "모바일 웹 랜딩 시 생성되는 ‘앱으로 가기’ 버튼을 누르면
  실적 미인정"이라고 적혀 있어요. 롯데온은 "롯데온 앱에서 구매한 실적은 미인정"이에요.
  앱에서는 두 곳 모두 웹으로 열리지만, 사용자가 중간에 앱으로 넘어가 구매하면 커미션이
  빠질 수 있어요.

## 4. 수익·정산 관련으로 알아 둘 것

- **실적 인정 범위가 앱에서 끊기는 곳이 있어요.** 뉴퍼마켓·네이처리퍼블릭은 머천트 정보의
  실적인정범위가 `PC O / MOBILE O / APP(AOS) X / APP(IOS) X`예요. 토스 미니앱은 앱 안의
  웹뷰라, 방문이 APP으로 잡히면 커미션이 인정되지 않을 수 있어요. 그래서 2026-12-03에
  이 두 곳을 빼고 이마트몰·롯데온을 넣었어요. 이마트몰은 4개 모두 O, 롯데온은
  `PC O / MOBILE O / APP X`예요. 하이마트도 4개 모두 O.
- 커미션 지급은 대부분 `구매 월 기준 익익월 6일`, 광고효과인정기간은 하이마트 0일,
  이마트몰 0일, 롯데온 0일이에요. 이마트몰은 배송 완료 월 기준 익익월 6일 지급이에요.
- 대표 링크 도메인은 `lase.kr`로 통일했어요. 딥링크 변환기가 다른 도메인을 준 하이마트
  (`lpweb.kr`)만 그대로 썼고, 2026-12-03 추가한 이마트몰·롯데온도 `lase.kr`로 받았어요.

## 5. 2026-12-03 19개 링크 전수 브라우저 검증 (모바일 화면 기준)

- 확인 시각: 2026-12-02 23:20 ~ 2026-12-03 00:00 (KST)
- 방식: `deals.ts`의 `buildDealUrl()`이 실제로 만드는 주소를 **안드로이드 크롬 UA(390×844)**
  브라우저로 하나씩 열어 리다이렉트를 끝까지 따라가고, 최종 랜딩 URL·페이지 제목·본문(상품목록)을
  확인했어요. 헤드리스 브라우저를 봇 차단하는 곳(G마켓·옥션·이마트몰·아이허브·NordVPN·클리오)은
  실제 데스크톱 크롬으로 다시 열어 확인했어요.
- 확인 스크린샷: `linkcheck/shots/*.png`, 원본 DOM 텍스트: `linkcheck/*.txt`

### 19곳 결과

| 파트너 | 앱이 보내는 목적지 | 최종 랜딩 | 판정 |
|---|---|---|---|
| 하이마트 | `/app/search/totalSearch?query=노트북` | `m.e-himart.co.kr/app/search/nativeTotalSearch?...query=노트북` — 상품 목록 | ✅ 검색 유지 |
| 리퍼연구소 | 첫 화면(l=0000) | `m.refurlab.com/?utm_source=linkprice…` — 상품 목록 | ✅ |
| 샥즈 | 첫 화면으로 변경 | `shokz.co.kr` — "샥즈 공식 홈페이지" 메인(제품 라인업) | ✅ (수정) |
| 레노버 | `/kr/ko/search?text=노트북` | `lenovo.com/kr/ko/search?text=노트북&clickid=…` — 제품(306) | ✅ |
| 대상웰라이프 | `/products/result?query=홍삼` | `wellife.co.kr/products/result?query=홍삼` — '홍삼'검색결과 총 34개 상품 | ✅ |
| 풀무원 | 첫 화면 | `shop.pulmuone.co.kr` — 공식몰 메인 | ✅ |
| CJ더마켓 | 첫 화면으로 변경 | `www.cjthemarket.com/mo/gate/gateWay…` — **CJ더마켓 앱 설치 확인 안내** | ⚠️ 제휴 게이트 고정 |
| 아이허브 | 첫 화면 | `kr.iherb.com/?utm_source=linkprice1…` — iHerb 메인 | ✅ (Cloudflare 대기 후 로드) |
| 이마트몰 | 첫 화면 | `emart.ssg.com/?ckwhere=e_linkprice2` — 이마트몰 메인 | ✅ |
| G마켓 | `/search?keyword=생활용품` | `m.gmarket.co.kr/n/search?keyword=생활용품` — 검색 결과(실브라우저 확인) | ✅ |
| 옥션 | `/n/search?keyword=생활용품` | `www.auction.co.kr/n/search?keyword=생활용품` — 534,407개 검색 결과 | ✅ |
| 롯데온 | `/csearch/search/search?…q=생활용품` | `lotteon.com/csearch/…q=생활용품…ch_no=…` — 상품 목록 | ✅ |
| woot! | 첫 화면 | `woot.com/?utm_source=Linkprice…` — 메인 | ✅ |
| 렌즈뱅크 | `/ ?s=렌즈&post_type=product` | `rd.lensbank.com/?s=렌즈&post_type=product` — 상품 40개 | ✅ (수정) |
| 클리오 | 첫 화면 | `clubclio.co.kr/` — 클럽클리오 메인(실브라우저) | ✅ |
| Surfshark | 첫 화면 | `surfshark.com/ko?utm_source=impact…` — 메인 | ✅ |
| NordVPN | 대표 링크(l=0000) | `nordvpn.com/ko/special/` — 사이버먼데이 특가 페이지 | ⚠️ 머천트 지정 랜딩 |
| ExpressVPN | 첫 화면 | `expressvpn.com/?irclickid=…` — 메인 | ✅ |
| 앱스토리몰 | 첫 화면 | `m.c.appstory.co.kr/` — 앱스토리몰 메인 | ✅ |

### 이번에 고친 곳

1. **샥즈(`shockzkr`) — 사용자가 지적한 문제**
   - 원인: 샥즈 자체 검색엔진이 **모델명(오픈런·오픈닷·오픈핏)만** 찾아요. 기본 검색어
     `이어폰`으로 `/shop/search.php?q=이어폰`을 열면 제목은 "상품 검색 결과"지만 본문이
     **제품(0) / "검색 결과가 없습니다"** 인 빈 페이지가 떠요.
   - 수정: 단일 브랜드 공식몰이라 검색을 붙일 이유가 없어 `defaultKeyword: null`, `search: null`로
     바꿔 **무조건 공식 메인(`https://shokz.co.kr`)** 으로 보내고 카드 버튼은 `혜택 보기`가 되게 했어요.
   - 수정 후 확인: 제휴 주소가 `shokz.co.kr/?im_ref=…&utm_source=krimpact…`로 302 후
     "샥즈 공식 홈페이지 | 오픈형 이어폰 · 골전도 이어폰" 메인(오픈닷 2·오픈핏 프로·오픈런 프로 2
     라인업)에 정상 착지.
2. **CJ더마켓(`cjbrand`)**
   - 검색 주소 `/the/search?searchWord=김치`는 모바일에서 검색어를 받지 못해 검색 결과 없이
     검색 첫 화면만 떠요. 게다가 제휴 클릭은 모바일에서 항상 `mo/gate/gateWay`(앱 설치 확인)를 거쳐요.
   - 수정: `search: null`, `defaultKeyword: null`로 바꿔 "김치 찾기" 대신 `혜택 보기`로 표시.
     (앱 설치 안내 페이지는 CJ 제휴 랜딩 자체라 URL로 우회할 수 없어요 — 6. 참고)
3. **렌즈뱅크(`lensbank`)**
   - `/ ?s=렌즈`만으로는 렌즈뱅크 블로그 글(쿠폰 이벤트)만 검색되고 상품은 안 나와요.
   - 수정: `https://rd.lensbank.com/?s={kw}&post_type=product` — 상품 40개(바슈롬 소프렌즈 등) 노출 확인.

### 그대로 둔 곳과 이유

- **NordVPN**: `m=nordvpn2`는 딥링크(`tu=`)를 지원하지 않아요. `tu=`를 붙여도 무시하고 항상
  `nordvpn.com/special/`(제휴 전용 특가 페이지)로 보내요. 구독 상품이라 특가 페이지가 곧 혜택이라
  그대로 뒀어요.
- **CJ더마켓**: 위와 같이 CJ 쪽 제휴 게이트가 모바일에서 앱 설치 안내를 띄워요. 같은 CJ 주소를
  `m.cjthemarket.com`으로 바꿔도 게이트가 다시 `mo/gate`로 감싸서 우회가 안 돼요.
- **클리오**: 제휴 게이트가 모바일에서 `intent://clio_host…package=witplus.clio.starter`로
  클리오 앱을 먼저 열려고 해요. 헤드리스 브라우저에서는 빈 화면이지만 실제 크롬에서는
  `clubclio.co.kr` 메인으로 정상 착지하는 것을 확인했어요. (`l=0000` 대표 링크도 동일)
- **G마켓·옥션·이마트몰**: 헤드리스 브라우저는 봇 확인 페이지(`잠시만 기다리십시오`,
  `접속이 잠시 제한되었습니다`)로 보내지만, 실제 브라우저에서는 검색 결과/메인이 정상으로 떠요.
- **아이허브**: Cloudflare 확인 페이지를 5~10초 기다리면 제휴 파라미터가 붙은 메인이 정상 로드돼요.
