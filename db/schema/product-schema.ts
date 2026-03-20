import {
  pgTable,
  text,
  integer,
  boolean,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { categories } from "./category-schema";

// =========================================
// Tabel Products — Produk Madu
// =========================================
export const products = pgTable("products", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  price: integer("price").notNull(), // Harga dalam Rupiah
  stock: integer("stock").notNull().default(0),
  category: integer("category")
    .references(() => categories.id)
    .notNull(),
  imageUrl: text("image_url"),
  weight: integer("weight"), // Berat dalam gram
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});
