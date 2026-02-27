import { NextResponse } from "next/server";
import { getDbConnection } from "@/lib/db";

export async function GET() {
  try {
    const pool = await getDbConnection();
    const [rows] = await pool.query(`
      SELECT 
        books.*,
        categories.cname
      FROM books
      LEFT JOIN categories ON books.cid = categories.cid
      ORDER BY books.bid DESC
    `);
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error("GET Books Error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { btitle, cid, bqty } = body;

    if (!btitle) {
      return NextResponse.json(
        { success: false, error: "กรุณากรอกชื่อหนังสือ" },
        { status: 400 }
      );
    }

    const pool = await getDbConnection();
    const [result] = await pool.query(
      "INSERT INTO books (btitle, cid, bqty) VALUES (?, ?, ?)",
      [btitle, cid || null, bqty || 1]
    );

    return NextResponse.json(
      { success: true, id: result.insertId },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST Book Error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const { bid, btitle, cid, bqty } = body;

    if (!bid || !btitle) {
      return NextResponse.json(
        { success: false, error: "กรุณากรอกข้อมูลให้ครบ" },
        { status: 400 }
      );
    }

    const pool = await getDbConnection();
    await pool.query(
      "UPDATE books SET btitle = ?, cid = ?, bqty = ? WHERE bid = ?",
      [btitle, cid || null, bqty || 1, bid]
    );

    return NextResponse.json({ success: true, message: "อัปเดตหนังสือสำเร็จ" });
  } catch (error) {
    console.error("PUT Book Error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, error: "กรุณาระบุ ID หนังสือ" },
        { status: 400 }
      );
    }

    const pool = await getDbConnection();
    await pool.query("DELETE FROM books WHERE bid = ?", [id]);

    return NextResponse.json({ success: true, message: "ลบหนังสือสำเร็จ" });
  } catch (error) {
    console.error("DELETE Book Error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
