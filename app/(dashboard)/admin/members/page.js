"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function MembersPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated" && session?.user?.role !== "admin") {
      router.push("/");
    }
  }, [status, session, router]);

  useEffect(() => {
    if (status === "authenticated") {
      fetchMembers();
    }
  }, [status]);

  const fetchMembers = async () => {
    try {
      const res = await fetch("/api/users");
      const result = await res.json();
      if (result.success) {
        setMembers(result.data);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (id === session?.user?.id) {
      alert("ไม่สามารถลบบัญชีตัวเองได้!");
      return;
    }

    if (!confirm(`ต้องการลบสมาชิก "${name}" ใช่ไหม?`)) return;

    try {
      const res = await fetch(`/api/users?id=${id}`, { method: "DELETE" });
      const result = await res.json();

      if (result.success) {
        setSuccess("ลบสมาชิกสำเร็จ");
        fetchMembers();
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError(result.error);
      }
    } catch (error) {
      setError("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
    }
  };

  const getRoleBadge = (role) => {
    if (role === "admin") {
      return <span className="badge bg-danger">Admin</span>;
    }
    return <span className="badge bg-primary">User</span>;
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
        <div className="col-lg-10 mx-auto">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-5">
              <div className="text-center mb-4">
                <h1 className="h3 mb-2 fw-bold text-primary">
                  👥 จัดการสมาชิก
                </h1>
                <p className="text-muted">ดูรายชื่อและจัดการสมาชิกทั้งหมด</p>
              </div>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}
              {success && (
                <div className="alert alert-success" role="alert">
                  {success}
                </div>
              )}

              {loading ? (
                <div className="text-center py-5">
                  <div
                    className="spinner-border text-primary"
                    role="status"
                  ></div>
                  <p className="mt-2">กำลังโหลด...</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead className="table-light">
                      <tr>
                        <th>#</th>
                        <th>ชื่อ</th>
                        <th>อีเมล</th>
                        <th>แผนก</th>
                        <th>สิทธิ์</th>
                        <th className="text-end">จัดการ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {members.length > 0 ? (
                        members.map((member, index) => (
                          <tr key={member.id}>
                            <td>{index + 1}</td>
                            <td className="fw-medium">{member.name}</td>
                            <td className="text-muted">{member.email}</td>
                            <td>{member.department || "-"}</td>
                            <td>{getRoleBadge(member.role)}</td>
                            <td className="text-end">
                              {member.id === session?.user?.id ? (
                                <span className="badge bg-secondary">
                                  ตัวเอง
                                </span>
                              ) : (
                                <button
                                  className="btn btn-sm btn-danger"
                                  onClick={() =>
                                    handleDelete(member.id, member.name)
                                  }
                                >
                                  🗑️ ลบ
                                </button>
                              )}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan="6"
                            className="text-center text-muted py-4"
                          >
                            ยังไม่มีสมาชิก
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="text-muted small mt-2">
                สมาชิกทั้งหมด <strong>{members.length}</strong> คน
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
