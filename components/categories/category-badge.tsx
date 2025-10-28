"use client";

import { Star } from "lucide-react";
import {
  useGetCategoriesQuery,
  useUpdateCategoryMutation,
} from "@/lib/store/services/api";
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
  const [updateCategory] = useUpdateCategoryMutation();
  const selectedCategoryId = useAppSelector(
    (state) => state.ui.selectedCategoryId
  );

  const category = categories?.find((cat) => cat.id === categoryId);
  const isFavorite = category?.favorite ?? false;
  const isSelected = selectedCategoryId === categoryId;

  const handleBadgeClick = () => {
    dispatch(setSelectedCategory(categoryId));
  };

  const handleStarClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (category) {
      updateCategory({
        id: category.id,
        updates: { favorite: !isFavorite, name: category.name },
      });
    }
  };

  if (!category) {
    return null;
  }

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 pl-6 pr-4 py-1.5 rounded-md text-sm font-medium border-2 transition-all",
        getCategoryButtonClasses({ isSelected, isFavorite })
      )}
    >
      <button
        onClick={handleBadgeClick}
        className="font-medium cursor-pointer"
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
            "w-3.5 h-3.5",
            getCategoryStarClasses({ isSelected, isFavorite })
          )}
        />
      </button>
    </div>
  );
}
