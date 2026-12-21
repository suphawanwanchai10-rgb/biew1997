# 🎓 Campus E-Commerce Capstone Project 2026
**วิชา 24-40901-2103 การพัฒนาเว็บแอพพลิเคชันขั้นสูง (18 สัปดาห์เต็ม)**  
**สาขาวิชาเทคโนโลยีสารสนเทศ วิทยาลัยอาชีวศึกษาอุดรธานี (UDVC)**

---

### 👨‍🎓 ข้อมูลผู้พัฒนา
- **ชื่อ-นามสกุล:** นางสาวศุภาวรรณ บุดดีคำ
- **รหัสนักศึกษา:** 69409010904
- **ระดับชั้น:** ทล.บ. เทคโนโลยีสารสนเทศ
- **รุ่นการศึกษา:** 2/2569

---

### 🚀 สรุปสถาปัตยกรรมและเทคโนโลยี (Tech Stack)
- **Frontend Core:** React 19 + TypeScript (`strict: true`) + Vite 8
- **Routing:** React Router DOM v7 (`/`, `/cart`, `/manage`, `/login`) พร้อม Route-Based Code Splitting (`React.lazy` & `Suspense`)
- **State Management:** React Context API (`CartContext` / `useCart`) + `localStorage` Persistence (`campus_cart`)
- **Cloud Backend:** Multi-tenant RESTful API (`https://api.kruoh.dev`) รองรับ `GET`, `POST`, `PUT`, `DELETE` และ JWT Authentication
- **Quality & Testing:** Vitest (`v5.1.2`) + React Testing Library + `oxlint` (0 warnings, 0 errors)
- **Cloud Hosting:** Cloudflare Workers & Assets (`wrangler.toml` with `not_found_handling = "single-page-application"`)
- **Security & Performance:** XSS Input Sanitization (`sanitizeInput`), Lazy Image Loading (`loading="lazy"`, `decoding="async"`), Google Lighthouse Performance `90`, Accessibility `100`, Best Practices `100`, SEO `92`

---

### 🌟 ความสามารถหลักครบ 5 มิติ (Capstone Deliverables)
1. **SPA Architecture & Navigation:** สลับหน้าเพจลื่นไหลด้วย React Router v7 และรองรับการรีเฟรชทุก Route โดยไม่เกิด 404 บน Cloudflare
2. **Multi-Tenant REST API & Auth:** ดึงรายการสินค้าและหมวดหมู่จริงจาก `api.kruoh.dev` พร้อมระบบค้นหา กรองหมวดหมู่ และ JWT Login (`LoginPage`)
3. **Global Cart Management:** เพิ่ม/ลด/ลบสินค้าข้ามหน้าเพจ พร้อม Badge สีแดงบน `Navbar`, Toast Notification และจัดเก็บลง `localStorage`
4. **Full CRUD Inventory Management:** จัดการสินค้าครบวงจร (`GET`, `POST`, `PUT`, `DELETE`) บนหน้า `/manage` พร้อมฟอร์ม Validation และกล่องยืนยันการลบ
5. **QA Testing, Security & Performance:** ชุดทดสอบ Vitest 8/8 เคสผ่าน 100%, ป้องกัน XSS ด้วย `sanitizeInput`, และผลตรวจสอบ Google Lighthouse สีเขียวทุกหมวด

---

### 🌐 ลิงก์ระบบใช้งานจริงและซอร์สโค้ด
- **Live Demo URL:** https://campus-ecommerce.suphawanwanchai10-494.workers.dev
  - หน้าหลัก + ค้นหา + กรองหมวดหมู่ (`/`): https://campus-ecommerce.suphawanwanchai10-494.workers.dev/
  - หน้าตะกร้าสินค้า (`/cart`): https://campus-ecommerce.suphawanwanchai10-494.workers.dev/cart
  - หน้าจัดการสินค้า CRUD (`/manage`): https://campus-ecommerce.suphawanwanchai10-494.workers.dev/manage
  - หน้าเข้าสู่ระบบ (`/login`): https://campus-ecommerce.suphawanwanchai10-494.workers.dev/login
- **GitHub Repository (Public):** https://github.com/suphawanwanchai10-rgb/biew1997
- **API Source:** https://api.kruoh.dev

---

### 📁 โครงสร้างโปรเจกต์สมบูรณ์ (18 สัปดาห์)
```text
campus-ecommerce/
├── .env.example              # ตัวอย่างการตั้งค่า Environment Variables
├── index.html                # หน้าเว็บหลัก SPA พร้อม SEO Meta Description
├── package.json              # Scripts (dev, build, check, lint, test)
├── vite.config.ts            # Vite 8 + Vitest Configuration
├── wrangler.toml             # คอนฟิก Cloudflare Workers & SPA Assets
├── README.md                 # รายงานสรุปโครงงานฉบับสมบูรณ์
├── week16-evidence/          # หลักฐานการรัน Vitest (01-vitest-pass.png)
├── week17-evidence/          # หลักฐานผล Google Lighthouse 90+ (01-lighthouse-90.png)
├── week18-evidence/          # สไลด์นำเสนอผลงาน Capstone (PDF)
└── src/
    ├── types/
    │   └── product.ts        # Category, Product, ApiResponse<T>
    ├── services/
    │   └── api.ts            # Type-Safe REST API Client (GET/POST/PUT/DELETE)
    ├── context/
    │   └── CartContext.tsx   # Global State ตะกร้าสินค้า + localStorage Persistence
    ├── components/
    │   ├── Navbar.tsx        # แถบนำทาง, Badge ตะกร้า และสถานะการเข้าสู่ระบบ
    │   ├── ProductCard.tsx   # การ์ดแสดงสินค้าพร้อม Lazy Image & Fallback
    │   ├── ProductCard.css   # สไตล์และ CSS Variables
    │   ├── ProductForm.tsx   # ฟอร์มเพิ่ม/แก้ไขสินค้าพร้อม Validation & XSS Sanitize
    │   ├── QuantityCounter.tsx # ตัวนับจำนวนสินค้า (+ / -)
    │   └── SkeletonCard.tsx  # โครงร่างจำลอง Shimmer ระหว่างโหลดข้อมูล
    ├── pages/
    │   ├── HomePage.tsx      # หน้าหลัก (/) ค้นหา, กรองหมวดหมู่, Skeleton และ Toast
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
    ├── App.tsx               # CartProvider + React Router + React.lazy/Suspense
    ├── index.css             # Design Tokens, Shimmer Keyframes และ Responsive CSS
    └── main.tsx              # จุดเมานต์ React 19
```

---

### 🛠️ คำสั่งตรวจสอบ Build, Test และ Deploy
```bash
# ติดตั้งแพ็กเกจ
npm install

# รัน Development Server
npm run dev

# รัน Automated Unit Tests, Linting และ TypeScript Check
npm test
npm run lint
npm run check

# คอมไพล์ Production Bundle และ Deploy ขึ้น Cloudflare
npm run build
npx wrangler deploy
```
