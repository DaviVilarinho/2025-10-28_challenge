export interface Post {
  id: string;
  description: string;
  date: string;
  categories?: string[];
}

export type PostsResponse = Post[];
