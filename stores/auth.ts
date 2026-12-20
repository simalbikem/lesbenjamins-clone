/** Authentication state backed by Firebase Auth and the Firestore "users" collection. */
import { defineStore } from 'pinia'
import {
  createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail,
  signInWithEmailAndPassword, signOut, updateProfile,
} from 'firebase/auth'
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'
import type { User } from '~/types'

export interface RegisterInput {
  firstName: string
  lastName: string
  email: string
  password: string
}

/** Maps Firebase error codes to messages a shopper understands. */
function friendlyError(error: unknown): string {
  const code = typeof error === 'object' && error !== null && 'code' in error ? String(error.code) : ''
  const messages: Record<string, string> = {
    'auth/invalid-credential': 'E-mail or password is incorrect.',
    'auth/user-not-found': 'No account found with this e-mail.',
    'auth/wrong-password': 'E-mail or password is incorrect.',
    'auth/email-already-in-use': 'An account with this e-mail already exists.',
    'auth/weak-password': 'Password must be at least 6 characters.',
    'auth/too-many-requests': 'Too many attempts. Please try again later.',
    'auth/network-request-failed': 'Network error. Check your connection.',
  }
  if (messages[code]) return messages[code]
  return error instanceof Error ? error.message : 'Something went wrong.'
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  /** True once Firebase has reported the initial auth state. */
  const ready = ref(false)
  const loading = ref(false)

  const isLoggedIn = computed(() => user.value !== null)
  const displayName = computed(() => (user.value ? `${user.value.firstName} ${user.value.lastName}`.trim() : ''))

  async function loadProfile(uid: string, email: string): Promise<void> {
    const { db } = useFirebase().services()
    const snapshot = await getDoc(doc(db, 'users', uid))
    user.value = snapshot.exists()
      ? ({ uid, ...snapshot.data() } as User)
      : { uid, email, firstName: '', lastName: '', phone: null, createdAt: new Date().toISOString() }
  }

  /** Subscribes to auth changes. Resolves after the first event. */
  function init(): Promise<void> {
    const { isConfigured, services } = useFirebase()
    if (!isConfigured.value) {
      ready.value = true
      return Promise.resolve()
    }
    return new Promise((resolve) => {
      onAuthStateChanged(services().auth, async (fbUser) => {
        if (fbUser) await loadProfile(fbUser.uid, fbUser.email ?? '')
        else user.value = null
        ready.value = true
        resolve()
      })
    })
  }

  /** Waits for the initial auth state (used by route middleware). */
  async function waitUntilReady(): Promise<void> {
    if (ready.value) return
    await new Promise<void>((resolve) => {
      const stop = watch(ready, (value) => {
        if (value) {
          stop()
          resolve()
        }
      })
    })
  }

  async function run<T>(action: () => Promise<T>): Promise<T> {
    loading.value = true
    try {
      return await action()
    } catch (error) {
      throw new Error(friendlyError(error))
    } finally {
      loading.value = false
    }
  }

  async function login(email: string, password: string): Promise<void> {
    await run(async () => {
      const { auth } = useFirebase().services()
      const credential = await signInWithEmailAndPassword(auth, email, password)
      await loadProfile(credential.user.uid, email)
    })
  }

  async function register(input: RegisterInput): Promise<void> {
    await run(async () => {
      const { auth, db } = useFirebase().services()
      const credential = await createUserWithEmailAndPassword(auth, input.email, input.password)
      await updateProfile(credential.user, { displayName: `${input.firstName} ${input.lastName}` })
      const profile: Omit<User, 'uid'> = {
        email: input.email,
        firstName: input.firstName,
        lastName: input.lastName,
        phone: null,
        createdAt: new Date().toISOString(),
      }
      await setDoc(doc(db, 'users', credential.user.uid), profile)
      user.value = { uid: credential.user.uid, ...profile }
    })
  }

  async function resetPassword(email: string): Promise<void> {
    await run(async () => {
      await sendPasswordResetEmail(useFirebase().services().auth, email)
    })
  }

  async function updateUserProfile(changes: Pick<User, 'firstName' | 'lastName' | 'phone'>): Promise<void> {
    await run(async () => {
      if (!user.value) throw new Error('Not signed in')
      await updateDoc(doc(useFirebase().services().db, 'users', user.value.uid), { ...changes })
      user.value = { ...user.value, ...changes }
    })
  }

  async function logout(): Promise<void> {
    await run(async () => {
      await signOut(useFirebase().services().auth)
      user.value = null
    })
  }

  return {
    user, ready, loading, isLoggedIn, displayName,
    init, waitUntilReady, login, register, resetPassword, updateUserProfile, logout,
  }
})
