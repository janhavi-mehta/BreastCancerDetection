import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Predict from './pages/Predict'
import Charts from './pages/Charts'
import About from './pages/About'
import Contact from './pages/Contact'
import ProtectedRoute from './components/ProtectedRoute'


export default function App(){
return (
<div className="flex flex-col min-h-screen">
<Navbar />
<main className="flex-1">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/predict" element={<ProtectedRoute><Predict /></ProtectedRoute>} />
<Route path="/charts" element={<ProtectedRoute><Charts /></ProtectedRoute>} />
<Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />
</Routes>
</main>
<footer className="bg-white py-4 text-center text-sm text-slate-600">© 2025 Breast Cancer Classifier</footer>
</div>
)
}