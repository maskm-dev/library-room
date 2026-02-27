"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";

export default function AdminNavbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { data: session } = useSession();

  const menuItems = [
    { href: "/admin/categories", label: "📂 หมวดหมู่" },
    { href: "/admin/books", label: "📖 หนังสือ" },
    { href: "/admin/members", label: "👥 สมาชิก" },
    { href: "/admin/transactions", label: "📋 ยืม-คืน" },
    { href: "/admin/profile", label: "👤 โปรไฟล์" },
  ];

  const isActive = (path) => pathname === path;

  const handleLogout = () => {
    if (confirm("ต้องการออกจากระบบใช่หรือไม่?")) {
      signOut({ callbackUrl: "/" });
    }
  };

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <nav
        className="navbar navbar-dark sticky-top py-2 px-3 d-flex justify-content-between align-items-center"
        style={{ backgroundColor: "#2d2d2d" }}
      >
        <button
          className="btn btn-outline-secondary border-0 d-lg-none"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open menu"
        >
          <span style={{ fontSize: "22px", color: "#ccc" }}>☰</span>
        </button>

        <Link
          className="navbar-brand fw-bold mb-0 mx-lg-0 mx-auto"
          href="/admin"
        >
          ⚙️ Admin Panel
        </Link>

        <ul className="navbar-nav flex-row gap-1 d-none d-lg-flex me-auto ms-4">
          {menuItems.map((item) => (
            <li className="nav-item" key={item.href}>
              <Link
                className={`nav-link px-3 py-2 ${isActive(item.href) ? "active fw-bold" : ""}`}
                href={item.href}
                style={
                  isActive(item.href)
                    ? {
                        backgroundColor: "rgba(255,255,255,0.1)",
                        borderRadius: "6px",
                      }
                    : {}
                }
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="d-none d-lg-flex align-items-center gap-2">
          <Link className="nav-link text-light px-2" href="/">
            🏠 หน้าหลัก
          </Link>
          <div
            className="rounded-circle d-flex align-items-center justify-content-center fw-bold"
            style={{
              width: "32px",
              height: "32px",
              fontSize: "14px",
              backgroundColor: "#6c757d",
              color: "#fff",
            }}
          >
            {session?.user?.name?.charAt(0).toUpperCase() || "A"}
          </div>
          <span className="small text-secondary">{session?.user?.name}</span>
          <button
            className="btn btn-outline-secondary btn-sm ms-2"
            onClick={handleLogout}
          >
            ออกจากระบบ
          </button>
        </div>

        <div className="d-lg-none" style={{ width: "40px" }}></div>
      </nav>

      {drawerOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100"
          style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1040 }}
          onClick={closeDrawer}
        />
      )}

      <div
        className="position-fixed top-0 start-0 h-100 d-lg-none"
        style={{
          width: "280px",
          backgroundColor: "#1e1e1e",
          zIndex: 1050,
          transform: drawerOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.3s ease",
          overflowY: "auto",
        }}
      >
        <div
          className="d-flex justify-content-between align-items-center p-3"
          style={{ borderBottom: "1px solid #3a3a3a" }}
        >
          <span className="text-white fw-bold fs-5">⚙️ Admin</span>
          <button
            className="btn btn-sm text-white border-0"
            onClick={closeDrawer}
            style={{ fontSize: "20px" }}
          >
            ✕
          </button>
        </div>

        <div
          className="p-3 d-flex align-items-center gap-3"
          style={{ borderBottom: "1px solid #3a3a3a" }}
        >
          <div
            className="rounded-circle d-flex align-items-center justify-content-center fw-bold"
            style={{
              width: "44px",
              height: "44px",
              fontSize: "18px",
              backgroundColor: "#6c757d",
              color: "#fff",
              flexShrink: 0,
            }}
          >
            {session?.user?.name?.charAt(0).toUpperCase() || "A"}
          </div>
          <div>
            <div className="text-white fw-medium">{session?.user?.name}</div>
            <small className="text-secondary">{session?.user?.email}</small>
          </div>
        </div>

        <nav className="py-2">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="d-flex align-items-center px-3 py-3 text-decoration-none"
              onClick={closeDrawer}
              style={{
                color: isActive(item.href) ? "#fff" : "#adb5bd",
                backgroundColor: isActive(item.href)
                  ? "rgba(255,255,255,0.1)"
                  : "transparent",
                borderLeft: isActive(item.href)
                  ? "3px solid #0d6efd"
                  : "3px solid transparent",
                fontSize: "15px",
                fontWeight: isActive(item.href) ? "600" : "400",
                transition: "all 0.2s ease",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-3 mt-auto" style={{ borderTop: "1px solid #3a3a3a" }}>
          <Link
            href="/"
            className="d-block text-decoration-none text-secondary py-2 px-1 mb-2"
            onClick={closeDrawer}
          >
            🏠 กลับหน้าหลัก
          </Link>
          <button
            className="btn btn-outline-danger btn-sm w-100"
            onClick={handleLogout}
          >
            🚪 ออกจากระบบ
          </button>
        </div>
      </div>
    </>
  );
}
