import { editIngredient, type UpsertIngredientCmd } from "@/api";
import { IngredientForm } from "@/components/ingredient-form";
import { Spinner } from "@/components/ui/spinner";
import { useGetIngredient } from "@/hooks";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/ingredient/$id/edit")({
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

  const edit = useMutation({
    mutationFn: (cmd: UpsertIngredientCmd) => editIngredient(id, cmd),
    onSuccess: () => {
      navigate({ to: "/ingredient" });
    },
  });

  const ingredient = useGetIngredient(id);

  if (ingredient.isError) return `Error: ${ingredient.error.message}`;

  if (ingredient.isPending) return <Spinner />;

  const cmd: UpsertIngredientCmd = {
    name: ingredient.data.name,
    unit: ingredient.data.unit,
  };

  return (
    <div className="flex h-full items-center justify-center">
      <IngredientForm cmd={cmd} onSubmit={(cmd) => edit.mutateAsync(cmd)} />
    </div>
  );
}
