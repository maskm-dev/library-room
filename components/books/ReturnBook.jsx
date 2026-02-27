"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";

export default function ReturnBook() {
  const { data: session, status } = useSession();

  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const [returningId, setReturningId] = useState(null);
  const [returnQty, setReturnQty] = useState(1);

  const fetchBorrowedBooks = useCallback(async () => {
    if (!session?.user?.id) return;
    try {
      const res = await fetch(
        `/api/transactions?uid=${session.user.id}&status=borrowed`,
      );
      const result = await res.json();
      if (result.success) {
        setBorrowedBooks(result.data);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  }, [session?.user?.id]);

  useEffect(() => {
    if (status === "authenticated" && session?.user?.id) {
      fetchBorrowedBooks();
    } else {
      setLoading(false);
    }
  }, [status, session, fetchBorrowedBooks]);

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
        setSuccess(result.message || "คืนหนังสือสำเร็จ");
        setReturningId(null);
        fetchBorrowedBooks();
        setTimeout(() => setSuccess(""), 4000);
      } else {
        setError(result.error);
        setTimeout(() => setError(""), 4000);
      }
    } catch (error) {
      setError("เกิดข้อผิดพลาด กรุณาลองใหม่");
      setTimeout(() => setError(""), 4000);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    return d.toLocaleDateString("th-TH");
  };

  if (status === "unauthenticated") {
    return null;
  }

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">🔄 คืนหนังสือ (หนังสือที่กำลังยืม)</h5>
      </div>
      <div className="card-body">
        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        {loading ? (
          <div className="text-center py-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>ชื่อหนังสือ</th>
                  <th>จำนวน</th>
                  <th>กำหนดคืน</th>
                  <th className="text-end">จัดการ</th>
                </tr>
              </thead>
              <tbody>
                {borrowedBooks.length > 0 ? (
                  borrowedBooks.map((t) => (
                    <tr key={t.tid}>
                      <td
                        className="fw-medium text-truncate"
                        style={{ maxWidth: "150px" }}
                      >
                        {t.btitle}
                      </td>
                      <td>{t.tqty || 1}</td>
                      <td className="small">{formatDate(t.trest)}</td>
                      <td className="text-end">
                        {returningId === t.tid ? (
                          <div className="d-flex align-items-center justify-content-end gap-1">
                            <input
                              type="number"
                              className="form-control form-control-sm text-center"
                              style={{ width: "50px", padding: "0.25rem" }}
                              value={returnQty}
                              onChange={(e) => setReturnQty(e.target.value)}
                              min="1"
                              max={t.tqty || 1}
                            />
                            <button
                              className="btn btn-sm btn-success px-2 py-1"
                              onClick={() => submitReturn(t.tid)}
                            >
                              ยืนยัน
                            </button>
                            <button
                              className="btn btn-sm btn-light border px-2 py-1 text-muted"
                              onClick={() => setReturningId(null)}
                            >
                              ✖
                            </button>
                          </div>
                        ) : (
                          <button
                            className="btn btn-sm btn-success"
                            onClick={() => {
                              setReturningId(t.tid);
                              setReturnQty(t.tqty || 1);
                            }}
                          >
                            ✅ คืน
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center text-muted py-4">
                      ไม่มีหนังสือที่กำลังยืม
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
