/**
 * Initializes Firebase on the client only (numbered so it runs before the auth plugin). Config comes from runtimeConfig
 * (.env), never from code. When the config is missing the app still runs,
 * and user features show a "Firebase is not configured" message.
 */
import { initializeApp, getApps } from 'firebase/app'
import { connectAuthEmulator, getAuth } from 'firebase/auth'
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore'
import type { FirebaseServices } from '~/types'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public
  let services: FirebaseServices | null = null

  if (config.firebaseApiKey && config.firebaseProjectId) {
    const app = getApps()[0] ?? initializeApp({
      apiKey: config.firebaseApiKey,
      authDomain: config.firebaseAuthDomain,
      projectId: config.firebaseProjectId,
      storageBucket: config.firebaseStorageBucket,
      messagingSenderId: config.firebaseMessagingSenderId,
      appId: config.firebaseAppId,
    })
    services = { app, auth: getAuth(app), db: getFirestore(app) }
    // Local development and tests can use the Firebase emulators instead of the cloud project.
    // Nuxt parses env values, so "true" in .env arrives as a boolean.
    if (String(config.firebaseEmulator) === 'true') {
      connectAuthEmulator(services.auth, 'http://127.0.0.1:9099', { disableWarnings: true })
      connectFirestoreEmulator(services.db, '127.0.0.1', 8080)
    }
  } else {
    console.info('[firebase] No config found in .env, user features are disabled.')
  }

  return { provide: { firebase: services } }
})
