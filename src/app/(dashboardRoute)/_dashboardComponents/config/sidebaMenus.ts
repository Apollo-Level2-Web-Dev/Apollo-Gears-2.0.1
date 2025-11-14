export const sidebarMenus = {
  user: [
    { label: "dashboard", href: "/dashboard" },
    { label: "setting", href: "/dashboard/setting" },
  ],
  driver: [{ label: "diver home", href: "/driver-dashboard" }],

  admin: [{ label: "admin home", href: "/admin-dashboard" }],
} as const;
