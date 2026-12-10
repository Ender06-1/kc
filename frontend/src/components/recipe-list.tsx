import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { RecipeDto } from "@/api";
import { Link } from "@tanstack/react-router";

interface RecipeListProps {
  recipes: RecipeDto[];
}

export function RecipeList({ recipes }: RecipeListProps) {
  if (recipes.length === 0) return "No recipes.";

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {recipes.map((recipe, i) => (
          <TableRow key={i}>
            <TableCell>
              <Link to="/recipe/$id" params={{ id: recipe.id }} className="underline">
                {recipe.name}
              </Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
