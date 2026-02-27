"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";

export default function AdminProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated" && session?.user?.role !== "admin") {
      router.push("/");
    }
  }, [status, session, router]);

  const getInitials = (name) => {
    if (!name) return "U";
    return name.charAt(0).toUpperCase();
  };

  if (status === "loading") {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-2">กำลังตรวจสอบ...</p>
      </div>
    );
  }

  if (status === "unauthenticated" || session?.user?.role !== "admin") {
    return null;
  }

  return (
    <div className="container py-4">
      <div className="row">
        <div className="col-md-6 mx-auto">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-5">
              <div className="text-center mb-4">
                <h1 className="h3 mb-2 fw-bold text-primary">
                  👤 โปรไฟล์ Admin
                </h1>
              </div>

              <div className="text-center mb-4">
                <div
                  className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto fw-bold"
                  style={{
                    width: "100px",
                    height: "100px",
                    fontSize: "40px",
                  }}
                >
                  {getInitials(session.user?.name)}
                </div>
              </div>

              <div className="list-group list-group-flush">
                <div className="list-group-item d-flex justify-content-between py-3">
                  <strong>ชื่อ</strong>
                  <span>{session.user?.name || "-"}</span>
                </div>
                <div className="list-group-item d-flex justify-content-between py-3">
                  <strong>อีเมล</strong>
                  <span>{session.user?.email || "-"}</span>
                </div>
                <div className="list-group-item d-flex justify-content-between py-3">
                  <strong>สิทธิ์</strong>
                  <span className="badge bg-danger fs-6">
                    {session.user?.role || "-"}
                  </span>
                </div>
                <div className="list-group-item d-flex justify-content-between py-3">
                  <strong>User ID</strong>
                  <span className="text-muted">#{session.user?.id}</span>
                </div>
              </div>

              <div className="text-center mt-4">
                <Link
                  href="/admin/categories"
                  className="text-muted text-decoration-none"
                >
                  ← กลับหน้า Admin
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
