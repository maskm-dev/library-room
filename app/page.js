import BookList from "@/components/books/BookList";

export default function HomePage() {
  return (
    <main className="container py-5">
      <div className="text-center mb-5">
        <h1 className="display-5">📚 ระบบยืมคืนหนังสือ</h1>
        <p className="lead text-muted">ค้นหาและยืมหนังสือได้ง่ายๆ</p>
      </div>

      <div className="row g-4">
        <div className="col-12">
          <div className="card shadow-sm h-100">
            <div className="card-header bg-dark text-white">
              <h4 className="mb-0">📚 หนังสือทั้งหมด</h4>
            </div>
            <div className="card-body">
              <BookList />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
