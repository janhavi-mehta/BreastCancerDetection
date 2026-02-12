import React, { useState } from 'react'


export default function Contact(){
const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [message, setMessage] = useState('')
const [sent, setSent] = useState(false)


function handleSubmit(e){
e.preventDefault()
// replace with real contact handler
setSent(true)
}


return (
<div className="min-h-[calc(100vh-64px)] p-6 bg-slate-50 flex items-start">
<div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
<h2 className="text-2xl font-bold mb-4">Contact</h2>
{sent ? (
<div className="text-green-600">Thanks — your message has been received.</div>
) : (
<form onSubmit={handleSubmit} className="space-y-4">
<div>
<label className="block mb-1">Name</label>
<input value={name} onChange={e=>setName(e.target.value)} className="w-full p-2 border rounded" required />
</div>
<div>
<label className="block mb-1">Email</label>
<input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-2 border rounded" required />
</div>
<div>
<label className="block mb-1">Message</label>
<textarea value={message} onChange={e=>setMessage(e.target.value)} className="w-full p-2 border rounded" rows={5} required />
</div>
<button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Send</button>
</form>
)}
</div>
</div>
)
}