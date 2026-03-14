import { getProductById } from "../../actions";
import { getCategories } from "../../../categories/actions";
import { notFound } from "next/navigation";
import { EditProductForm } from "./edit-form";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    getProductById(id),
    getCategories(),
  ]);

  if (!product) {
    notFound();
  }

  return (
    <div className="space-y-6 px-4 lg:px-6">
      <EditProductForm product={product} categories={categories} />
    </div>
  );
}
