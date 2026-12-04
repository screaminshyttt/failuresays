import jwt from 'jsonwebtoken'

// The admin password is part of the signing secret, so changing
// ADMIN_PASSWORD immediately logs out every existing admin session.
function getSecret() {
  return `${process.env.JWT_SECRET || 'dev-secret'}:${process.env.ADMIN_PASSWORD || ''}`
}

export function signToken(payload) {
  return jwt.sign(payload, getSecret(), { expiresIn: '30d' })
}

export function verifyToken(token) {
  try { return jwt.verify(token, getSecret()) } catch { return null }
}

export function isAuthed(request) {
  const auth = request.headers.get('authorization') || ''
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null
  if (!token) return null
  return verifyToken(token)
}
