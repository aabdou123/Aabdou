
import React from 'react';

interface FooterProps {
  navigate: (page: any) => void;
}

const Footer: React.FC<FooterProps> = ({ navigate }) => {
  return (
    <footer className="bg-[#1e293b] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-1">
              <span className="text-3xl font-black text-white">حرفي<span className="text-red-500">.كوم</span></span>
              <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.7 9l-3.3-3.3c-.4-.4-1-.4-1.4 0l-7.3 7.3c-.4.4-.4 1 0 1.4l3.3 3.3c.4.4 1 .4 1.4 0l7.3-7.3c.4-.4.4-1 0-1.4zm-1.1 5.4l-4.2 4.2c-.4.4-1 .4-1.4 0l-2.1-2.1c-.4-.4-.4-1 0-1.4l4.2-4.2 3.5 3.5zM21.7 5.3l-3-3c-.4-.4-1-.4-1.4 0l-3 3c-.4.4-.4 1 0 1.4l3 3c.4.4 1 .4 1.4 0l3-3c.4-.4.4-1 0-1.4z" />
              </svg>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              منصة جزائرية تربط العملاء مع الحرفيين المحترفين في جميع أنحاء الجزائر. نسعى لتوفير أفضل الخدمات بجودة عالية وموثوقية تامة.
            </p>
            <div className="flex space-x-reverse space-x-4">
               <a href="#" className="hover:text-red-500 transition-colors">FB</a>
               <a href="#" className="hover:text-red-500 transition-colors">INSTA</a>
               <a href="#" className="hover:text-red-500 transition-colors">TW</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-r-4 border-red-500 pr-3">روابط سريعة</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><button onClick={() => navigate('HOME')} className="hover:text-white">الرئيسية</button></li>
              <li><button onClick={() => navigate('SEARCH')} className="hover:text-white">البحث عن حرفي</button></li>
              <li><button className="hover:text-white">كيف تعمل المنصة</button></li>
              <li><button className="hover:text-white">الأسئلة الشائعة</button></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-r-4 border-red-500 pr-3">الخدمات</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><button className="hover:text-white">خدمات النجارة</button></li>
              <li><button className="hover:text-white">خدمات السباكة</button></li>
              <li><button className="hover:text-white">خدمات الكهرباء</button></li>
              <li><button className="hover:text-white">خدمات الدهان</button></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-r-4 border-red-500 pr-3">اتصل بنا</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-center gap-3">
                 <span className="text-red-500">📍</span>
                 <span>الجزائر العاصمة، الجزائر</span>
              </li>
              <li className="flex items-center gap-3" dir="ltr">
                 <span>0661-23-45-67</span>
                 <span className="text-red-500">📞</span>
              </li>
              <li className="flex items-center gap-3">
                 <span className="text-red-500">📧</span>
                 <span>info@handasi.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-500 text-xs">
          <p>© 2023 حرفي دوت كوم. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
