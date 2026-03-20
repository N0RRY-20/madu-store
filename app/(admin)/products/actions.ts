"use server";

import { db } from "@/db";
import { products } from "@/db/schema/product-schema";
import { categories } from "@/db/schema/category-schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { supabase } from "@/lib/supabase/client";

// Helper: buat slug dari nama produk
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

// ===== CREATE =====
export async function createProduct(formData: FormData) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session || session.user.role !== "admin") {
    throw new Error("Unauthorized: Hanya admin yang dapat membuat produk.");
  }

  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const price = parseInt(formData.get("price") as string);
  const stock = parseInt(formData.get("stock") as string);
  const category = parseInt(formData.get("category") as string);
  const weight = parseInt(formData.get("weight") as string) || null;
  
  const imageFile = formData.get("imageUrl") as File | null;
  let finalImageUrl = null;

  if (imageFile && imageFile.size > 0) {
    const fileExt = imageFile.name.split(".").pop();
    const fileName = `${Math.random()}.${fileExt}`;
    // Nama file tidak perlu diawali 'products/' lagi karena kita
    // menggunakan supabase.storage.from("products")
    const filePath = fileName;

    const { error } = await supabase.storage
      .from("products")
      .upload(filePath, imageFile);

    if (error) {
      throw new Error(`Gagal mengunggah gambar: ${error.message}`);
    }

    const { data: publicUrlData } = supabase.storage
      .from("products")
      .getPublicUrl(filePath);

    finalImageUrl = publicUrlData.publicUrl;
  }

  const slug = generateSlug(name);

  await db.insert(products).values({
    name,
    slug,
    description,
    price,
    stock,
    category,
    imageUrl: finalImageUrl,
    weight,
    isActive: true,
  });

  revalidatePath("/products");
  revalidatePath("/produk");
}

// ===== READ ALL =====
export async function getProducts() {
  return await db
    .select({
      id: products.id,
      name: products.name,
      slug: products.slug,
      description: products.description,
      price: products.price,
      stock: products.stock,
      category: products.category,
      categoryName: categories.name,
      imageUrl: products.imageUrl,
      weight: products.weight,
      isActive: products.isActive,
      createdAt: products.createdAt,
      updatedAt: products.updatedAt,
    })
    .from(products)
    .leftJoin(categories, eq(products.category, categories.id))
    .orderBy(products.createdAt);
}

// ===== READ ONE =====
export async function getProductById(id: string) {
  const result = await db
    .select()
    .from(products)
    .where(eq(products.id, id))
    .limit(1);
  return result[0] || null;
}

// ===== UPDATE =====
export async function updateProduct(id: string, formData: FormData) {
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const price = parseInt(formData.get("price") as string);
  const stock = parseInt(formData.get("stock") as string);
  const category = parseInt(formData.get("category") as string);
  const imageUrl = formData.get("imageUrl") as string;
  const weight = parseInt(formData.get("weight") as string) || null;

  const slug = generateSlug(name);

  await db
    .update(products)
    .set({
      name,
      slug,
      description,
      price,
      stock,
      category,
      imageUrl: imageUrl || null,
      weight,
    })
    .where(eq(products.id, id));

  revalidatePath("/products");
  revalidatePath("/produk");
}

// ===== DELETE =====
export async function deleteProduct(id: string) {
  // 1. Dapatkan produk lama terlebih dahulu untuk mengambil imageUrl-nya
  const oldProduct = await db
    .select({ imageUrl: products.imageUrl })
    .from(products)
    .where(eq(products.id, id))
    .limit(1);

  const imageUrl = oldProduct[0]?.imageUrl;

  // 2. Jika ada foto, ekstrak nama file dan hapus dari Supabase Storage
  if (imageUrl) {
    // URL publik biasanya seperti: https://[URL_SUPABASE]/storage/v1/object/public/products/nama-file.jpg
    // Kita perlu mengambil bagian "products/nama-file.jpg"
    const urlParts = imageUrl.split("/public/products/");
    if (urlParts.length === 2) {
      const fileName = urlParts[1]; // misal: "123.jpg"
      
      const { error } = await supabase.storage
        .from("products")
        .remove([fileName]); // Hanya butuh nama filenya saja karena sudah di dalam bucket 'products'

      if (error) {
        console.error("Gagal menghapus gambar lama dari Supabase:", error);
      }
    }
  }

  // 3. Setelah gambar fisik terhapus, hapus datanya dari Database PostgreSQL
  await db.delete(products).where(eq(products.id, id));
  
  revalidatePath("/products");
  revalidatePath("/produk");
}

// ===== TOGGLE STATUS =====
export async function toggleProductStatus(id: string, isActive: boolean) {
  await db
    .update(products)
    .set({ isActive: !isActive })
    .where(eq(products.id, id));
  revalidatePath("/products");
  revalidatePath("/produk");
}
