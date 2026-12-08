import { IngredientCard } from "@/components/ingredient-card";
import { createFileRoute, notFound } from "@tanstack/react-router";

export const Route = createFileRoute("/ingredient/$id/")({
  component: RouteComponent,
  loader: ({ params: { id } }) => {
    if (isNaN(Number(id))) throw notFound();
  },
});

function RouteComponent() {
  const { id } = Route.useParams();

  return <IngredientCard ingredientId={Number(id)} />;
}
