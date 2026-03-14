import { db } from "@/db";
import { products } from "@/db/schema/product-schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import Link from "next/link";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const result = await db
    .select()
    .from(products)
    .where(eq(products.slug, slug))
    .limit(1);

  const product = result[0];

  if (!product || !product.isActive) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-stone-950 text-white">
      <div className="container mx-auto px-4 py-12">
        {/* Tombol Kembali */}
        <Button variant="ghost" asChild className="mb-8 text-stone-400 hover:text-white">
          <Link href="/produk">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Kembali ke Produk
          </Link>
        </Button>

        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          {/* Gambar Produk */}
          <div className="aspect-square rounded-xl bg-stone-900 border border-stone-800 overflow-hidden">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                className="object-cover w-full h-full"
              />
            ) : (
              <div className="flex items-center justify-center h-full">
                <span className="text-9xl">🍯</span>
              </div>
            )}
          </div>

          {/* Detail Produk */}
          <div className="space-y-6">
            <div>
              <Badge className="bg-amber-600 hover:bg-amber-700 mb-3">
                {product.category}
              </Badge>
              <h1 className="text-3xl font-bold lg:text-4xl">{product.name}</h1>
            </div>

            <div className="text-3xl font-bold text-amber-500">
              Rp {product.price.toLocaleString("id-ID")}
            </div>

            {product.weight && (
              <p className="text-stone-400">Berat: {product.weight} gram</p>
            )}

            {product.description && (
              <div className="space-y-2">
                <h3 className="font-semibold text-lg">Deskripsi</h3>
                <p className="text-stone-400 leading-relaxed whitespace-pre-line">
                  {product.description}
                </p>
              </div>
            )}

            <div className="flex items-center gap-3 pt-4">
              {product.stock > 0 ? (
                <>
                  <span className="text-green-500 text-sm font-medium">
                    ✓ Stok tersedia ({product.stock})
                  </span>
                </>
              ) : (
                <span className="text-red-500 text-sm font-medium">
                  ✕ Stok habis
                </span>
              )}
            </div>

            <Button
              size="lg"
              className="w-full bg-amber-600 hover:bg-amber-700 text-white text-lg py-6"
              disabled={product.stock === 0}
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              {product.stock > 0 ? "Tambah ke Keranjang" : "Stok Habis"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
