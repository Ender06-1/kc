import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Link, Outlet, createRootRoute } from "@tanstack/react-router";
import { CirclePlus } from "lucide-react";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <>
      <Sidebar variant="inset">
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/ingredient">Ingredients</Link>
                </SidebarMenuButton>
                <SidebarMenuAction asChild>
                  <Link to="/ingredient/add">
                    <CirclePlus />
                  </Link>
                </SidebarMenuAction>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/recipe">Recipes</Link>
                </SidebarMenuButton>
                <SidebarMenuAction asChild>
                  <Link to="/recipe/add">
                    <CirclePlus />
                  </Link>
                </SidebarMenuAction>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <SidebarTrigger />
        <div className="h-full">
          <Outlet />
        </div>
      </SidebarInset>
    </>
  );
}
