"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminBooksPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    else if (status === "authenticated" && session?.user?.role !== "admin")
      router.push("/");
  }, [status, session, router]);

  useEffect(() => {
    if (status === "authenticated") fetchBooks();
  }, [status]);

  const fetchBooks = async () => {
    try {
      const res = await fetch("/api/books");
      const result = await res.json();
      if (result.success) setBooks(result.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (bid, btitle) => {
    if (!confirm(`ต้องการลบ "${btitle}" ใช่ไหม?`)) return;
    try {
      const res = await fetch(`/api/books?id=${bid}`, { method: "DELETE" });
      const result = await res.json();
      if (result.success) {
        setSuccess("ลบหนังสือสำเร็จ");
        fetchBooks();
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError(result.error);
      }
    } catch {
      setError("เกิดข้อผิดพลาด");
    }
  };

  if (status === "loading") {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  if (session?.user?.role !== "admin") return null;

  return (
    <div className="container py-4">
      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="fw-bold text-primary mb-0">📖 จัดการหนังสือ</h4>
            <Link href="/admin/books/new" className="btn btn-primary">
              ➕ เพิ่มหนังสือ
            </Link>
          </div>

          {error && <div className="alert alert-danger">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"></div>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>ชื่อหนังสือ</th>
                    <th>หมวดหมู่</th>
                    <th>จำนวน</th>
                    <th className="text-end">จัดการ</th>
                  </tr>
                </thead>
                <tbody>
                  {books.length > 0 ? (
                    books.map((book, i) => (
                      <tr key={book.bid}>
                        <td>{i + 1}</td>
                        <td className="fw-medium">{book.btitle}</td>
                        <td>
                          <span className="badge bg-info text-dark">
                            {book.cname || "ไม่ระบุ"}
                          </span>
                        </td>
                        <td>{book.bqty || 1}</td>
                        <td className="text-end">
                          <Link
                            href={`/admin/books/${book.bid}`}
                            className="btn btn-sm btn-warning me-1"
                          >
                            ✏️ แก้ไข
                          </Link>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(book.bid, book.btitle)}
                          >
                            🗑️ ลบ
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center text-muted py-4">
                        ยังไม่มีหนังสือในระบบ
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
