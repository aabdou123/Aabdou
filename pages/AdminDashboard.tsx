
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const DATA = [
  { name: 'السبت', users: 400, jobs: 240 },
  { name: 'الأحد', users: 300, jobs: 139 },
  { name: 'الاثنين', users: 200, jobs: 980 },
  { name: 'الثلاثاء', users: 278, jobs: 390 },
  { name: 'الأربعاء', users: 189, jobs: 480 },
  { name: 'الخميس', users: 239, jobs: 380 },
  { name: 'الجمعة', users: 349, jobs: 430 },
];

const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">لوحة تحكم المسؤول</h1>
        <div className="flex gap-3">
          <button className="bg-white border px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
             📅 التقرير الأسبوعي
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-green-700 transition">
             تصدير البيانات
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'إجمالي الحرفيين', value: '2,450', change: '+12%', color: 'text-green-600' },
          { label: 'إجمالي العملاء', value: '18,200', change: '+5%', color: 'text-blue-600' },
          { label: 'طلبات الخدمات النشطة', value: '540', change: '+25%', color: 'text-yellow-600' },
          { label: 'إجمالي البلاغات', value: '12', change: '-4%', color: 'text-red-600' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
            <div className="flex items-end justify-between">
              <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
              <span className={`text-xs font-bold ${stat.color}`}>{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-96">
          <h3 className="text-lg font-bold mb-6">نشاط المستخدمين والخدمات</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="users" fill="#16a34a" radius={[4, 4, 0, 0]} />
                <Bar dataKey="jobs" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* User Management Table Snippet */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b flex justify-between items-center">
            <h3 className="text-lg font-bold">المستخدمون المسجلون مؤخراً</h3>
            <button className="text-green-600 text-sm font-bold">عرض الكل</button>
          </div>
          <table className="w-full text-right">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3">المستخدم</th>
                <th className="px-6 py-3">الدور</th>
                <th className="px-6 py-3">الحالة</th>
                <th className="px-6 py-3">الإجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y text-sm">
              {[1, 2, 3, 4, 5].map(i => (
                <tr key={i} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <img src={`https://picsum.photos/id/${i+50}/30/30`} className="w-8 h-8 rounded-full" alt="User" />
                    <div>
                      <p className="font-bold">مراد بن شريف</p>
                      <p className="text-[10px] text-gray-400">mourad@dz.com</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-md text-[10px] font-bold">حرفي</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span>نشط</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-gray-400 hover:text-red-600">⚠️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reports & Logs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-bold mb-4">سجل النشاطات الأخيرة</h3>
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex gap-4 p-3 hover:bg-gray-50 rounded-lg border-r-2 border-green-500 transition">
              <span className="text-xl">🔔</span>
              <div>
                <p className="text-sm font-bold text-gray-800">قام المسؤول "أمين" بتوثيق حساب الحرفي "سليم النجار"</p>
                <p className="text-xs text-gray-500">منذ 15 دقيقة</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
