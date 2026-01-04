
import React, { useState } from 'react';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('ACCOUNT');

  const tabs = [
    { id: 'ACCOUNT', name: 'الملف المهني', icon: '🛠️', tooltip: 'إدارة معلوماتك الشخصية وصورتك المهنية' },
    { id: 'VERIFY', name: 'توثيق الحساب', icon: '✅', tooltip: 'احصل على شارة التوثيق من خلال رفع وثائقك' },
    { id: 'PRIVACY', name: 'الأمان والخصوصية', icon: '🛡️', tooltip: 'تغيير كلمة المرور وإدارة الدخول' },
    { id: 'NOTIFICATIONS', name: 'التنبيهات', icon: '🔔', tooltip: 'تحكم في كيفية وصول طلبات العمل' },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-24 pt-12 px-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-6">
        <div>
          <h1 className="text-3xl font-black text-gray-900">إعدادات الحساب</h1>
          <p className="text-gray-500 font-medium mt-1">تحكم في تواجدك الرقمي على حرفي.كوم</p>
        </div>
        <div className="flex gap-2">
           <button className="bg-[#006837] text-white px-8 py-2.5 rounded-xl font-bold text-sm hover:bg-[#004d2a] shadow-lg shadow-green-100 transition-all">حفظ التعديلات</button>
        </div>
      </div>
      
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        {/* Sidebar */}
        <div className="w-full md:w-72 bg-gray-50/50 border-l border-gray-100">
          <nav className="p-6 space-y-3">
            {tabs.map(tab => (
              <div key={tab.id} className="relative group/tab">
                <button
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold transition-all ${activeTab === tab.id ? 'bg-[#006837] text-white shadow-xl shadow-green-100' : 'text-gray-600 hover:bg-white'}`}
                >
                  <span className="text-xl">{tab.icon}</span>
                  <span>{tab.name}</span>
                </button>
              </div>
            ))}
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-10">
          {activeTab === 'ACCOUNT' && (
            <div className="space-y-10 animate-fadeIn">
              <section>
                <h3 className="text-xl font-black text-gray-900 mb-8 flex items-center gap-3">المعلومات المهنية</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 mr-1 uppercase">الاسم الكامل</label>
                    <input type="text" defaultValue="أحمد بن علي" className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3.5 px-5 outline-none focus:ring-2 focus:ring-[#006837]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 mr-1 uppercase">التخصص</label>
                    <input type="text" defaultValue="سباك وصحي محترف" className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3.5 px-5 outline-none focus:ring-2 focus:ring-[#006837]" />
                  </div>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'VERIFY' && (
            <div className="space-y-10 animate-fadeIn">
              <div className="bg-blue-50 p-8 rounded-[32px] border border-blue-100">
                <div className="flex gap-4">
                   <span className="text-4xl">✅</span>
                   <div>
                      <h3 className="text-xl font-black text-blue-900">توثيق الهوية المهنية</h3>
                      <p className="text-sm text-blue-700 mt-2">التوثيق يزيد من فرص اختيارك بنسبة 300%. سيحصل ملفك على شارة "موثق" الخضراء.</p>
                   </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="border-2 border-dashed border-gray-200 rounded-[32px] p-12 text-center hover:border-[#006837] hover:bg-green-50 transition-all cursor-pointer group">
                   <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">🪪</div>
                   <h4 className="font-black text-gray-800">ارفع صورة بطاقة الهوية</h4>
                   <p className="text-xs text-gray-400 mt-2">نقبل بطاقة التعريف البيومترية أو رخصة السياقة</p>
                </div>
                <div className="border-2 border-dashed border-gray-200 rounded-[32px] p-12 text-center hover:border-[#006837] hover:bg-green-50 transition-all cursor-pointer group">
                   <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">🎓</div>
                   <h4 className="font-black text-gray-800">ارفع شهادة الكفاءة أو التكوين</h4>
                   <p className="text-xs text-gray-400 mt-2">اختياري: يعزز مصداقيتك أمام العملاء</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'PRIVACY' && (
            <div className="space-y-10 animate-fadeIn">
              <section>
                <h3 className="text-xl font-black text-gray-900 mb-8">إعدادات الأمان</h3>
                <div className="max-w-md space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 mr-1 uppercase">كلمة المرور الحالية</label>
                    <input type="password" placeholder="••••••••" className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3.5 px-5 outline-none focus:ring-2 focus:ring-[#006837]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 mr-1 uppercase">كلمة المرور الجديدة</label>
                    <input type="password" placeholder="8 رموز على الأقل" className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3.5 px-5 outline-none focus:ring-2 focus:ring-[#006837]" />
                  </div>
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
