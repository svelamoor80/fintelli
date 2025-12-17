import { AuthorizedNavbar } from "../../components/AuthorizedNavbar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    return (
        <>
        <AuthorizedNavbar />
        {children}
        </>
      );
    }
    
