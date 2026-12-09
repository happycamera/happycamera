
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q");

  if (!q || q.trim().length === 0) {
    return NextResponse.json([]);
  }

  const keywords = q
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  if (keywords.length === 0) {
    return NextResponse.json([]);
  }

  const products = await prisma.product.findMany({
    where: {
      AND: keywords.map((keyword) => ({
        name: {
          contains: keyword,
          mode: "insensitive",
        },
      })),
    },
    select: {
      name: true,
      price: true,
      images: true,
      slug: true,
    },
    take: 8,
  });

  const results = products.map((p) => ({
    name: p.name,
    price: p.price,
    imageUrl: p.images[0] || "",
    slug: p.slug,
  }));

  return NextResponse.json(results);
}
