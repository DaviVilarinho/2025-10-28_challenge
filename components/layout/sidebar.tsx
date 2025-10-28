"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { CategoryList } from "@/components/categories/category-list";

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
        onClick={() => setIsOpen((s) => !s)}
        className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-primary text-primary-foreground shadow-md md:hidden"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden
        />
      )}

      <aside
        className={
          "w-80 text-surface flex flex-col border-r border-accent bg-surface z-50 " +
          (isOpen ? "fixed inset-y-0 left-0 transform translate-x-0 shadow-lg md:relative md:translate-x-0" : "hidden md:block")
        }
      >
        <div className="p-6 flex items-center justify-center border-b-0 bg-primary">
          <h1 className="text-sm font-semibold text-primary-foreground">Posts</h1>
        </div>
        <CategoryList />
      </aside>
    </>
  );
}
