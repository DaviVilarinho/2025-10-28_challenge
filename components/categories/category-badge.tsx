"use client";

import { Star } from "lucide-react";
import { useGetCategoriesQuery } from "@/lib/store/services/api";
import { useAppSelector, useAppDispatch } from "@/lib/store/hooks";
import { setSelectedCategory } from "@/lib/store/slices/ui-slice";
import { cn } from "@/lib/utils";
import {
  getCategoryButtonClasses,
  getCategoryStarClasses,
} from "@/lib/category-styles";

interface CategoryBadgeProps {
  categoryId: string;
}

export function CategoryBadge({ categoryId }: CategoryBadgeProps) {
  const dispatch = useAppDispatch();
  const { data: categories } = useGetCategoriesQuery();
  const selectedCategoryId = useAppSelector(
    (state) => state.ui.selectedCategoryId
  );

  const category = categories?.find((cat) => cat.id === categoryId);
  const isFavorite = category?.favorite ?? false;
  const isSelected = selectedCategoryId === categoryId;

  const handleClick = () => {
    dispatch(setSelectedCategory(categoryId));
  };

  if (!category) {
    return null;
  }

  return (
    <button
      onClick={handleClick}
      className={cn(
        "inline-flex items-center gap-1.5 pl-6 pr-4 py-1.5 rounded-md text-sm font-medium border-2 cursor-pointer transition-all",
        getCategoryButtonClasses({ isSelected, isFavorite })
      )}
    >
      {category.name}
      <Star
        className={cn(
          "w-3.5 h-3.5",
          getCategoryStarClasses({ isSelected, isFavorite })
        )}
      />
    </button>
  );
}
