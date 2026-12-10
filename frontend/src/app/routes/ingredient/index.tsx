import { IngredientList } from "@/components/ingredient-list";
import { Spinner } from "@/components/ui/spinner";
import { useGetIngredients } from "@/hooks";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ingredient/")({
  component: RouteComponent,
});

function RouteComponent() {
  const ingredients = useGetIngredients();

  if (ingredients.isError) return `Error: ${ingredients.error.message}`;

  if (ingredients.isPending) return <Spinner />;

  return <IngredientList ingredients={ingredients.data} />;
}
