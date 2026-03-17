// ╔══════════════════════════════════════════════════════════════╗
// ║  🔥 FIREBASE CONFIGURATION — AUST Year 1 Files System       ║
// ║  ─────────────────────────────────────────────────────────── ║
// ║  خطوات الإعداد:                                              ║
// ║  1. اذهب إلى https://console.firebase.google.com            ║
// ║  2. أنشئ مشروعاً جديداً باسم "aust-year1"                   ║
// ║  3. أضف تطبيق Web واحصل على الـ config                      ║
// ║  4. فعّل Firestore Database (Production mode)               ║
// ║  5. فعّل Storage                                             ║
// ║  6. انسخ بياناتك هنا                                        ║
// ╚══════════════════════════════════════════════════════════════╝

import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

// ⬇️ ضع بياناتك هنا
const firebaseConfig = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "YOUR_PROJECT.firebaseapp.com",
  projectId:         "YOUR_PROJECT_ID",
  storageBucket:     "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId:             "YOUR_APP_ID"
}

const app     = initializeApp(firebaseConfig)
export const db      = getFirestore(app)
export const storage = getStorage(app)
export default app
