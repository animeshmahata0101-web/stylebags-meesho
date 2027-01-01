"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Flame,
  Home,
  Layers,
  MessageCircle,
  Phone,
  Ruler,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  X,
  Copy,
} from "lucide-react";
import {
  CATEGORY_CHIPS,
  KurtiProduct,
  PRODUCTS,
  SizeOption,
  STORE_INFO,
  WHATSAPP_NUMBER,
} from "@/data/store";
import {
  asset,
  buildWhatsAppAppUrl,
  buildWhatsAppUrl,
  formatIndianPhone,
  formatLocalIndianPhone,
} from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { ProductCard } from "./ProductCard";
import { ComboBuilder } from "./ComboBuilder";
import {
  CartDrawer,
  DirectOrderPayload,
  SizeGuideModal,
  WhatsAppCheckoutModal,
} from "./CartAndCheckoutModals";
import { InstagramIcon } from "./InstagramIcon";

export function Storefront() {
  const {
    cart,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    isCartOpen,
    setIsCartOpen,
    isSizeGuideOpen,
    setIsSizeGuideOpen,
    cartCount,
    totals,
    toast,
    showToast,
  } = useCart();

  const [checkoutPayload, setCheckoutPayload] =
    useState<DirectOrderPayload | null>(null);
  const [isWaChatOpen, setIsWaChatOpen] = useState(false);
  const [bottomTab, setBottomTab] = useState<"home" | "combos">("home");

  const anyModalOpen =
    isCartOpen || isSizeGuideOpen || isWaChatOpen || checkoutPayload !== null;

  useEffect(() => {
    document.body.style.overflow = anyModalOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [anyModalOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (checkoutPayload) setCheckoutPayload(null);
      else if (isWaChatOpen) setIsWaChatOpen(false);
      else if (isSizeGuideOpen) setIsSizeGuideOpen(false);
      else if (isCartOpen) setIsCartOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [checkoutPayload, isWaChatOpen, isSizeGuideOpen, isCartOpen]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (activeCategory === "single" && p.type !== "single") return false;
      if (activeCategory === "combo" && p.type !== "combo") return false;
      if (activeCategory === "limited" && !p.isLimited) return false;

      if (q) {
        const hay = `${p.name} ${p.shortDesc} ${p.fabric} ${p.stockBadge}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeCategory, searchQuery]);

  const handleQuickSingleWhatsApp = (
    product: KurtiProduct,
    size: SizeOption
  ) => {
    setCheckoutPayload({
      mode: "single",
      items: [{ product, size, qty: 1 }],
      totalAmount: product.price,
      comboApplied: product.type === "combo",
      comboSavings: 0,
    });
  };

  const handleCartCheckout = () => {
    const items = cart
      .map((ci) => {
        const prod = PRODUCTS.find((p) => p.id === ci.productId);
        return prod ? { product: prod, size: ci.size, qty: ci.qty } : null;
      })
      .filter(Boolean) as DirectOrderPayload["items"];

    if (items.length === 0) return;

    setCheckoutPayload({
      mode: "cart",
      items,
      totalAmount: totals.finalTotal,
      comboApplied: totals.isAnyComboApplied,
      comboSavings: totals.comboSavings,
    });
  };

  const handleComboBuilderWhatsApp = (
    picks: { product: KurtiProduct; size: SizeOption }[]
  ) => {
    if (picks.length !== 3) return;
    const grouped: DirectOrderPayload["items"] = [];
    for (const pick of picks) {
      const existing = grouped.find(
        (g) => g.product.id === pick.product.id && g.size === pick.size
      );
      if (existing) {
        existing.qty += 1;
      } else {
        grouped.push({ product: pick.product, size: pick.size, qty: 1 });
      }
    }

    setCheckoutPayload({
      mode: "combo",
      items: grouped,
      totalAmount: STORE_INFO.comboPrice,
      comboApplied: true,
      comboSavings: STORE_INFO.comboSavingsPerGroup,
    });
  };

  const generalMessage = `Hi ${STORE_INFO.name} (${STORE_INFO.handle})! I want to order a Customised Bag (Prepaid UPI).`;
  const generalWhatsAppUrl = buildWhatsAppUrl(WHATSAPP_NUMBER, generalMessage);
  const generalWhatsAppAppUrl = buildWhatsAppAppUrl(
    WHATSAPP_NUMBER,
    generalMessage
  );
  const displayPhone = formatIndianPhone(WHATSAPP_NUMBER);
  const localPhone = formatLocalIndianPhone(WHATSAPP_NUMBER);

  const igGallery = [
    "/images/bags/bag-03.jpg",
    "/images/bags/bag-11.webp",
    "/images/bags/bag-08.webp",
    "/images/bags/bag-09.webp",
    "/images/bags/bag-02.jpg",
    "/images/bags/bag-12.webp",
  ];

  return (
    <>
      {/* Highlighted Top Offer Strip */}
      <div className="top-offer-bar">
        MEGA OFFER: Custom Totes ₹600/- · Buy 2 Get 1 Free (3 for ₹1,200) · BOGO ₹999 · Only Prepaid (No COD)
      </div>

      {/* Sticky Header + Search */}
      <header className="sticky-header">
        <div className="container">
          <div className="header-row">
            <a
              href="#top"
              className="brand-wrap"
              onClick={(e) => {
                e.preventDefault();
                setBottomTab("home");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <span className="brand-badge">SB</span>
              <div style={{ minWidth: 0 }}>
                <div className="brand-name">{STORE_INFO.name}</div>
                <div className="brand-sub">{STORE_INFO.handle} · {STORE_INFO.subHandle}</div>
              </div>
            </a>

            <div className="desktop-search">
              <Search size={16} color="#666670" />
              <input
                type="search"
                placeholder="Search custom bags, totes, pearl, BOGO..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search bags"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery("")}
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="header-actions">
              <button
                type="button"
                className="header-pill-btn"
                onClick={() => setIsSizeGuideOpen(true)}
              >
                <Ruler size={14} />
                <span>Guide</span>
              </button>

              <button
                type="button"
                className="header-cart-btn"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingBag size={16} />
                <span>Cart</span>
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="mobile-search-row">
            <div className="search-box">
              <Search size={15} color="#666670" />
              <input
                type="search"
                placeholder="Search ₹600 totes, Buy 2 Get 1, BOGO ₹999..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search bags"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery("")}
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="container" id="top">
        {/* Highlighted Mega Combo Top Banner */}
        <section className="mega-banner" aria-label="Mega Combo Offer">
          <div>
            <span className="prepaid-pill">
              <ShieldCheck size={13} />
              {STORE_INFO.prepaidNotice}
            </span>
            <h1
              style={{
                fontSize: "clamp(22px, 4.4vw, 34px)",
                fontWeight: 800,
                lineHeight: 1.15,
                marginTop: 10,
                marginBottom: 6,
              }}
            >
              Customised Bags — Buy 2 Get 1 Free!
            </h1>
            <p style={{ fontSize: 13.5, opacity: 0.94, marginBottom: 14 }}>
              Single Custom Tote: <strong>₹600/-</strong>{" "}
              <span style={{ textDecoration: "line-through", opacity: 0.75 }}>
                ₹999
              </span>{" "}
              (40% OFF) · Pick any 3 for <strong>₹1,200/-</strong> (Save ₹600) or{" "}
              <strong>BOGO ₹999</strong>!
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <a
                href="#combo-builder"
                onClick={() => setBottomTab("combos")}
                className="btn"
                style={{
                  background: "#ffffff",
                  color: "var(--primary)",
                  padding: "10px 14px",
                  fontSize: 13,
                }}
              >
                <Sparkles size={15} />
                Pick Any 3 for ₹1,200
              </a>
              <a
                href="#products"
                onClick={() => {
                  setActiveCategory("single");
                  setBottomTab("home");
                }}
                className="btn"
                style={{
                  background: "rgba(255,255,255,0.16)",
                  color: "#ffffff",
                  border: "1px solid rgba(255,255,255,0.35)",
                  padding: "10px 14px",
                  fontSize: 13,
                }}
              >
                Shop ₹600 Totes
              </a>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: 8,
            }}
          >
            {[
              { img: "/images/bags/bag-03.jpg", tag: "₹600" },
              { img: "/images/bags/bag-08.webp", tag: "₹600" },
              { img: "/images/bags/bag-01.jpg", tag: "BOGO" },
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  position: "relative",
                  aspectRatio: "3 / 4",
                  borderRadius: 8,
                  overflow: "hidden",
                  border: "2px solid rgba(255,255,255,0.45)",
                }}
              >
                <img
                  src={asset(item.img)}
                  alt="StyleBags Customised Tote Bag"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <span
                  style={{
                    position: "absolute",
                    bottom: 4,
                    left: 4,
                    background: "var(--green)",
                    color: "#fff",
                    fontSize: 10,
                    fontWeight: 800,
                    padding: "2px 5px",
                    borderRadius: 4,
                  }}
                >
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Prepaid Only Reminder Strip */}
        <div className="prepaid-warning-strip">
          <ShieldCheck size={15} />
          <span>
            {STORE_INFO.prepaidNotice} · Fast WhatsApp Order Confirmation
          </span>
        </div>

        {/* Category Chips */}
        <div className="chips-bar" id="products" role="tablist" aria-label="Categories">
          {CATEGORY_CHIPS.map((chip) => (
            <button
              key={chip.key}
              type="button"
              role="tab"
              aria-selected={activeCategory === chip.key}
              className={`cat-chip ${activeCategory === chip.key ? "active" : ""}`}
              onClick={() => {
                setActiveCategory(chip.key);
                setBottomTab(chip.key === "combo" ? "combos" : "home");
              }}
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Live Cart Combo Savings Banner (if cart has items) */}
        {cartCount > 0 && (
          <div
            onClick={() => setIsCartOpen(true)}
            style={{
              cursor: "pointer",
              background:
                totals.comboSavings > 0 ? "var(--green-soft)" : "var(--primary-soft)",
              border:
                totals.comboSavings > 0
                  ? "1px solid var(--green)"
                  : "1px solid var(--primary)",
              color: totals.comboSavings > 0 ? "var(--green)" : "var(--primary)",
              borderRadius: 8,
              padding: "9px 12px",
              marginBottom: 12,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 8,
              fontSize: 12.5,
              fontWeight: 700,
            }}
          >
            <span>
              {totals.comboSavings > 0
                ? `Combo Applied! You saved ₹${totals.comboSavings} · Cart Total: ₹${totals.finalTotal.toLocaleString("en-IN")}`
                : totals.remainderToNextCombo > 0
                ? `Cart: ${cartCount} item(s) · Add ${totals.remainderToNextCombo} more ₹600 bag(s) for Buy 2 Get 1 Free (3 for ₹1,200)!`
                : `Cart: ${cartCount} item(s) · Total ₹${totals.finalTotal.toLocaleString("en-IN")}`}
            </span>
            <span style={{ textDecoration: "underline", flexShrink: 0 }}>
              View Cart
            </span>
          </div>
        )}

        {/* Product Grid (2-col mobile, 4-col desktop) */}
        {filteredProducts.length === 0 ? (
          <div
            style={{
              background: "#fff",
              border: "1px solid var(--border)",
              borderRadius: 10,
              padding: "32px 16px",
              textAlign: "center",
              marginBottom: 20,
            }}
          >
            <p style={{ fontWeight: 700, marginBottom: 8 }}>
              No bags matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("all");
                setBottomTab("home");
              }}
            >
              Show All Bags
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                eager={idx < 4}
                onQuickWhatsApp={handleQuickSingleWhatsApp}
              />
            ))}
          </div>
        )}

        {/* Interactive "Pick Any 3 for ₹1,000" Combo Builder */}
        <ComboBuilder onOrderComboWhatsApp={handleComboBuilderWhatsApp} />

        {/* Trust Strip */}
        <section aria-label="Store guarantees">
          <div className="trust-grid">
            <div className="trust-card">
              <ShieldCheck size={22} color="#9f2089" />
              <div>
                <div style={{ fontSize: 13, fontWeight: 800 }}>
                  Prepaid UPI Safe Checkout
                </div>
                <div style={{ fontSize: 11.5, color: "var(--muted)" }}>
                  GPay, PhonePe &amp; Paytm (No COD)
                </div>
              </div>
            </div>

            <div className="trust-card">
              <Flame size={22} color="#c62828" />
              <div>
                <div style={{ fontSize: 13, fontWeight: 800 }}>
                  Customised &amp; Handcrafted
                </div>
                <div style={{ fontSize: 11.5, color: "var(--muted)" }}>
                  Your Name, Floral Embroidery &amp; Crystal Art
                </div>
              </div>
            </div>

            <div className="trust-card">
              <Truck size={22} color="#038d63" />
              <div>
                <div style={{ fontSize: 13, fontWeight: 800 }}>Pan India · GST Verified</div>
                <div style={{ fontSize: 11.5, color: "var(--muted)" }}>
                  GSTIN: {STORE_INFO.gstin} · Fast Dispatch
                </div>
              </div>
            </div>

            <div className="trust-card">
              <MessageCircle size={22} color="#169c49" />
              <div>
                <div style={{ fontSize: 13, fontWeight: 800 }}>
                  Direct WhatsApp Support
                </div>
                <div style={{ fontSize: 11.5, color: "var(--muted)" }}>
                  {displayPhone} · Instant updates
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Instagram Section */}
        <section
          style={{
            background: "#fff",
            border: "1px solid var(--border)",
            borderRadius: 12,
            padding: 16,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 10,
              marginBottom: 12,
            }}
          >
            <div>
              <h2 style={{ fontSize: 17, fontWeight: 800 }}>
                Follow {STORE_INFO.handle} on Instagram
              </h2>
              <p style={{ fontSize: 12.5, color: "var(--muted)" }}>
                Daily new stock reels &amp; customer happy photos
              </p>
            </div>
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <InstagramIcon size={15} />
              Visit Instagram
            </a>
          </div>

          <div className="ig-strip-grid">
            {igGallery.map((src, idx) => (
              <a
                key={idx}
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  aspectRatio: "1 / 1",
                  borderRadius: 8,
                  overflow: "hidden",
                  border: "1px solid var(--border)",
                }}
              >
                <img
                  src={asset(src)}
                  alt={`StyleBags India Instagram post ${idx + 1}`}
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </a>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        style={{
          background: "#1f1f24",
          color: "#f2f2f5",
          padding: "24px 0 36px",
          fontSize: 12.5,
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div>
            <strong style={{ fontSize: 15 }}>
              {STORE_INFO.name} ({STORE_INFO.handle})
            </strong>
            <div style={{ color: "#b8b8c2", marginTop: 4 }}>
              Customised Bag &amp; Accessories · ₹600/- Totes · Buy 2 Get 1 Free (₹1,200) · GSTIN: {STORE_INFO.gstin} · {STORE_INFO.prepaidNotice}
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline" }}
            >
              Instagram
            </a>
            <span>·</span>
            <button
              type="button"
              onClick={() => setIsWaChatOpen(true)}
              style={{ textDecoration: "underline", color: "inherit" }}
            >
              WhatsApp ({displayPhone})
            </button>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Chat Button */}
      <button
        type="button"
        onClick={() => setIsWaChatOpen(true)}
        className="floating-wa"
        aria-label={`Chat on WhatsApp ${displayPhone}`}
      >
        <MessageCircle size={17} />
        <span>WhatsApp</span>
      </button>

      {/* Meesho-Style Sticky Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="Bottom Navigation">
        <a
          href="#top"
          className={`mobile-tab ${bottomTab === "home" ? "active" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            setActiveCategory("all");
            setBottomTab("home");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <Home size={19} />
          <span>Home</span>
        </a>
        <a
          href="#combo-builder"
          className={`mobile-tab ${bottomTab === "combos" ? "active" : ""}`}
          onClick={() => setBottomTab("combos")}
        >
          <Layers size={19} />
          <span>Combos</span>
        </a>
        <button
          type="button"
          className="mobile-tab"
          onClick={() => setIsCartOpen(true)}
        >
          <ShoppingBag size={19} />
          <span>Cart{cartCount > 0 ? ` (${cartCount})` : ""}</span>
        </button>
        <button
          type="button"
          onClick={() => setIsWaChatOpen(true)}
          className="mobile-tab"
          style={{ color: "#169c49" }}
        >
          <MessageCircle size={19} />
          <span>WhatsApp</span>
        </button>
      </nav>

      {/* Modals & Drawers */}
      <CartDrawer onProceedToWhatsAppCheckout={handleCartCheckout} />
      <WhatsAppCheckoutModal
        payload={checkoutPayload}
        onClose={() => setCheckoutPayload(null)}
      />
      <SizeGuideModal />

      {/* Direct WhatsApp Quick-Chat Modal (shows number + launches WhatsApp reliably on mobile) */}
      {isWaChatOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setIsWaChatOpen(false)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 10,
              }}
            >
              <h3 style={{ fontSize: 17, fontWeight: 800 }}>
                Order &amp; Support on WhatsApp
              </h3>
              <button
                type="button"
                aria-label="Close WhatsApp popup"
                onClick={() => setIsWaChatOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <div
              style={{
                background: "var(--green-soft)",
                border: "1px solid var(--green)",
                borderRadius: 10,
                padding: 12,
                marginBottom: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
              }}
            >
              <div>
                <div style={{ fontSize: 11.5, color: "var(--muted)", fontWeight: 700 }}>
                  Official WhatsApp Number
                </div>
                <div style={{ fontSize: 18, fontWeight: 800, color: "var(--green)" }}>
                  {displayPhone}
                </div>
              </div>
              <button
                type="button"
                className="btn btn-outline"
                style={{ padding: "7px 11px", fontSize: 12 }}
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(localPhone);
                    showToast(`Copied ${localPhone}!`);
                  } catch {
                    showToast(`Number: ${displayPhone}`);
                  }
                }}
              >
                <Copy size={14} /> Copy
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <a
                href={generalWhatsAppUrl}
                className="btn btn-whatsapp"
                style={{ padding: "12px 16px", fontSize: 14 }}
              >
                <MessageCircle size={17} />
                Open WhatsApp ({displayPhone})
              </a>

              <a
                href={generalWhatsAppAppUrl}
                className="btn btn-outline"
                style={{ padding: "10px 16px", fontSize: 13 }}
              >
                Open Directly in WhatsApp App
              </a>

              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="btn"
                style={{
                  background: "var(--bg)",
                  border: "1px solid var(--border)",
                  padding: "10px 16px",
                  fontSize: 13,
                }}
              >
                <Phone size={15} />
                Call {displayPhone}
              </a>
            </div>

            <p style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 10, textAlign: "center" }}>
              {STORE_INFO.prepaidNotice}
            </p>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </>
  );
}
