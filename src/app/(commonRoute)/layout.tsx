import { Navbar } from "./_comoponent/shared/Navbar";

export default function CommonLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="mx-auto container">
      <Navbar></Navbar>
      {children}
    </div>
  );
}
