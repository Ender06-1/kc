import { deleteRecipe } from "@/api";
import { RecipeList } from "@/components/recipe-list";
import { Spinner } from "@/components/ui/spinner";
import { useGetRecipes } from "@/hooks";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/recipe/")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate();
  const recipes = useGetRecipes();
  const del = useMutation({
    mutationFn: deleteRecipe,
    onSuccess: () => navigate({ to: "/recipe" }),
  });

  if (recipes.isError) return `Error: ${recipes.error.message}`;

  if (recipes.isPending) return <Spinner />;

  return (
    <div className="flex h-full items-center justify-center">
      <RecipeList recipes={recipes.data} onDelete={(r) => del.mutate(r.id)} />
    </div>
  );
}
