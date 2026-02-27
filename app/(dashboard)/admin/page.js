"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function AdminDashboard() {
  const { data: session } = useSession();

  const [stats, setStats] = useState({
    books: 0,
    categories: 0,
    members: 0,
    borrowed: 0,
  });

  useEffect(() => {
    Promise.all([
      fetch("/api/books").then((r) => r.json()),
      fetch("/api/categories").then((r) => r.json()),
      fetch("/api/users").then((r) => r.json()),
      fetch("/api/transactions").then((r) => r.json()),
    ]).then(([b, c, u, t]) => {
      const txns = t.data || [];
      setStats({
        books: b.data?.length || 0,
        categories: c.data?.length || 0,
        members: u.data?.length || 0,
        borrowed: txns.filter((x) => x.tstat === "borrowed").length,
      });
    });
  }, []);

  const cards = [
    {
      label: "หนังสือ",
      value: stats.books,
      icon: "📖",
      href: "/admin/books",
      color: "#0d6efd",
    },
    {
      label: "หมวดหมู่",
      value: stats.categories,
      icon: "📂",
      href: "/admin/categories",
      color: "#198754",
    },
    {
      label: "สมาชิก",
      value: stats.members,
      icon: "👥",
      href: "/admin/members",
      color: "#6f42c1",
    },
    {
      label: "กำลังยืม",
      value: stats.borrowed,
      icon: "📋",
      href: "/admin/transactions",
      color: "#fd7e14",
    },
  ];

  return (
    <div className="container py-4">
      <h4 className="fw-bold mb-4">👋 สวัสดี, {session?.user?.name}</h4>

      <div className="row g-3">
        {cards.map((c) => (
          <div key={c.label} className="col-6 col-lg-3">
            <Link href={c.href} className="text-decoration-none">
              <div
                className="card border-0 shadow-sm h-100"
                style={{ borderLeft: `4px solid ${c.color}` }}
              >
                <div className="card-body d-flex justify-content-between align-items-center py-3">
                  <div>
                    <small className="text-muted">{c.label}</small>
                    <h3 className="fw-bold mb-0" style={{ color: c.color }}>
                      {c.value}
                    </h3>
                  </div>
                  <span style={{ fontSize: "28px" }}>{c.icon}</span>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
