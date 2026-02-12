import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../api'


export default function Login(){
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [error, setError] = useState('')
const navigate = useNavigate()


async function handleSubmit(e){
e.preventDefault()
const res = await loginUser({ email, password })
if (res.ok) {
localStorage.setItem('user', JSON.stringify({ email }))
navigate('/')
} else {
setError(res.message || 'Login failed')
}
}


return (
<div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50">
<form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-6 rounded shadow">
<h2 className="text-2xl font-semibold mb-4">Login</h2>
{error && <div className="mb-2 text-red-600">{error}</div>}
<label className="block mb-2">Email</label>
<input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-2 border rounded mb-4" required />
<label className="block mb-2">Password</label>
<input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full p-2 border rounded mb-4" required />
<button type="submit" className="w-full py-2 bg-blue-600 text-white rounded">Login</button>
<div className="mt-4 text-sm text-center">Try <strong>test@example.com</strong> / <strong>password</strong></div>
</form>
</div>
)
}