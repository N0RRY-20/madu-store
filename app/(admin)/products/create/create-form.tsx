"use client";

import { useRouter } from "next/navigation";
import { createProduct } from "../actions";
import { SetBreadcrumb } from "@/components/admin-breadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import imageCompression from "browser-image-compression";

type Category = {
  id: number;
  name: string;
};

const formSchema = z.object({
  name: z
    .string()
    .min(3, "Nama produk minimal 3 karakter.")
    .max(100, "Nama produk maksimal 100 karakter."),
  category: z.number().min(1, "Kategori harus dipilih."),
  description: z
    .string()
    .max(1000, "Deskripsi maksimal 1000 karakter.")
    .optional()
    .or(z.literal("")),
  price: z.number().min(1, "Harga harus lebih dari 0."),
  stock: z.number().min(0, "Stok tidak boleh negatif."),
  weight: z.number().min(0, "Berat tidak boleh negatif.").optional(),
  imageUrl: z.any().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function CreateProductForm({ categories }: { categories: Category[] }) {
  const router = useRouter();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      category: 0,
      description: "",
      price: 0,
      stock: 0,
      weight: 0,
      imageUrl: undefined,
    },
  });

  async function onSubmit(data: FormValues) {
    const formData = new FormData();
    formData.set("name", data.name);
    formData.set("category", String(data.category));
    formData.set("description", data.description || "");
    formData.set("price", String(data.price));
    formData.set("stock", String(data.stock));
    formData.set("weight", String(data.weight || 0));

    const imageFiles = data.imageUrl as unknown as FileList;
    if (imageFiles && imageFiles.length > 0) {
      const file = imageFiles[0];
      if (file instanceof File) {
        try {
          // Konfigurasi kompresi
          const options = {
            maxSizeMB: 2, // Maksimal 2 Megabyte
            maxWidthOrHeight: 1920, // Maksimal dimensi gambar
            useWebWorker: true,
          };
          
          // Proses kompresi gambar asli, hasil kembaliannya berupa Blob
          const compressedBlob = await imageCompression(file, options);
          
          // Karena FormData dan Supabase butuh nama file berekstensi, 
          // kita kembalikan lagi "baju/kulit"-nya menjadi File biasa menggunakan nama bawaan awalnya
          const finalFile = new File([compressedBlob], file.name, {
            type: compressedBlob.type || file.type,
          });

          formData.set("imageUrl", finalFile);
        } catch (error) {
          console.error("Error mengkompresi gambar:", error);
          // Jika gagal dikompres, tetap kirim file aslinya (cadangan)
          formData.set("imageUrl", file);
        }
      }
    }

    try {
      await createProduct(formData);
      router.push("/products");
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan produk. Pastikan Anda memiliki akses Admin.");
    }
  }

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
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <div className="grid gap-4 md:grid-cols-2">
                {/* Nama Produk */}
                <Controller
                  name="name"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="product-name">
                        Nama Produk
                      </FieldLabel>
                      <Input
                        {...field}
                        id="product-name"
                        aria-invalid={fieldState.invalid}
                        placeholder="Contoh: Madu Hutan Kalimantan"
                        autoComplete="off"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* Kategori */}
                <Controller
                  name="category"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="product-category">
                        Kategori
                      </FieldLabel>
                      {categories.length > 0 ? (
                        <>
                          <select
                            id="product-category"
                            name={field.name}
                            ref={field.ref}
                            onBlur={field.onBlur}
                            value={field.value}
                            onChange={(e) =>
                              field.onChange(parseInt(e.target.value) || 0)
                            }
                            aria-invalid={fieldState.invalid}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          >
                            <option value="0">Pilih Kategori...</option>
                            {categories.map((cat) => (
                              <option key={cat.id} value={cat.id}>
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
                          <Link
                            href="/categories"
                            className="text-primary underline"
                          >
                            Buat kategori dulu
                          </Link>
                        </div>
                      )}
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </div>

              {/* Deskripsi */}
              <Controller
                name="description"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="product-description">
                      Deskripsi
                    </FieldLabel>
                    <textarea
                      {...field}
                      id="product-description"
                      rows={4}
                      aria-invalid={fieldState.invalid}
                      placeholder="Jelaskan keunggulan produk madu ini..."
                      className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              {/* Harga, Stok, Berat */}
              <div className="grid gap-4 md:grid-cols-3">
                <Controller
                  name="price"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="product-price">
                        Harga (Rp)
                      </FieldLabel>
                      <Input
                        {...field}
                        id="product-price"
                        type="number"
                        aria-invalid={fieldState.invalid}
                        placeholder="85000"
                        onChange={(e) =>
                          field.onChange(e.target.valueAsNumber || 0)
                        }
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                <Controller
                  name="stock"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="product-stock">Stok</FieldLabel>
                      <Input
                        {...field}
                        id="product-stock"
                        type="number"
                        aria-invalid={fieldState.invalid}
                        placeholder="50"
                        onChange={(e) =>
                          field.onChange(e.target.valueAsNumber || 0)
                        }
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                <Controller
                  name="weight"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="product-weight">
                        Berat (gram)
                      </FieldLabel>
                      <Input
                        {...field}
                        id="product-weight"
                        type="number"
                        aria-invalid={fieldState.invalid}
                        placeholder="500"
                        onChange={(e) =>
                          field.onChange(e.target.valueAsNumber || 0)
                        }
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </div>
              {/* URL Gambar */}
              <Field data-invalid={!!form.formState.errors.imageUrl}>
                <FieldLabel htmlFor="product-imageUrl">
                  Gambar Produk
                </FieldLabel>
                <Input
                  {...form.register("imageUrl")}
                  id="product-imageUrl"
                  type="file"
                  accept="image/*"
                  aria-invalid={!!form.formState.errors.imageUrl}
                />
                <p className="text-xs text-muted-foreground">
                  Masukkan gambar produk.
                </p>
                {form.formState.errors.imageUrl && (
                  <FieldError errors={[form.formState.errors.imageUrl]} />
                )}
              </Field>

              {/* Tombol Submit */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={
                    categories.length === 0 || form.formState.isSubmitting
                  }
                >
                  {form.formState.isSubmitting
                    ? "Menyimpan..."
                    : "Simpan Produk"}
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/products">Batal</Link>
                </Button>
              </div>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
