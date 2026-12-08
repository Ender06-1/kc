import { RecipeList } from "@/components/recipe-list";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/recipe/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <RecipeList />;
}
