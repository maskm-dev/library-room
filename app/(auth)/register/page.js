"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/");
    }
  }, [status, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("รหัสผ่านไม่ตรงกัน");
      return;
    }

    if (formData.password.length < 6) {
      setError("รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (result.success) {
        alert("สมัครสมาชิกสำเร็จ! กรุณาเข้าสู่ระบบ");
        router.push("/login");
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (status === "loading") {
    return (
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-body p-5 text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">กำลังตรวจสอบ...</p>
        </div>
      </div>
    );
  }

  if (session) {
    return null;
  }

  return (
    <div className="card shadow-lg border-0 rounded-4">
      <div className="card-body p-5">
        <div className="text-center mb-4">
          <h1 className="h3 mb-2 fw-bold text-primary">📚 สร้างบัญชีใหม่</h1>
          <p className="text-muted">สมัครสมาชิกเพื่อเริ่มใช้งาน</p>
        </div>

        {error && (
          <div
            className="alert alert-danger d-flex align-items-center"
            role="alert"
          >
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            <div>{error}</div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="username" className="form-label fw-medium">
              ชื่อผู้ใช้
            </label>
            <div className="input-group">
              <span className="input-group-text bg-light">👤</span>
              <input
                type="text"
                className="form-control form-control-lg"
                id="username"
                name="username"
                placeholder="เลือกชื่อผู้ใช้"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-medium">
              อีเมล
            </label>
            <div className="input-group">
              <span className="input-group-text bg-light">📧</span>
              <input
                type="email"
                className="form-control form-control-lg"
                id="email"
                name="email"
                placeholder="example@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-medium">
              รหัสผ่าน
            </label>
            <div className="input-group">
              <span className="input-group-text bg-light">🔒</span>
              <input
                type="password"
                className="form-control form-control-lg"
                id="password"
                name="password"
                placeholder="อย่างน้อย 6 ตัวอักษร"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="confirmPassword" className="form-label fw-medium">
              ยืนยันรหัสผ่าน
            </label>
            <div className="input-group">
              <span className="input-group-text bg-light">🔒</span>
              <input
                type="password"
                className="form-control form-control-lg"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="กรอกรหัสผ่านอีกครั้ง"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="d-grid gap-2">
            <button
              type="submit"
              className="btn btn-success btn-lg fw-medium"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                  ></span>
                  กำลังสร้างบัญชี...
                </>
              ) : (
                "สมัครสมาชิก"
              )}
            </button>
          </div>
        </form>

        <div className="text-center mt-4 pt-3 border-top">
          <p className="text-muted mb-0">
            มีบัญชีอยู่แล้ว?{" "}
            <Link
              href="/login"
              className="text-primary fw-medium text-decoration-none"
            >
              เข้าสู่ระบบ
            </Link>
          </p>
          <Link
            href="/"
            className="text-muted small text-decoration-none d-inline-block mt-2"
          >
            ← กลับหน้าหลัก
          </Link>
        </div>
      </div>
    </div>
  );
}
