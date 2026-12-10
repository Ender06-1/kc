import { deleteIngredient } from "@/api";
import { IngredientCard } from "@/components/ingredient-card";
import { Spinner } from "@/components/ui/spinner";
import { useGetIngredient } from "@/hooks";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/ingredient/$id/")({
  component: RouteComponent,
  params: {
    parse: ({ id }) => {
      const res = Number(id);
      if (!Number.isInteger(res)) return false;
      return { id: res };
    },
    stringify: ({ id }) => ({ id: String(id) }),
  },
});

function RouteComponent() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const ingredient = useGetIngredient(id);
  const del = useMutation({
    mutationFn: deleteIngredient,
    onSuccess: () => {
      navigate({ to: "/ingredient" });
    },
  });

  if (ingredient.isError) return `Error: ${ingredient.error.message}`;

  if (ingredient.isPending) return <Spinner />;

  return (
    <IngredientCard ingredient={ingredient.data} onDelete={() => del.mutate(ingredient.data.id)} />
  );
}
