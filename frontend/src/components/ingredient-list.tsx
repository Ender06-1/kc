import type { IngredientDto } from "@/api";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Link } from "@tanstack/react-router";

interface IngredientListProps {
  ingredients: IngredientDto[];
}

export function IngredientList({ ingredients }: IngredientListProps) {
  if (ingredients.length === 0) return "No ingredients.";

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Unit</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {ingredients.map((ing, i) => {
          return (
            <TableRow key={i}>
              <TableCell>
                <Link to="/ingredient/$id" params={{ id: ing.id }} className="underline">
                  {ing.name}
                </Link>
              </TableCell>
              <TableCell>{ing.unit}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
