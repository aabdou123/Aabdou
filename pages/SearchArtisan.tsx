
import React, { useState } from 'react';

interface SearchArtisanProps {
  navigate: (page: any) => void;
}

const SearchArtisan: React.FC<SearchArtisanProps> = ({ navigate }) => {
  const [price, setPrice] = useState(2000);

  return (
    <div className="flex flex-col">
      {/* Search Header Banner */}
      <section className="bg-[#006837] py-20 text-center text-white">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl lg:text-5xl font-black mb-6">ابحث عن الحرفي المناسب</h1>
          <p className="text-lg text-green-100 font-medium opacity-90">اختر من بين مئات الحرفيين المؤهلين في جميع أنحاء الجزائر</p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Right Column: Filters */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 space-y-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">📍</span>
                <h3 className="text-xl font-black text-gray-800">تصفية النتائج</h3>
              </div>

              {/* Service Type */}
              <div>
                <h4 className="font-bold text-gray-700 mb-4 text-sm">الخدمة المطلوبة</h4>
                <div className="space-y-3">
                  {[
                    { name: 'نجارة', count: 47 },
                    { name: 'سباكة', count: 63 },
                    { name: 'كهرباء', count: 58 },
                    { name: 'دهان', count: 32 },
                  ].map(service => (
                    <label key={service.name} className="flex items-center justify-between group cursor-pointer">
                      <div className="flex items-center gap-3">
                        <input type="checkbox" className="w-5 h-5 accent-[#006837] border-gray-300 rounded" />
                        <span className="text-sm font-bold text-gray-600 group-hover:text-[#006837] transition-colors">{service.name}</span>
                      </div>
                      <span className="bg-gray-50 text-[10px] font-bold text-gray-400 px-2 py-1 rounded-full">{service.count}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Location Selectors */}
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-gray-700 mb-2 text-sm">الولاية</h4>
                  <select className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-[#006837] text-sm font-bold appearance-none">
                    <option>جميع الولايات</option>
                    <option>الجزائر العاصمة</option>
                    <option>وهران</option>
                  </select>
                </div>
                <div>
                  <h4 className="font-bold text-gray-700 mb-2 text-sm">المدينة/البلدية</h4>
                  <input type="text" placeholder="اكتب اسم المدينة" className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-[#006837] text-sm" />
                </div>
              </div>

              {/* Ratings */}
              <div>
                <h4 className="font-bold text-gray-700 mb-4 text-sm">التقييم</h4>
                <div className="space-y-3">
                  {[5, 4, 3].map(star => (
                    <label key={star} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="w-5 h-5 accent-[#006837]" />
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-gray-600 group-hover:text-[#006837] transition-colors">{star} نجوم فأكثر</span>
                        <div className="flex text-amber-400 text-[10px]">{'★'.repeat(star)}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h4 className="font-bold text-gray-700 mb-6 text-sm">السعر (دج/ساعة)</h4>
                <input 
                  type="range" 
                  min="500" 
                  max="5000" 
                  step="100" 
                  value={price}
                  onChange={(e) => setPrice(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#006837]" 
                />
                <div className="flex justify-between mt-4">
                   <span className="text-xs font-bold text-gray-400">500</span>
                   <span className="text-xs font-bold text-green-700 bg-green-50 px-3 py-1 rounded-full border border-green-100">السعر الحالي: {price} دج</span>
                   <span className="text-xs font-bold text-gray-400">5000</span>
                </div>
              </div>

              <div className="pt-6 space-y-3">
                <button className="w-full bg-[#006837] text-white py-3.5 rounded-xl font-bold hover:bg-[#004d2a] shadow-lg shadow-green-100 transition-all">تطبيق الفلترة</button>
                <button className="w-full border border-gray-200 text-gray-500 py-3 rounded-xl font-bold hover:bg-gray-50 transition-all">إعادة التعيين</button>
              </div>
            </div>
          </div>

          {/* Left Column: Search Results */}
          <div className="lg:col-span-9 space-y-8">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <h2 className="text-2xl font-black text-gray-800">نتائج البحث</h2>
                <p className="text-xs text-gray-400 font-bold mt-1">تم العثور على 148 حرفي</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex bg-gray-100 p-1 rounded-xl">
                   <button className="p-2 bg-white shadow-sm rounded-lg text-[#006837]">Grid</button>
                   <button className="p-2 text-gray-400">List</button>
                </div>
                <select className="bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-1 focus:ring-[#006837]">
                  <option>الأعلى تقييماً</option>
                  <option>الأقل سعراً</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { name: 'محمد أحمد', job: 'نجار محترف', loc: 'الجزائر العاصمة', rate: '4.8', revs: '47', price: '25,000', img: '101', desc: 'متخصص في الأثاث المنزلي والديكورات الخشبية بخبرة 12 سنة.' },
                { name: 'يوسف خالد', job: 'سباك محترف', loc: 'وهران', rate: '5.0', revs: '63', price: '3,000', img: '102', desc: 'خبير في التمديدات الصحية والإصلاحات الطارئة متاح 24/7.' },
                { name: 'حمزة كريم', job: 'فني تكييف', loc: 'سطيف', rate: '4.9', revs: '41', price: '5,000', img: '104', desc: 'متخصص في تركيب وصيانة أجهزة التكييف والتدفئة المركزية.' },
                { name: 'فريد نور الدين', job: 'دهان وديكور', loc: 'البليدة', rate: '4.5', revs: '29', price: '4,000', img: '105', desc: 'فني دهان وديكورات جدارية بإتقان تام وأسعار تنافسية.' },
                { name: 'علي حسن', job: 'كهربائي', loc: 'قسنطينة', rate: '4.7', revs: '52', price: '2,500', img: '103', desc: 'فني كهرباء معتمد للتركيبات والإصلاحات المنزلية.' },
                { name: 'سعيد بوعلام', job: 'بناء وتشييد', loc: 'عنابة', rate: '4.6', revs: '38', price: '50,000', img: '106', desc: 'مقاول بناء متخصص في التشطيبات والترميم العام.' },
              ].map((art, idx) => (
                <div key={idx} className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row gap-6 mb-6">
                    <div className="relative flex-shrink-0 mx-auto sm:mx-0">
                      <img src={`https://picsum.photos/id/${art.img}/150/150`} className="w-24 h-24 rounded-2xl object-cover shadow-lg border-2 border-white" alt={art.name} />
                      <div className="absolute -top-2 -right-2 bg-red-500 text-white text-[9px] font-black px-2 py-1 rounded-lg">مميز</div>
                    </div>
                    <div className="flex-1 text-center sm:text-right">
                      <h4 className="text-xl font-black text-gray-800">{art.name}</h4>
                      <p className="text-[#006837] font-bold text-xs mt-1">{art.job}</p>
                      <div className="flex items-center justify-center sm:justify-start gap-2 mt-2 text-gray-400 text-xs">
                        <span>📍 {art.loc}</span>
                      </div>
                      <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                        <div className="flex text-amber-400 text-sm">{'★★★★★'}</div>
                        <span className="text-[10px] font-bold text-gray-400">{art.rate} ({art.revs} تقييم)</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-xs text-gray-500 leading-relaxed mb-6 border-b border-gray-50 pb-6">{art.desc}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                       <span className="text-lg font-black text-[#006837]">{art.price} دج</span>
                    </div>
                    <button 
                      onClick={() => navigate('PROFILE')}
                      className="bg-[#006837] text-white px-8 py-2.5 rounded-xl font-bold text-sm hover:bg-[#004d2a] shadow-md shadow-green-50"
                    >
                      عرض الملف
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-2 py-8">
               <button className="w-10 h-10 border border-gray-200 rounded-xl text-gray-400">{'<'}</button>
               <button className="w-10 h-10 bg-[#006837] text-white rounded-xl font-bold">1</button>
               <button className="w-10 h-10 border border-gray-200 text-gray-500 rounded-xl font-bold hover:bg-gray-50">2</button>
               <button className="w-10 h-10 border border-gray-200 text-gray-500 rounded-xl font-bold hover:bg-gray-50">3</button>
               <button className="w-10 h-10 border border-gray-200 text-gray-500 rounded-xl font-bold hover:bg-gray-50">4</button>
               <button className="w-10 h-10 border border-gray-200 text-gray-500 rounded-xl font-bold hover:bg-gray-50">5</button>
               <button className="w-10 h-10 border border-gray-200 rounded-xl text-gray-400">{'>'}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchArtisan;
