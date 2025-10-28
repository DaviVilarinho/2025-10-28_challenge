"use client";

import { useGetCategoriesQuery } from "@/lib/store/services/api";
import { useAppSelector, useAppDispatch } from "@/lib/store/hooks";
import { setFilterMode } from "@/lib/store/slices/ui-slice";
import { CategoryItem } from "./category-item";
import type { FilterMode } from "@/lib/store/slices/ui-slice";

export function CategoryList() {
  const dispatch = useAppDispatch();
  const { data: categories, isLoading } = useGetCategoriesQuery();
  const filterMode = useAppSelector((state) => state.ui.filterMode);

  const handleFilterChange = (value: string) => {
    dispatch(setFilterMode(value as FilterMode));
  };

  const filteredCategories = categories?.filter((category) => {
    if (filterMode === "favorites") {
      return category.favorite;
    }
    return true;
  });

  if (isLoading) {
    return (
      <div className="flex-1 px-4 py-4">
        <div className="text-white/60 text-sm">Loading categories...</div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <div className="px-4 py-4 bg-surface">
        <div className="flex items-center gap-6">
          <button
            onClick={() => handleFilterChange("all")}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-4 h-4 rounded-full border border-accent flex items-center justify-center">
              {filterMode === "all" && (
                <div className="w-2 h-2 rounded-full bg-primary" />
              )}
            </div>
            <span className="text-foreground text-sm">All categories</span>
          </button>
          <button
            onClick={() => handleFilterChange("favorites")}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-4 h-4 rounded-full border border-accent flex items-center justify-center">
              {filterMode === "favorites" && (
                <div className="w-2 h-2 rounded-full bg-primary" />
              )}
            </div>
            <span className="text-foreground text-sm">Favorite categories</span>
          </button>
        </div>
      </div>

      <div className="flex-1 bg-surface px-4 py-4">
        <div className="flex flex-col gap-2 items-start">
          {filteredCategories?.map((category) => (
            <CategoryItem key={category.id} category={category} />
          ))}
          {filteredCategories?.length === 0 && (
            <div className="text-text-muted text-sm text-center py-8 w-full">
              No {filterMode === "favorites" ? "favorite " : ""}categories found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
