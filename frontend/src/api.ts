import { z } from "zod";

export interface IngredientDto {
  id: number;
  name: string;
  unit: string;
}

export interface RecipeIngredientDto {
  ingredient: IngredientDto;
  amount: number;
}

export interface RecipeDto {
  id: number;
  name: string;
  amount: number;
  ingredients: RecipeIngredientDto[];
}

export const upsertIngredientCmdSchema = z.object({
  name: z.string().min(1),
  unit: z.string().min(1),
});

export type UpsertIngredientCmd = z.infer<typeof upsertIngredientCmdSchema>;

export const upsertRecipeCmdSchema = z.object({
  name: z.string().min(1),
  amount: z.int().positive(),
  ingredients: z
    .object({
      ingredientId: z.number().positive(),
      amount: z.float64().positive(),
    })
    .array()
    .min(1),
});

export type UpsertRecipeCmd = z.infer<typeof upsertRecipeCmdSchema>;

export async function getIngredients() {
  const response = await fetch("http://localhost:8080/ingredient");

  return (await response.json()) as IngredientDto[];
}

export async function getIngredient(ingredientId: number) {
  const response = await fetch(`http://localhost:8080/ingredient/${ingredientId}`);

  return (await response.json()) as IngredientDto;
}

export async function createIngredient(cmd: UpsertIngredientCmd) {
  await fetch("http://localhost:8080/ingredient", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cmd),
  });
}

export async function editIngredient(ingredientId: number, cmd: UpsertIngredientCmd) {
  await fetch(`http://localhost:8080/ingredient/${ingredientId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cmd),
  });
}

export async function deleteIngredient(ingredientId: number) {
  await fetch(`http://localhost:8080/ingredient/${ingredientId}`, { method: "DELETE" });
}

export async function getRecipes() {
  const response = await fetch("http://localhost:8080/recipe");

  return (await response.json()) as RecipeDto[];
}

export async function getRecipe(recipeId: number) {
  const response = await fetch(`http://localhost:8080/recipe/${recipeId}`);

  return (await response.json()) as RecipeDto;
}

export async function createRecipe(cmd: UpsertRecipeCmd) {
  await fetch("http://localhost:8080/recipe", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cmd),
  });
}

export async function editRecipe(recipeId: number, cmd: UpsertRecipeCmd) {
  await fetch(`http://localhost:8080/recipe/${recipeId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cmd),
  });
}

export async function deleteRecipe(recipeId: number) {
  await fetch(`http://localhost:8080/recipe/${recipeId}`, { method: "DELETE" });
}
