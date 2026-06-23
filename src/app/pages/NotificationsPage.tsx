import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import Navbar from '../components/Navbar';
import { useLanguage } from '../contexts/LanguageContext';
import { Bell, Check, Trash2, X, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

interface Notification {
  id: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: string;
}

export default function NotificationsPage() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    // Load notifications from localStorage
    const saved = localStorage.getItem('safarpk-notifications');
    if (saved) {
      setNotifications(JSON.parse(saved));
    } else {
      // Default notifications
      const defaultNotifs: Notification[] = [
        {
          id: '1',
          message: 'Your bus is 500m away',
          timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
          read: false,
          type: 'arrival',
        },
        {
          id: '2',
          message: 'Bus R-42 has arrived at your stop',
          timestamp: new Date(Date.now() - 60 * 60000).toISOString(),
          read: false,
          type: 'arrival',
        },
        {
          id: '3',
          message: 'Route delay — 10 min late',
          timestamp: new Date(Date.now() - 120 * 60000).toISOString(),
          read: true,
          type: 'delay',
        },
      ];
      setNotifications(defaultNotifs);
      localStorage.setItem('safarpk-notifications', JSON.stringify(defaultNotifs));
    }
  }, []);

  const saveNotifications = (notifs: Notification[]) => {
    setNotifications(notifs);
    localStorage.setItem('safarpk-notifications', JSON.stringify(notifs));
  };

  const markAsRead = (id: string) => {
    const updated = notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
    saveNotifications(updated);
  };

  const markAllAsRead = () => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    saveNotifications(updated);
    toast.success('All notifications marked as read');
  };

  const deleteNotification = (id: string) => {
    const updated = notifications.filter((n) => n.id !== id);
    saveNotifications(updated);
    toast.success('Notification deleted');
  };

  const clearAll = () => {
    saveNotifications([]);
    toast.success('All notifications cleared');
  };

  const getTimeAgo = (timestamp: string) => {
    const now = Date.now();
    const then = new Date(timestamp).getTime();
    const diff = now - then;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} ${t('notif.minAgo')}`;
    if (hours < 24) return `${hours} ${t('notif.hrAgo')}`;
    return t('notif.yesterday');
  };

  const filteredNotifications = filter === 'unread' 
    ? notifications.filter((n) => !n.read)
    : notifications;

  return (
    <div className="min-h-screen bg-[#F4F6F7] dark:bg-[#0F172A] transition-colors duration-300">
      <Navbar />

      <div className="pt-20 px-4 pb-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors mb-4 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            {language === 'ur' ? 'ڈیش بورڈ' : 'Dashboard'}
          </button>
          <div className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-xl overflow-hidden transition-colors duration-300">
            {/* Header */}
            <div className="p-6 border-b border-gray-200 dark:border-[#334155]">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#1B4F72] to-[#2ECC71] rounded-xl flex items-center justify-center">
                    <Bell className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('dashboard.notifications')}</h1>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {notifications.filter((n) => !n.read).length} unread
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={markAllAsRead}
                    className="px-4 py-2 text-sm bg-gray-100 dark:bg-[#0F172A] hover:bg-gray-200 dark:hover:bg-[#334155] rounded-lg transition-colors text-gray-900 dark:text-white"
                  >
                    {t('notif.markAllRead')}
                  </button>
                  <button
                    onClick={clearAll}
                    className="px-4 py-2 text-sm bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg transition-colors"
                  >
                    {t('notif.clearAll')}
                  </button>
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="flex gap-2">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    filter === 'all'
                      ? 'bg-gradient-to-r from-[#1B4F72] to-[#2ECC71] text-white'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#0F172A]'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilter('unread')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    filter === 'unread'
                      ? 'bg-gradient-to-r from-[#1B4F72] to-[#2ECC71] text-white'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#0F172A]'
                  }`}
                >
                  {t('notif.unread')}
                </button>
              </div>
            </div>

            {/* Notifications List */}
            <div className="divide-y divide-gray-200 dark:divide-[#334155]">
              {filteredNotifications.length === 0 ? (
                <div className="p-12 text-center">
                  <Bell className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No notifications</p>
                </div>
              ) : (
                filteredNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-6 hover:bg-gray-50 dark:hover:bg-[#0F172A] transition-colors ${
                      !notification.read ? 'bg-blue-50 dark:bg-blue-900/10' : ''
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        notification.type === 'arrival' ? 'bg-green-100 dark:bg-green-900/20' :
                        notification.type === 'delay' ? 'bg-orange-100 dark:bg-orange-900/20' :
                        'bg-blue-100 dark:bg-blue-900/20'
                      }`}>
                        <Bell className={`w-5 h-5 ${
                          notification.type === 'arrival' ? 'text-green-600 dark:text-green-400' :
                          notification.type === 'delay' ? 'text-orange-600 dark:text-orange-400' :
                          'text-blue-600 dark:text-blue-400'
                        }`} />
                      </div>

                      <div className="flex-1">
                        <p className={`text-sm mb-1 ${
                          !notification.read 
                            ? 'font-semibold text-gray-900 dark:text-white' 
                            : 'text-gray-700 dark:text-gray-300'
                        }`}>
                          {notification.message}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500">
                          {getTimeAgo(notification.timestamp)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        {!notification.read && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="p-2 hover:bg-gray-200 dark:hover:bg-[#334155] rounded-lg transition-colors"
                            title="Mark as read"
                          >
                            <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                          </button>
                        )}
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="p-2 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
