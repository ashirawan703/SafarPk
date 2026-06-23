import { useState } from 'react';
import Navbar from '../components/Navbar';
import { useLanguage } from '../contexts/LanguageContext';
import { Bus, Route, Users, TrendingUp, Plus, Edit, Trash2, CheckCircle, XCircle } from 'lucide-react';

interface DriverRequest {
  id: string;
  name: string;
  phone: string;
  license: string;
  route: string;
  status: 'pending' | 'approved' | 'rejected';
}

export default function AdminDashboard() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('overview');
  const [driverRequests, setDriverRequests] = useState<DriverRequest[]>([
    { id: '1', name: 'Hassan Mirza',  phone: '0312-3456789', license: 'KHI-2021-4512', route: 'R-1',  status: 'pending' },
    { id: '2', name: 'Salman Butt',   phone: '0321-9876543', license: 'KHI-2020-8823', route: 'R-4',  status: 'pending' },
    { id: '3', name: 'Rizwan Shaikh', phone: '0333-1122334', license: 'KHI-2022-3301', route: 'R-9',  status: 'approved' },
  ]);

  const handleRequest = (id: string, action: 'approved' | 'rejected') => {
    setDriverRequests(prev => prev.map(r => r.id === id ? { ...r, status: action } : r));
  };

  const stats = [
    { label: t('admin.activeBuses'), value: '42', icon: Bus, color: 'bg-blue-500' },
    { label: t('admin.totalRoutes'), value: '68', icon: Route, color: 'bg-green-500' },
    { label: t('admin.passengersToday'), value: '15,234', icon: Users, color: 'bg-purple-500' },
    { label: t('admin.driversOnline'), value: '38', icon: TrendingUp, color: 'bg-orange-500' },
  ];

  const routes = [
    { id: '1', name: 'Saddar to Malir', buses: 5, status: 'active' },
    { id: '2', name: 'Tower to Korangi', buses: 3, status: 'active' },
    { id: '3', name: 'Clifton to DHA', buses: 4, status: 'active' },
  ];

  const buses = [
    { id: '1', number: 'R-42', type: 'Red Bus BRT', driver: 'Ali Raza', status: 'on-duty', passengers: 45 },
    { id: '2', number: 'G-15', type: 'Green Bus', driver: 'Ahmed Khan', status: 'on-duty', passengers: 32 },
    { id: '3', number: 'P-08', type: 'Pink Bus', driver: 'Fatima Ali', status: 'off-duty', passengers: 0 },
  ];

  const drivers = [
    { id: '1', name: 'Ali Raza', bus: 'R-42', status: 'on-duty', trips: 3 },
    { id: '2', name: 'Ahmed Khan', bus: 'G-15', status: 'on-duty', trips: 2 },
    { id: '3', name: 'Fatima Ali', bus: 'P-08', status: 'off-duty', trips: 0 },
  ];

  return (
    <div className="min-h-screen bg-[#F4F6F7] dark:bg-[#0F172A] transition-colors duration-300">
      <Navbar variant="admin" />

      <div className="pt-20 px-4 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">SafarPK Admin</h1>
            <p className="text-gray-600 dark:text-gray-400">{t('admin.overview')}</p>
          </div>

          {/* Tabs */}
          <div className="mb-8 bg-white dark:bg-[#1E293B] rounded-xl p-2 shadow-lg inline-flex gap-2 transition-colors duration-300">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'routes', label: 'Routes' },
              { id: 'buses', label: 'Buses' },
              { id: 'drivers', label: 'Drivers' },
              { id: 'requests', label: `Driver Requests ${driverRequests.filter(r => r.status === 'pending').length > 0 ? `(${driverRequests.filter(r => r.status === 'pending').length})` : ''}` },
              { id: 'map', label: 'Live Map' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-[#1B4F72] to-[#2ECC71] text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#0F172A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div>
              {/* Stats Grid */}
              <div className="grid md:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <div key={index} className="bg-white dark:bg-[#1E293B] rounded-xl p-6 shadow-lg transition-colors duration-300">
                    <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Quick Stats */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-[#1E293B] rounded-xl p-6 shadow-lg transition-colors duration-300">
                  <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Recent Activity</h3>
                  <div className="space-y-3">
                    {[
                      { text: 'Bus R-42 completed trip', time: '5 min ago' },
                      { text: 'New driver Ali joined', time: '1 hour ago' },
                      { text: 'Route updated: Saddar-Malir', time: '2 hours ago' },
                    ].map((activity, idx) => (
                      <div key={idx} className="p-3 bg-gray-50 dark:bg-[#0F172A] rounded-lg">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{activity.text}</div>
                        <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">{activity.time}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white dark:bg-[#1E293B] rounded-xl p-6 shadow-lg transition-colors duration-300">
                  <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">System Status</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">GPS Tracking</span>
                      <span className="text-xs text-green-600 dark:text-green-400">● Online</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">Notifications</span>
                      <span className="text-xs text-green-600 dark:text-green-400">● Active</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">Database</span>
                      <span className="text-xs text-green-600 dark:text-green-400">● Connected</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Routes Tab */}
          {activeTab === 'routes' && (
            <div className="bg-white dark:bg-[#1E293B] rounded-xl p-6 shadow-lg transition-colors duration-300">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">{t('admin.routesManagement')}</h2>
                <button className="px-4 py-2 bg-gradient-to-r from-[#1B4F72] to-[#2ECC71] text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  {t('admin.addRoute')}
                </button>
              </div>
              <div className="space-y-3">
                {routes.map((route) => (
                  <div key={route.id} className="p-4 bg-gray-50 dark:bg-[#0F172A] rounded-xl flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">{route.name}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{route.buses} buses assigned</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-full text-sm">
                        {route.status}
                      </span>
                      <button className="p-2 hover:bg-gray-200 dark:hover:bg-[#334155] rounded-lg transition-colors">
                        <Edit className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      </button>
                      <button className="p-2 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Buses Tab */}
          {activeTab === 'buses' && (
            <div className="bg-white dark:bg-[#1E293B] rounded-xl p-6 shadow-lg transition-colors duration-300">
              <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Bus Fleet</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {buses.map((bus) => (
                  <div key={bus.id} className="p-6 bg-gray-50 dark:bg-[#0F172A] rounded-xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">{bus.number}</div>
                      <span className={`px-3 py-1 rounded-full text-xs ${
                        bus.status === 'on-duty'
                          ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300'
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                      }`}>
                        {bus.status === 'on-duty' ? t('admin.onDuty') : 'Off Duty'}
                      </span>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="text-gray-600 dark:text-gray-400">{bus.type}</div>
                      <div className="text-gray-900 dark:text-white">Driver: {bus.driver}</div>
                      <div className="text-gray-600 dark:text-gray-400">Passengers: {bus.passengers}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Drivers Tab */}
          {activeTab === 'drivers' && (
            <div className="bg-white dark:bg-[#1E293B] rounded-xl p-6 shadow-lg transition-colors duration-300">
              <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Driver Management</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-[#334155]">
                      <th className="text-left py-3 px-4 text-gray-700 dark:text-gray-300">Name</th>
                      <th className="text-left py-3 px-4 text-gray-700 dark:text-gray-300">Bus</th>
                      <th className="text-left py-3 px-4 text-gray-700 dark:text-gray-300">Status</th>
                      <th className="text-left py-3 px-4 text-gray-700 dark:text-gray-300">Trips Today</th>
                    </tr>
                  </thead>
                  <tbody>
                    {drivers.map((driver) => (
                      <tr key={driver.id} className="border-b border-gray-100 dark:border-[#334155]">
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{driver.name}</td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{driver.bus}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs ${
                            driver.status === 'on-duty'
                              ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300'
                              : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                          }`}>
                            {driver.status === 'on-duty' ? t('admin.onDuty') : 'Off Duty'}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">{driver.trips}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Driver Requests Tab */}
          {activeTab === 'requests' && (
            <div className="bg-white dark:bg-[#1E293B] rounded-xl p-6 shadow-lg transition-colors duration-300">
              <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Driver Access Requests</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-[#334155]">
                      {['Name', 'Phone', 'License', 'Route', 'Status', 'Actions'].map(h => (
                        <th key={h} className="text-left py-3 px-4 text-gray-700 dark:text-gray-300 text-sm font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {driverRequests.map(req => (
                      <tr key={req.id} className="border-b border-gray-100 dark:border-[#334155]">
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">{req.name}</td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-400 text-sm">{req.phone}</td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-400 text-sm font-mono">{req.license}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 bg-red-600 text-white text-xs font-bold rounded">{req.route}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            req.status === 'approved' ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300' :
                            req.status === 'rejected' ? 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300' :
                            'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300'
                          }`}>
                            {req.status === 'approved' ? '✓ Approved' : req.status === 'rejected' ? '✗ Rejected' : '⏳ Pending'}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          {req.status === 'pending' ? (
                            <div className="flex items-center gap-2">
                              <button onClick={() => handleRequest(req.id, 'approved')}
                                className="flex items-center gap-1 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs font-semibold transition-colors">
                                <CheckCircle className="w-3.5 h-3.5" /> Approve
                              </button>
                              <button onClick={() => handleRequest(req.id, 'rejected')}
                                className="flex items-center gap-1 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold transition-colors">
                                <XCircle className="w-3.5 h-3.5" /> Reject
                              </button>
                            </div>
                          ) : (
                            <span className="text-xs text-gray-400 dark:text-gray-500">Actioned</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {driverRequests.length === 0 && (
                  <p className="text-center text-gray-400 py-8">No driver requests yet.</p>
                )}
              </div>
            </div>
          )}

          {/* Live Map Tab */}
          {activeTab === 'map' && (
            <div className="bg-white dark:bg-[#1E293B] rounded-xl p-6 shadow-lg transition-colors duration-300">
              <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Live Bus Tracking</h2>
              <div className="w-full h-[500px] bg-gray-100 dark:bg-[#0F172A] rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <Bus className="w-16 h-16 text-[#2ECC71] mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">All buses displayed on map</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">{stats[0].value} active buses online</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
