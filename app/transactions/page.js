"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactions();
  }, []);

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

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    return d.toLocaleDateString("th-TH");
  };

  return (
    <main className="container py-5">
      <h1 className="mb-4 text-center">📋 ประวัติการยืมคืนหนังสือ</h1>

      <div className="card shadow-sm">
        <div className="card-header bg-warning text-dark">
          <h5 className="mb-0">รายการยืมคืนทั้งหมด</h5>
        </div>
        <div className="card-body">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>รหัสรายการ</th>
                    <th>ชื่อสมาชิก</th>
                    <th>ชื่อหนังสือ</th>
                    <th>จำนวน</th>
                    <th>วันที่ยืม</th>
                    <th>กำหนดคืน</th>
                    <th>สถานะ</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.length > 0 ? (
                    transactions.map((t) => (
                      <tr key={t.tid}>
                        <td>{t.tid}</td>
                        <td>{t.name || "-"}</td>
                        <td>{t.btitle || "-"}</td>
                        <td>{t.tqty || 1}</td>
                        <td>{formatDate(t.tlend)}</td>
                        <td>{formatDate(t.trest)}</td>
                        <td>
                          <span
                            className={`badge ${t.tstat === "returned"
                                ? "bg-success"
                                : "bg-warning text-dark"
                              }`}
                          >
                            {t.tstat === "returned"
                              ? "✅ คืนแล้ว"
                              : "📖 กำลังยืม"}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="text-center">
                        ยังไม่มีประวัติการยืมคืน
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 text-center">
        <Link href="/" className="btn btn-secondary">
          ← กลับหน้าหลัก
        </Link>
      </div>
    </main>
  );
}
