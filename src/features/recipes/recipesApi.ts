import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RecipeSearchResponse } from "../../types/recipe";

export const recipesApi = createApi({
  reducerPath: "recipeApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com" }),
  // endpoints:
  endpoints: (builder) => ({
    searchRecipes: builder.query<RecipeSearchResponse, { q: string }>({
      query: ({ q }) => `/recipes/search?q=${q}`,
    }),
  }),
});
// hook:
export const { useSearchRecipesQuery } = recipesApi;
