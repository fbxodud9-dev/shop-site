import React, { useState, useMemo } from "react";
import { ShoppingBag, X, Plus, Minus, Search, Menu, Star } from "lucide-react";

const PRODUCTS = [
  {
    id: 1,
    name: "제철 복숭아 박스",
    tag: "오늘 수확",
    price: 32000,
    gradient: "linear-gradient(135deg, #E8A87C 0%, #C1594A 100%)",
    category: "과일",
    rating: 4.9,
  },
  {
    id: 2,
    name: "무화과 콩포트 타르트",
    tag: "베스트",
    price: 28000,
    gradient: "linear-gradient(135deg, #8E2A4C 0%, #4A1830 100%)",
    category: "디저트",
    rating: 4.8,
  },
  {
    id: 3,
    name: "샤인머스켓 한상자",
    tag: "오늘 수확",
    price: 45000,
    gradient: "linear-gradient(135deg, #A8B84A 0%, #4C6444 100%)",
    category: "과일",
    rating: 5.0,
  },
  {
    id: 4,
    name: "레몬 올리브오일 파운드",
    tag: "신상",
    price: 19000,
    gradient: "linear-gradient(135deg, #E3A857 0%, #B77B2E 100%)",
    category: "디저트",
    rating: 4.7,
  },
  {
    id: 5,
    name: "제주 애플망고 세트",
    tag: "한정",
    price: 58000,
    gradient: "linear-gradient(135deg, #E8804F 0%, #C1392B 100%)",
    category: "과일",
    rating: 4.9,
  },
  {
    id: 6,
    name: "얼그레이 마들렌 6입",
    tag: "베스트",
    price: 16000,
    gradient: "linear-gradient(135deg, #6B5B95 0%, #3A2E52 100%)",
    category: "디저트",
    rating: 4.6,
  },
];

const CATEGORIES = ["전체", "과일", "디저트"];

export default function ShoppingMallTemplate() {
  const [category, setCategory] = useState("전체");
  const [cart, setCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const filtered = useMemo(
    () =>
      category === "전체"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === category),
    [category]
  );

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setDrawerOpen(true);
  };

  const changeQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const itemCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div
      style={{
        background: "#FAF6F0",
        color: "#241B2F",
        minHeight: "100vh",
        fontFamily: "'Work Sans', 'Noto Sans KR', sans-serif",
        position: "relative",
        overflowX: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Work+Sans:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap');
        .disp { font-family: 'Fraunces', serif; }
        .mono { font-family: 'JetBrains Mono', monospace; }
        .cat-chip { transition: all 0.2s ease; }
        .cat-chip:hover { transform: translateY(-1px); }
        .prod-card { transition: transform 0.25s ease, box-shadow 0.25s ease; }
        .prod-card:hover { transform: translateY(-4px); box-shadow: 0 12px 28px rgba(36,27,47,0.14); }
        .add-btn { transition: all 0.2s ease; }
        .add-btn:hover { background: #241B2F !important; color: #FAF6F0 !important; }
        .stamp {
          transform: rotate(-8deg);
        }
        ::selection { background: #E3A857; color: #241B2F; }
        .focus-ring:focus-visible { outline: 2px solid #8E2A4C; outline-offset: 2px; }
      `}</style>

      {/* Header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          background: "rgba(250,246,240,0.92)",
          backdropFilter: "blur(8px)",
          borderBottom: "1px solid rgba(36,27,47,0.08)",
        }}
      >
        <div
          style={{
            maxWidth: 1140,
            margin: "0 auto",
            padding: "18px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button
              className="focus-ring"
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                display: "none",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
              aria-label="메뉴 열기"
            >
              <Menu size={22} />
            </button>
            <span
              className="disp"
              style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em" }}
            >
              제철상자
            </span>
          </div>

          <nav
            style={{
              display: "flex",
              gap: 32,
              fontSize: 14,
              fontWeight: 500,
              color: "#4A3F52",
            }}
          >
            <a href="#products" style={{ textDecoration: "none", color: "inherit" }}>
              상품
            </a>
            <a href="#story" style={{ textDecoration: "none", color: "inherit" }}>
              브랜드 이야기
            </a>
            <a href="#reviews" style={{ textDecoration: "none", color: "inherit" }}>
              후기
            </a>
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <button
              className="focus-ring"
              style={{ background: "none", border: "none", cursor: "pointer", color: "#241B2F" }}
              aria-label="검색"
            >
              <Search size={20} />
            </button>
            <button
              className="focus-ring"
              onClick={() => setDrawerOpen(true)}
              style={{
                position: "relative",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#241B2F",
              }}
              aria-label="장바구니 열기"
            >
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: -8,
                    right: -8,
                    background: "#8E2A4C",
                    color: "#FAF6F0",
                    fontSize: 10,
                    fontWeight: 600,
                    borderRadius: "50%",
                    width: 18,
                    height: 18,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section
        style={{
          maxWidth: 1140,
          margin: "0 auto",
          padding: "72px 24px 56px",
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: 48,
          alignItems: "center",
        }}
      >
        <div>
          <span
            className="mono"
            style={{
              fontSize: 12,
              letterSpacing: "0.12em",
              color: "#8E2A4C",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            오늘 수확, 오늘 발송
          </span>
          <h1
            className="disp"
            style={{
              fontSize: "clamp(36px, 5vw, 56px)",
              lineHeight: 1.08,
              fontWeight: 700,
              margin: "16px 0 20px",
              letterSpacing: "-0.02em",
            }}
          >
            농장에서 식탁까지,
            <br />
            <span style={{ color: "#8E2A4C" }}>하루</span>면 충분합니다
          </h1>
          <p style={{ fontSize: 16, color: "#4A3F52", lineHeight: 1.7, maxWidth: 420 }}>
            새벽에 수확한 제철 과일과 그날 구운 디저트를 당일 포장해 보내드려요.
            산지 직송이라 유통 단계가 줄고, 신선함은 그대로 남습니다.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 32 }}>
            <a
              href="#products"
              className="focus-ring"
              style={{
                background: "#241B2F",
                color: "#FAF6F0",
                padding: "13px 28px",
                borderRadius: 999,
                fontSize: 14,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              상품 둘러보기
            </a>
            <a
              href="#story"
              className="focus-ring"
              style={{
                border: "1px solid rgba(36,27,47,0.25)",
                padding: "13px 28px",
                borderRadius: 999,
                fontSize: 14,
                fontWeight: 600,
                textDecoration: "none",
                color: "#241B2F",
              }}
            >
              브랜드 이야기
            </a>
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <div
            style={{
              aspectRatio: "4/5",
              borderRadius: 24,
              background:
                "linear-gradient(135deg, #E8A87C 0%, #C1392B 55%, #4A1830 100%)",
              boxShadow: "0 24px 48px rgba(142,42,76,0.25)",
            }}
          />
          <div
            className="stamp"
            style={{
              position: "absolute",
              top: -18,
              right: -18,
              width: 92,
              height: 92,
              borderRadius: "50%",
              background: "#E3A857",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              boxShadow: "0 8px 20px rgba(183,123,46,0.35)",
            }}
          >
            <span
              className="disp"
              style={{ fontSize: 13, fontWeight: 700, color: "#241B2F", lineHeight: 1.3 }}
            >
              당일
              <br />
              발송
            </span>
          </div>
        </div>
      </section>

      {/* Category chips */}
      <div
        id="products"
        style={{
          maxWidth: 1140,
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          gap: 10,
        }}
      >
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className="cat-chip focus-ring"
            onClick={() => setCategory(c)}
            style={{
              padding: "9px 20px",
              borderRadius: 999,
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              border: "1px solid " + (category === c ? "#241B2F" : "rgba(36,27,47,0.2)"),
              background: category === c ? "#241B2F" : "transparent",
              color: category === c ? "#FAF6F0" : "#241B2F",
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Product grid */}
      <section
        style={{
          maxWidth: 1140,
          margin: "0 auto",
          padding: "28px 24px 80px",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 28,
        }}
      >
        {filtered.map((p) => (
          <div key={p.id} className="prod-card" style={{ borderRadius: 18, overflow: "hidden" }}>
            <div
              style={{
                aspectRatio: "1/1",
                background: p.gradient,
                position: "relative",
              }}
            >
              <span
                className="mono"
                style={{
                  position: "absolute",
                  top: 12,
                  left: 12,
                  background: "rgba(250,246,240,0.92)",
                  color: "#241B2F",
                  fontSize: 10,
                  fontWeight: 600,
                  padding: "4px 10px",
                  borderRadius: 999,
                  letterSpacing: "0.04em",
                }}
              >
                {p.tag}
              </span>
            </div>
            <div style={{ padding: "16px 4px 4px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 6 }}>
                <Star size={13} fill="#E3A857" color="#E3A857" />
                <span style={{ fontSize: 12, color: "#4A3F52" }}>{p.rating}</span>
              </div>
              <h3
                className="disp"
                style={{ fontSize: 18, fontWeight: 600, margin: "0 0 8px", letterSpacing: "-0.01em" }}
              >
                {p.name}
              </h3>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span className="mono" style={{ fontSize: 15, fontWeight: 600 }}>
                  {p.price.toLocaleString()}원
                </span>
                <button
                  className="add-btn focus-ring"
                  onClick={() => addToCart(p)}
                  style={{
                    border: "1px solid #241B2F",
                    background: "transparent",
                    color: "#241B2F",
                    borderRadius: 999,
                    padding: "7px 16px",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  담기
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Trust strip */}
      <section
        style={{
          background: "#241B2F",
          color: "#FAF6F0",
          padding: "20px 24px",
        }}
      >
        <div
          style={{
            maxWidth: 1140,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
            gap: 16,
            fontSize: 13,
            fontWeight: 500,
          }}
        >
          <span>🚚 오후 2시 이전 주문 시 당일 발송</span>
          <span>🌱 산지 직송, 중간 유통 없음</span>
          <span>↩️ 신선도 불만족 시 100% 환불</span>
        </div>
      </section>

      {/* Cart drawer */}
      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(36,27,47,0.4)",
            zIndex: 50,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: 360,
              maxWidth: "88vw",
              height: "100%",
              background: "#FAF6F0",
              padding: 24,
              display: "flex",
              flexDirection: "column",
              boxShadow: "-12px 0 32px rgba(0,0,0,0.15)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 20,
              }}
            >
              <span className="disp" style={{ fontSize: 20, fontWeight: 700 }}>
                장바구니
              </span>
              <button
                className="focus-ring"
                onClick={() => setDrawerOpen(false)}
                style={{ background: "none", border: "none", cursor: "pointer" }}
                aria-label="장바구니 닫기"
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 16 }}>
              {cart.length === 0 && (
                <p style={{ fontSize: 14, color: "#4A3F52" }}>
                  아직 담긴 상품이 없어요. 마음에 드는 제철 상품을 담아보세요.
                </p>
              )}
              {cart.map((item) => (
                <div key={item.id} style={{ display: "flex", gap: 12 }}>
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 10,
                      background: item.gradient,
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{item.name}</div>
                    <div className="mono" style={{ fontSize: 13, color: "#4A3F52", marginBottom: 6 }}>
                      {(item.price * item.qty).toLocaleString()}원
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <button
                        className="focus-ring"
                        onClick={() => changeQty(item.id, -1)}
                        style={{
                          border: "1px solid rgba(36,27,47,0.2)",
                          background: "none",
                          borderRadius: 6,
                          width: 22,
                          height: 22,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                        }}
                        aria-label="수량 줄이기"
                      >
                        <Minus size={12} />
                      </button>
                      <span style={{ fontSize: 13, minWidth: 16, textAlign: "center" }}>{item.qty}</span>
                      <button
                        className="focus-ring"
                        onClick={() => changeQty(item.id, 1)}
                        style={{
                          border: "1px solid rgba(36,27,47,0.2)",
                          background: "none",
                          borderRadius: 6,
                          width: 22,
                          height: 22,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                        }}
                        aria-label="수량 늘리기"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {cart.length > 0 && (
              <div style={{ borderTop: "1px solid rgba(36,27,47,0.12)", paddingTop: 16, marginTop: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                  <span style={{ fontSize: 14, fontWeight: 600 }}>총 결제금액</span>
                  <span className="mono" style={{ fontSize: 16, fontWeight: 700 }}>
                    {total.toLocaleString()}원
                  </span>
                </div>
                <button
                  className="focus-ring"
                  style={{
                    width: "100%",
                    background: "#8E2A4C",
                    color: "#FAF6F0",
                    border: "none",
                    borderRadius: 999,
                    padding: "14px",
                    fontSize: 14,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  주문하기
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer style={{ padding: "40px 24px", textAlign: "center", color: "#4A3F52", fontSize: 12 }}>
        <p>제철상자 · 사업자등록번호 000-00-00000 · 통신판매업신고 제0000-경기수원-0000호</p>
        <p style={{ marginTop: 6 }}>이 페이지는 템플릿 데모이며 실제 결제는 연동되어 있지 않습니다.</p>
      </footer>
    </div>
  );
}
