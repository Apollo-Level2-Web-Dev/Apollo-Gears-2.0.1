/* eslint-disable @typescript-eslint/no-explicit-any */

import Sidebar from "./_dashboardComponents/components/Sidebar";
import Providers from "./_dashboardComponents/config/providers";
import { roleComponentMap } from "./_dashboardComponents/config/roleMap";
import { sidebarMenus } from "./_dashboardComponents/config/sidebaMenus";

export default function DashboardLayout({
  admin,
  driver,
  user,
}: Readonly<{
  admin: React.ReactNode;
  driver: React.ReactNode;
  user: React.ReactNode;
}>) {
  // const currentRole: any = "user";

  const sidebarItems = sidebarMenus["admin"];
  const ActiveComponent = roleComponentMap["admin"]?.({
    user,
    driver,
    admin,
  });

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="admin" items={sidebarItems}></Sidebar>
      <main className="flex-1 p-6">
        <div className="mt-6">
          <Providers>{ActiveComponent}</Providers>
        </div>
      </main>
    </div>
  );
}

// app
//  (commonRoute)
//  (dashboard)
// admin
// loyout.tsx
// user
// loyout.tsx
// doctor
// loyout.tsx

// app
//  (commonRoute)
//  (dashboard)
// @admin
// @user
// @drive

// layout.tsx
