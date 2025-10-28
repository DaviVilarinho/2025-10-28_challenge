"use client";

import { Star } from "lucide-react";
import { useAppSelector, useAppDispatch } from "@/lib/store/hooks";
import { setSelectedCategory } from "@/lib/store/slices/ui-slice";
import { cn } from "@/lib/utils";
import type { Category } from "@/lib/types/category";

interface CategoryItemProps {
  category: Category;
}

export function CategoryItem({ category }: CategoryItemProps) {
  const dispatch = useAppDispatch();
  const selectedCategoryId = useAppSelector(
    (state) => state.ui.selectedCategoryId
  );

  const isSelected = selectedCategoryId === category.id;
  const isFavorite = category.favorite;

  const handleCategoryClick = () => {
    dispatch(setSelectedCategory(category.id));
  };

  return (
    <button
      className={cn(
        "inline-flex items-center gap-2 pl-6 pr-4 py-2 rounded-md border-2 transition-all cursor-pointer",
        isSelected
          ? "bg-surface text-primary border-primary"
          : "bg-primary text-surface border-primary"
      )}
      onClick={handleCategoryClick}
    >
      <span className="font-medium text-sm">{category.name}</span>
      {(
        <Star
          className={cn(
            "w-4 h-4",
            isSelected
              ? "stroke-primary"
              : "stroke-accent hover",
            isFavorite 
              ? (isSelected ? "fill-primary" : "fill-accent") 
              : (isSelected ? "fill-surface" : "fill-primary")
          )}
        />
      )}
    </button>
  );
}
