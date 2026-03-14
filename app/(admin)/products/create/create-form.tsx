"use client";

import { useRouter } from "next/navigation";
import { createProduct } from "../actions";
import { SetBreadcrumb } from "@/components/admin-breadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

type Category = {
  id: string;
  name: string;
};

export function CreateProductForm({ categories }: { categories: Category[] }) {
  const router = useRouter();

  const handleSubmit = async (formData: FormData) => {
    await createProduct(formData);
    router.push("/products");
  };

  return (
    <>
      <SetBreadcrumb
        items={[
          { label: "Produk", href: "/products" },
          { label: "Tambah Produk" },
        ]}
      />
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/products">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            Tambah Produk Baru
          </h2>
          <p className="text-muted-foreground">
            Isi detail produk madu yang ingin dijual.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Detail Produk</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={handleSubmit} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Nama Produk</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Contoh: Madu Hutan Kalimantan"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Kategori</Label>
                {categories.length > 0 ? (
                  <>
                    <select
                      id="category"
                      name="category"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      required
                    >
                      <option value="">Pilih Kategori...</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                    <p className="text-xs text-muted-foreground">
                      Tidak menemukan kategori yang sesuai?{" "}
                      <Link
                        href="/categories"
                        className="text-primary underline hover:text-primary/80"
                      >
                        Buat kategori baru
                      </Link>
                    </p>
                  </>
                ) : (
                  <div className="text-sm text-muted-foreground border border-dashed rounded-md p-3">
                    Belum ada kategori.{" "}
                    <Link href="/categories" className="text-primary underline">
                      Buat kategori dulu
                    </Link>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Deskripsi</Label>
              <textarea
                id="description"
                name="description"
                rows={4}
                placeholder="Jelaskan keunggulan produk madu ini..."
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="price">Harga (Rp)</Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  placeholder="85000"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="stock">Stok</Label>
                <Input
                  id="stock"
                  name="stock"
                  type="number"
                  placeholder="50"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">Berat (gram)</Label>
                <Input
                  id="weight"
                  name="weight"
                  type="number"
                  placeholder="500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="imageUrl">URL Gambar</Label>
              <Input
                id="imageUrl"
                name="imageUrl"
                type="url"
                placeholder="https://example.com/madu.jpg"
              />
              <p className="text-xs text-muted-foreground">
                Masukkan URL gambar produk. Nanti akan diintegrasikan dengan
                Supabase Storage.
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <Button type="submit" disabled={categories.length === 0}>
                Simpan Produk
              </Button>
              <Button variant="outline" asChild>
                <Link href="/products">Batal</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
