import { describe, expect, it } from "vitest";
import {
  buildDealUrl,
  canSearch,
  categories,
  dealCta,
  dealSummary,
  deals,
  keywordFor,
  withDirectionParticle,
} from "@/data/deals";

describe("파트너 링크", () => {
  it("모든 파트너 링크에 내 제휴 코드(A100704225)가 들어 있다", () => {
    for (const deal of deals) {
      expect(deal.affiliateBase).toContain("A100704225");
    }
  });

  it("검색 가능한 파트너는 검색어가 인코딩된 검색 주소로 이어진다", () => {
    const himart = deals.find((d) => d.id === "himart")!;
    const url = buildDealUrl(himart, "무선이어폰");
    expect(url.startsWith("https://lpweb.kr/click.php?m=himart&a=A100704225")).toBe(true);
    expect(url).toContain("tu=");
    // tu 값은 한 번 더 인코딩돼 있어요. (리다이렉트 때 한 번 풀리고, 그 안의 검색어가 살아 있어요)
    expect(decodeURIComponent(decodeURIComponent(url))).toContain(
      "https://www.e-himart.co.kr/app/search/totalSearch?query=무선이어폰",
    );
  });

  it("검색어가 비면 파트너별 기본 검색어를 쓴다", () => {
    const gmarket = deals.find((d) => d.id === "gmarket")!;
    expect(keywordFor(gmarket, "   ")).toBe("생활용품");
    const url = buildDealUrl(gmarket, "");
    expect(decodeURIComponent(decodeURIComponent(url))).toContain(
      "https://browse.gmarket.co.kr/search?keyword=생활용품",
    );
  });

  it("롯데온은 검색어가 붙은 검색 결과 주소로 이어진다", () => {
    const lotteon = deals.find((d) => d.id === "lotteon")!;
    expect(dealCta(lotteon, "생수")).toBe("‘생수’ 찾기");
    const url = buildDealUrl(lotteon, "생수");
    expect(url.startsWith("https://lase.kr/click.php?m=lotteon&a=A100704225")).toBe(true);
    expect(decodeURIComponent(decodeURIComponent(url))).toContain(
      "https://www.lotteon.com/csearch/search/search?render=search&q=생수&mallId=1&sort=ranking",
    );
  });

  it("이마트몰은 검색어 없이 첫 화면으로 이동한다", () => {
    const emart = deals.find((d) => d.id === "emart")!;
    expect(canSearch(emart, "생수")).toBe(false);
    expect(dealCta(emart, "생수")).toBe("혜택 보기");
    const url = buildDealUrl(emart, "생수");
    expect(url.startsWith("https://lase.kr/click.php?m=emart&a=A100704225")).toBe(true);
    expect(decodeURIComponent(url)).toContain("https://emart.ssg.com");
  });

  it("검색 주소가 없는 파트너는 첫 화면으로 이동한다", () => {
    const pulmuone = deals.find((d) => d.id === "pulmuone")!;
    expect(canSearch(pulmuone, "두부")).toBe(false);
    const url = buildDealUrl(pulmuone, "두부");
    expect(decodeURIComponent(decodeURIComponent(url))).toContain(
      "https://shop.pulmuone.co.kr",
    );
    expect(url).not.toContain("search");
  });

  it("대표 링크(l=0000)만 쓰는 파트너는 tu를 붙이지 않는다", () => {
    const refurlab = deals.find((d) => d.id === "refurlab")!;
    const url = buildDealUrl(refurlab, "노트북");
    expect(url).toBe("https://lase.kr/click.php?m=refurlab&a=A100704225&l=0000");
  });

  it("버튼 문구는 검색과 단순 이동을 구분한다", () => {
    const dswellife = deals.find((d) => d.id === "dswellife")!;
    const woot = deals.find((d) => d.id === "woot")!;
    expect(dealCta(dswellife, "오메가3")).toBe("‘오메가3’ 찾기");
    expect(dealCta(woot, "노트북")).toBe("혜택 보기");
  });

  it("이동 확인 창 요약에 파트너 이름과 검색어가 담긴다", () => {
    const lotteon = deals.find((d) => d.id === "lotteon")!;
    expect(dealSummary(lotteon, "김치")).toBe("롯데온에서 ‘김치’ 검색 결과로 이동해요");
    expect(dealSummary(deals.find((d) => d.id === "woot")!, "")).toBe(
      "woot! 첫 화면으로 이동해요",
    );
  });

  it("샥즈·CJ더마켓은 검색어 없이 첫 화면으로 이동한다", () => {
    // 샥즈는 모델명만 검색되고 '이어폰'은 결과 0건, CJ더마켓은 모바일에서 앱 안내로 떨어져요.
    for (const id of ["shockzkr", "cjbrand"]) {
      const deal = deals.find((d) => d.id === id)!;
      expect(deal.search).toBeNull();
      expect(deal.defaultKeyword).toBeNull();
      expect(canSearch(deal, "이어폰")).toBe(false);
      expect(dealCta(deal, "이어폰")).toBe("혜택 보기");
      expect(decodeURIComponent(decodeURIComponent(buildDealUrl(deal, "이어폰")))).toContain(
        deal.siteUrl,
      );
    }
  });

  it("렌즈뱅크는 상품만 걸러 주는 검색 주소로 이어진다", () => {
    const lensbank = deals.find((d) => d.id === "lensbank")!;
    const url = buildDealUrl(lensbank, "렌즈");
    expect(decodeURIComponent(decodeURIComponent(url))).toContain(
      "https://rd.lensbank.com/?s=렌즈&post_type=product",
    );
  });
});

describe("파트너 구성", () => {
  it("19개 파트너가 5개 분야에 모두 들어 있다", () => {
    expect(deals).toHaveLength(19);
    for (const category of categories) {
      expect(deals.some((deal) => deal.category === category.id)).toBe(true);
    }
  });

  it("이마트몰·롯데온이 들어가고 뉴퍼마켓·네이처리퍼블릭은 빠졌다", () => {
    const ids = deals.map((deal) => deal.id);
    expect(ids).toContain("emart");
    expect(ids).toContain("lotteon");
    expect(ids).not.toContain("newper");
    expect(ids).not.toContain("naturerep");
  });

  it("토스 정책상 넣을 수 없는 업종(렌터카·금융·병원·재능중개)은 없다", () => {
    const banned = /렌터카|쏘카|제주패스|도요타|대출|보험|신용|인증서|세금계산서|숨고|병원|의원|상담/;
    for (const deal of deals) {
      expect(banned.test(deal.name)).toBe(false);
      expect(banned.test(deal.shortDesc)).toBe(false);
      expect(banned.test(deal.badge)).toBe(false);
      expect(banned.test(deal.siteUrl)).toBe(false);
    }
  });

  it("가격·할인율 같은 숫자 문구를 쓰지 않는다", () => {
    const banned = /최저가|최대\s*\d|%|원~|\d{2,3},\d{3}원/;
    for (const deal of deals) {
      const text = [deal.name, deal.shortDesc, deal.badge].join(" ");
      expect(banned.test(text)).toBe(false);
    }
  });
});

describe("조사 고르기", () => {
  it("받침에 따라 로/으로를 고른다", () => {
    expect(withDirectionParticle("G마켓")).toBe("G마켓으로");
    expect(withDirectionParticle("아이허브")).toBe("아이허브로");
    expect(withDirectionParticle("리퍼연구소")).toBe("리퍼연구소로");
    expect(withDirectionParticle("Surfshark")).toBe("Surfshark으로");
  });
});
