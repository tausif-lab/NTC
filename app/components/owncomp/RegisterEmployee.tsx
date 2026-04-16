"use client";

import React, { useState } from 'react';
import { UserPlus, ShieldCheck, Phone, User, Lock, Briefcase } from 'lucide-react';

const RegisterEmployee = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    post: 'Employee',
    username: '',
    password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle registration logic here
    console.log("Registering:", formData);
    alert(`Registration submitted for ${formData.name}`);
  };

  const inputStyle = "w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-600 focus:ring-2 focus:ring-red-100 outline-none transition-all text-gray-700 bg-gray-50/50";
  const labelStyle = "block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide";

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-red-50 rounded-2xl mb-4">
          <UserPlus className="text-red-600" size={32} />
        </div>
        <h2 className="text-2xl font-black text-gray-900 italic uppercase">Register New Personnel</h2>
        <p className="text-gray-500 font-medium">Add a new member to the NTC Management System</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Full Name */}
        <div>
          <label className={labelStyle}>Full Name</label>
          <div className="relative">
            <User className="absolute left-4 top-3.5 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="John Doe"
              className={`${inputStyle} pl-12`}
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Phone Number */}
          <div>
            <label className={labelStyle}>Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-3.5 text-gray-400" size={18} />
              <input 
                type="tel" 
                placeholder="+1 234 567 890"
                className={`${inputStyle} pl-12`}
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                required
              />
            </div>
          </div>

          {/* Post/Role */}
          <div>
            <label className={labelStyle}>Post / Designation</label>
            <div className="relative">
              <Briefcase className="absolute left-4 top-3.5 text-gray-400" size={18} />
              <select 
                className={`${inputStyle} pl-12 appearance-none`}
                value={formData.post}
                onChange={(e) => setFormData({...formData, post: e.target.value})}
              >
                <option value="Employee">Employee</option>
                <option value="Supervisor">Supervisor</option>
              </select>
            </div>
          </div>
        </div>

        <hr className="border-gray-100 my-8" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Username */}
          <div>
            <label className={labelStyle}>Username</label>
            <div className="relative">
              <ShieldCheck className="absolute left-4 top-3.5 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="johndoe_ntc"
                className={`${inputStyle} pl-12`}
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className={labelStyle}>Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 text-gray-400" size={18} />
              <input 
                type="password" 
                placeholder="••••••••"
                className={`${inputStyle} pl-12`}
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
            </div>
          </div>
        </div>

        <button 
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded-xl shadow-lg shadow-red-200 transition-all uppercase tracking-widest mt-4"
        >
          Create Account
        </button>
      </form>
    </div>
  );
};

export default RegisterEmployee;