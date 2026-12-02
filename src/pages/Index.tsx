import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { CategoryTabs } from "@/components/CategoryTabs";
import { DealCard } from "@/components/DealCard";
import { SearchBar, QUICK_KEYWORDS } from "@/components/SearchBar";
import { AdDisclosure } from "@/components/AdDisclosure";
import { canSearch, categories, deals, type CategoryId } from "@/data/deals";

const Index = () => {
  const [active, setActive] = useState<CategoryId | "all">("all");
  const [keyword, setKeyword] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(
    () => (active === "all" ? deals : deals.filter((d) => d.category === active)),
    [active],
  );

  const grouped = useMemo(() => {
    if (active !== "all") return null;
    return categories
      .map((category) => ({
        category,
        items: deals.filter((d) => d.category === category.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [active]);

  const searchableCount = useMemo(
    () => filtered.filter((deal) => canSearch(deal, keyword)).length,
    [filtered, keyword],
  );

  const applyKeyword = (next: string) => {
    setKeyword(next);
    requestAnimationFrame(() => {
      listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const pickQuick = (quickKeyword: string, category: CategoryId) => {
    setActive(category);
    applyKeyword(quickKeyword);
  };

  const activeCategory = categories.find((category) => category.id === active);

  return (
    <div className="min-h-screen bg-background pb-10">
      <AdDisclosure variant="top" />
      <header className="hero-gradient">
        <div className="mx-auto w-full max-w-xl px-5 pb-11 pt-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-2.5 py-1 text-[11px] font-bold text-primary ring-1 ring-white/70">
            <Sparkles className="h-3 w-3" aria-hidden />
            생활비 아끼는 제휴 모음
          </span>
          <h1 className="mt-3 text-[26px] font-extrabold leading-[1.32] tracking-tight text-foreground">
            <span aria-hidden>🛒</span> 살 것도, 쓸 것도
            <br />
            한 번에 찾아요
          </h1>
          <p className="mt-2 max-w-[19rem] text-[12.5px] leading-relaxed text-muted-foreground">
            키워드 하나면 {deals.length}개 파트너의 검색 화면으로 바로 이어져요.
          </p>

          <div className="no-scrollbar -mx-5 mt-3.5 overflow-x-auto px-5">
            <p className="mb-1.5 px-0.5 text-[10.5px] font-bold tracking-wide text-muted-foreground/80">
              인기 검색어
            </p>
            <div className="flex gap-1.5">
              {QUICK_KEYWORDS.map((quick) => {
                const selected = keyword === quick.keyword;
                return (
                  <button
                    key={quick.keyword}
                    type="button"
                    onClick={() => pickQuick(quick.keyword, quick.category)}
                    aria-pressed={selected}
                    className={`flex min-h-[38px] shrink-0 items-center gap-1 rounded-full px-3.5 text-[13px] transition active:scale-[0.97] ${
                      selected
                        ? "bg-foreground font-extrabold text-background shadow-[var(--shadow-card)]"
                        : "bg-white/75 font-semibold text-foreground/75 ring-1 ring-white/70"
                    }`}
                  >
                    {quick.keyword}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-xl px-5">
        <div className="-mt-8">
          <SearchBar keyword={keyword} onSearch={applyKeyword} />
        </div>

        <div ref={listRef} className="mt-7 scroll-mt-3">
          <div className="mb-3 flex items-end justify-between gap-2 px-0.5">
            <div>
              <h2 className="text-[16px] font-extrabold tracking-tight text-foreground">
                {activeCategory ? `${activeCategory.label} 파트너` : "어디서 찾아볼까요?"}
              </h2>
              <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted-foreground">
                {keyword
                  ? `‘${keyword}’을 그대로 넘길 수 있는 곳 ${searchableCount}곳이에요`
                  : activeCategory
                    ? `${activeCategory.description} · ${filtered.length}곳`
                    : "분야를 고르면 원하는 파트너만 모아 보여드려요"}
              </p>
            </div>
            <span className="shrink-0 text-[11.5px] font-bold text-muted-foreground">
              {filtered.length}곳
            </span>
          </div>

          <div className="mb-4">
            <CategoryTabs active={active} onChange={setActive} />
          </div>

          {grouped ? (
            <div className="flex flex-col gap-5">
              {grouped.map(({ category, items }) => (
                <section key={category.id}>
                  <div className="mb-2 flex items-center justify-between px-0.5">
                    <h3 className="flex items-center gap-2 text-[14px] font-extrabold tracking-tight text-foreground">
                      <span
                        className="flex h-7 w-7 items-center justify-center rounded-xl bg-surface text-[13px] shadow-[var(--shadow-card)]"
                        aria-hidden
                      >
                        {category.emoji}
                      </span>
                      {category.label}
                    </h3>
                    <span className="text-[11px] font-semibold text-muted-foreground">
                      {items.length}곳
                    </span>
                  </div>
                  <div className="flex flex-col gap-3.5">
                    {items.map((deal) => (
                      <DealCard key={deal.id} deal={deal} keyword={keyword} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-3.5">
              {filtered.map((deal) => (
                <DealCard key={deal.id} deal={deal} keyword={keyword} />
              ))}
            </div>
          )}
        </div>

        <div className="mt-6">
          <AdDisclosure variant="banner" />
        </div>

        <footer className="mt-8 space-y-2.5 border-t border-border pt-5 text-[11px] leading-relaxed text-muted-foreground">
          <p className="text-[12px] font-extrabold text-foreground">생활혜택모아</p>
          <p>
            생활·쇼핑 키워드를 정리해 파트너사 검색으로 이어 주는 서비스예요. 상품 판매와 결제는
            하지 않고, 결제·배송·환불은 이동한 파트너사 정책을 따라요.
          </p>
          <p>
            제휴: 링크프라이스 (제휴 ID <span className="num">A100704225</span>) · 문의{" "}
            <a href="mailto:nexdamcs@gmail.com" className="font-semibold underline">
              nexdamcs@gmail.com
            </a>
          </p>
          <nav className="flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold text-foreground/75">
            <Link to="/terms">이용약관</Link>
            <Link to="/privacy">개인정보처리방침</Link>
            <Link to="/support">고객센터</Link>
            <Link to="/support#notice">제휴·환불 고지</Link>
          </nav>
          <p className="num">© {new Date().getFullYear()} 생활혜택모아</p>
        </footer>
      </main>
    </div>
  );
};

export default Index;
