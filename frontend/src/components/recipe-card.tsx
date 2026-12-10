import type { RecipeDto, RecipeIngredientDto } from "@/api";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SquarePen, Trash } from "lucide-react";
import { ButtonGroup } from "@/components/ui/button-group";
import { Link } from "@tanstack/react-router";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface RecipeCardProps {
  recipe: RecipeDto;
  onDelete: () => void;
}

export function RecipeCard({ recipe, onDelete }: RecipeCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{recipe.name}</CardTitle>
        <CardDescription>{recipe.amount} serving(s)</CardDescription>
        <CardAction>
          <ButtonGroup>
            <Button variant="outline" asChild>
              <Link to="/recipe/$id/edit" params={{ id: recipe.id }}>
                <SquarePen />
              </Link>
            </Button>
            <Button variant="destructive" onClick={onDelete}>
              <Trash />
            </Button>
          </ButtonGroup>
        </CardAction>
      </CardHeader>
      <CardContent>
        <RecipeIngredientList recipeIngredients={recipe.ingredients} />
      </CardContent>
    </Card>
  );
}

interface RecipeIngredientListProps {
  recipeIngredients: RecipeIngredientDto[];
}

function RecipeIngredientList({ recipeIngredients }: RecipeIngredientListProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {recipeIngredients.map((ri, i) => {
          return (
            <TableRow key={i}>
              <TableCell>
                <Link to="/ingredient/$id" params={{ id: ri.ingredient.id }} className="underline">
                  {ri.ingredient.name}
                </Link>
              </TableCell>
              <TableCell>{`${ri.amount}${ri.ingredient.unit}`}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
