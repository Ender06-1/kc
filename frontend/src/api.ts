import { z } from "zod";

export interface Ingredient {
  id: number;
  name: string;
  unit: string;
}

export interface Recipe {
  name: number;
  amount: number;
}

export const createIngredientCmdSchema = z.object({
  name: z.string(),
  unit: z.string(),
});

export type CreateIngredientCmd = z.infer<typeof createIngredientCmdSchema>;

export const createRecipeCmdSchema = z.object({
  name: z.string(),
  amount: z.number(),
  ingredients: z
    .object({
      ingredientId: z.number(),
      amount: z.number(),
    })
    .array(),
});

export type CreateRecipeCmd = z.infer<typeof createRecipeCmdSchema>;

export async function getIngredients() {
  const response = await fetch("http://localhost:8080/ingredient");

  const ingredients: Ingredient[] = await response.json();

  return ingredients;
}

export async function createIngredient(cmd: CreateIngredientCmd) {
  await fetch("http://localhost:8080/ingredient", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cmd),
  });
}

export async function getRecipes() {
  const response = await fetch("http://localhost:8080/recipe");

  return (await response.json()) as Recipe[];
}

export async function createRecipe(cmd: CreateRecipeCmd) {
  await fetch("http://localhost:8080/recipe", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cmd),
  });
}
