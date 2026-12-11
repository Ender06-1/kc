import type { RecipeDto } from "@/api";
import { DataTable, type DataTableFeatures } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { createColumnHelper } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import { Link } from "@tanstack/react-router";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const columnHelper = createColumnHelper<DataTableFeatures, RecipeDto>();

const columns = (onDelete: (r: RecipeDto) => void) =>
  columnHelper.columns([
    columnHelper.accessor("name", {
      header: "Name",
    }),
    columnHelper.display({
      id: "action",
      cell: ({ row }) => {
        const recipe = row.original;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost">
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem asChild>
                <Link to="/recipe/$id/edit" params={{ id: recipe.id }}>
                  Edit
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onClick={() => onDelete(recipe)}>
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    }),
  ]);

interface RecipeListProps {
  recipes: RecipeDto[];
  onDelete: (r: RecipeDto) => void;
}

export function RecipeList({ recipes, onDelete }: RecipeListProps) {
  return (
    <div className="min-w-80">
      <DataTable columns={columns(onDelete)} data={recipes} />
    </div>
  );
}
