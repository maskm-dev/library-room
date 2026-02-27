"use client";

export default function BookCard({ book, onBorrow }) {
  return (
    <div className="col-md-4 col-lg-3 mb-4">
      <div className="card shadow-sm h-100">
        <div className="card-body">
          <h5 className="card-title fw-bold text-primary mb-2">
            📚 {book.btitle}
          </h5>

          <p className="card-text mb-1">
            <small className="text-muted">
              <strong>รหัส:</strong> {book.bid}
            </small>
          </p>

          <p className="card-text mb-1">
            <small className="text-muted">
              <strong>หมวดหมู่:</strong> {book.cname || "ไม่ระบุ"}
            </small>
          </p>

          <p className="card-text mb-3">
            {book.bqty > 0 ? (
              <>
                <span className="badge bg-success">✅ พร้อมยืม</span>{" "}
                <span className="badge bg-secondary">📦 {book.bqty} เล่ม</span>
              </>
            ) : (
              <span className="badge bg-danger">❌ หนังสือถูกยืมหมดแล้ว</span>
            )}
          </p>

          {book.bqty > 0 ? (
            <button
              className="btn btn-primary w-100"
              onClick={() => onBorrow(book)}
            >
              📖 ยืมหนังสือ
            </button>
          ) : (
            <button className="btn btn-secondary w-100" disabled>
              ❌ หนังสือหมด
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
