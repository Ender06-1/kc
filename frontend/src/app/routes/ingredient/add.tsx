import { createIngredient } from "@/api";
import { IngredientForm } from "@/components/ingredient-form";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/ingredient/add")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate();

  const create = useMutation({
    mutationFn: createIngredient,
    onSuccess: () => {
      navigate({ to: "/ingredient" });
    },
  });

  return (
    <div className="flex h-full items-center justify-center">
      <IngredientForm onSubmit={(cmd) => create.mutateAsync(cmd)} />
    </div>
  );
}
