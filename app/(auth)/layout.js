export default function AuthLayout({ children }) {
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div
        className="position-fixed top-0 start-0 w-100 h-100"
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        }}
      ></div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-10 col-md-8 col-lg-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
