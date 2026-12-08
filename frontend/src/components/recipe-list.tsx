import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Spinner } from "./ui/spinner";
import { useGetRecipes } from "@/hooks";

export function RecipeList() {
  const recipes = useGetRecipes();

  if (recipes.isError) return `Error: ${recipes.error.message}`;

  if (recipes.isPending) return <Spinner />;

  if (recipes.data.length === 0) return "No recipes found.";

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {recipes.data.map((r, i) => (
          <TableRow key={i}>
            <TableCell>{r.name}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
