
import React, { useState } from 'react';
import { UserRole } from '../types';

interface LoginProps {
  onLogin: (role: UserRole) => void;
  navigate: (page: any) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, navigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API delay
    setTimeout(() => {
      // Admin check requested by user
      if (email === 'info@handasi.com' && password === '20052026') {
        onLogin('ADMIN');
      } else if (email && password) {
        // Default to Artisan for demo purposes
        onLogin('ARTISAN');
      } else {
        setError('يرجى التحقق من المعلومات المدخلة');
        setIsLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="flex min-h-[calc(100vh-140px)] items-center justify-center p-4 bg-[#f8fafc]">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        <div className="bg-[#006837] p-10 text-white text-center relative overflow-hidden">
          <div className="relative z-10">
            <div className="text-4xl mb-3 font-black flex justify-center items-center gap-1">
               <span>حرفي</span>
               <span className="bg-white text-[#006837] px-3 py-0.5 rounded-xl shadow-inner">.كوم</span>
            </div>
            <p className="text-green-50 text-sm font-medium opacity-90 tracking-wide">الشبكة المهنية الأولى للحرفيين في الجزائر</p>
          </div>
          {/* Decorative shapes */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-green-500 rounded-full opacity-20"></div>
          <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-green-700 rounded-full opacity-30"></div>
        </div>
        
        <form onSubmit={handleSubmit} className="p-10 space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs font-bold text-center border border-red-100">
              {error}
            </div>
          )}

          <div className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2 mr-1 uppercase tracking-wider">البريد الإلكتروني</label>
              <div className="relative group">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="info@handasi.com"
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3.5 pr-11 pl-4 focus:ring-2 focus:ring-[#006837] focus:bg-white focus:border-[#006837] transition-all outline-none text-sm"
                  required
                />
                <div className="absolute inset-y-0 right-4 flex items-center text-gray-400 group-focus-within:text-[#006837] transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206"/></svg>
                </div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2 mr-1">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">كلمة المرور</label>
                <a href="#" className="text-xs text-[#006837] font-bold hover:underline">نسيت؟</a>
              </div>
              <div className="relative group">
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3.5 pr-11 pl-4 focus:ring-2 focus:ring-[#006837] focus:bg-white focus:border-[#006837] transition-all outline-none text-sm"
                  required
                />
                <div className="absolute inset-y-0 right-4 flex items-center text-gray-400 group-focus-within:text-[#006837] transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                </div>
              </div>
            </div>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className={`w-full bg-[#006837] text-white font-black py-4 rounded-2xl shadow-xl shadow-green-100 hover:bg-[#004d2a] hover:shadow-green-200 active:scale-[0.98] transition-all flex items-center justify-center gap-3 ${isLoading ? 'opacity-80 cursor-not-allowed' : ''}`}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>جاري التحقق...</span>
              </>
            ) : (
              <span>دخول إلى حسابي</span>
            )}
          </button>

          <p className="text-center text-sm text-gray-600 pt-4">
            جديد في حرفي.كوم؟{' '}
            <button 
              type="button" 
              onClick={() => navigate('REGISTER')}
              className="text-[#006837] font-black hover:underline underline-offset-4"
            >
              افتح حساباً مهنياً مجاناً
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
