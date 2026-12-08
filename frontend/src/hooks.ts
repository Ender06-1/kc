import { getIngredients, getRecipes } from "@/api";
import { useQuery } from "@tanstack/react-query";

export function useGetIngredients() {
  return useQuery({ queryKey: ["ingredients"], queryFn: getIngredients });
}

export function useGetRecipes() {
  return useQuery({ queryKey: ["recipes"], queryFn: getRecipes });
}
