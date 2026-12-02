import { IngredientList } from "@/features/ingredient/components/ingredient-list";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ingredient/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <IngredientList />;
}
