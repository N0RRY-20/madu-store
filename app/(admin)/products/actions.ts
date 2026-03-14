"use server";

import { db } from "@/db";
import { products } from "@/db/schema/product-schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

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
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const price = parseInt(formData.get("price") as string);
  const stock = parseInt(formData.get("stock") as string);
  const category = formData.get("category") as string;
  const imageUrl = formData.get("imageUrl") as string;
  const weight = parseInt(formData.get("weight") as string) || null;

  const slug = generateSlug(name);

  await db.insert(products).values({
    name,
    slug,
    description,
    price,
    stock,
    category,
    imageUrl: imageUrl || null,
    weight,
    isActive: true,
  });

  revalidatePath("/products");
  revalidatePath("/produk");
}

// ===== READ ALL =====
export async function getProducts() {
  return await db.select().from(products).orderBy(products.createdAt);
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
  const category = formData.get("category") as string;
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
