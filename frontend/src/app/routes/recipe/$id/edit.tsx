import { editRecipe, type UpsertRecipeCmd } from "@/api";
import { RecipeForm } from "@/components/recipe-form";
import { Spinner } from "@/components/ui/spinner";
import { useGetIngredients, useGetRecipe } from "@/hooks";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/recipe/$id/edit")({
  component: RouteComponent,
  params: {
    parse: ({ id }) => {
      const res = Number(id);
      if (!Number.isInteger(res)) return false;
      return { id: Number(id) };
    },
    stringify: ({ id }) => ({ id: String(id) }),
  },
});

function RouteComponent() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const recipe = useGetRecipe(id);
  const ingredients = useGetIngredients();
  const edit = useMutation({
    mutationFn: (cmd: UpsertRecipeCmd) => editRecipe(id, cmd),
    onSuccess: () => {
      navigate({ to: "/recipe" });
    },
  });

  if (ingredients.isError) return `Error: ${ingredients.error.message}`;
  if (ingredients.isPending) return <Spinner />;

  if (recipe.isError) return `Error: ${recipe.error.message}`;
  if (recipe.isPending) return <Spinner />;

  const cmd: UpsertRecipeCmd = {
    name: recipe.data.name,
    amount: recipe.data.amount,
    ingredients: recipe.data.ingredients.map((ing) => ({
      ingredientId: ing.ingredient.id,
      amount: ing.amount,
    })),
  };

  return (
    <div className="flex h-full items-center justify-center">
      <RecipeForm cmd={cmd} ingredients={ingredients.data} onSubmit={(cmd) => edit.mutate(cmd)} />
    </div>
  );
}
