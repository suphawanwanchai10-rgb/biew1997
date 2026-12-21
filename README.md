# 🏬 Campus E-Commerce Platform 2026
**วิชา 24-40901-2103 การพัฒนาเว็บแอพพลิเคชันขั้นสูง**  
**วิทยาลัยอาชีวศึกษาอุดรธานี (UDVC)**

---

### 👨‍💻 ข้อมูลผู้พัฒนา
- **ชื่อ-สกุล:** นางสาวศุภาวรรณ บุดดีคำ
- **รหัสนักศึกษา:** 69409010904
- **ระดับชั้น:** ทล.บ. เทคโนโลยีสารสนเทศ

---

### 🚀 ฟีเจอร์ที่พัฒนาสำเร็จ (สัปดาห์ที่ 1 - 14)
1. ✅ **Modern Web Setup:** Vite 8 + React 19 + TypeScript (`strict: true`)
2. ✅ **Cloudflare Edge Deployment:** โฮสต์บนเครือข่ายความเร็วสูงผ่าน Cloudflare Workers & Assets (`wrangler.toml`)
3. ✅ **Multi-Tenant API Integration:** เชื่อมต่อ REST API ดึงสินค้าจริง 21 รายการและหมวดหมู่ 5 รายการจาก `https://api.kruoh.dev`
4. ✅ **Component-Based UI:** การ์ดสินค้าแยกชิ้นส่วน (`ProductCard`) พร้อมระบบ Image Fallback อัตโนมัติและ Design Tokens
5. ✅ **Interactive State:** ปุ่มนับจำนวนสินค้า `QuantityCounter` และคำนวณยอดตะกร้าสินค้าแบบเรียลไทม์
6. ✅ **Strong Types & Generics:** Generic Interface `ApiResponse<T>` และ Type-Safe Services ไม่มี `any`
7. ✅ **JWT Authentication:** ระบบเข้าสู่ระบบ (`LoginPage`), `Navbar` แสดงสถานะผู้ใช้ และเก็บ JWT Token ใน `localStorage`
8. ✅ **Client-Side Routing:** จัดการหลายหน้าด้วย React Router v7 (`/`, `/cart`, `/manage`, `/login`) พร้อม SPA Fallback (`not_found_handling = "single-page-application"`)
9. ✅ **Global State & Cart Persistence:** จัดการตะกร้าสินค้าข้ามหน้าด้วย React Context API (`CartContext` / `useCart`), Badge แจ้งจำนวนบน Navbar และบันทึกลง `localStorage` (`campus_cart`)
10. ✅ **Controlled Forms & Validation:** ฟอร์มเพิ่ม/แก้ไขสินค้า (`ProductForm`) พร้อมดักจับความถูกต้องแบบเรียลไทม์
11. ✅ **Full CRUD Operations:** เพิ่ม (`POST`), แสดงตาราง (`GET`), แก้ไข (`PUT`) และลบ (`DELETE` พร้อมกล่องยืนยัน) เชื่อมต่อ `api.kruoh.dev` ในหน้า `ProductManagePage` (`/manage`)
12. ✅ **UI Polish & Skeleton Loading:** คอมโพเนนต์ `SkeletonCard` พร้อม Shimmer Animation, Hover Lift Micro-Interactions, Toast Notification และ Responsive Grid บนมือถือ

---

### 🌐 ลิงก์ระบบใช้งานจริง (Live Demo)
- **Live Website:** https://campus-ecommerce.suphawanwanchai10-494.workers.dev
- **GitHub Repository:** https://github.com/suphawanwanchai10-rgb/biew1997
- **API Source:** https://api.kruoh.dev

---

### 📁 โครงสร้างโปรเจกต์
```text
campus-ecommerce/
├── .env.example              # ตัวอย่างการตั้งค่า Environment Variables
├── index.html                # หน้าเว็บหลัก SPA
├── package.json              # Scripts (dev, build, check, lint)
├── wrangler.toml             # คอนฟิก Cloudflare Workers & SPA Assets
└── src/
    ├── types/
    │   └── product.ts        # Category, Product, ApiResponse<T>
    ├── services/
    │   └── api.ts            # Type-Safe API Client เชื่อมต่อ api.kruoh.dev
    ├── components/
    │   ├── Navbar.tsx        # แถบนำทางและสถานะการเข้าสู่ระบบ
    │   ├── ProductCard.tsx   # การ์ดแสดงสินค้าพร้อม Image Fallback
    │   ├── ProductCard.css   # สไตล์และ CSS Variables
    │   ├── ProductForm.tsx   # ฟอร์มเพิ่ม/แก้ไขสินค้าพร้อม Validation
    │   ├── QuantityCounter.tsx # ตัวนับจำนวนสินค้า (+ / -)
    │   └── SkeletonCard.tsx  # โครงร่างจำลอง Shimmer ระหว่างโหลดข้อมูล
    ├── context/
    │   └── CartContext.tsx   # Global State ตะกร้าสินค้า + localStorage
    ├── pages/
    │   ├── HomePage.tsx      # หน้าหลัก (/) แสดงสินค้าและตัวกรองหมวดหมู่
    │   ├── CartPage.tsx      # หน้าตะกร้าสินค้า (/cart) เพิ่ม/ลด/ลบ/ชำระเงิน
    │   ├── ProductManagePage.tsx # หน้าจัดการสต็อกสินค้า (/manage) CRUD เต็มรูปแบบ
    │   └── LoginPage.tsx     # ฟอร์มล็อกอินรับ JWT Token (/login)
    ├── App.tsx               # ครอบด้วย CartProvider และตั้งค่า React Router
    ├── index.css             # Design Tokens ส่วนกลาง
    └── main.tsx              # จุดเมานต์ React 19
```

---

### 🛠️ คำสั่งตรวจสอบและรันโปรเจกต์
```bash
# ติดตั้งแพ็กเกจ
npm install

# รัน Development Server
npm run dev

# ตรวจสอบ Linting และ TypeScript (0 Errors)
npm run lint
npm run check
npx tsc --noEmit

# Build Production และ Deploy ขึ้น Cloudflare
npm run build
npx wrangler deploy
```
