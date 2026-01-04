
import React from 'react';

interface NavbarProps {
  navigate: (page: any) => void;
  isLoggedIn: boolean;
  userRole: string;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ navigate, isLoggedIn, userRole, currentPage }) => {
  const primaryGreen = "#006837";

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b h-20 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer" 
            onClick={() => navigate('HOME')}
          >
            <div className="flex items-center gap-1">
              <span className="text-3xl font-black text-gray-800">حرفي<span className="text-red-500">.كوم</span></span>
              <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.7 9l-3.3-3.3c-.4-.4-1-.4-1.4 0l-7.3 7.3c-.4.4-.4 1 0 1.4l3.3 3.3c.4.4 1 .4 1.4 0l7.3-7.3c.4-.4.4-1 0-1.4zm-1.1 5.4l-4.2 4.2c-.4.4-1 .4-1.4 0l-2.1-2.1c-.4-.4-.4-1 0-1.4l4.2-4.2 3.5 3.5zM21.7 5.3l-3-3c-.4-.4-1-.4-1.4 0l-3 3c-.4.4-.4 1 0 1.4l3 3c.4.4 1 .4 1.4 0l3-3c.4-.4.4-1 0-1.4z" />
              </svg>
            </div>
          </div>

          {/* Main Navigation Menu */}
          <div className="hidden lg:flex items-center space-x-reverse space-x-8">
            <button 
              onClick={() => navigate('HOME')}
              className={`text-[15px] font-bold transition-colors ${currentPage === 'HOME' ? 'text-[#006837] border-b-2 border-[#006837]' : 'text-gray-600 hover:text-[#006837]'}`}
            >
              الرئيسية
            </button>
            <button 
              onClick={() => navigate('SEARCH')}
              className={`text-[15px] font-bold transition-colors ${currentPage === 'SEARCH' ? 'text-[#006837] border-b-2 border-[#006837]' : 'text-gray-600 hover:text-[#006837]'}`}
            >
              البحث عن حرفي
            </button>
            <button className="text-[15px] font-bold text-gray-600 hover:text-[#006837]">كيف نعمل</button>
            <button className="text-[15px] font-bold text-gray-600 hover:text-[#006837]">الخدمات</button>
            <button className="text-[15px] font-bold text-gray-600 hover:text-[#006837]">آراء العملاء</button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-reverse space-x-3">
            {!isLoggedIn ? (
              <>
                <button 
                  onClick={() => navigate('LOGIN')}
                  className="px-6 py-2 border-2 border-[#006837] text-[#006837] rounded-lg font-bold text-sm hover:bg-green-50 transition-all"
                >
                  تسجيل الدخول
                </button>
                <button 
                  onClick={() => navigate('REGISTER')}
                  className="px-6 py-2.5 bg-[#006837] text-white rounded-lg font-bold text-sm hover:bg-[#004d2a] shadow-md transition-all"
                >
                  سجل كحرفي
                </button>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <button onClick={() => navigate('MESSAGES')} className="p-2 text-gray-500 hover:text-green-600 relative">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                </button>
                <img 
                  onClick={() => navigate('PROFILE')}
                  className="h-10 w-10 rounded-full border-2 border-[#006837] cursor-pointer" 
                  src="https://picsum.photos/id/64/100/100" 
                  alt="Profile" 
                />
              </div>
            )}
            <div className="flex items-center gap-1 mr-4 border-r pr-4 border-gray-200">
               <span className="text-xs font-bold text-green-700 bg-green-50 px-2 py-1 rounded">عربي</span>
               <span className="text-xs font-bold text-gray-400 px-2 py-1">FR</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
