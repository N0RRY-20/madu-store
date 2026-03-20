import { db } from "@/db";
import { products } from "@/db/schema/product-schema";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function ProdukPage() {
  const productList = await db
    .select()
    .from(products)
    .where(eq(products.isActive, true))
    .orderBy(products.createdAt);

  return (
    <div className="min-h-screen bg-stone-950 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            Produk <span className="text-amber-500">Madu</span> Kami
          </h1>
          <p className="text-stone-400 max-w-2xl mx-auto">
            Pilihan madu murni berkualitas tinggi langsung dari peternak lebah terbaik Indonesia.
          </p>
        </div>

        {productList.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-stone-500 text-lg">
              Produk sedang disiapkan. Nantikan koleksi madu terbaik kami!
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {productList.map((product) => (
              <Link key={product.id} href={`/produk/${product.slug}`}>
                <Card className="bg-stone-900 border-stone-800 hover:border-amber-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/5 overflow-hidden group cursor-pointer h-full">
                  {/* Gambar Produk */}
                  <div className="aspect-square bg-stone-800 relative overflow-hidden">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <span className="text-6xl">🍯</span>
                      </div>
                    )}
                    <Badge className="absolute top-3 left-3 bg-amber-600 hover:bg-amber-700">
                      {product.category}
                    </Badge>
                  </div>
                  {/* Info Produk */}
                  <CardContent className="p-4 space-y-2">
                    <h3 className="font-semibold text-lg text-white group-hover:text-amber-400 transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    {product.description && (
                      <p className="text-stone-400 text-sm line-clamp-2">
                        {product.description}
                      </p>
                    )}
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-amber-500 font-bold text-lg">
                        Rp {product.price.toLocaleString("id-ID")}
                      </span>
                      {product.weight && (
                        <span className="text-stone-500 text-sm">
                          {product.weight}g
                        </span>
                      )}
                    </div>
                    {product.stock <= 5 && product.stock > 0 && (
                      <p className="text-orange-400 text-xs">
                        Sisa {product.stock} item!
                      </p>
                    )}
                    {product.stock === 0 && (
                      <p className="text-red-500 text-xs font-medium">Stok Habis</p>
                    )}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
