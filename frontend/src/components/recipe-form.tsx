import { useMutation } from "@tanstack/react-query";
import { useForm } from "@tanstack/react-form";
import { FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { type CreateRecipeCmd, type Ingredient, createRecipe, createRecipeCmdSchema } from "@/api";
import { Spinner } from "./ui/spinner";
import { useGetIngredients } from "@/hooks";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { useNavigate } from "@tanstack/react-router";

const createRecipeCmdDefault: CreateRecipeCmd = {
  name: "",
  amount: 0,
  ingredients: [],
};

export function RecipeForm() {
  const navigate = useNavigate();

  const create = useMutation({
    mutationFn: createRecipe,
    onSuccess: () => {
      navigate({ to: "/recipe" });
    },
  });

  const ingredients = useGetIngredients();

  const form = useForm({
    defaultValues: createRecipeCmdDefault,
    validators: { onSubmit: createRecipeCmdSchema },
    onSubmit: async ({ value, formApi }) => {
      await create.mutateAsync(value);
      formApi.reset();
    },
  });

  if (ingredients.isError) return `Error: ${ingredients.error.message}`;

  if (ingredients.isPending) return <Spinner />;

  return (
    <form
      id="create-recipe-form"
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <form.Field name="name">
        {(field) => {
          const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

          return (
            <>
              <Input
                id={field.name}
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                aria-invalid={isInvalid}
              />
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </>
          );
        }}
      </form.Field>
      <form.Field name="amount">
        {(field) => {
          const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

          return (
            <>
              <Input
                id={field.name}
                value={field.state.value}
                type="number"
                onChange={(e) => field.handleChange(Number(e.target.value))}
                aria-invalid={isInvalid}
              />
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </>
          );
        }}
      </form.Field>

      <form.Field name="ingredients" mode="array">
        {(field) => {
          const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

          return (
            <div>
              {field.state.value.map((_, i) => (
                <div key={i}>
                  <form.Field name={`ingredients[${i}].ingredientId`}>
                    {(subField) => {
                      const isInvalid =
                        subField.state.meta.isTouched && !subField.state.meta.isValid;

                      return (
                        <>
                          <Combobox<Ingredient>
                            items={ingredients.data}
                            itemToStringLabel={(ing) => ing.name}
                            onValueChange={(ing) => {
                              if (ing === null) return;
                              subField.handleChange(ing.id);
                            }}
                          >
                            <ComboboxInput placeholder="Ingredient..." />
                            <ComboboxContent>
                              <ComboboxEmpty>No ingredients found.</ComboboxEmpty>
                              <ComboboxList>
                                {(item: Ingredient) => (
                                  <ComboboxItem key={item.id} value={item}>
                                    {item.name}
                                  </ComboboxItem>
                                )}
                              </ComboboxList>
                            </ComboboxContent>
                          </Combobox>
                          {isInvalid && <FieldError errors={subField.state.meta.errors} />}
                        </>
                      );
                    }}
                  </form.Field>
                  <form.Field name={`ingredients[${i}].amount`}>
                    {(subField) => {
                      const isInvalid =
                        subField.state.meta.isTouched && !subField.state.meta.isValid;

                      return (
                        <>
                          <Input
                            id={subField.name}
                            value={subField.state.value}
                            type="number"
                            onChange={(e) => subField.handleChange(Number(e.target.value))}
                            aria-invalid={isInvalid}
                          />
                          {isInvalid && <FieldError errors={subField.state.meta.errors} />}
                        </>
                      );
                    }}
                  </form.Field>
                </div>
              ))}
              <Button type="button" onClick={() => field.pushValue({ ingredientId: 0, amount: 0 })}>
                Add ingredient
              </Button>
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </div>
          );
        }}
      </form.Field>

      <form.Subscribe selector={(s) => [s.canSubmit, s.isSubmitting] as const}>
        {([canSubmit, isSubmitting]) => (
          <Button type="submit" disabled={!canSubmit || isSubmitting}>
            {isSubmitting ? <Spinner /> : "Create"}
          </Button>
        )}
      </form.Subscribe>

      {create.isError && <p>{`Error: ${create.error.message}`}</p>}
    </form>
  );
}
