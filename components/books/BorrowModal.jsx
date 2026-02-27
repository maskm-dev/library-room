"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";

export default function BorrowModal({ book, onClose }) {
  const { data: session } = useSession();

  const [borrowQty, setBorrowQty] = useState(1);
  const [borrowDate, setBorrowDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [returnDate, setReturnDate] = useState("");
  const [borrowing, setBorrowing] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const confirmBorrow = async () => {
    if (!session?.user?.id) return;

    setBorrowing(true);
    setMessage({ type: "", text: "" });

    try {
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          uid: session.user.id,
          bid: book.bid,
          borrowQty: borrowQty,
          borrowDate: borrowDate,
          returnDate: returnDate,
        }),
      });
      const result = await res.json();

      if (result.success) {
        setMessage({ type: "success", text: `ยืม "${book.btitle}" สำเร็จ!` });
        setTimeout(() => onClose(), 1500);
      } else {
        setMessage({ type: "danger", text: result.error });
      }
    } catch {
      setMessage({ type: "danger", text: "เกิดข้อผิดพลาด กรุณาลองใหม่" });
    } finally {
      setBorrowing(false);
    }
  };

  return (
    <>
      <div
        className="modal-backdrop fade show"
        onClick={() => !borrowing && onClose()}
      ></div>
      <div className="modal fade show d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <div className="modal-header bg-primary text-white">
              <h5 className="modal-title">📖 ยืมหนังสือ</h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                onClick={() => !borrowing && onClose()}
              ></button>
            </div>
            <div className="modal-body">
              {message.text && (
                <div className={`alert alert-${message.type}`}>
                  {message.text}
                </div>
              )}

              <div className="mb-3">
                <label className="form-label fw-medium">ชื่อหนังสือ</label>
                <input
                  type="text"
                  className="form-control"
                  value={book.btitle}
                  disabled
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-medium">หมวดหมู่</label>
                <input
                  type="text"
                  className="form-control"
                  value={book.cname || "ไม่ระบุ"}
                  disabled
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-medium">จำนวนที่ยืม</label>
                <input
                  type="number"
                  className="form-control"
                  value={borrowQty}
                  onChange={(e) => setBorrowQty(e.target.value)}
                  min="1"
                  max={book.bqty || 1}
                />
                <small className="text-muted">
                  คงเหลือ {book.bqty || 1} เล่ม
                </small>
              </div>

              <div className="row g-3">
                <div className="col-6">
                  <label className="form-label fw-medium">วันที่ยืม</label>
                  <input
                    type="date"
                    className="form-control"
                    value={borrowDate}
                    onChange={(e) => setBorrowDate(e.target.value)}
                  />
                </div>
                <div className="col-6">
                  <label className="form-label fw-medium">กำหนดคืน</label>
                  <input
                    type="date"
                    className="form-control"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    min={borrowDate}
                    required
                  />
                  {!returnDate && (
                    <div className="text-danger small mt-1">
                      * กรุณาเลือกกำหนดคืน
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="modal-footer d-flex flex-column gap-2 border-0 pt-0">
              <button
                className="btn btn-primary w-100 btn-lg fw-bold"
                onClick={confirmBorrow}
                disabled={borrowing || !returnDate}
              >
                {borrowing ? "กำลังยืม..." : "✅ ยืนยันการยืม"}
              </button>
              <button
                className="btn btn-light w-100 fw-medium text-muted"
                onClick={onClose}
                disabled={borrowing}
              >
                ยกเลิก
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
