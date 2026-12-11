import type { IngredientDto } from "@/api";
import { DataTable, type DataTableFeatures } from "./data-table";
import { createColumnHelper } from "@tanstack/react-table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "./ui/button";
import { Link } from "@tanstack/react-router";
import { MoreHorizontal } from "lucide-react";

const columnHelper = createColumnHelper<DataTableFeatures, IngredientDto>();

const columns = (onDelete: (ing: IngredientDto) => void) =>
  columnHelper.columns([
    columnHelper.accessor("name", {
      header: "Name",
    }),
    columnHelper.accessor("unit", {
      header: "Unit",
    }),
    columnHelper.display({
      id: "actions",
      cell: ({ row }) => {
        const ingredient = row.original;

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
                <Link to="/ingredient/$id/edit" params={{ id: ingredient.id }}>
                  Edit
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onClick={() => onDelete(ingredient)}>
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    }),
  ]);

interface IngredientListProps {
  ingredients: IngredientDto[];
  onDelete: (ingredient: IngredientDto) => void;
}

export function IngredientList({ ingredients, onDelete }: IngredientListProps) {
  return (
    <div className="min-w-80">
      <DataTable columns={columns(onDelete)} data={ingredients} />
    </div>
  );
}
