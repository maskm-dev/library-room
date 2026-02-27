"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function CategoriesPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ cname: "" });
  const [editingId, setEditingId] = useState(null);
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
      fetchCategories();
    }
  }, [status]);

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/categories");
      const result = await res.json();
      if (result.success) {
        setCategories(result.data);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const method = editingId ? "PUT" : "POST";
      const bodyData = editingId ? { cid: editingId, ...formData } : formData;

      const res = await fetch("/api/categories", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyData),
      });

      const result = await res.json();

      if (result.success) {
        setSuccess(editingId ? "อัปเดตหมวดหมู่สำเร็จ" : "เพิ่มหมวดหมู่สำเร็จ");
        setFormData({ cname: "" });
        setEditingId(null);
        fetchCategories();
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError(result.error);
      }
    } catch (error) {
      setError("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
    }
  };

  const handleEdit = (category) => {
    setFormData({ cname: category.cname });
    setEditingId(category.cid);
  };

  const handleDelete = async (cid, cname) => {
    if (!confirm(`ต้องการลบหมวดหมู่ "${cname}" ใช่ไหม?`)) return;

    try {
      const res = await fetch("/api/categories", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cid }),
      });

      const result = await res.json();

      if (result.success) {
        setSuccess("ลบหมวดหมู่สำเร็จ");
        fetchCategories();
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError(result.error);
      }
    } catch (error) {
      setError("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
    }
  };

  const handleCancel = () => {
    setFormData({ cname: "" });
    setEditingId(null);
    setError("");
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
        <div className="col-md-8 mx-auto">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-5">
              <div className="text-center mb-4">
                <h1 className="h3 mb-2 fw-bold text-primary">
                  📚 จัดการหมวดหมู่หนังสือ
                </h1>
                <p className="text-muted">เพิ่ม แก้ไข หรือลบหมวดหมู่</p>
              </div>

              {error && (
                <div
                  className="alert alert-danger d-flex align-items-center"
                  role="alert"
                >
                  <i className="bi bi-exclamation-triangle-fill me-2"></i>
                  <div>{error}</div>
                </div>
              )}
              {success && (
                <div
                  className="alert alert-success d-flex align-items-center"
                  role="alert"
                >
                  <i className="bi bi-check-circle-fill me-2"></i>
                  <div>{success}</div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mb-4">
                <div className="mb-3">
                  <label htmlFor="cname" className="form-label fw-medium">
                    ชื่อหมวดหมู่
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    id="cname"
                    value={formData.cname}
                    onChange={(e) =>
                      setFormData({ ...formData, cname: e.target.value })
                    }
                    placeholder="เช่น นิยาย, วิทยาศาสตร์"
                    required
                  />
                </div>

                <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                  {editingId && (
                    <button
                      type="button"
                      className="btn btn-secondary me-md-2"
                      onClick={handleCancel}
                    >
                      ยกเลิก
                    </button>
                  )}
                  <button type="submit" className="btn btn-primary">
                    {editingId ? "💾 อัปเดต" : "➕ เพิ่มหมวดหมู่"}
                  </button>
                </div>
              </form>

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
                        <th>ชื่อหมวดหมู่</th>
                        <th className="text-end">จัดการ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {categories.length > 0 ? (
                        categories.map((cat, index) => (
                          <tr key={cat.cid}>
                            <td>{index + 1}</td>
                            <td className="fw-medium">{cat.cname}</td>
                            <td className="text-end">
                              <button
                                className="btn btn-sm btn-warning me-1"
                                onClick={() => handleEdit(cat)}
                              >
                                ✏️ แก้ไข
                              </button>
                              <button
                                className="btn btn-sm btn-danger"
                                onClick={() => handleDelete(cat.cid, cat.cname)}
                              >
                                🗑️ ลบ
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan="3"
                            className="text-center text-muted py-4"
                          >
                            ยังไม่มีหมวดหมู่
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="text-center mt-4">
                <a href="/admin" className="text-muted text-decoration-none">
                  ← กลับหน้า Admin
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
