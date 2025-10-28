import { Sidebar } from "@/components/layout/sidebar";
import { PostsList } from "@/components/posts/posts-list";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-primary-foreground">
      <Sidebar />
      <PostsList />
    </div>
  );
}
