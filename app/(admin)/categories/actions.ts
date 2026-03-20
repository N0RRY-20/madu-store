"use server";

import { db } from "@/db";
import { categories } from "@/db/schema/category-schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function getCategories() {
  return await db.select().from(categories).orderBy(categories.name);
}

export async function createCategory(formData: FormData) {
  const name = formData.get("name") as string;

  await db.insert(categories).values({ name });

  revalidatePath("/categories");
  revalidatePath("/products/create");
}

export async function updateCategory(id: number, name: string) {
  await db.update(categories).set({ name }).where(eq(categories.id, id));

  revalidatePath("/categories");
  revalidatePath("/products/create");
}

export async function deleteCategory(id: number) {
  await db.delete(categories).where(eq(categories.id, id));
  revalidatePath("/categories");
  revalidatePath("/products/create");
}
