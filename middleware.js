// middleware.js - Middleware สำหรับตรวจสอบสิทธิ์ก่อนเข้าถึงหน้า Admin
// Middleware จะทำงานอัตโนมัติก่อน request ไปถึง page handler

import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

/**
 * withAuth wrapper จาก NextAuth
 * ทำหน้าที่ตรวจสอบว่า user มี token (ล็อกอินแล้ว) หรือยัง
 * ถ้าไม่มี token จะถูก redirect ไปหน้า login อัตโนมัติ
 */
export default withAuth(
  function middleware(req) {
    // ดึง token จาก request (มีข้อมูล user เช่น role, id)
    const token = req.nextauth.token;
    // ดึง path ที่ user พยายามจะเข้าถึง
    const pathname = req.nextUrl.pathname;

    // ตรวจสอบว่า path เริ่มต้นด้วย "/admin" หรือไม่
    // ถ้าใช่ → ต้องมี role เป็น "admin" เท่านั้นจึงจะเข้าได้
    if (pathname.startsWith("/admin")) {
      if (!token || token.role !== "admin") {
        // ถ้าไม่ได้ล็อกอิน หรือไม่ใช่ admin → redirect กลับไปหน้าหลัก
        return NextResponse.redirect(new URL("/", req.url));
      }
    }

    // อนุญาตให้ request ผ่านไปยัง page handler ปกติ
    return NextResponse.next();
  },
  {
    callbacks: {
     
      authorized: ({ token }) => !!token,
    },
  },
);

/**
 * กำหนด config ว่า middleware นี้จะทำงานกับ path ไหนบ้าง
 * matcher: ["/admin/:path*"] หมายถึง ทุก path ที่เริ่มต้นด้วย /admin
 */
export const config = {
  matcher: ["/admin/:path*"],
};
