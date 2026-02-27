"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminTransactionsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [returningId, setReturningId] = useState(null);
  const [returnQty, setReturnQty] = useState(1);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated" && session?.user?.role !== "admin") {
      router.push("/");
    }
  }, [status, session, router]);

  useEffect(() => {
    if (status === "authenticated") {
      fetchTransactions();
    }
  }, [status]);

  const fetchTransactions = async () => {
    try {
      const res = await fetch("/api/transactions");
      const result = await res.json();
      if (result.success) {
        setTransactions(result.data);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const submitReturn = async (tid) => {
    if (!confirm(`ต้องการคืนหนังสือจำนวน ${returnQty} เล่ม ใช่ไหม?`)) return;

    try {
      const res = await fetch("/api/transactions", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tid, tstat: "returned", returnQty }),
      });
      const result = await res.json();

      if (result.success) {
        setSuccess("อัปเดตสถานะสำเร็จ");
        setReturningId(null);
        fetchTransactions();
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError(result.error);
      }
    } catch (error) {
      setError("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
    }
  };

  const handleDelete = async (tid) => {
    if (!confirm("ต้องการลบรายการนี้ใช่ไหม?")) return;

    try {
      const res = await fetch(`/api/transactions?id=${tid}`, {
        method: "DELETE",
      });
      const result = await res.json();

      if (result.success) {
        setSuccess("ลบรายการสำเร็จ");
        fetchTransactions();
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError(result.error);
      }
    } catch (error) {
      setError("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
    }
  };

  const getStatusBadge = (tstat) => {
    if (tstat === "returned") {
      return <span className="badge bg-success">✅ คืนแล้ว</span>;
    }
    return <span className="badge bg-warning text-dark">📖 กำลังยืม</span>;
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    return d.toLocaleDateString("th-TH");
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
        <div className="col-lg-12 mx-auto">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-5">
              <div className="text-center mb-4">
                <h1 className="h3 mb-2 fw-bold text-primary">
                  📋 จัดการรายการยืม-คืน
                </h1>
                <p className="text-muted">
                  ดูและจัดการรายการยืม-คืนหนังสือทั้งหมด
                </p>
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
                        <th>รหัส</th>
                        <th>ผู้ยืม</th>
                        <th>หนังสือ</th>
                        <th>จำนวน</th>
                        <th>วันยืม</th>
                        <th>วันคืน</th>
                        <th>สถานะ</th>
                        <th className="text-end">จัดการ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.length > 0 ? (
                        transactions.map((t, index) => (
                          <tr key={t.tid}>
                            <td>{index + 1}</td>
                            <td>
                              <span className="badge bg-secondary">
                                #{t.tid}
                              </span>
                            </td>
                            <td className="fw-medium">{t.name}</td>
                            <td>{t.btitle}</td>
                            <td>{t.tqty || 1}</td>
                            <td className="small">{formatDate(t.tlend)}</td>
                            <td className="small">{formatDate(t.trest)}</td>
                            <td>{getStatusBadge(t.tstat)}</td>
                            <td className="text-end">
                              {t.tstat === "borrowed" &&
                                (returningId === t.tid ? (
                                  <div className="d-flex align-items-center justify-content-end gap-1 mb-1">
                                    <input
                                      type="number"
                                      className="form-control form-control-sm text-center"
                                      style={{ width: "60px" }}
                                      value={returnQty}
                                      onChange={(e) =>
                                        setReturnQty(e.target.value)
                                      }
                                      min="1"
                                      max={t.tqty || 1}
                                    />
                                    <button
                                      className="btn btn-sm btn-success px-2"
                                      onClick={() => submitReturn(t.tid)}
                                    >
                                      ยืนยัน
                                    </button>
                                    <button
                                      className="btn btn-sm btn-light border px-2 text-muted"
                                      onClick={() => setReturningId(null)}
                                    >
                                      ✖
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    className="btn btn-sm btn-success me-1"
                                    onClick={() => {
                                      setReturningId(t.tid);
                                      setReturnQty(t.tqty || 1);
                                    }}
                                  >
                                    ✅ คืน
                                  </button>
                                ))}
                              <button
                                className="btn btn-sm btn-danger"
                                onClick={() => handleDelete(t.tid)}
                              >
                                🗑️ ลบ
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan="9"
                            className="text-center text-muted py-4"
                          >
                            ยังไม่มีรายการยืม-คืน
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="text-muted small mt-2">
                รายการทั้งหมด <strong>{transactions.length}</strong> รายการ |{" "}
                กำลังยืม{" "}
                <strong>
                  {transactions.filter((t) => t.tstat === "borrowed").length}
                </strong>{" "}
                | คืนแล้ว{" "}
                <strong>
                  {transactions.filter((t) => t.tstat === "returned").length}
                </strong>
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
