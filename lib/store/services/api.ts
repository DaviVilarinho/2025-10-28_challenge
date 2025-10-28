import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  Category,
  CategoriesResponse,
  CategoryResponse,
} from "@/lib/types/category";
import type { Post, PostsResponse } from "@/lib/types/post";

const API_BASE_URL = "http://localhost:9000";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  tagTypes: ["Categories", "Posts"],
  endpoints: (builder) => ({
    getCategories: builder.query<CategoriesResponse, void>({
      query: () => "/categories",
      providesTags: ["Categories"],
    }),

    getCategory: builder.query<CategoryResponse, string>({
      query: (id) => `/categories/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Categories", id }],
    }),

    getPostsByCategory: builder.query<PostsResponse, string>({
      query: (categoryId) => `/categories/${categoryId}/posts`,
      providesTags: (_result, _error, categoryId) => [
        { type: "Posts", id: categoryId },
      ],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetCategoryQuery,
  useGetPostsByCategoryQuery,
} = api;
