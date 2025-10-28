export interface Category {
  id: string;
  name: string;
  favorite: boolean;
}

export type CategoriesResponse = Category[];
export type CategoryResponse = Category;
