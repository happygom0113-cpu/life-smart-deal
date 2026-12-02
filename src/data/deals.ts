/**
 * 생활·쇼핑 제휴 파트너 목록이에요.
 *
 * - 결제·배송·환불은 전부 파트너사에서 이루어져요. 앱은 상품을 팔지 않아요.
 * - 가격·할인율·순위 같은 숫자는 절대 넣지 않아요. (앱인토스 심사 반려 사유)
 * - affiliateBase는 링크프라이스 어필리에이트 센터의 딥링크 변환기로 만든
 *   클릭 주소예요. 뒤에 인코딩한 목적지 주소를 붙여 사용해요.
 * - search: 파트너사 사이트의 검색 주소 틀. {kw} 자리에 검색어가 들어가요.
 *   검색 주소가 확인되지 않은 파트너는 null이고, 그때는 사이트 첫 화면으로 이동해요.
 */

export type CategoryId = "appliance" | "food" | "mall" | "beauty" | "digital";

export interface Category {
  id: CategoryId;
  label: string;
  emoji: string;
  description: string;
}

export interface Deal {
  id: string;
  name: string;
  category: CategoryId;
  /** 파트너사 공식 사이트 주소 (검색 주소가 없을 때 이동해요) */
  siteUrl: string;
  /** 링크프라이스 제휴 클릭 주소. 뒤에 인코딩한 목적지 URL을 붙여요. */
  affiliateBase: string;
  /** 카드 사진 아래 한 줄 설명 */
  shortDesc: string;
  /** 카드 하단 왼쪽 알약 뱃지 (가격·할인율 문구 금지) */
  badge: string;
  /** 검색어를 입력하지 않았을 때 이 파트너에 기본으로 넘길 검색어 */
  defaultKeyword: string | null;
  /** 파트너사 검색 주소 틀. null이면 사이트 첫 화면으로 이동해요. */
  search: string | null;
  /** 카드 커버 이미지 파일 이름 (src/assets/covers/{id}_cover.webp) */
}

export const categories: Category[] = [
  { id: "appliance", label: "가전·IT", emoji: "💻", description: "노트북·이어폰·생활가전" },
  { id: "food", label: "식품·건강", emoji: "🥬", description: "건강식품·장보기" },
  { id: "mall", label: "종합쇼핑", emoji: "🛍️", description: "생필품·생활용품" },
  { id: "beauty", label: "뷰티·생활", emoji: "💄", description: "스킨케어·렌즈·메이크업" },
  { id: "digital", label: "디지털 구독", emoji: "🔐", description: "보안·앱·게임 결제" },
];

const A = "A100704225";
const TRACK = `a=${A}&l=9999&l_cd1=3&l_cd2=0`;

/** 딥링크 변환기로 만든 클릭 주소 틀이에요. (도메인은 파트너별 대표 링크를 따라요) */
const base = (code: string, host = "lase.kr") => `https://${host}/click.php?m=${code}&${TRACK}&tu=`;

/**
 * 2026-12-02~03 링크프라이스(arcana_60 / A100704225)에서 자동승인 신청·승인 완료한
 * 19개 파트너예요. 렌터카·금융·병원·재능중개 업종은 앱인토스 정책상 넣지 않았어요.
 * 토스 웹뷰 방문이 앱 실적으로 잡히면 커미션이 빠지는 곳(뉴퍼마켓·네이처리퍼블릭)은
 * 2026-12-03 이마트몰·롯데온으로 바꿨어요.
 */
export const deals: Deal[] = [
  // 가전·IT
  {
    id: "himart",
    name: "하이마트",
    category: "appliance",
    siteUrl: "https://www.e-himart.co.kr",
    affiliateBase: base("himart", "lpweb.kr"),
    shortDesc: "냉장고·세탁기부터 생활가전까지",
    badge: "생활가전 전국 매장",
    defaultKeyword: "노트북",
    search: "https://www.e-himart.co.kr/app/search/totalSearch?query={kw}",
  },
  {
    id: "refurlab",
    name: "리퍼연구소",
    category: "appliance",
    siteUrl: "https://refurlab.com",
    affiliateBase: `https://lase.kr/click.php?m=refurlab&a=${A}&l=0000`,
    shortDesc: "리퍼·중고 노트북과 태블릿",
    badge: "리퍼 노트북 전문",
    defaultKeyword: null,
    search: null,
  },
  {
    id: "shockzkr",
    name: "샥즈",
    category: "appliance",
    siteUrl: "https://shokz.co.kr",
    affiliateBase: base("shockzkr"),
    shortDesc: "오픈형·골전도 이어폰 공식몰",
    badge: "운동용 이어폰",
    // 샥즈 검색엔진은 모델명(오픈런·오픈핏 등)만 찾아서 '이어폰' 같은 일반 검색어는
    // "제품(0) / 검색 결과가 없습니다" 빈 페이지로 떨어져요. (2026-12-02 브라우저 확인)
    defaultKeyword: null,
    search: null,
  },
  {
    id: "lenovo",
    name: "레노버",
    category: "appliance",
    siteUrl: "https://www.lenovo.com/kr/ko/",
    affiliateBase: base("lenovo"),
    shortDesc: "노트북·태블릿·모니터 공식 스토어",
    badge: "노트북·PC",
    defaultKeyword: "노트북",
    search: "https://www.lenovo.com/kr/ko/search?text={kw}",
  },

  // 식품·건강
  {
    id: "dswellife",
    name: "대상웰라이프",
    category: "food",
    siteUrl: "https://www.wellife.co.kr",
    affiliateBase: base("dswellife"),
    shortDesc: "홍삼·유산균 등 건강기능식품",
    badge: "건강식품",
    defaultKeyword: "홍삼",
    search: "https://www.wellife.co.kr/products/result?query={kw}",
  },
  {
    id: "pulmuone",
    name: "풀무원",
    category: "food",
    siteUrl: "https://shop.pulmuone.co.kr",
    affiliateBase: base("pulmuone"),
    shortDesc: "두부·채소·간편식 공식몰",
    badge: "신선식품",
    defaultKeyword: null,
    search: null,
  },
  {
    id: "cjbrand",
    name: "CJ더마켓",
    category: "food",
    siteUrl: "https://www.cjthemarket.com",
    affiliateBase: base("cjbrand"),
    shortDesc: "김치·반찬·간편식 장보기",
    badge: "반찬·간편식",
    // 모바일에서는 제휴 주소가 CJ더마켓 앱 설치 안내(mo/gate)로 먼저 떨어지고,
    // 검색 주소도 검색어를 받지 못해 상품 목록이 나오지 않아요. (2026-12-02 브라우저 확인)
    // 그래서 검색어 없이 첫 화면으로만 연결해요.
    defaultKeyword: null,
    search: null,
  },
  {
    id: "iherb",
    name: "아이허브",
    category: "food",
    siteUrl: "https://kr.iherb.com",
    affiliateBase: base("iherb"),
    shortDesc: "해외 비타민·영양제 직구",
    badge: "해외 영양제",
    // 아이허브는 제휴 파라미터가 붙은 검색 주소를 오류 페이지로 돌려보내서
    // 첫 화면으로만 연결해요. (2026-12-02 브라우저 확인)
    defaultKeyword: null,
    search: null,
  },
  {
    id: "emart",
    name: "이마트몰",
    category: "food",
    siteUrl: "https://emart.ssg.com",
    affiliateBase: base("emart"),
    shortDesc: "신선식품·생필품 장보기",
    badge: "대형마트 장보기",
    // SSG 제휴 게이트(m.emart.ssg.com/channel/affiliate.ssg)가 검색 주소를 넘겨받아도
    // 이마트몰 첫 화면으로 보내서(2026-12-03 브라우저 확인) 검색어는 넘기지 않아요.
    defaultKeyword: null,
    search: null,
  },

  // 종합쇼핑
  {
    id: "gmarket",
    name: "G마켓",
    category: "mall",
    siteUrl: "https://www.gmarket.co.kr",
    affiliateBase: base("gmarket"),
    shortDesc: "생필품부터 취미용품까지 한 번에",
    badge: "생활용품 전반",
    defaultKeyword: "생활용품",
    search: "https://browse.gmarket.co.kr/search?keyword={kw}",
  },
  {
    id: "auction",
    name: "옥션",
    category: "mall",
    siteUrl: "https://www.auction.co.kr",
    affiliateBase: base("auction"),
    shortDesc: "매일 쓰는 생활용품 알뜰 장보기",
    badge: "생활용품 장보기",
    defaultKeyword: "생활용품",
    search: "https://www.auction.co.kr/n/search?keyword={kw}",
  },
  {
    id: "lotteon",
    name: "롯데온",
    category: "mall",
    siteUrl: "https://www.lotteon.com/p/display/main/lotteon",
    affiliateBase: base("lotteon"),
    shortDesc: "마트·백화점 상품까지 한 번에",
    badge: "종합쇼핑몰",
    defaultKeyword: "생활용품",
    // platform 값은 롯데온이 접속 기기에 맞춰 붙여 주기 때문에 넣지 않았어요.
    search: "https://www.lotteon.com/csearch/search/search?render=search&q={kw}&mallId=1&sort=ranking",
  },
  {
    id: "woot",
    name: "woot!",
    category: "mall",
    siteUrl: "https://www.woot.com",
    affiliateBase: base("woot"),
    shortDesc: "해외 전자·생활용품 기획전",
    badge: "해외 기획전",
    defaultKeyword: null,
    search: null,
  },

  // 뷰티·생활
  {
    id: "lensbank",
    name: "렌즈뱅크",
    category: "beauty",
    siteUrl: "https://rd.lensbank.com",
    affiliateBase: base("lensbank"),
    shortDesc: "콘택트렌즈·렌즈용품 직구",
    badge: "렌즈 직구",
    defaultKeyword: "렌즈",
    // post_type=product가 없으면 렌즈뱅크 블로그 글만 검색돼요. 상품만 걸러 주는 값을 붙였어요.
    // (2026-12-02 브라우저 확인: 상품 40개 노출)
    search: "https://rd.lensbank.com/?s={kw}&post_type=product",
  },
  {
    id: "clubclio",
    name: "클리오",
    category: "beauty",
    siteUrl: "https://clubclio.co.kr",
    affiliateBase: base("clubclio"),
    shortDesc: "쿠션·립·아이 메이크업 브랜드몰",
    badge: "메이크업",
    defaultKeyword: null,
    search: null,
  },

  // 디지털 구독
  {
    id: "surfshark",
    name: "Surfshark",
    category: "digital",
    siteUrl: "https://surfshark.com",
    affiliateBase: base("surfshark"),
    shortDesc: "가상사설망(VPN) 보안 구독",
    badge: "VPN·보안",
    defaultKeyword: null,
    search: null,
  },
  {
    id: "nordvpn2",
    name: "NordVPN",
    category: "digital",
    siteUrl: "https://nordvpn.com/ko/",
    affiliateBase: `https://lase.kr/click.php?m=nordvpn2&a=${A}&l=0000`,
    shortDesc: "해외 접속·보안용 VPN 구독",
    badge: "VPN·보안",
    defaultKeyword: null,
    search: null,
  },
  {
    id: "exvpn",
    name: "ExpressVPN",
    category: "digital",
    siteUrl: "https://www.expressvpn.com",
    affiliateBase: base("exvpn"),
    shortDesc: "여행·해외에서 쓰는 VPN 구독",
    badge: "VPN·보안",
    defaultKeyword: null,
    search: null,
  },
  {
    id: "cappstory",
    name: "앱스토리몰",
    category: "digital",
    siteUrl: "http://c.appstory.co.kr",
    affiliateBase: base("cappstory"),
    shortDesc: "앱·게임·문화상품권 결제",
    badge: "앱·게임 결제",
    defaultKeyword: null,
    search: null,
  },
];

export const categoryStyles: Record<
  CategoryId,
  { text: string; chipBg: string }
> = {
  appliance: { text: "text-category-appliance", chipBg: "bg-category-appliance/10" },
  food: { text: "text-category-food", chipBg: "bg-category-food/10" },
  mall: { text: "text-category-mall", chipBg: "bg-category-mall/10" },
  beauty: { text: "text-category-beauty", chipBg: "bg-category-beauty/10" },
  digital: { text: "text-category-digital", chipBg: "bg-category-digital/10" },
};

/** 검색어가 비어 있으면 파트너별 기본 검색어를 써요. 둘 다 없으면 사이트 첫 화면으로 가요. */
export function keywordFor(deal: Deal, keyword: string): string {
  const trimmed = keyword.trim();
  return trimmed || deal.defaultKeyword || "";
}

/** 파트너사로 넘길 검색이 실제로 되는지 */
export function canSearch(deal: Deal, keyword: string): boolean {
  return Boolean(deal.search && keywordFor(deal, keyword));
}

function withAffiliate(deal: Deal, target: string): string {
  return `${deal.affiliateBase}${encodeURIComponent(target)}`;
}

/**
 * 입력한 검색어가 담긴 파트너사 주소를 만들어요.
 * - 검색 주소가 확인된 파트너: 그 검색 결과 페이지로 이동해요.
 * - 확인되지 않은 파트너: 사이트 첫 화면으로 이동해요. (tu 없이 대표 링크만 쓰는 파트너도 있어요)
 */
export function buildDealUrl(deal: Deal, keyword: string): string {
  const kw = keywordFor(deal, keyword);
  if (deal.search && kw) {
    return withAffiliate(deal, deal.search.replace("{kw}", encodeURIComponent(kw)));
  }
  // tu= 로 끝나는 주소에는 목적지를 붙이고, 대표 링크(l=0000)는 그대로 써요.
  if (deal.affiliateBase.endsWith("tu=")) {
    return withAffiliate(deal, deal.siteUrl);
  }
  return deal.affiliateBase;
}

/** 버튼 문구: 검색이 되면 검색어를 보여 주고, 아니면 '혜택 보기'로 구분해요. */
export function dealCta(deal: Deal, keyword: string): string {
  if (!canSearch(deal, keyword)) return "혜택 보기";
  const kw = keywordFor(deal, keyword);
  return `‘${kw}’ 찾기`;
}

/** 이동 확인 창에 보여 줄 한 줄 요약 */
export function dealSummary(deal: Deal, keyword: string): string {
  if (!canSearch(deal, keyword)) return `${deal.name} 첫 화면으로 이동해요`;
  return `${deal.name}에서 ‘${keywordFor(deal, keyword)}’ 검색 결과로 이동해요`;
}

/** 받침에 따라 '로'와 '으로'를 골라요. (G마켓으로 / 아이허브로 / 리퍼연구소로) */
export function withDirectionParticle(name: string): string {
  const last = name.trim().slice(-1);
  const code = last.charCodeAt(0);
  const isHangul = code >= 0xac00 && code <= 0xd7a3;
  if (!isHangul) return `${name}으로`;
  const hasFinalConsonant = (code - 0xac00) % 28 !== 0;
  return hasFinalConsonant ? `${name}으로` : `${name}로`;
}
