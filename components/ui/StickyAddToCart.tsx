"use client";

import { useCart } from "@/lib/CartContext";
import { formatPrice } from "@/lib/format";
import type { ProductCardProps } from "@/types";

interface StickyAddToCartProps {
  product: ProductCardProps;
  variant?: {
    id: string;
    color: string;
    price: number | null;
    stock: number;
    images: string[];
  };
}

export default function StickyAddToCart({ product, variant }: StickyAddToCartProps) {
  const { addToCart, openCart } = useCart();

  const handleClick = () => {
   addToCart({
  productId: product.id,
  variantId: variant?.id,
  color: variant?.color,
  name: product.name,
  price: variant?.price ?? product.price,
  imageUrl: variant?.images?.[0] || product.images?.[0] || "",
  quantity: 1,
  stockQuantity: variant ? variant.stock : product.stockQuantity,
});
    openCart();
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--color-border)] bg-white/95 backdrop-blur-sm md:hidden">
      <div className="flex items-center justify-between px-4 py-3">
        <div>
          <p className="text-sm font-semibold text-[var(--color-text-primary)]">
           {formatPrice(variant?.price ?? product.price)}
          </p>
        </div>
        <button
          onClick={handleClick}
          disabled={variant ? variant.stock <= 0 : product.stockQuantity === 0}
          className="bg-[var(--color-accent)] text-white text-sm font-medium px-6 py-2.5 tracking-wide hover:opacity-90 transition-opacity"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
