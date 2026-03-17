# 🎓 AUST Year 1 Files — دليل النشر الكامل

## 📁 هيكل المشروع
```
aust-project/
├── src/
│   ├── main.jsx        ← نقطة الدخول
│   ├── App.jsx         ← التطبيق الكامل
│   └── firebase.js     ← ⭐ هنا تضع بياناتك
├── index.html
├── package.json
├── vite.config.js
├── firestore.rules     ← قواعد Firestore
└── storage.rules       ← قواعد Storage
```

---

## 🔥 الخطوة 1 — إنشاء مشروع Firebase

1. اذهب إلى [console.firebase.google.com](https://console.firebase.google.com)
2. اضغط **"Add project"** → اسمه `aust-year1`
3. افتح المشروع → اضغط **"Web app"** (أيقونة `</>`)
4. سجّل التطبيق باسم `aust-web`
5. انسخ الـ `firebaseConfig` الذي ظهر

---

## 📝 الخطوة 2 — إعداد Firebase في الكود

افتح ملف `src/firebase.js` وضع بياناتك:

```js
const firebaseConfig = {
  apiKey:            "AIzaSy...",          // ← من Firebase
  authDomain:        "aust-year1.firebaseapp.com",
  projectId:         "aust-year1",
  storageBucket:     "aust-year1.appspot.com",
  messagingSenderId: "123456789",
  appId:             "1:123:web:abc123"
}
```

---

## 🗄️ الخطوة 3 — تفعيل Firestore Database

1. في Firebase Console → **Firestore Database** → **Create database**
2. اختر **"Start in production mode"** → Next
3. اختر منطقة `europe-west1` أو `us-central1`
4. بعد الإنشاء، اذهب إلى **Rules** وانسخ محتوى `firestore.rules`

---

## 📦 الخطوة 4 — تفعيل Storage

1. في Firebase Console → **Storage** → **Get started**
2. اختر **Production mode** → Done
3. اذهب إلى **Rules** وانسخ محتوى `storage.rules`

---

## 💻 الخطوة 5 — تشغيل المشروع محلياً (اختبار)

```bash
# تثبيت المكتبات
npm install

# تشغيل محلياً على http://localhost:5173
npm run dev
```

---

## 🚀 الخطوة 6 — بناء للإنتاج

```bash
# بناء الملفات النهائية
npm run build
```

سينشئ مجلد `dist/` يحتوي على الموقع الكامل.

---

## 🌐 الخطوة 7 — رفع على السيرفر

### خيار أ — رفع مجلد `dist` على hosting عادي (cPanel, DirectAdmin):
- ارفع محتويات `dist/` إلى `public_html`
- **مهم:** أضف ملف `.htaccess` هذا للدعم الكامل:

```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QL]
```

### خيار ب — Firebase Hosting (مجاني وسريع):
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
# اختر مجلد dist وقل yes لـ SPA
firebase deploy
```

### خيار ج — Vercel (الأسهل):
```bash
npm install -g vercel
vercel
```

---

## 🔐 كلمة مرور الأدمن
```
aust@admin
```
لتغييرها: افتح `src/App.jsx` → ابحث عن `ADMIN_PASS`

---

## 📞 رقم الواتساب
الرقم الحالي: `+963 941 313 940`
لتغييره: افتح `src/App.jsx` → ابحث عن `WA`

---

## ✅ المميزات المتاحة

| الميزة | الحالة |
|--------|--------|
| رفع ملفات حقيقي | ✅ Firebase Storage |
| قاعدة بيانات حقيقية | ✅ Firestore realtime |
| إضافة/تعديل/حذف مواد | ✅ |
| إضافة/تعديل/حذف أخبار | ✅ |
| أخبار عاجلة | ✅ |
| نسخ الأخبار | ✅ |
| أرقام تواصل متعددة | ✅ |
| واتساب مباشر | ✅ |
| لوغو الهيئة | ✅ |
| تصميم محسّن | ✅ |
| متجاوب مع الموبايل | ✅ |
| تحديث لحظي (realtime) | ✅ |

---

## ❓ مشاكل شائعة

**CORS Error:** في Firebase Console → Storage → Rules → تأكد من نسخ الـ rules الصحيحة

**المحتوى لا يظهر:** تأكد من تفعيل Firestore وإضافة البيانات الأولية من لوحة التحكم

**الرفع لا يعمل:** تأكد من Storage rules وأن `storageBucket` في firebase.js صحيح
