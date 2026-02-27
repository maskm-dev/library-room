import { NextResponse } from "next/server";
import { getDbConnection } from "@/lib/db";

export async function GET() {
    try {
        const pool = await getDbConnection();
        const [rows] = await pool.query(
            "SELECT id, name, email, role, department FROM users ORDER BY id DESC"
        );
        return NextResponse.json({ success: true, data: rows });
    } catch (error) {
        console.error("GET Users Error:", error);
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
                { success: false, error: "กรุณาระบุ ID ผู้ใช้" },
                { status: 400 }
            );
        }

        const pool = await getDbConnection();
        await pool.query("DELETE FROM users WHERE id = ?", [id]);

        return NextResponse.json({ success: true, message: "ลบผู้ใช้สำเร็จ" });
    } catch (error) {
        console.error("DELETE User Error:", error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}
