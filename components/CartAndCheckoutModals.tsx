"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import {
  KurtiProduct,
  PRODUCTS,
  SIZE_GUIDE,
  SizeOption,
  STORE_INFO,
  WHATSAPP_NUMBER,
} from "@/data/store";
import {
  asset,
  buildWhatsAppAppUrl,
  buildWhatsAppUrl,
  formatINR,
  formatIndianPhone,
  normalizeIndianMobileInput,
} from "@/lib/utils";
import { useCart } from "@/context/CartContext";

export interface DirectOrderPayload {
  mode: "cart" | "single" | "combo";
  items: {
    product: KurtiProduct;
    size: SizeOption;
    qty: number;
  }[];
  totalAmount: number;
  comboApplied: boolean;
  comboSavings: number;
}

export function CartDrawer({
  onProceedToWhatsAppCheckout,
}: {
  onProceedToWhatsAppCheckout: () => void;
}) {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQty,
    removeItem,
    cartCount,
    totals,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="backdrop" onClick={() => setIsCartOpen(false)}>
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div
          style={{
            padding: "14px 16px",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 800 }}>
            My Cart ({cartCount})
          </h3>
          <button
            type="button"
            aria-label="Close cart"
            onClick={() => setIsCartOpen(false)}
            style={{ padding: 6 }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Strict Prepaid No COD Banner */}
        <div
          style={{
            background: "var(--amber-soft)",
            color: "#7c2d12",
            padding: "8px 14px",
            fontSize: 11.5,
            fontWeight: 700,
            borderBottom: "1px solid #fde68a",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <ShieldCheck size={15} />
          {STORE_INFO.prepaidNotice}
        </div>

        {/* Combo Status Bar */}
        {cart.length > 0 && (
          <div
            style={{
              padding: "9px 14px",
              background:
                totals.comboSavings > 0 ? "var(--green-soft)" : "var(--primary-soft)",
              borderBottom: "1px solid var(--border)",
              fontSize: 12,
              fontWeight: 700,
              color: totals.comboSavings > 0 ? "var(--green)" : "var(--primary)",
            }}
          >
            {totals.comboSavings > 0 ? (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                <CheckCircle2 size={15} />
                Combo Applied! You saved {formatINR(totals.comboSavings)}
                {totals.remainderToNextCombo > 0
                  ? ` (Add ${totals.remainderToNextCombo} more for another ₹1,200 combo)`
                  : ""}
              </span>
            ) : totals.remainderToNextCombo > 0 ? (
              <span>
                Add {totals.remainderToNextCombo} more ₹600 custom bag
                {totals.remainderToNextCombo > 1 ? "s" : ""} to get{" "}
                <strong>Buy 2 Get 1 Free (3 for ₹1,200)</strong>!
              </span>
            ) : (
              <span>Buy 2 Get 1 Free / BOGO Offer active!</span>
            )}
          </div>
        )}

        {/* Cart Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: 14 }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "48px 12px" }}>
              <ShoppingBag
                size={40}
                color="var(--muted)"
                style={{ margin: "0 auto 10px" }}
              />
              <p style={{ fontWeight: 700, marginBottom: 4 }}>
                Your cart is empty
              </p>
              <p style={{ fontSize: 12.5, color: "var(--muted)", marginBottom: 14 }}>
                Single tote ₹600 · Buy 2 Get 1 Free (3 for ₹1,200) · BOGO ₹999!
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setIsCartOpen(false)}
              >
                Shop Bags Now
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {cart.map((item) => {
                const prod = PRODUCTS.find((p) => p.id === item.productId);
                if (!prod) return null;
                return (
                  <div
                    key={`${item.productId}-${item.size}`}
                    style={{
                      display: "flex",
                      gap: 10,
                      paddingBottom: 12,
                      borderBottom: "1px solid var(--border)",
                    }}
                  >
                    <img
                      src={asset(prod.images[0])}
                      alt={prod.name}
                      style={{
                        width: 68,
                        height: 86,
                        borderRadius: 8,
                        objectFit: "cover",
                        flexShrink: 0,
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 700 }}>
                        {prod.name}
                      </div>
                      <div style={{ fontSize: 11.5, color: "var(--muted)", margin: "2px 0" }}>
                        Size: <strong>{item.size}</strong> · {prod.fabric}
                      </div>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                        <span style={{ fontWeight: 800, fontSize: 14 }}>
                          {formatINR(prod.price * item.qty)}
                        </span>
                        <span
                          style={{
                            fontSize: 11,
                            color: "var(--muted)",
                            textDecoration: "line-through",
                          }}
                        >
                          {formatINR(prod.mrp * item.qty)}
                        </span>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          marginTop: 7,
                        }}
                      >
                        <div
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            border: "1px solid var(--border)",
                            borderRadius: 6,
                          }}
                        >
                          <button
                            type="button"
                            aria-label="Decrease qty"
                            onClick={() =>
                              updateQty(item.productId, item.size, item.qty - 1)
                            }
                            style={{ padding: "4px 8px" }}
                          >
                            <Minus size={13} />
                          </button>
                          <span style={{ padding: "0 8px", fontSize: 12.5, fontWeight: 700 }}>
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase qty"
                            onClick={() =>
                              updateQty(item.productId, item.size, item.qty + 1)
                            }
                            style={{ padding: "4px 8px" }}
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                        <button
                          type="button"
                          aria-label="Remove item"
                          onClick={() => removeItem(item.productId, item.size)}
                          style={{ color: "var(--muted)", padding: 4 }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {cart.length > 0 && (
          <div
            style={{
              padding: 14,
              borderTop: "1px solid var(--border)",
              background: "#fff",
            }}
          >
            {totals.comboSavings > 0 && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: "var(--green)",
                  marginBottom: 4,
                }}
              >
                <span>Buy 2 Get 1 Free Discount</span>
                <span>-{formatINR(totals.comboSavings)}</span>
              </div>
            )}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 16,
                fontWeight: 800,
                marginBottom: 10,
              }}
            >
              <span>Total Payable (Prepaid UPI)</span>
              <span>{formatINR(totals.finalTotal)}</span>
            </div>
            <button
              type="button"
              className="btn btn-whatsapp"
              style={{ width: "100%", padding: "12px 16px", fontSize: 14 }}
              onClick={() => {
                setIsCartOpen(false);
                onProceedToWhatsAppCheckout();
              }}
            >
              <MessageCircle size={17} />
              Place Order on WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function WhatsAppCheckoutModal({
  payload,
  onClose,
}: {
  payload: DirectOrderPayload | null;
  onClose: () => void;
}) {
  const { clearCart, showToast } = useCart();

  const [name, setName] = useState("");
  const [customBagName, setCustomBagName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [singleQty, setSingleQty] = useState(1);
  const [error, setError] = useState("");
  const [lastWaUrl, setLastWaUrl] = useState<string | null>(null);
  const [lastWaAppUrl, setLastWaAppUrl] = useState<string | null>(null);
  const [lastMessage, setLastMessage] = useState<string>("");

  // Reset confirmation screen & error state whenever a new order payload opens
  useEffect(() => {
    setError("");
    setLastWaUrl(null);
    setLastWaAppUrl(null);
    setLastMessage("");
    setSingleQty(payload?.items[0]?.qty || 1);
  }, [payload]);

  const computedOrder = useMemo(() => {
    if (!payload) return null;
    if (payload.mode !== "single") {
      return {
        items: payload.items,
        totalAmount: payload.totalAmount,
        comboApplied: payload.comboApplied,
        comboSavings: payload.comboSavings,
      };
    }

    const item = payload.items[0];
    if (!item) return null;

    if (item.product.eligibleForCombo) {
      const groups = Math.floor(singleQty / STORE_INFO.comboGroupSize);
      const rem = singleQty % STORE_INFO.comboGroupSize;
      const savings = groups * STORE_INFO.comboSavingsPerGroup;
      const total =
        groups * STORE_INFO.comboPrice + rem * STORE_INFO.singlePrice;
      return {
        items: [{ ...item, qty: singleQty }],
        totalAmount: total,
        comboApplied: groups > 0,
        comboSavings: savings,
      };
    }

    return {
      items: [{ ...item, qty: singleQty }],
      totalAmount: item.product.price * singleQty,
      comboApplied: item.product.type === "combo",
      comboSavings: 0,
    };
  }, [payload, singleQty]);

  if (!payload || !computedOrder) return null;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const cleanName = name.trim();
    const cleanPhone = normalizeIndianMobileInput(phone);
    const cleanAddress = address.trim();
    const cleanPincode = pincode.replace(/\D/g, "");

    if (!cleanName) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[6-9][0-9]{9}$/.test(cleanPhone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (!cleanAddress) {
      setError("Please enter your full delivery address.");
      return;
    }
    if (!/^[1-9][0-9]{5}$/.test(cleanPincode)) {
      setError("Please enter a valid 6-digit pincode.");
      return;
    }

    const itemLines = computedOrder.items
      .map(
        (it, idx) =>
          `${idx + 1}. ${it.product.name} | Style: ${it.size} | Qty: ${it.qty}`
      )
      .join("\n");

    const customNameLine = customBagName.trim()
      ? `Custom Name on Bag: ${customBagName.trim()}`
      : "Custom Name on Bag: Will share on WhatsApp";

    const comboLine = computedOrder.comboApplied
      ? computedOrder.comboSavings > 0
        ? `Buy 2 Get 1 Free (3 for ₹1,200) Applied: YES (Saved ₹${computedOrder.comboSavings})`
        : "Combo / BOGO Pack: YES"
      : "Buy 2 Get 1 Free Applied: No";

    const message = [
      `Hello ${STORE_INFO.name} (${STORE_INFO.handle})!`,
      `I want to place a Prepaid Order:`,
      ``,
      `*Selected Bags:*`,
      itemLines,
      customNameLine,
      ``,
      comboLine,
      `*Total Amount: ${formatINR(computedOrder.totalAmount)}*`,
      `Payment Mode: Prepaid UPI (Screenshot to be shared on WhatsApp) - No COD`,
      ``,
      `*Customer Details:*`,
      `Name: ${cleanName}`,
      `Phone: ${cleanPhone}`,
      `Delivery Address: ${cleanAddress} - Pincode ${cleanPincode}`,
    ].join("\n");

    const url = buildWhatsAppUrl(WHATSAPP_NUMBER, message);
    const appUrl = buildWhatsAppAppUrl(WHATSAPP_NUMBER, message);
    setLastMessage(message);
    setLastWaUrl(url);
    setLastWaAppUrl(appUrl);

    if (payload.mode === "cart") {
      clearCart();
    }

    window.location.href = url;
  };

  const singleItem = payload.mode === "single" ? computedOrder.items[0] : null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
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
            Confirm Order on WhatsApp
          </h3>
          <button type="button" aria-label="Close checkout" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Strict Prepaid Notice */}
        <div
          style={{
            background: "var(--amber-soft)",
            color: "#7c2d12",
            border: "1px solid #fde68a",
            borderRadius: 8,
            padding: "8px 10px",
            fontSize: 12,
            fontWeight: 700,
            marginBottom: 12,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <AlertCircle size={15} />
          Pay via UPI on WhatsApp (GPay / PhonePe / Paytm) · No COD
        </div>

        {/* Order Summary Box */}
        <div
          style={{
            background: "var(--bg)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            padding: 10,
            marginBottom: 14,
            fontSize: 12.5,
          }}
        >
          {computedOrder.items.map((it, i) => (
            <div
              key={`${it.product.id}-${it.size}-${i}`}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 8,
                marginBottom: 4,
              }}
            >
              <span>
                {it.product.name} ({it.size}) × {it.qty}
              </span>
              <strong>{formatINR(it.product.price * it.qty)}</strong>
            </div>
          ))}

          {singleItem && !lastWaUrl && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: 6,
                paddingTop: 6,
                borderTop: "1px dashed var(--border)",
              }}
            >
              <span style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)" }}>
                Quantity{singleItem.product.eligibleForCombo ? " (Buy 2 Get 1 = ₹1,200)" : ""}:
              </span>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  background: "#fff",
                  border: "1px solid var(--border)",
                  borderRadius: 6,
                }}
              >
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setSingleQty((q) => Math.max(1, q - 1))}
                  style={{ padding: "4px 9px" }}
                >
                  <Minus size={13} />
                </button>
                <span style={{ padding: "0 10px", fontWeight: 800 }}>
                  {singleQty}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setSingleQty((q) => q + 1)}
                  style={{ padding: "4px 9px" }}
                >
                  <Plus size={13} />
                </button>
              </div>
            </div>
          )}

          {computedOrder.comboApplied && (
            <div
              style={{
                color: "var(--green)",
                fontWeight: 700,
                fontSize: 12,
                marginTop: 6,
              }}
            >
              ✓ Buy 2 Get 1 Free / Combo Applied
              {computedOrder.comboSavings > 0
                ? ` (You saved ${formatINR(computedOrder.comboSavings)})`
                : ""}
            </div>
          )}

          <div
            style={{
              borderTop: "1px solid var(--border)",
              marginTop: 6,
              paddingTop: 6,
              display: "flex",
              justifyContent: "space-between",
              fontSize: 15,
              fontWeight: 800,
            }}
          >
            <span>Total Amount (Prepaid UPI)</span>
            <span style={{ color: "var(--primary)" }}>
              {formatINR(computedOrder.totalAmount)}
            </span>
          </div>
        </div>

        {lastWaUrl ? (
          <div style={{ textAlign: "center", padding: "12px 0" }}>
            <CheckCircle2
              size={40}
              color="var(--green)"
              style={{ margin: "0 auto 8px" }}
            />
            <p style={{ fontWeight: 800, fontSize: 15, marginBottom: 4 }}>
              Opening WhatsApp Checkout...
            </p>
            <p style={{ fontSize: 12.5, color: "var(--muted)", marginBottom: 14 }}>
              WhatsApp Number: <strong>{formatIndianPhone(WHATSAPP_NUMBER)}</strong>.
              If WhatsApp did not open automatically, tap below:
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <a
                href={lastWaUrl}
                className="btn btn-whatsapp"
                style={{ padding: "12px 16px", fontSize: 14 }}
              >
                <ExternalLink size={16} />
                Open WhatsApp ({formatIndianPhone(WHATSAPP_NUMBER)})
              </a>
              {lastWaAppUrl && (
                <a
                  href={lastWaAppUrl}
                  className="btn btn-outline"
                  style={{ padding: "10px 16px", fontSize: 13 }}
                >
                  Open Directly in WhatsApp App
                </a>
              )}
              <button
                type="button"
                className="btn"
                style={{
                  background: "var(--bg)",
                  border: "1px solid var(--border)",
                  padding: "10px 16px",
                  fontSize: 13,
                }}
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(lastMessage);
                    showToast("Order message copied!");
                  } catch {
                    showToast("Unable to copy — tap Open WhatsApp above");
                  }
                }}
              >
                <Copy size={14} />
                Copy Order Message
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={onClose}
              >
                Back to Store
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleConfirm}
            style={{ display: "flex", flexDirection: "column", gap: 10 }}
          >
            <div>
              <label
                htmlFor="wa-name"
                style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 4 }}
              >
                Customer Name *
              </label>
              <input
                id="wa-name"
                type="text"
                autoComplete="name"
                className="form-input"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <label
                htmlFor="wa-bag-name"
                style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 4 }}
              >
                Custom Name on Bag (Optional)
              </label>
              <input
                id="wa-bag-name"
                type="text"
                className="form-input"
                placeholder="e.g. PRIYA, SAKSHI, AANCHAL (or leave blank)"
                value={customBagName}
                onChange={(e) => setCustomBagName(e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="wa-phone"
                style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 4 }}
              >
                Phone Number (10-digit) *
              </label>
              <input
                id="wa-phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                maxLength={16}
                className="form-input"
                placeholder="e.g. 9876543210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div>
              <label
                htmlFor="wa-address"
                style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 4 }}
              >
                Full Delivery Address *
              </label>
              <textarea
                id="wa-address"
                rows={2}
                autoComplete="street-address"
                className="form-input"
                placeholder="House/Flat No., Street, Landmark, City, State"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>

            <div>
              <label
                htmlFor="wa-pin"
                style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 4 }}
              >
                Pincode *
              </label>
              <input
                id="wa-pin"
                type="text"
                autoComplete="postal-code"
                inputMode="numeric"
                maxLength={7}
                className="form-input"
                placeholder="e.g. 400001"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                required
              />
            </div>

            {error && (
              <p
                style={{
                  color: "var(--red)",
                  background: "var(--red-soft)",
                  padding: "8px 10px",
                  borderRadius: 6,
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="btn btn-whatsapp"
              style={{ padding: "12px 16px", fontSize: 14, marginTop: 4 }}
            >
              <MessageCircle size={17} />
              Confirm Order on WhatsApp ({formatINR(computedOrder.totalAmount)})
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function SizeGuideModal() {
  const { isSizeGuideOpen, setIsSizeGuideOpen } = useCart();
  if (!isSizeGuideOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={() => setIsSizeGuideOpen(false)}
    >
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 800 }}>
            Bag Dimensions &amp; Customisation Guide
          </h3>
          <button
            type="button"
            aria-label="Close guide"
            onClick={() => setIsSizeGuideOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: 12.5,
            textAlign: "left",
          }}
        >
          <thead>
            <tr style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
              <th style={{ padding: 8 }}>Option</th>
              <th style={{ padding: 8 }}>Dimensions</th>
              <th style={{ padding: 8 }}>Depth</th>
              <th style={{ padding: 8 }}>Fits</th>
              <th style={{ padding: 8 }}>Customisation</th>
            </tr>
          </thead>
          <tbody>
            {SIZE_GUIDE.map((row) => (
              <tr key={row.size} style={{ borderBottom: "1px solid var(--border)" }}>
                <td style={{ padding: 8, fontWeight: 800, color: "var(--primary)" }}>
                  {row.size}
                </td>
                <td style={{ padding: 8 }}>{row.chest}</td>
                <td style={{ padding: 8 }}>{row.waist}</td>
                <td style={{ padding: 8 }}>{row.hip}</td>
                <td style={{ padding: 8 }}>{row.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 10 }}>
          All bags are handcrafted with custom crystal/embroidered name &amp; Pan-India dispatch (GSTIN: {STORE_INFO.gstin}).
        </p>
      </div>
    </div>
  );
}
