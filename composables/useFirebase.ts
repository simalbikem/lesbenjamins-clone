/** Access to the Firebase services provided by plugins/01.firebase.client.ts. */
import type { FirebaseServices } from '~/types'

export class FirebaseNotConfiguredError extends Error {
  constructor() {
    super('Firebase is not configured. Add your keys to .env (see .env.example).')
  }
}

export function useFirebase() {
  const nuxtApp = useNuxtApp()

  /** Returns the services or throws when running on the server or without config. */
  function services(): FirebaseServices {
    const value = nuxtApp.$firebase as FirebaseServices | null | undefined
    if (!value) throw new FirebaseNotConfiguredError()
    return value
  }

  const isConfigured = computed(() => import.meta.client && !!nuxtApp.$firebase)

  return { services, isConfigured }
}
