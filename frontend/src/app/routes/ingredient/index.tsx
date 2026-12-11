import { deleteIngredient } from "@/api";
import { IngredientList } from "@/components/ingredient-list";
import { Spinner } from "@/components/ui/spinner";
import { useGetIngredients } from "@/hooks";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/ingredient/")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate();
  const ingredients = useGetIngredients();
  const del = useMutation({
    mutationFn: deleteIngredient,
    onSuccess: () => navigate({ to: "/ingredient" }),
  });

  if (ingredients.isError) return `Error: ${ingredients.error.message}`;

  if (ingredients.isPending) return <Spinner />;

  return (
    <div className="flex h-full items-center justify-center">
      <IngredientList ingredients={ingredients.data} onDelete={(i) => del.mutate(i.id)} />
    </div>
  );
}
