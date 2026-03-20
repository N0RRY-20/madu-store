import Link from "next/link";
import { SetBreadcrumb } from "@/components/admin-breadcrumb";
import { getProducts, toggleProductStatus } from "./actions";
import { DeleteProductButton } from "./delete-button";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil, Eye, EyeOff } from "lucide-react";

export default async function ProductsPage() {
  const productList = await getProducts();

  return (
    <div className="space-y-6 px-4 lg:px-6">
      <SetBreadcrumb items={[{ label: "Produk" }]} />
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Kelola Produk</h2>
          <p className="text-muted-foreground">
            Daftar semua produk madu di toko Anda.
          </p>
        </div>
        <Button asChild>
          <Link href="/products/create">
            <Plus className="mr-2 h-4 w-4" />
            Tambah Produk
          </Link>
        </Button>
      </div>

      {/* Tabel Produk */}
      {productList.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
          <p className="text-muted-foreground text-lg">
            Belum ada produk. Mulai tambahkan produk madu pertama Anda!
          </p>
          <Button asChild className="mt-4">
            <Link href="/products/create">
              <Plus className="mr-2 h-4 w-4" />
              Tambah Produk Pertama
            </Link>
          </Button>
        </div>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama Produk</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead className="text-right">Harga</TableHead>
                <TableHead className="text-center">Stok</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {productList.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{product.categoryName ?? "Tanpa Kategori"}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    Rp {product.price.toLocaleString("id-ID")}
                  </TableCell>
                  <TableCell className="text-center">{product.stock}</TableCell>
                  <TableCell className="text-center">
                    <form
                      action={async () => {
                        "use server";
                        await toggleProductStatus(product.id, product.isActive);
                      }}
                    >
                      <button
                        type="submit"
                        title={product.isActive ? "Nonaktifkan" : "Aktifkan"}
                      >
                        {product.isActive ? (
                          <Badge className="bg-green-600 hover:bg-green-700 cursor-pointer">
                            <Eye className="mr-1 h-3 w-3" /> Aktif
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="cursor-pointer">
                            <EyeOff className="mr-1 h-3 w-3" /> Nonaktif
                          </Badge>
                        )}
                      </button>
                    </form>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/products/${product.id}/edit`}>
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                      <DeleteProductButton
                        productId={product.id}
                        productName={product.name}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
