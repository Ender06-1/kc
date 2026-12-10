import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ButtonGroup } from "@/components/ui/button-group";
import { Button } from "@/components/ui/button";
import { SquarePen, Trash } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { IngredientDto } from "@/api";

interface IngredientInfoProps {
  ingredient: IngredientDto;
  onDelete: () => void;
}

export function IngredientCard({ ingredient, onDelete }: IngredientInfoProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{ingredient.name}</CardTitle>
        <CardAction>
          <ButtonGroup>
            <Button variant="outline" asChild>
              <Link to="/ingredient/$id/edit" params={{ id: ingredient.id }}>
                <SquarePen />
              </Link>
            </Button>
            <Button variant="destructive" onClick={onDelete}>
              <Trash />
            </Button>
          </ButtonGroup>
        </CardAction>
      </CardHeader>
      <CardContent>{`Unit: ${ingredient.unit}`}</CardContent>
    </Card>
  );
}
