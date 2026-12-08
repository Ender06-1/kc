import { Spinner } from "@/components/ui/spinner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetIngredients } from "@/hooks";
import { Link } from "@tanstack/react-router";

export function IngredientList() {
  const ingredients = useGetIngredients();

  if (ingredients.isError) return `Error: ${ingredients.error.message}`;

  if (ingredients.isPending) return <Spinner />;

  if (ingredients.data.length === 0) return "No ingredients found.";

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Unit</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {ingredients.data.map((ing, i) => {
          return (
            <TableRow key={i}>
              <TableCell>
                <Link to="/ingredient/$id" params={{ id: ing.id.toString() }} className="underline">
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
