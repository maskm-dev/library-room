<div align="center">

# 📚 ระบบจัดการยืม-คืนหนังสือ (Library Management System)

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-00000F?style=for-the-badge&logo=mysql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![XAMPP](https://img.shields.io/badge/XAMPP-F37C20?style=for-the-badge&logo=xampp&logoColor=white)

**ระบบจัดการห้องสมุดออนไลน์ที่ทันสมัย รวดเร็ว และใช้งานง่าย**

[ดูตัวอย่าง](#-ภาพตัวอย่างระบบ) • [ติดตั้งโปรเจกต์](#-การติดตั้ง) • [โครงสร้างฐานข้อมูล](#-โครงสร้างฐานข้อมูล)

</div>

---

## 📖 เกี่ยวกับโปรเจกต์

โปรเจกต์นี้พัฒนาขึ้นเพื่อเป็นระบบจัดการยืมและคืนหนังสือภายในห้องสมุด หรือหน่วยงานต่างๆ โดยใช้เทคโนโลยี **Next.js** ในการพัฒนาฝั่ง Frontend และจัดการ Logic ส่วน **XAMPP (MySQL)** ใช้สำหรับจัดการฐานข้อมูล เพื่อให้ได้ประสิทธิภาพสูงสุดและรองรับผู้ใช้งานจำนวนมาก

### ✨ ฟีเจอร์เด่น
*   🔍 **ค้นหาหนังสือ:** ค้นหาหนังสือด้วยชื่อ, ผู้แต่ง หรือหมวดหมู่ได้อย่างรวดเร็ว
*   📝 **ระบบยืม-คืน:** บันทึกการยืมและคืนหนังสือ พร้อมคำนวณวันกำหนดส่ง
*   👤 **จัดการสมาชิก:** เพิ่ม แก้ไข และลบข้อมูลสมาชิก
*   📊 **Dashboard:** สรุปสถิติหนังสือที่ยืมมากที่สุด และหนังสือคงเหลือ
*   📱 **Responsive Design:** ใช้งานได้ดีทั้งบนมือถือ แท็บเล็ต และคอมพิวเตอร์

---

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)

| ส่วนประกอบ | เทคโนโลยี |
| :--- | :--- |
| **Frontend** | Next.js 14 (App Router), React, Tailwind CSS |
| **Backend Logic** | Next.js API Routes / Server Actions |
| **Database** | MySQL (ผ่าน XAMPP) |
| **Database UI** | phpMyAdmin |
| **Icons** | Lucide React / FontAwesome |
| **Notifications** | React Hot Toast / SweetAlert2 |

---

## 🚀 การติดตั้งและรันโปรเจกต์ (Installation)

ทำตามขั้นตอนด้านล่างเพื่อเริ่มต้นใช้งานบนเครื่องของคุณ

### 1. ข้อกำหนดเบื้องต้น (Prerequisites)
*   ติดตั้ง [Node.js](https://nodejs.org/) (เวอร์ชัน 18 ขึ้นไป)
*   ติดตั้ง [XAMPP](https://www.apachefriends.org/)

### 2. ตั้งค่าฐานข้อมูล (Database Setup)
1.  เปิดโปรแกรม **XAMPP Control Panel**
2.  Start module **Apache** และ **MySQL**
3.  เปิด Browser ไปที่ `http://localhost/phpmyadmin`
4.  สร้างฐานข้อมูลใหม่ชื่อ `library_db` (หรือชื่อที่คุณต้องการ)
5.  Import ไฟล์ `.sql` ที่อยู่ในโฟลเดอร์ `database/` ของโปรเจกต์นี้

### 3. ติดตั้ง Dependencies
เปิด Terminal หรือ Command Prompt ในโฟลเดอร์โปรเจกต์ แล้วรันคำสั่ง:

```bash
# ติดตั้ง packages ทั้งหมด
npm install

# หรือถ้าใช้ yarn
yarn install
