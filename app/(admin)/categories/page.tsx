import { getCategories, createCategory } from "./actions";
import { SetBreadcrumb } from "@/components/admin-breadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus } from "lucide-react";
import { CategoryRow } from "./category-row";

export default async function CategoriesPage() {
  const categoryList = await getCategories();

  return (
    <div className="space-y-6 px-4 lg:px-6">
      <SetBreadcrumb
        items={[
          { label: "Produk", href: "/products" },
          { label: "Tambah Produk", href: "/products/create" },
          { label: "Kategori" },
        ]}
      />
      {/* Header + Form Tambah */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Kelola Kategori</h2>
        <p className="text-muted-foreground">
          Buat dan atur kategori produk madu Anda.
        </p>
      </div>

      {/* Form Tambah Kategori */}
      <form action={createCategory} className="flex items-end gap-3">
        <div className="flex-1 space-y-1">
          <label htmlFor="name" className="text-sm font-medium">
            Nama Kategori
          </label>
          <Input
            id="name"
            name="name"
            placeholder="Contoh: Madu Mangrove"
            required
          />
        </div>
        <Button type="submit">
          <Plus className="mr-2 h-4 w-4" />
          Tambah
        </Button>
      </form>

      {/* Tabel Kategori */}
      {categoryList.length === 0 ? (
        <div className="rounded-lg border border-dashed p-12 text-center">
          <p className="text-muted-foreground text-lg">
            Belum ada kategori. Tambahkan kategori pertama Anda di atas!
          </p>
        </div>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama Kategori</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categoryList.map((category) => (
                <CategoryRow key={category.id} category={category} />
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
