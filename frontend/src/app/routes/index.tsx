import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="flex h-full justify-center items-center text-5xl font-bold">
      <h1>Kitchen Companion</h1>
    </div>
  );
}
