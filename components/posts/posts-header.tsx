interface PostsHeaderProps {
  count: number;
  categoryName: string;
}

export function PostsHeader({ count, categoryName }: PostsHeaderProps) {
  return (
    <div className="px-8 py-5 bg-surface border-b border-b-accent">
      <h2 className="text-foreground-secondary font-semibold text-sm">
        Found <span>{count}</span> posts of &quot;
        <span>{categoryName}</span>&quot;
      </h2>
    </div>
  );
}
