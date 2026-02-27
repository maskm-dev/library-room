import { NextResponse } from "next/server";
import { getDbConnection } from "@/lib/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const uid = searchParams.get("uid");
    const status = searchParams.get("status");

    const pool = await getDbConnection();

    let query = `
      SELECT 
        transections.*,
        users.name,
        books.btitle
      FROM transections
      JOIN users ON transections.uid = users.id
      JOIN books ON transections.bid = books.bid
    `;

    const queryParams = [];
    const conditions = [];

    if (uid) {
      conditions.push("transections.uid = ?");
      queryParams.push(uid);
    }
    if (status) {
      conditions.push("transections.tstat = ?");
      queryParams.push(status);
    }

    if (conditions.length > 0) {
      query += " WHERE " + conditions.join(" AND ");
    }

    query += " ORDER BY transections.tid DESC";

    const [rows] = await pool.query(query, queryParams);
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error("GET Transactions Error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { uid, bid, borrowDate, returnDate, borrowQty } = body;

    const qty = borrowQty ? parseInt(borrowQty) : 1;

    if (!uid || !bid || !returnDate) {
      return NextResponse.json(
        { success: false, error: "กรุณากรอกข้อมูลให้ครบ" },
        { status: 400 }
      );
    }

    const pool = await getDbConnection();

    const [books] = await pool.query("SELECT bqty FROM books WHERE bid = ?", [bid]);
    if (!books.length || books[0].bqty < qty) {
      return NextResponse.json(
        { success: false, error: "หนังสือหมดแล้ว หรือ ไม่พอให้ยืม ไม่สามารถยืมได้" },
        { status: 400 }
      );
    }

    await pool.query("UPDATE books SET bqty = bqty - ? WHERE bid = ?", [qty, bid]);

    const now = new Date();
    const todayStr = now.toISOString().split("T")[0];
    let finalBorrowDate = borrowDate || todayStr;

    if (finalBorrowDate === todayStr) {
      const timeStr = now.toTimeString().split(" ")[0];
      finalBorrowDate = `${finalBorrowDate} ${timeStr}`;
    } else {
      finalBorrowDate = `${finalBorrowDate} 00:00:00`;
    }

    const finalReturnDate = `${returnDate} 23:59:59`;

    const [result] = await pool.query(
      "INSERT INTO transections (uid, bid, tlend, trest, tstat, tqty) VALUES (?, ?, ?, ?, ?, ?)",
      [uid, bid, finalBorrowDate, finalReturnDate, "borrowed", qty]
    );

    return NextResponse.json(
      { success: true, id: result.insertId },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST Transaction Error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const { tid, tstat, returnQty } = body;

    if (!tid || !tstat) {
      return NextResponse.json(
        { success: false, error: "กรุณาระบุข้อมูลให้ครบ" },
        { status: 400 }
      );
    }

    const pool = await getDbConnection();

    if (tstat === "returned") {
      const [txn] = await pool.query("SELECT bid, tstat, tqty FROM transections WHERE tid = ?", [tid]);

      if (txn.length && txn[0].tstat === "borrowed") {
        const currentQty = txn[0].tqty || 1;
        const qtyToReturn = returnQty ? parseInt(returnQty) : currentQty;

        if (qtyToReturn > currentQty) {
          return NextResponse.json(
            { success: false, error: "จำนวนที่คืนมากกว่าจำนวนที่ยืม" },
            { status: 400 }
          );
        }

        await pool.query("UPDATE books SET bqty = bqty + ? WHERE bid = ?", [qtyToReturn, txn[0].bid]);

        if (qtyToReturn < currentQty) {
          await pool.query(
            "UPDATE transections SET tqty = tqty - ? WHERE tid = ?",
            [qtyToReturn, tid]
          );
          return NextResponse.json({ success: true, message: `คืนไปแล้ว ${qtyToReturn} เล่ม (เหลือค้างคืน)` });
        } else {
          await pool.query(
            "UPDATE transections SET tstat = ?, trest = NOW(), tqty = 0 WHERE tid = ?",
            ["returned", tid]
          );
        }
      }
    } else {
      await pool.query(
        "UPDATE transections SET tstat = ? WHERE tid = ?",
        [tstat, tid]
      );
    }

    return NextResponse.json({ success: true, message: "อัปเดตสถานะสำเร็จ" });
  } catch (error) {
    console.error("PUT Transaction Error:", error);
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
        { success: false, error: "กรุณาระบุ ID รายการ" },
        { status: 400 }
      );
    }

    const pool = await getDbConnection();
    await pool.query("DELETE FROM transections WHERE tid = ?", [id]);

    return NextResponse.json({ success: true, message: "ลบรายการสำเร็จ" });
  } catch (error) {
    console.error("DELETE Transaction Error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
