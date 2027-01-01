import { getApp, getApps, initializeApp } from 'firebase/app'
import { getCrashlytics } from 'firebase/crashlytics'

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

let crashlytics = null

// Start before React renders, so startup errors can also be collected.
export function initCrashlytics() {
  if (crashlytics) return crashlytics
  if (!config.apiKey || !config.projectId || !config.appId) return null
  try {
    const app = getApps().length ? getApp() : initializeApp(config)
    crashlytics = getCrashlytics(app, {
      appVersion: import.meta.env.VITE_APP_VERSION,
    })
    return crashlytics
  } catch (error) {
    // Monitoring should not stop the Todo app from starting.
    console.warn('Không khởi tạo được Crashlytics:', error.name)
    return null
  }
}
