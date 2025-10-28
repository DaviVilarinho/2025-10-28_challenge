"use client";

import { Star } from "lucide-react";
import { useGetCategoriesQuery } from "@/lib/store/services/api";
import { useAppSelector } from "@/lib/store/hooks";
import { cn } from "@/lib/utils";

interface CategoryBadgeProps {
  categoryId: string;
}

export function CategoryBadge({ categoryId }: CategoryBadgeProps) {
  const { data: categories } = useGetCategoriesQuery();
  const selectedCategoryId = useAppSelector(
    (state) => state.ui.selectedCategoryId
  );

  const category = categories?.find((cat) => cat.id === categoryId);
  const isFavorite = category?.favorite ?? false;
  const isSelected = selectedCategoryId === categoryId;

  if (!category) {
    return null;
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 pl-6 pr-4 py-1.5 rounded-md text-sm font-medium border-2 cursor-pointer",
        isSelected
          ? "bg-primary text-surface border-primary"
          : "bg-surface text-foreground border-primary"
      )}
    >
      {category.name}
      <Star
        className={cn(
          "w-3.5 h-3.5",
          isSelected
            ? isFavorite
              ? "fill-surface stroke-surface"
              : "stroke-surface fill-none"
            : isFavorite
            ? "fill-foreground stroke-foreground"
            : "stroke-foreground fill-none"
        )}
      />
    </span>
  );
}
