/* eslint-disable @typescript-eslint/no-explicit-any */

export default function DashboardLayout({admin,driver,user}: Readonly<{
  admin: React.ReactNode;
  driver: React.ReactNode;
  user: React.ReactNode;
}>) {
  const currentRole: any = "user";
  return (
    <div>
      {currentRole == "user" && user}
      {currentRole == "driver" && driver}
      {currentRole == "admin" && admin}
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
