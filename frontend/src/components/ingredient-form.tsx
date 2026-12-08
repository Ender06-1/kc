import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "@tanstack/react-form";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { type CreateIngredientCmd, createIngredient, createIngredientCmdSchema } from "@/api";

const createIngredientCmdDefault: CreateIngredientCmd = {
  name: "",
  unit: "",
};

export function IngredientForm() {
  const navigate = useNavigate({ from: "/ingredient/add" });

  const queryClient = useQueryClient();

  const createIngredientMut = useMutation({
    mutationFn: createIngredient,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ingredients"] });
      navigate({ to: "/ingredient" });
    },
  });

  const form = useForm({
    defaultValues: createIngredientCmdDefault,
    validators: { onSubmit: createIngredientCmdSchema },
    onSubmit: async ({ value, formApi }) => {
      await createIngredientMut.mutateAsync(value);
      formApi.reset();
    },
  });

  return (
    <>
      <form
        id="create-ingredient-form"
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <FieldGroup>
          <form.Field
            name="name"
            children={(field) => {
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
          />
          <form.Field
            name="unit"
            children={(field) => {
              const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field aria-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Unit</FieldLabel>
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
          />
        </FieldGroup>
      </form>
      <Button type="submit" form="create-ingredient-form">
        Submit
      </Button>
    </>
  );
}
