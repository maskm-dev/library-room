"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { data: session, status } = useSession();

  if (pathname.startsWith("/admin")) return null;

  const publicItems = [
    { href: "/", label: "🏠 หน้าหลัก" },
    { href: "/transactions", label: "📋 ประวัติการยืมคืน" },
    { href: "/return", label: "🔄 ส่งคืนหนังสือ" },
  ];

  const isActive = (path) => pathname === path;

  const handleLogout = () => {
    if (confirm("ต้องการออกจากระบบใช่หรือไม่?")) {
      signOut({ callbackUrl: "/" });
    }
  };

  const getInitials = (name) => {
    if (!name) return "U";
    return name.charAt(0).toUpperCase();
  };

  const closeDrawer = () => setDrawerOpen(false);

  if (status === "loading") {
    return (
      <nav className="navbar navbar-dark bg-primary">
        <div className="container">
          <span className="navbar-brand fs-4 fw-bold">📚 ห้องสมุด</span>
        </div>
      </nav>
    );
  }

  return (
    <>
      <nav className="navbar navbar-dark bg-primary sticky-top py-2 px-3 d-flex justify-content-between align-items-center">
        <button
          className="btn btn-outline-light border-0 d-lg-none"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open menu"
        >
          <span style={{ fontSize: "22px", color: "#fff" }}>☰</span>
        </button>

        <Link
          className="navbar-brand fw-bold fs-3 mb-0 mx-lg-0 mx-auto"
          href="/"
        >
          📚 ห้องสมุด
        </Link>

        <ul className="navbar-nav flex-row gap-1 d-none d-lg-flex me-auto ms-4">
          {publicItems.map((item) => (
            <li className="nav-item" key={item.href}>
              <Link
                className={`nav-link px-3 py-2 fs-5 fw-medium ${isActive(item.href) ? "active fw-bold" : ""}`}
                href={item.href}
                style={
                  isActive(item.href)
                    ? {
                        backgroundColor: "rgba(255,255,255,0.15)",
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
          {session ? (
            <>
              <div
                className="rounded-circle bg-white text-primary d-flex align-items-center justify-content-center fw-bold"
                style={{
                  width: "36px",
                  height: "36px",
                  fontSize: "15px",
                }}
              >
                {getInitials(session.user?.name)}
              </div>
              <span className="small text-white-50">{session.user?.name}</span>
              {session.user?.role === "admin" && (
                <Link
                  className="btn btn-outline-light btn-sm ms-1"
                  href="/admin"
                >
                  ⚙️ Admin
                </Link>
              )}
              <button
                className="btn btn-outline-light btn-sm ms-1"
                onClick={handleLogout}
              >
                ออกจากระบบ
              </button>
            </>
          ) : (
            <Link
              className="btn btn-light btn-lg text-primary px-4 fw-medium"
              href="/login"
            >
              🔐 เข้าสู่ระบบ
            </Link>
          )}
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
          backgroundColor: "#0a408a",
          zIndex: 1050,
          transform: drawerOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.3s ease",
          overflowY: "auto",
        }}
      >
        <div
          className="d-flex justify-content-between align-items-center p-3"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.2)" }}
        >
          <span className="text-white fw-bold fs-5">📚 ห้องสมุด</span>
          <button
            className="btn btn-sm text-white border-0"
            onClick={closeDrawer}
            style={{ fontSize: "20px" }}
          >
            ✕
          </button>
        </div>

        {session && (
          <div
            className="p-3 d-flex align-items-center gap-3"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.2)" }}
          >
            <div
              className="rounded-circle bg-white text-primary d-flex align-items-center justify-content-center fw-bold"
              style={{
                width: "44px",
                height: "44px",
                fontSize: "18px",
                flexShrink: 0,
              }}
            >
              {getInitials(session.user?.name)}
            </div>
            <div>
              <div className="text-white fw-medium">{session.user?.name}</div>
              <small style={{ color: "rgba(255,255,255,0.6)" }}>
                {session.user?.email}
              </small>
            </div>
          </div>
        )}

        <nav className="py-2">
          {publicItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="d-flex align-items-center px-3 py-3 text-decoration-none"
              onClick={closeDrawer}
              style={{
                color: isActive(item.href) ? "#fff" : "rgba(255,255,255,0.7)",
                backgroundColor: isActive(item.href)
                  ? "rgba(255,255,255,0.15)"
                  : "transparent",
                borderLeft: isActive(item.href)
                  ? "3px solid #fff"
                  : "3px solid transparent",
                fontSize: "15px",
                fontWeight: isActive(item.href) ? "600" : "400",
                transition: "all 0.2s ease",
              }}
            >
              {item.label}
            </Link>
          ))}

          {session?.user?.role === "admin" && (
            <Link
              href="/admin"
              className="d-flex align-items-center px-3 py-3 text-decoration-none"
              onClick={closeDrawer}
              style={{
                color: "rgba(255,255,255,0.7)",
                borderLeft: "3px solid transparent",
                fontSize: "15px",
                transition: "all 0.2s ease",
              }}
            >
              ⚙️ จัดการระบบ (Admin)
            </Link>
          )}
        </nav>

        <div
          className="p-3 mt-auto"
          style={{ borderTop: "1px solid rgba(255,255,255,0.2)" }}
        >
          {session ? (
            <button
              className="btn btn-outline-light btn-sm w-100"
              onClick={handleLogout}
            >
              🚪 ออกจากระบบ
            </button>
          ) : (
            <Link
              href="/login"
              className="btn btn-light btn-sm w-100 text-primary fw-medium"
              onClick={closeDrawer}
            >
              🔐 เข้าสู่ระบบ
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
