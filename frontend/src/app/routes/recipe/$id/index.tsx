import { deleteRecipe } from "@/api";
import { RecipeCard } from "@/components/recipe-card";
import { Spinner } from "@/components/ui/spinner";
import { useGetRecipe } from "@/hooks";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/recipe/$id/")({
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
  const recipe = useGetRecipe(id);
  const del = useMutation({
    mutationFn: () => deleteRecipe(id),
    onSuccess: () => navigate({ to: "/recipe" }),
  });

  if (recipe.isError) return `Error: ${recipe.error.message}`;

  if (recipe.isPending) return <Spinner />;

  return <RecipeCard recipe={recipe.data} onDelete={() => del.mutate()} />;
}
