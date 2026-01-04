
import React, { useState } from 'react';

const MOCK_CONVERSATIONS = [
  { id: '1', name: 'كمال السباك', lastMsg: 'حسناً، سأكون هناك في تمام الساعة 10 صباحاً.', time: '10:30 ص', avatar: 'https://picsum.photos/id/11/100/100', online: true },
  { id: '2', name: 'ليلى من قسنطينة', lastMsg: 'شكراً جزيلاً لك على العمل الرائع.', time: 'أمس', avatar: 'https://picsum.photos/id/22/100/100', online: false },
  { id: '3', name: 'أمين الدهان', lastMsg: 'هل يمكنك إرسال صورة للغرفة التي تحتاج لطلاء؟', time: 'الاثنين', avatar: 'https://picsum.photos/id/33/100/100', online: true },
  { id: '4', name: 'مؤسسة البناء الحديث', lastMsg: 'لقد تم قبول عرضك للمناقصة.', time: '14 أكتوبر', avatar: 'https://picsum.photos/id/44/100/100', online: false },
];

const Messages: React.FC = () => {
  const [selectedId, setSelectedId] = useState('1');
  const [messageText, setMessageText] = useState('');

  return (
    <div className="bg-white rounded-xl shadow-lg border h-[calc(100vh-140px)] flex overflow-hidden">
      {/* Sidebar: Chat List */}
      <div className="w-1/3 border-l flex flex-col h-full bg-gray-50">
        <div className="p-4 border-b flex justify-between items-center bg-white">
          <h2 className="text-xl font-bold text-gray-800">الرسائل</h2>
          <button className="text-green-600 font-bold p-1 rounded-full hover:bg-green-50 transition">
            📝
          </button>
        </div>
        <div className="p-3 bg-white border-b">
          <div className="relative">
            <input 
              type="text" 
              placeholder="البحث في المحادثات..." 
              className="w-full bg-gray-100 rounded-full py-2 pr-10 pl-4 text-sm focus:ring-1 focus:ring-green-500 focus:bg-white" 
            />
            <span className="absolute right-3 top-2 text-gray-400">🔍</span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {MOCK_CONVERSATIONS.map(conv => (
            <div 
              key={conv.id} 
              onClick={() => setSelectedId(conv.id)}
              className={`p-4 flex items-center gap-3 cursor-pointer hover:bg-white transition ${selectedId === conv.id ? 'bg-white border-r-4 border-green-600 shadow-sm' : ''}`}
            >
              <div className="relative flex-shrink-0">
                <img src={conv.avatar} className="w-12 h-12 rounded-full" alt={conv.name} />
                {conv.online && <div className="absolute bottom-0 left-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline">
                  <h4 className="text-sm font-bold text-gray-900 truncate">{conv.name}</h4>
                  <span className="text-[10px] text-gray-400 whitespace-nowrap">{conv.time}</span>
                </div>
                <p className="text-xs text-gray-500 truncate leading-tight mt-1">{conv.lastMsg}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full relative">
        {/* Chat Header */}
        <div className="p-4 border-b flex items-center justify-between bg-white z-10 shadow-sm">
          <div className="flex items-center gap-3">
            <img src={MOCK_CONVERSATIONS.find(c => c.id === selectedId)?.avatar} className="w-10 h-10 rounded-full" alt="Recipient" />
            <div>
              <h3 className="font-bold text-gray-900">{MOCK_CONVERSATIONS.find(c => c.id === selectedId)?.name}</h3>
              <p className="text-[10px] text-green-500 font-semibold">نشط الآن</p>
            </div>
          </div>
          <div className="flex gap-4 text-gray-400">
             <button className="hover:text-green-600 transition">📞</button>
             <button className="hover:text-green-600 transition">📹</button>
             <button className="hover:text-green-600 transition">ℹ️</button>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-6 overflow-y-auto bg-[#f0f2f5] space-y-4">
          <div className="flex flex-col items-center mb-6">
            <img src={MOCK_CONVERSATIONS.find(c => c.id === selectedId)?.avatar} className="w-20 h-20 rounded-full mb-3 shadow-md" alt="Large Avatar" />
            <h4 className="font-bold text-gray-900">{MOCK_CONVERSATIONS.find(c => c.id === selectedId)?.name}</h4>
            <p className="text-xs text-gray-500">خبير سباكة • وهران</p>
            <button className="mt-2 text-xs text-green-600 font-bold hover:underline">عرض الملف الشخصي</button>
          </div>

          <div className="flex justify-center">
            <span className="text-[10px] bg-gray-200 text-gray-600 px-3 py-1 rounded-full uppercase tracking-wider">اليوم</span>
          </div>

          <div className="flex items-start gap-2 max-w-[80%]">
             <div className="bg-white p-3 rounded-2xl rounded-tr-none shadow-sm text-sm text-gray-800 leading-relaxed">
               أهلاً بك يا سيد، بخصوص العمل الذي طلبته في بئر مراد رايس، هل يمكنك تحديد الوقت المناسب لك؟
             </div>
          </div>

          <div className="flex flex-row-reverse items-start gap-2 max-w-[80%] mr-auto">
             <div className="bg-green-600 text-white p-3 rounded-2xl rounded-tl-none shadow-sm text-sm leading-relaxed">
               أهلاً، نعم الوقت المناسب لي هو صباح الغد بإذن الله.
             </div>
          </div>

          <div className="flex items-start gap-2 max-w-[80%]">
             <div className="bg-white p-3 rounded-2xl rounded-tr-none shadow-sm text-sm text-gray-800 leading-relaxed">
               حسناً، سأكون هناك في تمام الساعة 10 صباحاً. أرجو إرسال الموقع بدقة عبر خرائط جوجل.
             </div>
          </div>
        </div>

        {/* Message Input */}
        <div className="p-4 bg-white border-t">
          <div className="flex items-center gap-3">
            <button className="text-gray-400 hover:text-green-600 text-xl">📎</button>
            <div className="flex-1 relative">
              <input 
                type="text" 
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="اكتب رسالتك هنا..." 
                className="w-full bg-gray-100 rounded-full py-3 pr-6 pl-12 focus:ring-2 focus:ring-green-500 focus:bg-white transition-all outline-none" 
              />
              <button className="absolute left-4 top-2.5 text-xl">😊</button>
            </div>
            <button className="bg-green-600 text-white p-3 rounded-full hover:bg-green-700 transition shadow-md shadow-green-100">
              <svg className="w-5 h-5 transform rotate-90" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;
