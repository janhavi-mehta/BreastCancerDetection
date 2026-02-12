import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'


export default function Register(){
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const navigate = useNavigate()


function handleSubmit(e){
e.preventDefault()
// Mock register - just store user locally
localStorage.setItem('user', JSON.stringify({ email }))
navigate('/')
}


return (
<div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50">
<form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-6 rounded shadow">
<h2 className="text-2xl font-semibold mb-4">Register</h2>
<label className="block mb-2">Email</label>
<input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-2 border rounded mb-4" required />
<label className="block mb-2">Password</label>
<input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full p-2 border rounded mb-4" required />
<button type="submit" className="w-full py-2 bg-green-600 text-white rounded">Create account</button>
</form>
</div>
)
}