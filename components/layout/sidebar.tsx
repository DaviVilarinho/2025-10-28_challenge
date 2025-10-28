"use client";

import { CategoryList } from "@/components/categories/category-list";

export function Sidebar() {
  return (
    <aside className="w-80 text-surface flex flex-col border-r border-accent">
      <div className="p-6 flex items-center justify-center border-b-0 bg-primary">
        <h1 className="text-sm font-semibold text-primary-foreground">Posts</h1>
      </div>
      <CategoryList />
    </aside>
  );
}
