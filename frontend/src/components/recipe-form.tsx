import { useForm } from "@tanstack/react-form";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { type UpsertRecipeCmd, type IngredientDto, upsertRecipeCmdSchema } from "@/api";
import { Spinner } from "./ui/spinner";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { X } from "lucide-react";

const upsertRecipeCmdDefault: UpsertRecipeCmd = {
  name: "",
  amount: 0,
  ingredients: [{ ingredientId: 0, amount: 0 }],
};

interface RecipeFormProps {
  cmd?: UpsertRecipeCmd;
  ingredients: IngredientDto[];
  onSubmit: (cmd: UpsertRecipeCmd) => void;
}

export function RecipeForm({ cmd, ingredients, onSubmit }: RecipeFormProps) {
  const formId = "recipe-form";

  const form = useForm({
    defaultValues: cmd ?? upsertRecipeCmdDefault,
    validators: { onSubmit: upsertRecipeCmdSchema },
    onSubmit: ({ value, formApi }) => {
      onSubmit(value);
      formApi.reset();
    },
  });

  return (
    <Card className="min-w-100">
      <CardHeader>
        <CardTitle>{cmd ? "Edit a recipe" : "Create a new recipe"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          id={formId}
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <FieldGroup>
            <form.Field name="name">
              {(field) => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field aria-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                    <Input
                      id={field.name}
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                    />
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
            <form.Field name="amount">
              {(field) => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field aria-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Servings</FieldLabel>
                    <Input
                      id={field.name}
                      value={field.state.value}
                      type="number"
                      onChange={(e) => field.handleChange(Number(e.target.value))}
                      aria-invalid={isInvalid}
                    />
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
            <FieldSeparator />
            <form.Field name="ingredients" mode="array">
              {(field) => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <FieldSet>
                    <FieldLegend>Ingredients</FieldLegend>
                    {field.state.value.map((_, i) => (
                      <FieldGroup key={i} className="flex flex-row items-center justify-around">
                        <form.Field name={`ingredients[${i}].ingredientId`}>
                          {(subField) => {
                            const isInvalid =
                              subField.state.meta.isTouched && !subField.state.meta.isValid;

                            return (
                              <Field aria-invalid={isInvalid}>
                                <Combobox<IngredientDto>
                                  autoHighlight
                                  items={ingredients}
                                  itemToStringLabel={(ing) => `${ing.name} (${ing.unit})`}
                                  value={
                                    ingredients.find((i) => i.id === subField.state.value) ?? null
                                  }
                                  onValueChange={(ing) => {
                                    if (ing === null) return;
                                    subField.handleChange(ing.id);
                                  }}
                                >
                                  <ComboboxInput id={subField.name} placeholder="Ingredient..." />
                                  <ComboboxContent>
                                    <ComboboxEmpty>No ingredients found.</ComboboxEmpty>
                                    <ComboboxList>
                                      {(item: IngredientDto) => (
                                        <ComboboxItem key={item.id} value={item}>
                                          {item.name}
                                        </ComboboxItem>
                                      )}
                                    </ComboboxList>
                                  </ComboboxContent>
                                </Combobox>
                                {isInvalid && <FieldError errors={subField.state.meta.errors} />}
                              </Field>
                            );
                          }}
                        </form.Field>
                        <form.Field name={`ingredients[${i}].amount`}>
                          {(subField) => {
                            const isInvalid =
                              subField.state.meta.isTouched && !subField.state.meta.isValid;

                            return (
                              <Field aria-invalid={isInvalid}>
                                <Input
                                  id={subField.name}
                                  value={subField.state.value}
                                  type="number"
                                  onChange={(e) => subField.handleChange(Number(e.target.value))}
                                  aria-invalid={isInvalid}
                                />
                                {isInvalid && <FieldError errors={subField.state.meta.errors} />}
                              </Field>
                            );
                          }}
                        </form.Field>
                        {field.state.value.length > 1 && (
                          <Button
                            type="button"
                            variant="ghost"
                            onClick={() => field.removeValue(i)}
                          >
                            <X />
                          </Button>
                        )}
                      </FieldGroup>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => field.pushValue({ ingredientId: 0, amount: 0 })}
                    >
                      Add ingredient
                    </Button>
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </FieldSet>
                );
              }}
            </form.Field>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <form.Subscribe selector={(s) => [s.canSubmit, s.isSubmitting] as const}>
          {([canSubmit, isSubmitting]) => (
            <Button type="submit" form={formId} disabled={!canSubmit || isSubmitting}>
              {isSubmitting ? <Spinner /> : "Submit"}
            </Button>
          )}
        </form.Subscribe>
      </CardFooter>
    </Card>
  );
}
