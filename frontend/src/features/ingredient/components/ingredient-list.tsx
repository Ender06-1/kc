import { useQuery } from "@tanstack/react-query";
import { Spinner } from "@/components/ui/spinner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Ingredient } from "@/features/ingredient/types";

async function getIngredients() {
  const response = await fetch("http://localhost:8080/ingredient");

  const ingredients = await response.json();

  return ingredients as Ingredient[];
}

export function IngredientList() {
  const {
    isPending,
    isError,
    error,
    data: ingredients,
  } = useQuery({ queryKey: ["ingredients"], queryFn: getIngredients });

  if (isError) return error.message;

  if (isPending) return <Spinner />;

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
              <TableCell>{ing.name}</TableCell>
              <TableCell>{ing.unit}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
