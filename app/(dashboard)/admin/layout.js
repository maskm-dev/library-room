import AdminNavbar from "@/components/AdminNavbar";

export default function AdminLayout({ children }) {
  return (
    <>
      <AdminNavbar />
      <main className="min-vh-100" style={{ backgroundColor: "#f5f5f5" }}>
        {children}
      </main>
    </>
  );
}
