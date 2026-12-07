// The browser keeps the edit password, so the client types it one time only.
const STORAGE_KEY = 'editPassword'
const listeners = new Set<() => void>()

function notify() {
  for (const listener of listeners) listener()
}

/** For useSyncExternalStore: tells React when the saved password changes. */
export function subscribeToEditPassword(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function savedEditPassword(): string | null {
  return localStorage.getItem(STORAGE_KEY)
}

export function saveEditPassword(password: string) {
  localStorage.setItem(STORAGE_KEY, password)
  notify()
}

export function forgetEditPassword() {
  localStorage.removeItem(STORAGE_KEY)
  notify()
}
