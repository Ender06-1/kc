import { useForm } from "@tanstack/react-form";
import { FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { type UpsertIngredientCmd, upsertIngredientCmdSchema } from "@/api";
import { Spinner } from "./ui/spinner";

const upsertIngredientCmdDefault: UpsertIngredientCmd = {
  name: "",
  unit: "",
};

interface IngredientFormProps {
  cmd?: UpsertIngredientCmd;
  onSubmit: (cmd: UpsertIngredientCmd) => Promise<void>;
}

export function IngredientForm({ cmd, onSubmit }: IngredientFormProps) {
  const form = useForm({
    defaultValues: cmd ?? upsertIngredientCmdDefault,
    validators: { onSubmit: upsertIngredientCmdSchema },
    onSubmit: async ({ value, formApi }) => {
      await onSubmit(value);
      formApi.reset();
    },
  });

  return (
    <form
      id="create-ingredient-form"
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <form.Field
        name="name"
        children={(field) => {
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
      />
      <form.Field
        name="unit"
        children={(field) => {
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
      />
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
