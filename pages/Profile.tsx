
import React from 'react';

interface ProfileProps {
  navigate: (page: any) => void;
}

const MOCK_PORTFOLIO = [
  {
    id: 1,
    title: 'تركيب نظام تدفئة مركزية',
    description: 'تم تركيب نظام تدفئة مركزية حديث في فيلا خاصة بحيدرة، مع ضمان كفاءة الطاقة وتوزيع الحرارة المتساوي.',
    image: 'https://images.unsplash.com/photo-1585129049162-71f26e41ce0a?auto=format&fit=crop&q=80&w=800',
    date: 'ديسمبر 2023'
  },
  {
    id: 2,
    title: 'تجديد سباكة مطبخ عصري',
    description: 'إعادة تصميم وتجديد كامل لشبكة صرف المياه والتغذية لمطبخ حديث، باستخدام أنابيب عالية الجودة مضادة للتسرب.',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    date: 'نوفمبر 2023'
  },
  {
    id: 3,
    title: 'صيانة طوارئ لشبكة مياه',
    description: 'إصلاح كسر مفاجئ في الأنبوب الرئيسي وتغيير المحابس التالفة لتقليل هدر المياه وحماية الأساسات.',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
    date: 'أكتوبر 2023'
  }
];

const Profile: React.FC<ProfileProps> = ({ navigate }) => {
  return (
    <div className="space-y-12 pb-24 pt-12">
      {/* Header Profile Section */}
      <div className="bg-white rounded-[40px] shadow-xl overflow-hidden border border-gray-100 max-w-7xl mx-auto group">
        <div className="h-64 bg-gradient-to-r from-[#006837] to-[#004d2a] relative overflow-hidden">
          <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1600" className="w-full h-full object-cover opacity-30 mix-blend-overlay" alt="Profile Cover" />
          <button className="absolute top-6 left-6 bg-white/20 p-3 rounded-full hover:bg-white/30 text-white backdrop-blur-md transition-all shadow-lg" title="تغيير غلاف الملف الشخصي">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          </button>
        </div>
        <div className="px-12 pb-12 relative">
          <div className="relative -mt-24 mb-6 inline-block">
            <div className="p-1 bg-white rounded-full shadow-2xl">
              <img 
                src="https://picsum.photos/id/64/300/300" 
                className="w-44 h-44 rounded-full border-4 border-gray-50 object-cover" 
                alt="Artisan Avatar"
              />
            </div>
            <span className="absolute bottom-6 left-2 bg-[#006837] w-10 h-10 rounded-full border-4 border-white flex items-center justify-center text-white shadow-xl text-lg">✓</span>
          </div>
          
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-3">
                <h1 className="text-4xl font-black text-gray-900 tracking-tight">أحمد بن علي</h1>
                <span className="bg-amber-100 text-amber-700 text-[11px] px-3 py-1 rounded-full font-black uppercase tracking-widest border border-amber-200">حرفي موثق</span>
              </div>
              <p className="text-xl text-gray-500 font-bold leading-tight">خبير سباكة وتدفئة مركزية • معتمد من وزارة التكوين المهني</p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2 text-sm text-gray-400 font-bold">
                <span className="flex items-center gap-2 text-gray-600"><span className="text-red-500 text-lg">📍</span> بئر مراد رايس، الجزائر العاصمة</span>
                <span className="flex items-center gap-2 text-gray-600"><span className="text-green-600 text-lg">📞</span> 0771-XXX-XXX</span>
                <button className="text-[#006837] bg-green-50 px-4 py-1.5 rounded-full hover:bg-green-100 transition-all">إظهار رقم الهاتف</button>
              </div>
              <div className="flex flex-wrap gap-3 pt-6">
                <span className="bg-amber-50 text-amber-700 text-xs px-4 py-2 rounded-2xl font-black border border-amber-100 flex items-center gap-2">⭐ 4.9 (124 تقييم حقيقي)</span>
                <span className="bg-blue-50 text-blue-700 text-xs px-4 py-2 rounded-2xl font-black border border-blue-100 flex items-center gap-2">🛠️ 15 سنة خبرة ميدانية</span>
                <span className="bg-green-50 text-green-700 text-xs px-4 py-2 rounded-2xl font-black border border-green-100 flex items-center gap-2">🛡️ ضمان على جودة العمل</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <button 
                onClick={() => navigate('MESSAGES')}
                className="flex-1 lg:flex-none bg-[#006837] text-white px-10 py-4 rounded-2xl font-black hover:bg-[#004d2a] transition shadow-2xl shadow-green-100 flex items-center justify-center gap-3 active:scale-95"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
                بدء محادثة فورية
              </button>
              <button className="flex-1 lg:flex-none bg-white text-gray-700 px-8 py-4 rounded-2xl font-black hover:bg-gray-50 transition border-2 border-gray-100 flex items-center justify-center gap-2 active:scale-95">
                 + متابعة الحرفي
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-7xl mx-auto px-4">
        {/* Main Profile Info - Left Column */}
        <div className="lg:col-span-8 space-y-10">
          {/* Detailed About Section */}
          <div className="bg-white rounded-[32px] shadow-sm p-10 border border-gray-100 relative overflow-hidden">
            <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-4">
              <span className="p-2 bg-green-50 text-[#006837] rounded-xl text-2xl">📋</span> نبذة مهنية مفصلة
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
              <p>
                أهلاً بكم، أنا أحمد، حرفي سباك متخصص بخبرة تمتد لأكثر من 15 سنة في السوق الجزائري. أعتز بتقديم حلول متكاملة في مجال السباكة المنزلية، التدفئة المركزية، وتأسيس شبكات المياه للمباني السكنية والتجارية.
              </p>
              <p>
                ما يميز عملي هو الدقة في التفاصيل، الالتزام التام بالمواعيد، واستخدام أفضل الخامات المتوفرة لضمان استدامة الإصلاحات. متاح للطوارئ والتركيبات الجديدة في جميع بلديات الجزائر العاصمة والولايات المجاورة.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-gray-50 pt-8">
               <div className="text-center">
                 <p className="text-2xl font-black text-[#006837]">350+</p>
                 <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">مشروع منجز</p>
               </div>
               <div className="text-center">
                 <p className="text-2xl font-black text-[#006837]">120+</p>
                 <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">توصية عملاء</p>
               </div>
               <div className="text-center">
                 <p className="text-2xl font-black text-[#006837]">48س</p>
                 <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">سرعة استجابة</p>
               </div>
               <div className="text-center">
                 <p className="text-2xl font-black text-[#006837]">24/7</p>
                 <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">دعم طوارئ</p>
               </div>
            </div>
          </div>

          {/* Portfolio Showcase Section (New) */}
          <div className="bg-white rounded-[32px] shadow-sm p-10 border border-gray-100">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-2xl font-black text-gray-900 flex items-center gap-4">
                <span className="p-2 bg-blue-50 text-blue-600 rounded-xl text-2xl">🖼️</span> معرض الأعمال السابقة
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {MOCK_PORTFOLIO.map((item) => (
                <div key={item.id} className="group bg-gray-50 rounded-[24px] overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
                  <div className="h-56 overflow-hidden relative">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-black text-[#006837] shadow-sm">
                      {item.date}
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="text-lg font-black text-gray-900 group-hover:text-[#006837] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
              
              {/* "Add Work" placeholder for the artisan himself */}
              <div className="flex flex-col items-center justify-center p-10 border-2 border-dashed border-gray-200 rounded-[24px] hover:border-[#006837] hover:bg-green-50 transition-all group cursor-pointer">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-3xl text-gray-400 group-hover:bg-[#006837] group-hover:text-white transition-all mb-4">
                  +
                </div>
                <p className="text-sm font-black text-gray-400 group-hover:text-[#006837]">إضافة عمل جديد للمعرض</p>
              </div>
            </div>
          </div>

          {/* Ratings Section */}
          <div className="bg-white rounded-[32px] shadow-sm p-10 border border-gray-100">
            <h2 className="text-2xl font-black text-gray-900 mb-10 flex items-center gap-4">
              <span className="p-2 bg-amber-50 text-amber-500 rounded-xl text-2xl">⭐</span> آراء العملاء والتقييمات
            </h2>
            
            <div className="flex flex-col md:flex-row gap-12 items-center mb-16 pb-12 border-b border-gray-50">
              <div className="text-center px-10 md:border-l border-gray-100">
                <div className="text-7xl font-black text-gray-900">4.9</div>
                <div className="flex text-amber-400 text-3xl justify-center my-4">
                  {'★★★★★'}
                </div>
                <div className="text-sm text-gray-400 font-bold">بناءً على 124 تقييم موثق</div>
              </div>
              
              <div className="flex-1 space-y-4 w-full">
                {[
                  { star: 5, percentage: 92, count: 114 },
                  { star: 4, percentage: 6, count: 8 },
                  { star: 3, percentage: 1, count: 1 },
                  { star: 2, percentage: 0, count: 0 },
                  { star: 1, percentage: 1, count: 1 },
                ].map((item) => (
                  <div key={item.star} className="flex items-center gap-4">
                    <span className="text-xs font-black text-gray-500 w-12 text-left">{item.star} نجوم</span>
                    <div className="flex-1 h-3 bg-gray-50 rounded-full overflow-hidden shadow-inner border border-gray-100">
                      <div className="h-full bg-amber-400 rounded-full shadow-sm transition-all duration-1000" style={{ width: `${item.percentage}%` }}></div>
                    </div>
                    <span className="text-xs font-black text-gray-400 w-10">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-10">
              {[
                { name: 'يوسف العمالي', date: 'منذ أسبوع', text: 'أحمد حرفي متميز جداً. قام بإصلاح تسريب معقد في شقتي خلال وقت قياسي وبسعر معقول جداً. أنصح الجميع بالتعامل معه دون تردد، شخص خلوق ومحترف.', rating: 5, avatar: '201', location: 'درارية' },
                { name: 'نوال براهيمي', date: 'منذ شهر', text: 'عمل نظيف ومتقن جداً. قمت بتغيير كامل شبكة السباكة في مطبخي وكان العمل فوق المتوقع. شكراً لك يا أحمد.', rating: 5, avatar: '202', location: 'القبة' },
                { name: 'حمزة بن يعقوب', date: 'منذ شهرين', text: 'حرفي جاد وملتزم بالوقت، وهذا شيء نادر في هذا المجال. الجودة ممتازة والتعامل راقي جداً.', rating: 5, avatar: '203', location: 'سطاوالي' },
              ].map((rev, idx) => (
                <div key={idx} className="bg-gray-50/50 p-8 rounded-3xl border border-gray-100 hover:bg-white hover:shadow-xl transition-all duration-300 group">
                  <div className="flex items-center gap-5 mb-6">
                    <img src={`https://picsum.photos/id/${rev.avatar}/100/100`} className="w-14 h-14 rounded-2xl border-2 border-white shadow-md group-hover:scale-110 transition-transform" alt={rev.name} />
                    <div className="flex-1">
                      <h4 className="font-black text-gray-900 text-lg">{rev.name}</h4>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{rev.location} • {rev.date}</p>
                    </div>
                    <div className="flex text-amber-400 text-lg">
                      {'★'.repeat(rev.rating)}
                    </div>
                  </div>
                  <p className="text-gray-700 text-base leading-relaxed italic pr-4 border-r-4 border-green-200">"{rev.text}"</p>
                </div>
              ))}
            </div>
            <button className="w-full mt-12 py-5 bg-gray-100 text-gray-500 font-black rounded-3xl hover:bg-[#006837] hover:text-white transition-all shadow-sm">تصفح جميع المراجعات (124)</button>
          </div>
        </div>

        {/* Professional Sidebar - Right Column */}
        <div className="lg:col-span-4 space-y-10">
          <div className="bg-white rounded-[32px] shadow-sm p-10 border border-gray-100">
            <h2 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-3">
              المهارات التقنية
            </h2>
            <div className="flex flex-wrap gap-2">
              {['سباكة عامة', 'تدفئة مركزية', 'صيانة مسابح', 'كشف تسربات', 'تركيب خلاطات', 'عزل مائي', 'إصلاح طوارئ'].map(skill => (
                <span key={skill} className="bg-[#f0f9f4] text-[#006837] px-5 py-2.5 rounded-2xl text-xs font-black border border-green-100 hover:scale-105 transition-transform cursor-default">{skill}</span>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[32px] shadow-sm p-10 border border-gray-100 overflow-hidden relative">
            <h2 className="text-xl font-black text-gray-900 mb-8">سجل العمل الأخير</h2>
            <div className="space-y-8 relative before:absolute before:top-0 before:right-4 before:h-full before:w-0.5 before:bg-gray-100">
              <div className="relative pr-10">
                <div className="absolute top-1.5 right-2.5 w-4 h-4 rounded-full bg-green-500 border-4 border-white shadow-md"></div>
                <p className="text-sm font-black text-gray-800">تحديث معرض الأعمال</p>
                <p className="text-xs text-gray-400 mt-1">منذ 3 ساعات</p>
              </div>
              <div className="relative pr-10">
                <div className="absolute top-1.5 right-2.5 w-4 h-4 rounded-full bg-amber-400 border-4 border-white shadow-md"></div>
                <p className="text-sm font-black text-gray-800">الحصول على تقييم 5 نجوم</p>
                <p className="text-xs text-gray-400 mt-1">منذ يومين</p>
              </div>
              <div className="relative pr-10">
                <div className="absolute top-1.5 right-2.5 w-4 h-4 rounded-full bg-blue-500 border-4 border-white shadow-md"></div>
                <p className="text-sm font-black text-gray-800">توثيق شهادة الخبرة</p>
                <p className="text-xs text-gray-400 mt-1">منذ أسبوع</p>
              </div>
            </div>
          </div>

          <div className="bg-[#1e293b] rounded-[32px] shadow-2xl p-10 text-white text-center space-y-6">
             <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto text-3xl shadow-xl">⚠️</div>
             <h3 className="text-xl font-black">تحتاج إلى سباك فوراً؟</h3>
             <p className="text-slate-400 text-sm leading-relaxed">أحمد متاح الآن لخدمات الطوارئ في الجزائر العاصمة.</p>
             <button className="w-full bg-white text-slate-900 font-black py-4 rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-xl">اتصل الآن للطوارئ</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
