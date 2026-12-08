import { IngredientForm } from "@/components/ingredient-form";
import { createFileRoute, notFound } from "@tanstack/react-router";

export const Route = createFileRoute("/ingredient/$id/edit")({
  component: RouteComponent,
});

function RouteComponent() {
  const { id } = Route.useParams();

  const realId = Number(id);

  if (isNaN(realId)) throw notFound();

  return <IngredientForm ingredientId={realId} />;
}
