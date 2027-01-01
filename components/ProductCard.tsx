"use client";

import { useState } from "react";
import { MessageCircle, ShoppingBag, Star } from "lucide-react";
import { KurtiProduct, SizeOption } from "@/data/store";
import { asset, formatINR } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

export function ProductCard({
  product,
  eager = false,
  onQuickWhatsApp,
}: {
  product: KurtiProduct;
  eager?: boolean;
  onQuickWhatsApp: (product: KurtiProduct, size: SizeOption) => void;
}) {
  const { addToCart, setIsSizeGuideOpen } = useCart();
  const [selectedSize, setSelectedSize] = useState<SizeOption>("Pearl");
  const [imgIndex, setImgIndex] = useState(0);

  const hasMultiplePhotos = product.images.length > 1;

  const cycleImage = () => {
    if (hasMultiplePhotos) {
      setImgIndex((i) => (i + 1) % product.images.length);
    }
  };

  return (
    <article className="product-card">
      <div
        className="product-photo-box"
        onClick={cycleImage}
        title={hasMultiplePhotos ? "Tap to see next photo" : product.name}
        style={{ cursor: hasMultiplePhotos ? "pointer" : "default" }}
      >
        <img
          src={asset(product.images[imgIndex] || product.images[0])}
          alt={product.name}
          loading={eager ? "eager" : "lazy"}
        />
        <span className="tag-discount">{product.discountLabel}</span>
        {hasMultiplePhotos && (
          <span className="tag-photo-count" aria-label={`Photo ${imgIndex + 1} of ${product.images.length}`}>
            {imgIndex + 1}/{product.images.length}
          </span>
        )}
        <span className="tag-stock">{product.stockBadge}</span>
        <span className="tag-rating">
          {product.rating.toFixed(1)}
          <Star size={10} fill="#038d63" color="#038d63" />
        </span>
      </div>

      <div className="card-content">
        <h3 className="card-title">{product.name}</h3>

        <div style={{ fontSize: 11, color: "var(--muted)" }}>
          {product.fabric} · {product.shortDesc}
        </div>

        <div className="card-price-row">
          <span className="price-sale">{formatINR(product.price)}</span>
          <span className="price-mrp">{formatINR(product.mrp)}</span>
          <span className="price-off-text">{product.discountLabel}</span>
        </div>

        {product.eligibleForCombo ? (
          <div
            style={{
              fontSize: 10.5,
              fontWeight: 700,
              color: "var(--primary)",
              background: "var(--primary-soft)",
              padding: "3px 6px",
              borderRadius: 4,
              width: "fit-content",
            }}
          >
            Eligible: Buy 2 Get 1 Free (3 for ₹1,200)
          </div>
        ) : (
          <div
            style={{
              fontSize: 10.5,
              fontWeight: 700,
              color: "var(--green)",
              background: "var(--green-soft)",
              padding: "3px 6px",
              borderRadius: 4,
              width: "fit-content",
            }}
          >
            {product.id === "bogo-custom-photo-tote"
              ? "Buy 1 Get 1 Free (2 Bags)"
              : "Buy 2 Get 1 Free (3 Bags)"}
          </div>
        )}

        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 4,
            }}
          >
            <span style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)" }}>
              Style: <strong style={{ color: "var(--ink)" }}>{selectedSize}</strong>
            </span>
            <button
              type="button"
              onClick={() => setIsSizeGuideOpen(true)}
              style={{
                fontSize: 10.5,
                fontWeight: 700,
                color: "var(--primary)",
                textDecoration: "underline",
              }}
            >
              Bag &amp; Name Guide
            </button>
          </div>

          <div className="size-row">
            {product.sizes.map((sz) => (
              <button
                key={sz}
                type="button"
                className={`size-pill ${selectedSize === sz ? "active" : ""}`}
                onClick={() => setSelectedSize(sz)}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        <div className="card-btn-group">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => addToCart(product.id, selectedSize, 1, true)}
          >
            <ShoppingBag size={14} />
            Add to Cart
          </button>
          <button
            type="button"
            className="btn btn-whatsapp"
            onClick={() => onQuickWhatsApp(product, selectedSize)}
          >
            <MessageCircle size={14} />
            Buy Now on WhatsApp
          </button>
        </div>
      </div>
    </article>
  );
}
