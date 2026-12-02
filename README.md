# 생활혜택모아 (lifedeal)

생활·쇼핑 키워드 하나로 링크프라이스 제휴 파트너 19곳의 **검색 화면**으로 이어 주는
앱인토스(Apps in Toss) 미니앱이에요. `travel-smart-deal`(여행최저가)에서 심사를 통과한
구조 — SDK 3.12.0, 최상단 `광고·제휴` 띠, 토스 스타일 라이트 UI, 16:9 실사 카드 + `AD` 배지,
`Device.openURL` 이동 확인 창 — 를 그대로 이어받았어요.

- 스택: React 18 · Vite 5 · TypeScript 5 · Tailwind CSS 3 · shadcn/ui
- SDK: `@apps-in-toss/web-framework` 3.12.0 (`apps-in-toss.config.ts`)
- 콘솔 appName(임시): **`lifedeal`** — 콘솔에 앱을 등록할 때 앱 이름과 함께 확정하면 돼요.
  화면에 보이는 이름은 `생활혜택모아`이고, 이름을 바꾸려면 `src/pages/Index.tsx`의
  푸터와 `index.html`만 고치면 돼요.

## 하는 일

1. 히어로의 인기 검색어 칩(`무선이어폰`·`노트북`·`건강식품`·`생수`·`선크림`·`렌즈`)을 누르거나
   검색창에 상품명을 넣습니다.
2. 분야 탭(가전·IT / 식품·건강 / 종합쇼핑 / 뷰티·생활 / 디지털 구독)으로 파트너를 좁힙니다.
3. 카드를 누르면 이동 확인 창에서 **어디로, 어떤 검색어로** 가는지 확인하고
   `Device.openURL`로 파트너사 검색 결과를 엽니다.

앱은 가격을 만들거나 비교하지 않아요. 검색어만 파트너사로 넘기고, 가격·재고·배송·환불은
모두 파트너사가 정해요. **가짜 가격·할인율·"최저가 비교" 문구는 넣지 않았습니다.**

## 파트너 19곳 (2026-12-03 링크프라이스 `arcana_60` / 제휴코드 `A100704225`)

| 분야 | 파트너 | 링크프라이스 코드 | 상태 | 앱에서 넘기는 검색어 |
|---|---|---|---|---|
| 가전·IT | 하이마트 | himart | 승인완료 | `totalSearch?query=` ✅ |
| 가전·IT | 리퍼연구소 | refurlab | 승인완료 | 없음 (첫 화면) |
| 가전·IT | 샥즈 | shockzkr | 자동승인 신청→승인 | `shop/search.php?q=` ✅ |
| 가전·IT | 레노버 | lenovo | 자동승인 신청→승인 | `search?text=` ✅ |
| 식품·건강 | 대상웰라이프 | dswellife | 자동승인 신청→승인 | `products/result?query=` ✅ |
| 식품·건강 | 풀무원 | pulmuone | 자동승인 신청→승인 | 없음 (첫 화면) |
| 식품·건강 | CJ더마켓 | cjbrand | 자동승인 신청→승인 | `the/search?searchWord=` ✅ |
| 식품·건강 | 아이허브 | iherb | 자동승인 신청→승인 | 없음 (첫 화면, 아래 참고) |
| 식품·건강 | 이마트몰 | emart | 자동승인 신청→승인 | 없음 (첫 화면, 아래 참고) |
| 종합쇼핑 | G마켓 | gmarket | 자동승인 신청→승인 | `browse…/search?keyword=` ✅ |
| 종합쇼핑 | 옥션 | auction | 자동승인 신청→승인 | `n/search?keyword=` ✅ |
| 종합쇼핑 | 롯데온 | lotteon | 자동승인 신청→승인 | `csearch/search?q=` ✅ |
| 종합쇼핑 | woot! | woot | 자동승인 신청→승인 | 없음 (첫 화면) |
| 뷰티·생활 | 렌즈뱅크 | lensbank | 자동승인 신청→승인 | `?s=` ✅ |
| 뷰티·생활 | 클리오 | clubclio | 자동승인 신청→승인 | 없음 (첫 화면) |
| 디지털 구독 | Surfshark | surfshark | 승인완료 | 없음 (첫 화면) |
| 디지털 구독 | NordVPN | nordvpn2 | 승인완료 | 없음 (첫 화면) |
| 디지털 구독 | ExpressVPN | exvpn | 승인완료 | 없음 (첫 화면) |
| 디지털 구독 | 앱스토리몰 | cappstory | 승인완료 | 없음 (첫 화면) |

- 2026-12-03에 뉴퍼마켓·네이처리퍼블릭을 이마트몰·롯데온으로 바꿨어요. 앞의 두 곳은
  머천트 실적인정범위가 `PC·MOBILE O / APP X`라 토스 웹뷰 방문이 앱으로 잡히면 커미션이
  빠질 수 있었어요. 이마트몰은 `PC·MOBILE·APP(AOS)·APP(IOS)` 네 가지가 모두 O이고,
  롯데온은 `PC·MOBILE O / APP X`이라 앱으로 넘어가면 실적이 잡히지 않아요.
  (자세한 조건은 [`docs/linkprice-verification.md`](docs/linkprice-verification.md))
- 앱인토스 금지 업종(렌터카·금융·병원·의료·재능중개)은 넣지 않았어요.
  링크프라이스 카탈로그의 렌터카 3곳(쏘카·도요타렌트카·제주패스), 금융 4곳, 숨고, udemy는 제외.
- 검증 기록은 [`docs/linkprice-verification.md`](docs/linkprice-verification.md)에 있어요.

## 개발

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # 검색 링크 생성·금지 업종·문구 검사 (15개)
npm run lint       # eslint (shadcn 경고만 남아요)
npm run build      # vite build + ait build → dist/, lifedeal.ait
npm run verify     # 번들에 가짜 가격·"최저가"·렌터카·window.open이 남았는지 검사
```

미리보기 캡처(390×844)는 `scripts/preview/shot_life.py`로 찍어요.
(playwright 설치 필요: `python3 -m pip install playwright`)

## 화면

- `/` 검색·분야 탭·파트너 카드
- `/terms` 이용약관
- `/privacy` 개인정보처리방침 (검색어 외 개인정보 미수집)
- `/support` 고객센터·제휴/환불 고지

## 문의

nexdamcs@gmail.com
