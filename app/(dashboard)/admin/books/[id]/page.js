"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

export default function BookFormPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const params = useParams();

    const isNew = params.id === "new";
    const bookId = isNew ? null : params.id;

    const [categories, setCategories] = useState([]);
    const [formData, setFormData] = useState({ btitle: "", cid: "", bqty: 1 });
    const [loading, setLoading] = useState(!isNew);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        if (status === "unauthenticated") router.push("/login");
        else if (status === "authenticated" && session?.user?.role !== "admin") router.push("/");
    }, [status, session, router]);

    useEffect(() => {
        if (status !== "authenticated") return;

        fetch("/api/categories")
            .then((r) => r.json())
            .then((d) => d.success && setCategories(d.data))
            .catch(console.error);

        if (!isNew) {
            fetch("/api/books")
                .then((r) => r.json())
                .then((d) => {
                    const book = d.data?.find((b) => String(b.bid) === String(bookId));
                    if (book) {
                        setFormData({ btitle: book.btitle, cid: book.cid || "", bqty: book.bqty || 1 });
                    } else {
                        setError("ไม่พบหนังสือที่ต้องการแก้ไข");
                    }
                })
                .catch(() => setError("ไม่สามารถโหลดข้อมูลได้"))
                .finally(() => setLoading(false));
        }
    }, [status, isNew, bookId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setSaving(true);

        try {
            const res = await fetch("/api/books", {
                method: isNew ? "POST" : "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(
                    isNew
                        ? formData
                        : { bid: bookId, ...formData }
                ),
            });
            const result = await res.json();

            if (result.success) {
                setSuccess(isNew ? "เพิ่มหนังสือสำเร็จ!" : "อัปเดตหนังสือสำเร็จ!");
                setTimeout(() => router.push("/admin/books"), 1500);
            } else {
                setError(result.error);
            }
        } catch {
            setError("เกิดข้อผิดพลาด กรุณาลองใหม่");
        } finally {
            setSaving(false);
        }
    };

    if (status === "loading" || loading) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-primary" role="status"></div>
                <p className="mt-2">กำลังโหลด...</p>
            </div>
        );
    }

    if (session?.user?.role !== "admin") return null;

    return (
        <div className="container py-4">
            <div className="col-md-6 mx-auto">
                <div className="card shadow-sm border-0 rounded-4">
                    <div className="card-body p-4">
                        <h4 className="fw-bold text-primary mb-4">
                            {isNew ? "➕ เพิ่มหนังสือ" : `✏️ แก้ไขหนังสือ #${bookId}`}
                        </h4>

                        {error && <div className="alert alert-danger">{error}</div>}
                        {success && <div className="alert alert-success">{success}</div>}

                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label fw-medium">ชื่อหนังสือ</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={formData.btitle}
                                    onChange={(e) => setFormData({ ...formData, btitle: e.target.value })}
                                    placeholder="กรอกชื่อหนังสือ"
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-medium">หมวดหมู่</label>
                                <select
                                    className="form-select"
                                    value={formData.cid}
                                    onChange={(e) => setFormData({ ...formData, cid: e.target.value })}
                                >
                                    <option value="">-- เลือกหมวดหมู่ --</option>
                                    {categories.map((cat) => (
                                        <option key={cat.cid} value={cat.cid}>{cat.cname}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="mb-4">
                                <label className="form-label fw-medium">จำนวน</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    value={formData.bqty}
                                    onChange={(e) => setFormData({ ...formData, bqty: e.target.value })}
                                    min="1"
                                    required
                                />
                            </div>
                            <div className="d-flex justify-content-end gap-2">
                                <Link href="/admin/books" className="btn btn-secondary">
                                    ← ยกเลิก
                                </Link>
                                <button type="submit" className="btn btn-primary" disabled={saving}>
                                    {saving ? "กำลังบันทึก..." : isNew ? "➕ เพิ่ม" : "💾 บันทึก"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
