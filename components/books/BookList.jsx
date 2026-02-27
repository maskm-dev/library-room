"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import BookCard from "./BookCard";
import BorrowModal from "./BorrowModal";

export default function BookList() {
  const { status } = useSession();

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);

  useEffect(() => {
    fetch("/api/books")
      .then((r) => r.json())
      .then((d) => d.success && setBooks(d.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleBorrow = (book) => {
    if (status !== "authenticated") {
      alert("กรุณาเข้าสู่ระบบก่อนยืมหนังสือ");
      return;
    }
    setSelectedBook(book);
  };

  const filteredBooks = books.filter(
    (book) =>
      book.btitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.cname?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="container py-4">
      <div className="row mb-4">
        <div className="col-md-8 mx-auto">
          <input
            type="text"
            className="form-control form-control-lg"
            placeholder="🔍 ค้นหาชื่อหนังสือ หรือ หมวดหมู่..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-2">กำลังโหลดข้อมูลหนังสือ...</p>
        </div>
      ) : (
        <>
          <div className="mb-3">
            <p className="text-muted">
              พบหนังสือทั้งหมด <strong>{filteredBooks.length}</strong> จาก{" "}
              <strong>{books.length}</strong> เล่ม
            </p>
          </div>

          {filteredBooks.length > 0 ? (
            <div className="row">
              {filteredBooks.map((book) => (
                <BookCard key={book.bid} book={book} onBorrow={handleBorrow} />
              ))}
            </div>
          ) : (
            <div className="alert alert-info text-center">
              {searchTerm ? "ไม่พบหนังสือที่ค้นหา" : "ยังไม่มีหนังสือในระบบ"}
            </div>
          )}
        </>
      )}

      {selectedBook && (
        <BorrowModal
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
        />
      )}
    </div>
  );
}
