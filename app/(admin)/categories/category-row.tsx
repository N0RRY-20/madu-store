"use client";

import { useState } from "react";
import { updateCategory } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pencil, Check, X } from "lucide-react";
import { TableCell, TableRow } from "@/components/ui/table";
import { DeleteCategoryButton } from "./delete-category-button";

export function CategoryRow({
  category,
}: {
  category: { id: string; name: string };
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(category.name);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!name.trim() || name === category.name) {
      setIsEditing(false);
      setName(category.name);
      return;
    }

    setIsSaving(true);
    await updateCategory(category.id, name);
    setIsSaving(false);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setName(category.name);
    setIsEditing(false);
  };

  return (
    <TableRow>
      <TableCell className="font-medium">
        {isEditing ? (
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isSaving}
            className="h-8 py-1 max-w-[300px]"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
              if (e.key === "Escape") handleCancel();
            }}
          />
        ) : (
          category.name
        )}
      </TableCell>
      <TableCell className="text-right">
        <div className="flex items-center justify-end gap-2">
          {isEditing ? (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSave}
                disabled={isSaving}
                className="h-8 px-2 text-green-600 hover:text-green-700 hover:bg-green-100 dark:hover:bg-green-900"
              >
                <Check className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCancel}
                disabled={isSaving}
                className="h-8 px-2 text-red-600 hover:text-red-700 hover:bg-red-100 dark:hover:bg-red-900"
              >
                <X className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(true)}
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <DeleteCategoryButton
                categoryId={category.id}
                categoryName={category.name}
              />
            </>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
}
