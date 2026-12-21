# 🏬 Campus E-Commerce Full-Stack Showcase 2026
**วิชา 24-40901-2103 การพัฒนาเว็บแอพพลิเคชันขั้นสูง**  
**แผนกวิชาเทคโนโลยีสารสนเทศ วิทยาลัยอาชีวศึกษาอุดรธานี (UDVC)**

---

### 👨‍💻 ข้อมูลผู้พัฒนา
- **ชื่อ-สกุล:** นางสาวศุภาวรรณ บุดดีคำ
- **รหัสนักศึกษา:** 69409010904
- **ระดับชั้น:** ทล.บ. เทคโนโลยีสารสนเทศ

---

### 🏗️ สถาปัตยกรรมระบบ (System Architecture)
- **Presentation & UI Layer (`src/pages/`, `src/components/`):** พัฒนาด้วย React 19 + TypeScript (`strict: true`) และ Vanilla CSS Design Tokens รองรับทั้งหน้าจอเดสก์ท็อปและมือถือ (Responsive Design) พร้อม Shimmer Skeleton Loader และ Toast Feedback
- **Routing & State Layer (`src/App.tsx`, `src/context/CartContext.tsx`):** จัดการเส้นทางแบบ Single Page Application ด้วย React Router v7 (`/`, `/cart`, `/manage`, `/login`) และจัดการสถานะตะกร้าสินค้าส่วนกลางผ่าน React Context API ซิงค์อัตโนมัติกับ `localStorage` (`campus_cart`)
- **API & Auth Integration Layer (`src/services/api.ts`, `src/types/product.ts`):** Type-Safe REST API Client ใช้ Generic `ApiResponse<T>` เชื่อมต่อ `https://api.kruoh.dev` ครบทั้ง `GET`, `POST`, `PUT`, `DELETE` พร้อมแนบ JWT Bearer Token (`localStorage` / `VITE_API_TOKEN`)
- **Edge Deployment Layer (`wrangler.toml`, `dist/`):** คอมไพล์ Production Bundle ด้วย Vite 8 และโฮสต์บน Cloudflare Workers & Assets พร้อมตั้งค่า `not_found_handling = "single-page-application"` และรองรับการผูก Custom Domain พร้อม SSL (HTTPS) อัตโนมัติผ่าน Cloudflare Dashboard

---

### 🌟 ฟีเจอร์เด่นของโครงงาน (สัปดาห์ที่ 1 - 17)
1. ⚡ **Modern Web Stack & Optimization:** React 19 + TypeScript (`strict: true`) + Vite 8 Production Bundle พร้อม Route-Based Code Splitting (`React.lazy` & `Suspense`)
2. ☁️ **Cloudflare Edge Deployment:** โฮสต์บนเครือข่ายความเร็วสูงผ่าน Cloudflare Workers & Assets (`wrangler.toml`) พร้อม SPA Fallback และ Custom Domain Ready
3. 📦 **Real-World Multi-Tenant API:** เชื่อมต่อ REST API ดึงข้อมูลสินค้าและหมวดหมู่จริงจาก `https://api.kruoh.dev`
4. 🧭 **Client-Side Routing:** สลับหน้าเพจด้วย React Router v7 (`/`, `/cart`, `/manage`, `/login`) รีเฟรชหน้าย่อยไม่เกิด 404
5. 🛒 **Global Cart Management:** ตะกร้าสินค้าข้ามหน้าเพจผ่าน Context API (`useCart`), Badge สีแดงบน Navbar และบันทึกลง `localStorage`
6. 🔐 **JWT Authentication & Security Hardening:** ระบบเข้าสู่ระบบ (`LoginPage`), ป้องกัน XSS ด้วย `sanitizeInput()` ในฟอร์ม, และแยก `.env` ออกจาก Git
7. 📝 **Controlled Forms & Validation:** ฟอร์มสินค้า (`ProductForm`) ตรวจสอบค่าว่าง ราคา และสต็อกแบบเรียลไทม์ก่อนส่งข้อมูล
8. 🛠️ **Full CRUD Operations:** หน้าจัดการสต็อกสินค้า (`ProductManagePage` ที่ `/manage`) เพิ่ม (`POST`), แสดงตาราง (`GET`), แก้ไข (`PUT`) และลบ (`DELETE` พร้อมกล่องยืนยัน)
9. ✨ **Premium UX/UI & Performance:** คอมโพเนนต์ `SkeletonCard` แบบ Shimmer Animation, Lazy Image Loading (`loading="lazy"`, `decoding="async"`), Toast Notification และ Google Lighthouse Performance 90+
10. 🧪 **Automated Unit Testing (Vitest):** ทดสอบอัตโนมัติฟังก์ชันคำนวณราคาสินค้า, VAT 7%, ส่วนลด, Edge Cases และ XSS Sanitization

---

### 🔗 ลิงก์ระบบใช้งานจริงและซอร์สโค้ด (Live Demo & Repository)
- **Live Production URL:** https://campus-ecommerce.suphawanwanchai10-494.workers.dev
  - หน้าหลัก (`/`): https://campus-ecommerce.suphawanwanchai10-494.workers.dev/
  - หน้าตะกร้าสินค้า (`/cart`): https://campus-ecommerce.suphawanwanchai10-494.workers.dev/cart
  - หน้าจัดการสต็อกสินค้า CRUD (`/manage`): https://campus-ecommerce.suphawanwanchai10-494.workers.dev/manage
- **GitHub Repository (Public):** https://github.com/suphawanwanchai10-rgb/biew1997
- **API Source:** https://api.kruoh.dev

---

### 📁 โครงสร้างโปรเจกต์ (Folder Structure)
```text
campus-ecommerce/
├── .env.example              # ตัวอย่างการตั้งค่า Environment Variables
├── index.html                # หน้าเว็บหลัก SPA
├── package.json              # Scripts (dev, build, check, lint)
├── wrangler.toml             # คอนฟิก Cloudflare Workers & SPA Assets
├── README.md                 # เอกสารสรุปโครงงานฉบับสมบูรณ์
└── src/
    ├── types/
    │   └── product.ts        # Category, Product, ApiResponse<T>
    ├── services/
    │   └── api.ts            # Type-Safe REST API Client (GET/POST/PUT/DELETE)
    ├── context/
    │   └── CartContext.tsx   # Global State ตะกร้าสินค้า + localStorage Persistence
    ├── components/
    │   ├── Navbar.tsx        # แถบนำทาง, Badge ตะกร้า และสถานะการเข้าสู่ระบบ
    │   ├── ProductCard.tsx   # การ์ดแสดงสินค้าพร้อม Image Fallback
    │   ├── ProductCard.css   # สไตล์และ CSS Variables
    │   ├── ProductForm.tsx   # ฟอร์มเพิ่ม/แก้ไขสินค้าพร้อม Validation
    │   ├── QuantityCounter.tsx # ตัวนับจำนวนสินค้า (+ / -)
    │   └── SkeletonCard.tsx  # โครงร่างจำลอง Shimmer ระหว่างโหลดข้อมูล
    ├── pages/
    │   ├── HomePage.tsx      # หน้าหลัก (/) กรองหมวดหมู่, Skeleton และ Toast
    │   ├── CartPage.tsx      # หน้าตะกร้าสินค้า (/cart) เพิ่ม/ลด/ลบ/ชำระเงิน
    │   ├── ProductManagePage.tsx # หน้าจัดการสต็อกสินค้า (/manage) CRUD เต็มรูปแบบ
    │   └── LoginPage.tsx     # ฟอร์มล็อกอินรับ JWT Token (/login)
    ├── utils/
    │   ├── cartCalculations.ts      # ฟังก์ชันคำนวณ Subtotal, VAT 7%, Grand Total
    │   ├── cartCalculations.test.ts # ชุดทดสอบ Vitest Unit Tests
    │   ├── sanitize.ts              # ฟังก์ชันป้องกัน XSS (OWASP Input Sanitization)
    │   └── sanitize.test.ts         # ชุดทดสอบ XSS Sanitization
    ├── test/
    │   └── setup.ts          # การตั้งค่า Testing Library & jest-dom
    ├── App.tsx               # ครอบด้วย CartProvider และตั้งค่า React Router
    ├── index.css             # Design Tokens, Shimmer Keyframes และ Responsive CSS
    └── main.tsx              # จุดเมานต์ React 19
```

---

### 🛠️ คำสั่งตรวจสอบ Build และ Deploy
```bash
# ติดตั้งแพ็กเกจ
npm install

# รัน Development Server
npm run dev

# ตรวจสอบ Linting, Unit Tests และ TypeScript (0 Warnings, 0 Errors)
npm run lint
npm test
npm run check

# คอมไพล์ Production Bundle ลงโฟลเดอร์ dist/
npm run build

# Deploy ขึ้น Cloudflare Edge Network
npx wrangler deploy
```
