
import React, { useState } from 'react';

interface RegisterProps {
  navigate: (page: any) => void;
}

const Register: React.FC<RegisterProps> = ({ navigate }) => {
  const [role, setRole] = useState<'ARTISAN' | 'CLIENT'>('CLIENT');

  return (
    <div className="flex min-h-[calc(100vh-140px)] items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        {/* Banner Section */}
        <div className="w-full md:w-5/12 bg-green-600 p-8 text-white flex flex-col justify-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">انضم إلى أكبر شبكة مهنية في الجزائر</h2>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm">
                 <span className="bg-green-500 w-5 h-5 flex-shrink-0 rounded-full flex items-center justify-center">✓</span>
                 <span>اعرض خدماتك لآلاف العملاء يومياً</span>
              </li>
              <li className="flex gap-3 text-sm">
                 <span className="bg-green-500 w-5 h-5 flex-shrink-0 rounded-full flex items-center justify-center">✓</span>
                 <span>ابنِ سمعتك المهنية واحصل على تقييمات</span>
              </li>
              <li className="flex gap-3 text-sm">
                 <span className="bg-green-500 w-5 h-5 flex-shrink-0 rounded-full flex items-center justify-center">✓</span>
                 <span>تواصل مباشر عبر نظام رسائل متطور</span>
              </li>
            </ul>
          </div>
          {/* Decorative Algerian Flag Pattern */}
          <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
             <div className="absolute inset-0 bg-white transform rotate-45 translate-x-1/2"></div>
          </div>
        </div>

        {/* Form Section */}
        <div className="w-full md:w-7/12 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">إنشاء حساب جديد</h2>
          
          <div className="flex gap-4 mb-6">
            <button 
              onClick={() => setRole('CLIENT')}
              className={`flex-1 p-4 rounded-xl border-2 transition-all ${role === 'CLIENT' ? 'border-green-600 bg-green-50' : 'border-gray-200'}`}
            >
              <div className="text-2xl mb-1">👤</div>
              <div className="font-bold text-sm">أنا عميل</div>
              <div className="text-[10px] text-gray-500">أبحث عن خدمات</div>
            </button>
            <button 
              onClick={() => setRole('ARTISAN')}
              className={`flex-1 p-4 rounded-xl border-2 transition-all ${role === 'ARTISAN' ? 'border-green-600 bg-green-50' : 'border-gray-200'}`}
            >
              <div className="text-2xl mb-1">🛠️</div>
              <div className="font-bold text-sm">أنا حرفي</div>
              <div className="text-[10px] text-gray-500">أقدم خدمات</div>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">الاسم الأول</label>
              <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2.5 px-4 outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">اللقب</label>
              <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2.5 px-4 outline-none focus:ring-2 focus:ring-green-500" />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">البريد الإلكتروني</label>
            <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2.5 px-4 outline-none focus:ring-2 focus:ring-green-500" />
          </div>

          {role === 'ARTISAN' && (
            <div className="mb-4">
              <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">المهنة / التخصص</label>
              <select className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2.5 px-4 outline-none focus:ring-2 focus:ring-green-500 appearance-none">
                <option>سباك</option>
                <option>نجار</option>
                <option>كهربائي</option>
                <option>بناء</option>
                <option>أخرى</option>
              </select>
            </div>
          )}

          <div className="mb-6">
            <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">كلمة المرور</label>
            <input type="password" placeholder="على الأقل 8 رموز" className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2.5 px-4 outline-none focus:ring-2 focus:ring-green-500" />
          </div>

          <div className="flex items-start gap-2 mb-6">
            <input type="checkbox" className="mt-1 accent-green-600" id="terms" />
            <label htmlFor="terms" className="text-xs text-gray-500 leading-tight">
              بالمتابعة، أنت توافق على <a href="#" className="text-green-600 font-bold">شروط الخدمة</a> و <a href="#" className="text-green-600 font-bold">سياسة الخصوصية</a> لمنصة خدمات DZ.
            </label>
          </div>

          <button className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition shadow-lg shadow-green-100">
            إنشاء حسابي مجاناً
          </button>

          <p className="text-center text-sm text-gray-600 mt-6">
            لديك حساب بالفعل؟{' '}
            <button 
              onClick={() => navigate('LOGIN')}
              className="text-green-600 font-bold hover:underline"
            >
              تسجيل الدخول
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
