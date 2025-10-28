"use client";

import { useAppSelector } from "@/lib/store/hooks";
import { useGetPostsByCategoryQuery, useGetCategoriesQuery } from "@/lib/store/services/api";
import { PostsHeader } from "./posts-header";
import { PostCard } from "./post-card";

export function PostsList() {
  const selectedCategoryId = useAppSelector(
    (state) => state.ui.selectedCategoryId
  );
  const { data: categories } = useGetCategoriesQuery();

  const {
    data: posts,
    isLoading,
    isError,
  } = useGetPostsByCategoryQuery(selectedCategoryId!, {
    skip: !selectedCategoryId,
  });

  const selectedCategory = categories?.find(
    (cat) => cat.id === selectedCategoryId
  );

  return (
    <main className="flex-1 bg-surface min-h-screen">
      {!selectedCategoryId && (
        <div className="flex items-center justify-center h-full">
          <p className="text-text-muted text-base">Select a category to view posts</p>
        </div>
      )}

      {selectedCategoryId && isLoading && (
        <div className="flex items-center justify-center h-full">
          <div className="text-text-muted">Loading posts...</div>
        </div>
      )}

      {selectedCategoryId && isError && (
        <div className="flex items-center justify-center h-full">
          <div className="text-red-400">Error loading posts</div>
        </div>
      )}

      {selectedCategoryId && posts && selectedCategory && (
        <div className="max-w-4xl mx-auto bg-surface border border-accent mt-8 mb-8 border-r-4">
          <PostsHeader
            count={posts.length}
            categoryName={selectedCategory.name}
          />
          <div className="px-4">
            {posts.map((post, index) => (
              <div key={post.id}>
                <PostCard post={post} />
                {index < posts.length - 1 && (
                  <hr className="border-accent" />
                )}
              </div>
            ))}
            {posts.length === 0 && (
              <div className="text-center py-12 text-text-muted">
                No posts found in this category
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
