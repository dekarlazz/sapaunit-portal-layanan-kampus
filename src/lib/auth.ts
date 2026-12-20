const SESSION_KEY = 'sapaunit-admin-session'

// Kredensial khusus demo portofolio. Jangan gunakan pola ini untuk aplikasi sungguhan:
// autentikasi nyata harus diverifikasi oleh server, bukan di kode frontend.
const DEMO_USERNAME = 'admin'
const DEMO_PASSWORD = 'sapaunit123'

export function isAdminSignedIn() {
  return window.sessionStorage.getItem(SESSION_KEY) === 'signed-in'
}

export function signInAdmin(username: string, password: string) {
  const valid = username.trim() === DEMO_USERNAME && password === DEMO_PASSWORD
  if (valid) window.sessionStorage.setItem(SESSION_KEY, 'signed-in')
  return valid
}

export function signOutAdmin() {
  window.sessionStorage.removeItem(SESSION_KEY)
}
