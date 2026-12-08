import { RecipeForm } from "@/components/recipe-form";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/recipe/add")({
  component: RouteComponent,
});

function RouteComponent() {
  return <RecipeForm />;
}
