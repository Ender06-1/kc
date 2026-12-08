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

export function IngredientList() {
  const ingredients = useGetIngredients();

  if (ingredients.isError) return `Error: ${ingredients.error.message}`;

  if (ingredients.isPending) return <Spinner />;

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
              <TableCell>{ing.name}</TableCell>
              <TableCell>{ing.unit}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
