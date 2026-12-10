import { useForm } from "@tanstack/react-form";
import { FieldError } from "@/components/ui/field";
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

const upsertRecipeCmdDefault: UpsertRecipeCmd = {
  name: "",
  amount: 0,
  ingredients: [],
};

interface RecipeFormProps {
  cmd?: UpsertRecipeCmd;
  ingredients: IngredientDto[];
  onSubmit: (cmd: UpsertRecipeCmd) => void;
}

export function RecipeForm({ cmd, ingredients, onSubmit }: RecipeFormProps) {
  const form = useForm({
    defaultValues: cmd ?? upsertRecipeCmdDefault,
    validators: { onSubmit: upsertRecipeCmdSchema },
    onSubmit: ({ value, formApi }) => {
      onSubmit(value);
      formApi.reset();
    },
  });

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
                          <Combobox<IngredientDto>
                            items={ingredients}
                            itemToStringLabel={(ing) => ing.name}
                            value={ingredients.find((i) => i.id === subField.state.value) ?? null}
                            onValueChange={(ing) => {
                              if (ing === null) return;
                              subField.handleChange(ing.id);
                            }}
                          >
                            <ComboboxInput placeholder="Ingredient..." />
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
            {isSubmitting ? <Spinner /> : "Submit"}
          </Button>
        )}
      </form.Subscribe>
    </form>
  );
}
