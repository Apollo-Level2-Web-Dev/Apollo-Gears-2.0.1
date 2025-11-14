import { ReactNode } from "react";

interface DashboardNodes {
  user: ReactNode;
  driver: ReactNode;
  admin: ReactNode;
}

export const roleComponentMap: Record<
  "user" | "driver" | "admin",
  (nodes: DashboardNodes) => ReactNode
> = {
  user: (nodes) => nodes.user,
  driver: (nodes) => nodes.driver,
  admin: (nodes) => nodes.admin,
};
