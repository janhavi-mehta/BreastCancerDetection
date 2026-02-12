export const BASE_URL = import.meta.env.VITE_API_URL || ''

export async function predictImage(formData) {
  const res = await fetch(`${BASE_URL}/predict`, {
    method: 'POST',
    body: formData,
  })
  if (!res.ok) throw new Error('Prediction failed')
  return res.json()
}

export async function loginUser({ email, password }) {
  if (email === 'test@example.com' && password === 'password') {
    return { ok: true, token: 'fake-jwt-token', user: { email } }
  }
  return { ok: false, message: 'Invalid credentials' }
}