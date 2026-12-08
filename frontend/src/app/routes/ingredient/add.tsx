import { IngredientForm } from "@/components/ingredient-form";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ingredient/add")({
  component: RouteComponent,
});

function RouteComponent() {
  return <IngredientForm />;
}
