import { createRecipe } from "@/api";
import { RecipeForm } from "@/components/recipe-form";
import { Spinner } from "@/components/ui/spinner";
import { useGetIngredients } from "@/hooks";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/recipe/add")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate();
  const ingredients = useGetIngredients();
  const create = useMutation({
    mutationFn: createRecipe,
    onSuccess: () => {
      navigate({ to: "/recipe" });
    },
  });

  if (ingredients.isError) return `Error: ${ingredients.error.message}`;

  if (ingredients.isPending) return <Spinner />;

  return (
    <div className="flex h-full items-center justify-center">
      <RecipeForm ingredients={ingredients.data} onSubmit={(cmd) => create.mutate(cmd)} />
    </div>
  );
}
