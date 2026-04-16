"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation'; // For redirection
import Image from 'next/image';
import { Eye, EyeOff, Globe, AlertCircle } from 'lucide-react';

const LoginPage = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ username: '', password: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); // Clear previous errors

    const { username, password } = formData;

    // 1. Check for Owner Credentials
    if (username === "NTCHead" && password === "ajaysir") {
      router.push('/owner');
    } 
    // 2. Check for Worker Credentials
    else if (username === "Worker1" && password === "tausif") {
      router.push('/worker');
    } 
    // 3. Handle Invalid Credentials
    else {
      setError('Invalid username or password. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 md:p-10 font-sans">
      <div className="bg-white w-full max-w-5xl rounded-[2.5rem] shadow-2xl flex flex-col md:flex-row overflow-hidden border border-gray-100">
        
        {/* LEFT SECTION: Login Form */}
        <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center">
          <div className="mb-10">
            <h1 className="text-3xl md:text-4xl font-extrabold text-red-600 tracking-tight leading-tight">
              Welcome to the NTC ...
            </h1>
            <p className="text-gray-500 mt-2 text-lg font-medium">
              Be a part of our institute
            </p>
          </div>

          {/* Error Message Display */}
          {error && (
            <div className="mb-6 flex items-center gap-2 p-4 bg-red-50 text-red-600 rounded-2xl border border-red-100 animate-shake">
              <AlertCircle size={18} />
              <p className="text-sm font-bold">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="relative">
              <input
                type="text"
                required
                placeholder="Username"
                className="w-full px-6 py-4 rounded-full border-2 border-gray-100 bg-gray-50 focus:border-red-600 focus:bg-white focus:outline-none transition-all text-gray-700 font-medium placeholder:text-gray-400"
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              />
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                placeholder="Password"
                className="w-full px-6 py-4 rounded-full border-2 border-gray-100 bg-gray-50 focus:border-red-600 focus:bg-white focus:outline-none transition-all text-gray-700 font-medium placeholder:text-gray-400"
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-600 transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 text-white py-4 rounded-full text-lg font-bold hover:bg-red-700 shadow-lg shadow-red-200 transform transition active:scale-95"
            >
              Login
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-gray-500 font-medium">
              Not a member? <span className="text-red-600 font-bold cursor-pointer hover:underline">Register now</span>
            </p>
          </div>
        </div>

        {/* RIGHT SECTION: Visual Branding */}
        <div className="hidden md:flex w-1/2 bg-red-50 p-12 flex-col items-center justify-center relative">
          <div className="relative w-full aspect-square max-w-sm">
            {/* REPLACE THIS WITH YOUR IMAGE FILE */}
            <div className="w-full h-full bg-white rounded-[3rem] shadow-xl flex items-center justify-center border-4 border-white overflow-hidden">
               <Image 
                src="/ajaysirimg.png" // Put your image in the public folder
                alt="NTC Institute"
                width={400}
                height={400}
                className="object-cover"
                priority
              /> 
              {/* If no image yet, this shows a stylish placeholder */}
              {!Image && <Globe className="w-32 h-32 text-red-100" />}
            </div>
          </div>

          <div className="mt-12 text-center">
            <h2 className="text-2xl font-bold text-gray-800">Learn, Grow, and Succeed</h2>
            <p className="text-red-600 font-black text-3xl mt-1 tracking-tight">with NTC</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;