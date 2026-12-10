import { RecipeList } from "@/components/recipe-list";
import { Spinner } from "@/components/ui/spinner";
import { useGetRecipes } from "@/hooks";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/recipe/")({
  component: RouteComponent,
});

function RouteComponent() {
  const recipes = useGetRecipes();

  if (recipes.isError) return `Error: ${recipes.error.message}`;

  if (recipes.isPending) return <Spinner />;

  return <RecipeList recipes={recipes.data} />;
}
