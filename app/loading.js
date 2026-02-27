export default function Loading() {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
      <div className="text-center">
        <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
          <span className="visually-hidden">Loading...</span>
        </div>

        <p className="mt-3 text-muted fw-medium">กำลังโหลดข้อมูล...</p>

        <div className="progress mt-3" style={{ width: '200px', margin: '0 auto' }}>
          <div
            className="progress-bar progress-bar-striped progress-bar-animated"
            role="progressbar"
            style={{ width: '100%' }}
          ></div>
        </div>
      </div>
    </div>
  );
}