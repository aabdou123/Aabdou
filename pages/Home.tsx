
import React from 'react';

interface HomeProps {
  navigate: (page: any) => void;
}

const Home: React.FC<HomeProps> = ({ navigate }) => {
  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="bg-white pt-20 pb-28 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[40%] h-[600px] bg-green-50/50 rounded-bl-[200px] -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative z-10 order-2 lg:order-1">
            <div className="relative rounded-[40px] overflow-hidden shadow-2xl border-[12px] border-white">
              <img 
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1200" 
                alt="Craftsman at work" 
                className="w-full h-[550px] object-cover"
              />
              <div className="absolute bottom-6 right-6 bg-white p-6 rounded-3xl shadow-2xl flex items-center gap-4">
                 <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-2xl">⭐</div>
                 <div>
                    <p className="text-xl font-black text-gray-900">4.9/5</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">ثقة العملاء</p>
                 </div>
              </div>
            </div>
          </div>

          <div className="space-y-10 order-1 lg:order-2">
            <div className="space-y-6">
              <span className="bg-red-50 text-red-600 px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest border border-red-100">بكل ثقة من الجزائر 🇩🇿</span>
              <h1 className="text-6xl lg:text-7xl font-black text-gray-900 leading-[1.15]">
                الشبكة المهنية <span className="text-[#006837] relative inline-block">الأولى<span className="absolute -bottom-2 right-0 w-full h-4 bg-green-100 -z-10 rounded-full"></span></span> للحرفيين
              </h1>
              <p className="text-xl text-gray-500 leading-relaxed max-w-xl font-medium">
                تواصل مع أفضل الحرفيين الجزائريين، تصفح أعمالهم، واقرأ تقييمات العملاء الحقيقية قبل طلب الخدمة.
              </p>
            </div>

            <div className="bg-white p-8 rounded-[40px] shadow-2xl border border-gray-100 max-w-2xl">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                <div className="md:col-span-5 relative group">
                  <input type="text" placeholder="ما هي الخدمة؟" className="w-full bg-gray-50 border-2 border-transparent rounded-2xl py-4 pr-12 pl-4 focus:border-[#006837] outline-none font-bold text-sm" />
                  <span className="absolute right-5 top-5 text-gray-400">🔍</span>
                </div>
                <div className="md:col-span-4 relative group">
                  <select className="w-full bg-gray-50 border-2 border-transparent rounded-2xl py-4 pr-12 pl-4 focus:border-[#006837] outline-none font-bold text-sm appearance-none">
                    <option>جميع الولايات</option>
                    <option>الجزائر</option>
                    <option>وهران</option>
                    <option>قسنطينة</option>
                  </select>
                  <span className="absolute right-5 top-5 text-gray-400">📍</span>
                </div>
                <div className="md:col-span-3">
                  <button onClick={() => navigate('SEARCH')} className="w-full h-full bg-[#006837] text-white py-4 rounded-2xl font-black hover:bg-[#004d2a] shadow-xl transition-all">بحث</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Icons */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {['سباكة', 'نجارة', 'كهرباء', 'بناء', 'دهان', 'تكييف'].map(s => (
            <div key={s} className="bg-white p-8 rounded-3xl border border-gray-100 text-center hover:shadow-xl hover:-translate-y-2 transition-all cursor-pointer group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">🛠️</div>
              <p className="font-black text-gray-800">{s}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Community Feed Preview (LinkedIn Style) */}
      <section className="bg-gray-50 py-24 rounded-[100px]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">آخر أعمال <span className="text-[#006837]">الحرفيين</span></h2>
            <p className="text-gray-500 font-bold">شاهد ما ينجزه الحرفيون اليوم في جميع أنحاء الوطن</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100">
                <div className="p-6 flex items-center gap-4">
                   <img src={`https://picsum.photos/id/${i+20}/50/50`} className="rounded-full w-12 h-12" alt="Avatar" />
                   <div>
                      <h4 className="font-black text-gray-900">سليم بن يونس</h4>
                      <p className="text-[10px] text-gray-400 font-bold">نجار • منذ ساعتين</p>
                   </div>
                </div>
                <div className="px-6 pb-4">
                   <p className="text-sm text-gray-600 leading-relaxed mb-4">تم الانتهاء من تركيب مطبخ عصري في مدينة سطيف. العمل استغرق 3 أيام بجودة خشب عالية.</p>
                   <img src={`https://picsum.photos/id/${i+50}/600/400`} className="rounded-2xl w-full h-48 object-cover" alt="Work" />
                </div>
                <div className="px-6 py-4 bg-gray-50 flex justify-between">
                   <button className="text-xs font-bold text-gray-500 hover:text-[#006837]">👍 أعجبني</button>
                   <button className="text-xs font-bold text-[#006837]">عرض الملف الشخصي</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ratings & Testimonials */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-[#006837] rounded-[60px] p-20 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl font-black">ماذا يقول <span className="text-amber-400">عملاؤنا؟</span></h2>
              <p className="text-lg text-green-100/80 leading-relaxed">أكثر من 50,000 عملية تقييم ناجحة جعلت من حرفي.كوم المنصة الأكثر موثوقية في الجزائر.</p>
              <div className="flex gap-4">
                 <div className="bg-white/10 p-6 rounded-3xl backdrop-blur-sm border border-white/10">
                    <p className="text-3xl font-black mb-1">98%</p>
                    <p className="text-xs text-green-200">نسبة الرضا</p>
                 </div>
                 <div className="bg-white/10 p-6 rounded-3xl backdrop-blur-sm border border-white/10">
                    <p className="text-3xl font-black mb-1">15K+</p>
                    <p className="text-xs text-green-200">رأي موثق</p>
                 </div>
              </div>
            </div>
            <div className="bg-white rounded-[40px] p-10 text-gray-900 shadow-2xl relative">
               <span className="absolute -top-6 -right-6 text-7xl text-amber-400 opacity-20">"</span>
               <p className="text-lg font-medium leading-relaxed italic mb-8">"تعاملت مع سباك من المنصة لتصليح عطب في منزلي، كان محترفاً جداً ومنضبطاً في الموعد. المنصة سهلت علي عناء البحث الطويل."</p>
               <div className="flex items-center gap-4">
                  <img src="https://picsum.photos/id/10/50/50" className="rounded-full w-12 h-12" alt="User" />
                  <div>
                     <h4 className="font-black">جمال علواني</h4>
                     <p className="text-xs text-gray-400 font-bold">الجزائر العاصمة</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
