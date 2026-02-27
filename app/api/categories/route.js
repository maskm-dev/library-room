import { NextResponse } from "next/server";
import { getDbConnection } from "@/lib/db";

export async function GET() {
  try {
    const pool = await getDbConnection();
    const [rows] = await pool.query("SELECT * FROM categories ORDER BY cname ASC");
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error("Fetch categories error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}

export async function POST(req) {
  try {
    const { cname } = await req.json();

    if (!cname) {
      return NextResponse.json(
        { success: false, error: "กรุณากรอกชื่อหมวดหมู่" },
        { status: 400 },
      );
    }

    const pool = await getDbConnection();
    const [result] = await pool.query(
      "INSERT INTO categories (cname) VALUES (?)",
      [cname],
    );

    return NextResponse.json({
      success: true,
      data: { cid: result.insertId, cname },
    });
  } catch (error) {
    console.error("Create category error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}

export async function PUT(req) {
  try {
    const { cid, cname } = await req.json();

    if (!cid || !cname) {
      return NextResponse.json(
        { success: false, error: "กรุณากรอกข้อมูลให้ครบ" },
        { status: 400 },
      );
    }

    const pool = await getDbConnection();
    await pool.query("UPDATE categories SET cname = ? WHERE cid = ?", [cname, cid]);

    return NextResponse.json({ success: true, message: "อัปเดตหมวดหมู่สำเร็จ" });
  } catch (error) {
    console.error("Update category error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}

export async function DELETE(req) {
  try {
    const { cid } = await req.json();

    if (!cid) {
      return NextResponse.json(
        { success: false, error: "กรุณาระบุ ID หมวดหมู่" },
        { status: 400 },
      );
    }

    const pool = await getDbConnection();
    await pool.query("DELETE FROM categories WHERE cid = ?", [cid]);

    return NextResponse.json({ success: true, message: "ลบหมวดหมู่สำเร็จ" });
  } catch (error) {
    console.error("Delete category error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
