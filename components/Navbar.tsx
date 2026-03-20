// components/Navbar.tsx
'use client'
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  // Replace this with your actual auth state later!
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-blue-600">
          MyApp
        </Link>

        {/* Links */}
        <div className="flex gap-8 items-center font-medium text-gray-700">
          <Link href="/" className="hover:text-blue-500 transition">
            Home
          </Link>
          <Link href="/users" className="hover:text-blue-500 transition">
            Users
          </Link>

          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">Welcome, User!</span>
              <button 
                onClick={() => setIsLoggedIn(false)}
                className="bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link href="/login" className="hover:text-blue-500 transition">
                Login
              </Link>
              <Link 
                href="/register" 
                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}