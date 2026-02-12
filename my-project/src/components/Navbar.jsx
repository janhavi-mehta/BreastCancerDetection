import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()
  const user = localStorage.getItem('user')
  const userObj = user ? JSON.parse(user) : null

  function handleLogout() {
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link to="/" className="flex items-center px-2 text-xl font-semibold text-slate-800">
              Breast-Cancer
            </Link>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-4 ml-6">
              <Link to="/" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-100">Home</Link>
              <Link to="/predict" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-100">Predict</Link>
              <Link to="/charts" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-100">Charts</Link>
              <Link to="/about" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-100">About</Link>
              <Link to="/contact" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-100">Contact</Link>
            </div>
          </div>

          <div className="flex items-center">
            {userObj ? (
              <div className="flex items-center gap-2">
                <span className="text-sm">{userObj.email}</span>
                <button onClick={handleLogout} className="px-3 py-1 rounded bg-red-500 text-white text-sm">Logout</button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Link to="/login" className="px-3 py-1 rounded bg-blue-500 text-white text-sm">Login</Link>
                <Link to="/register" className="px-3 py-1 rounded border border-slate-300 text-sm">Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
