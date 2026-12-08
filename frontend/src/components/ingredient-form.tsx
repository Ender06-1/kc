import { useForm } from "@tanstack/react-form";
import { FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  createIngredient,
  editIngredient,
  type UpsertIngredientCmd,
  upsertIngredientCmdSchema,
} from "@/api";
import { Spinner } from "./ui/spinner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useGetIngredient } from "@/hooks";

const upsertIngredientCmdDefault: UpsertIngredientCmd = {
  name: "",
  unit: "",
};

interface IngredientFormProps {
  ingredientId?: number;
}

export function IngredientForm({ ingredientId }: IngredientFormProps) {
  if (ingredientId === undefined) return <IngredientCreateForm />;
  return <IngredientEditForm ingredientId={ingredientId} />;
}

function IngredientCreateForm() {
  const navigate = useNavigate();

  const queryClient = useQueryClient();

  const create = useMutation({
    mutationFn: createIngredient,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ingredients"] });
      navigate({ to: "/ingredient" });
    },
  });

  return (
    <IngredientUpsertForm
      cmd={upsertIngredientCmdDefault}
      onSubmit={async (cmd) => {
        await create.mutateAsync(cmd);
      }}
    />
  );
}

interface IngredientEditFormProps {
  ingredientId: number;
}

function IngredientEditForm({ ingredientId }: IngredientEditFormProps) {
  const navigate = useNavigate();

  const queryClient = useQueryClient();

  const ingredient = useGetIngredient(ingredientId);

  const edit = useMutation({
    mutationFn: ({ ingredientId, cmd }: { ingredientId: number; cmd: UpsertIngredientCmd }) =>
      editIngredient(ingredientId, cmd),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ingredients"] });
      navigate({ to: "/ingredient" });
    },
  });

  if (ingredient.isError) return `Error: ${ingredient.error.message}`;

  if (ingredient.isPending) return <Spinner />;

  const cmd = { name: ingredient.data.name, unit: ingredient.data.unit };

  return (
    <IngredientUpsertForm
      cmd={cmd}
      onSubmit={async (cmd) => edit.mutateAsync({ ingredientId, cmd })}
    />
  );
}

interface IngredientUpsertFormProps {
  cmd: UpsertIngredientCmd;
  onSubmit: (cmd: UpsertIngredientCmd) => Promise<void>;
}

function IngredientUpsertForm({ cmd, onSubmit }: IngredientUpsertFormProps) {
  const form = useForm({
    defaultValues: cmd,
    validators: { onSubmit: upsertIngredientCmdSchema },
    onSubmit: async ({ value, formApi }) => {
      await onSubmit(value);
      formApi.reset(upsertIngredientCmdDefault);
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
