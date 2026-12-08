import { useGetIngredient } from "@/hooks";
import { Spinner } from "@/components/ui/spinner";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ButtonGroup } from "./ui/button-group";
import { Button } from "@/components/ui/button";
import { SquarePen, Trash } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { deleteIngredient } from "@/api";
import { Link, useNavigate } from "@tanstack/react-router";

interface IngredientInfoProps {
  ingredientId: number;
}

export function IngredientCard({ ingredientId }: IngredientInfoProps) {
  const navigate = useNavigate();

  const ingredient = useGetIngredient(ingredientId);

  const del = useMutation({
    mutationFn: deleteIngredient,
    onSuccess: () => {
      navigate({ to: "/ingredient" });
    },
  });

  if (ingredient.isError) return `Error: ${ingredient.error.message}`;

  if (ingredient.isPending) return <Spinner />;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{ingredient.data.name}</CardTitle>
        <CardAction>
          <ButtonGroup>
            <Button variant="outline" asChild>
              <Link to="/ingredient/$id/edit" params={{ id: ingredientId.toString() }}>
                <SquarePen />
              </Link>
            </Button>
            <Button variant="destructive" onClick={async () => await del.mutateAsync(ingredientId)}>
              <Trash />
            </Button>
          </ButtonGroup>
        </CardAction>
      </CardHeader>
      <CardContent>{`Unit: ${ingredient.data.unit}`}</CardContent>
    </Card>
  );
}
