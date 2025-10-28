"use client";

import { Star } from "lucide-react";
import { useAppSelector, useAppDispatch } from "@/lib/store/hooks";
import { setSelectedCategory } from "@/lib/store/slices/ui-slice";
import { useUpdateCategoryMutation } from "@/lib/store/services/api";
import { cn } from "@/lib/utils";
import {
  getCategoryButtonClasses,
  getCategoryStarClasses,
} from "@/lib/category-styles";
import type { Category } from "@/lib/types/category";

interface CategoryItemProps {
  category: Category;
}

export function CategoryItem({ category }: CategoryItemProps) {
  const dispatch = useAppDispatch();
  const [updateCategory] = useUpdateCategoryMutation();
  const selectedCategoryId = useAppSelector(
    (state) => state.ui.selectedCategoryId
  );

  const isSelected = selectedCategoryId === category.id;
  const isFavorite = category.favorite;

  const handleCategoryClick = () => {
    dispatch(setSelectedCategory(category.id));
  };

  const handleStarClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateCategory({
      id: category.id,
      updates: { favorite: !isFavorite, name: category.name},
    });
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 pl-6 pr-4 py-2 rounded-md border-2 transition-all",
        getCategoryButtonClasses({ isSelected, isFavorite })
      )}
    >
      <button
        onClick={handleCategoryClick}
        className="flex-1 text-left font-medium text-sm cursor-pointer"
      >
        {category.name}
      </button>
      <button
        onClick={handleStarClick}
        className="p-1 hover:opacity-70 transition-opacity cursor-pointer"
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      >
        <Star
          className={cn(
            "w-4 h-4",
            getCategoryStarClasses({ isSelected, isFavorite })
          )}
        />
      </button>
    </div>
  );
}
