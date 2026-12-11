import { useForm } from "@tanstack/react-form";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { type UpsertIngredientCmd, upsertIngredientCmdSchema } from "@/api";
import { Spinner } from "@/components/ui/spinner";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const upsertIngredientCmdDefault: UpsertIngredientCmd = {
  name: "",
  unit: "",
};

interface IngredientFormProps {
  cmd?: UpsertIngredientCmd;
  onSubmit: (cmd: UpsertIngredientCmd) => void;
}

export function IngredientForm({ cmd, onSubmit }: IngredientFormProps) {
  const formId = "ingredient-form";

  const form = useForm({
    defaultValues: cmd ?? upsertIngredientCmdDefault,
    validators: { onSubmit: upsertIngredientCmdSchema },
    onSubmit: ({ value, formApi }) => {
      onSubmit(value);
      formApi.reset();
    },
  });

  return (
    <Card className="min-w-80">
      <CardHeader>
        <CardTitle>{cmd ? "Edit an ingredient" : "Create a new ingredient"}</CardTitle>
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
                  <Field>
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
            <form.Field name="unit">
              {(field) => {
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
