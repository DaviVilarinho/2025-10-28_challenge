import { formatDate } from "@/lib/utils";
import { CategoryBadge } from "@/components/categories/category-badge";
import type { Post } from "@/lib/types/post";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="px-3 py-6">
      <div className="mb-3">
        <time className="text-sm font-semibold text-foreground">
          {formatDate(post.date)}
        </time>
      </div>

      <p className="text-text-muted leading-relaxed mb-4 text-sm">
        {post.description}
      </p>

      {post.categories && post.categories.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {post.categories.map((categoryId) => (
            <CategoryBadge key={categoryId} categoryId={categoryId} />
          ))}
        </div>
      )}
    </article>
  );
}
