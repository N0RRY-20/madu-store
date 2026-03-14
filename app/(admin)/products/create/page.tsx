import { getCategories } from "../../categories/actions";
import { CreateProductForm } from "./create-form";

export default async function CreateProductPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-6 px-4 lg:px-6">
      <CreateProductForm categories={categories} />
    </div>
  );
}
