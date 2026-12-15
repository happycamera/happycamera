
"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Gallery from "@/components/ui/Gallery";
import BuyArea from "@/components/ui/BuyArea";
import StickyAddToCart from "@/components/ui/StickyAddToCart";
import type { ProductCardProps } from "@/types";
import { formatPrice } from "@/lib/format";
interface Variant {
  id: string;
  color: string;
  price: number | null;
  stock: number;
  images: string[];
}

interface Props {
  product: ProductCardProps;
  initialStock: number;
  variants: Variant[];
  images: string[];
  name: string;
}

export default function ProductGalleryBuyArea({
  product,
  initialStock,
  variants,
  images,
  name,
}: Props) {
  const [buyAreaTarget, setBuyAreaTarget] = useState<HTMLElement | null>(null);

useEffect(() => {
  setBuyAreaTarget(document.getElementById("product-buy-area"));
}, []);
  const [selectedVariantId, setSelectedVariantId] = useState(
    variants[0]?.id ?? ""
  );

  const selectedVariant = variants.find(
    (variant) => variant.id === selectedVariantId
  );
const displayPrice = selectedVariant?.price ?? product.price;
  const displayImages =
    selectedVariant?.images?.length
      ? selectedVariant.images
      : images;

return (
  <div className="contents">
      <Gallery
        key={selectedVariantId}
        images={displayImages}
        name={name}
      />

 {buyAreaTarget && createPortal(
  <div className="w-full">
  <BuyArea
   <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
  <p className={`text-2xl font-semibold ${
    product.originalPrice != null &&
    product.originalPrice > displayPrice
      ? "text-red-600"
      : "text-black"
  }`}>
    {formatPrice(displayPrice)}
  </p>

  {product.originalPrice != null &&
    product.originalPrice > displayPrice && (
      <>
        <span className="text-sm font-medium text-gray-400 line-through">
          {formatPrice(product.originalPrice)}
        </span>
        <span className="bg-red-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-[2px]">
          ON SALE
        </span>
      </>
    )}
</div>
    product={{ ...product, price: displayPrice }}
    initialStock={initialStock}
    variants={variants}
    selectedVariantId={selectedVariantId}
    onVariantChange={setSelectedVariantId}
  />
  </div>,
  buyAreaTarget
)}
   </div>
  {(variants.length > 0
  ? (selectedVariant?.stock ?? 0) > 0
  : initialStock > 0) && (
  <StickyAddToCart
    product={{ ...product, price: displayPrice, stockQuantity: initialStock }}
    variant={selectedVariant}
  />
)}
  );
}
