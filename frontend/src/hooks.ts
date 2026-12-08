import { getIngredient, getIngredients, getRecipes } from "@/api";
import { useQuery } from "@tanstack/react-query";

export function useGetIngredients() {
  return useQuery({ queryKey: ["ingredients"], queryFn: getIngredients });
}

export function useGetIngredient(ingredientId: number) {
  return useQuery({
    queryKey: ["ingredient", ingredientId],
    queryFn: () => getIngredient(ingredientId),
  });
}

export function useGetRecipes() {
  return useQuery({ queryKey: ["recipes"], queryFn: getRecipes });
}
