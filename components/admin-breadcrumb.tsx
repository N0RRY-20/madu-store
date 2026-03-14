"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

// ===== Tipe untuk item breadcrumb =====
export type BreadcrumbItemType = {
  label: string;
  href?: string; // Jika tidak ada href, berarti halaman aktif (terakhir)
};

// ===== Context =====
const BreadcrumbContext = createContext<{
  items: BreadcrumbItemType[];
  setItems: (items: BreadcrumbItemType[]) => void;
}>({
  items: [],
  setItems: () => {},
});

// ===== Provider (dipasang di layout) =====
export function BreadcrumbProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<BreadcrumbItemType[]>([]);
  return (
    <BreadcrumbContext.Provider value={{ items, setItems }}>
      {children}
    </BreadcrumbContext.Provider>
  );
}

// ===== Hook untuk dipakai di halaman =====
export function useBreadcrumb() {
  return useContext(BreadcrumbContext);
}

// ===== Komponen Setter (dipakai di setiap page.tsx) =====
// Render ini di page.tsx, dia tidak menampilkan apa-apa secara visual
// tapi mengatur breadcrumb items lewat context
export function SetBreadcrumb({ items }: { items: BreadcrumbItemType[] }) {
  const { setItems } = useBreadcrumb();
  useEffect(() => {
    setItems(items);
    return () => setItems([]);
  }, [items, setItems]);
  return null;
}

// ===== Komponen Display (dipasang di layout) =====
export function AdminBreadcrumb() {
  const { items } = useBreadcrumb();

  if (items.length === 0) return null;

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <React.Fragment key={index}>
              {index > 0 && <BreadcrumbSeparator />}
              <BreadcrumbItem>
                {isLast || !item.href ? (
                  <BreadcrumbPage>{item.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link href={item.href}>{item.label}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
