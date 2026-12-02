import { LegalLayout, LegalSection } from "@/components/LegalLayout";

const Support = () => (
  <LegalLayout title="고객센터">
    <LegalSection heading="문의하기">
      <p>앱을 쓰다가 막히거나 궁금한 점이 있으면 이메일로 알려 주세요.</p>
      <p className="rounded-xl bg-surface-muted px-4 py-3">
        <span className="font-bold text-foreground">nexdamcs@gmail.com</span>
        <br />
        평일 10:00~17:00 (점심시간 12:00~13:00 제외, 주말·공휴일 휴무)
        <br />
        보통 하루 안에 답변드려요.
      </p>
    </LegalSection>

    <LegalSection heading="제휴 서비스 안내">
      <p>
        이 앱은 생활·쇼핑 키워드를 파트너사 검색으로 이어 주는 서비스예요. 파트너 사이트로
        이동하면 상품 결제·배송·교환·환불은 그 파트너사에서 진행돼요.
      </p>
      <p>
        결제와 배송 문의는 구매한 파트너사의 고객센터로 연락해 주세요. 이마트몰, 롯데온,
        하이마트, 리퍼연구소, 샥즈, 레노버, 대상웰라이프, 풀무원, CJ더마켓, 아이허브, G마켓,
        옥션, woot!, 렌즈뱅크, 클리오, Surfshark, NordVPN, ExpressVPN, 앱스토리몰 모두 각자
        고객센터를 운영하고 있어요.
      </p>
      <p>
        파트너에 따라 앱에서 넣은 검색어가 검색 결과 화면에 그대로 담기는 곳도 있고, 파트너사
        첫 화면으로 이동하는 곳도 있어요. 버튼에 ‘검색어 찾기’와 ‘혜택 보기’로 표시해 두었어요.
      </p>
    </LegalSection>

    <LegalSection heading="광고·제휴 고지" id="notice">
      <p>
        이 앱의 파트너 링크는 링크프라이스 제휴 마케팅 링크예요. 링크를 거쳐 구매가 이뤄지면
        생활혜택모아는 파트너사로부터 수수료를 받아요.
      </p>
      <p>
        이용자가 내는 금액은 파트너사 사이트에 표시된 금액과 같아요. 앱은 가격을 따로 더하거나
        바꾸지 않아요.
      </p>
    </LegalSection>

    <LegalSection heading="자주 묻는 질문">
      <p>
        <span className="font-bold text-foreground">Q. 앱에서 가격을 보여 주나요?</span>
        <br />
        가격은 파트너사마다, 행사마다 계속 바뀌어서 앱에 표시하지 않아요. 검색 결과 화면에서
        확인할 수 있어요.
      </p>
      <p>
        <span className="font-bold text-foreground">Q. 로그인이나 결제를 앱에서 하나요?</span>
        <br />
        아니요. 앱은 검색어를 정리해 파트너사로 넘겨 주기만 해요.
      </p>
      <p>
        <span className="font-bold text-foreground">Q. 어떤 키워드를 넣으면 되나요?</span>
        <br />
        상품 이름이나 종류를 그대로 넣으면 돼요. 예를 들어 ‘무선이어폰’, ‘건강식품’, ‘생수’처럼
        쓰면 파트너사 검색 결과로 이어져요.
      </p>
    </LegalSection>
  </LegalLayout>
);

export default Support;
