import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Info,
  Gift,
  Trash2,
} from 'lucide-react';
import { Button } from '../components/common/Button';
import toast from 'react-hot-toast';

interface Notification {
  id: string;
  type: 'success' | 'info' | 'warning' | 'promo';
  title: string;
  message: string;
  date: string;
  read: boolean;
}

export const NotificationsPage = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'success',
      title: 'Transaksi Berhasil',
      message: 'Top up 250 Diamonds Mobile Legends berhasil! Diamond sudah masuk ke akun Anda.',
      date: '2024-01-15 10:30',
      read: false,
    },
    {
      id: '2',
      type: 'promo',
      title: 'Promo Spesial!',
      message: 'Diskon 20% untuk semua game MOBA! Buruan top up sekarang.',
      date: '2024-01-14 15:20',
      read: false,
    },
    {
      id: '3',
      type: 'info',
      title: 'Poin Loyalty Bertambah',
      message: 'Selamat! Anda mendapat 50 poin loyalty dari transaksi terakhir.',
      date: '2024-01-13 09:15',
      read: true,
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-6 w-6 text-green-500" />;
      case 'warning':
        return <AlertCircle className="h-6 w-6 text-yellow-500" />;
      case 'promo':
        return <Gift className="h-6 w-6 text-purple-500" />;
      default:
        return <Info className="h-6 w-6 text-blue-500" />;
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
    toast.success('Semua notifikasi ditandai sudah dibaca');
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
    toast.success('Notifikasi dihapus');
  };

  const clearAll = () => {
    setNotifications([]);
    toast.success('Semua notifikasi dihapus');
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-neutral-600 hover:text-primary-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Kembali
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Bell className="h-8 w-8 text-secondary-500 mr-3" />
            <div>
              <h1 className="text-2xl font-bold text-primary-900">
                Notifikasi
              </h1>
              <p className="text-neutral-600">
                {unreadCount} notifikasi belum dibaca
              </p>
            </div>
          </div>
          {notifications.length > 0 && (
            <div className="flex gap-2">
              {unreadCount > 0 && (
                <Button variant="outline" size="sm" onClick={markAllAsRead}>
                  Tandai Semua Dibaca
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={clearAll}>
                Hapus Semua
              </Button>
            </div>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="bg-white rounded-lg p-12 text-center border border-neutral-200">
            <Bell className="h-16 w-16 text-neutral-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-neutral-900 mb-2">
              Tidak Ada Notifikasi
            </h2>
            <p className="text-neutral-600">
              Semua notifikasi Anda akan muncul di sini
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`bg-white rounded-lg p-4 border transition-all ${
                  notification.read
                    ? 'border-neutral-200'
                    : 'border-secondary-300 bg-secondary-50'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    {getIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-semibold text-primary-900">
                        {notification.title}
                      </h3>
                      {!notification.read && (
                        <span className="flex-shrink-0 h-2 w-2 bg-secondary-500 rounded-full ml-2 mt-2"></span>
                      )}
                    </div>
                    <p className="text-neutral-700 text-sm mb-2">
                      {notification.message}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-neutral-500">
                        {notification.date}
                      </span>
                      <div className="flex gap-2">
                        {!notification.read && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="text-xs text-secondary-500 hover:text-secondary-600 font-medium"
                          >
                            Tandai Dibaca
                          </button>
                        )}
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="text-xs text-red-500 hover:text-red-600 font-medium flex items-center"
                        >
                          <Trash2 className="h-3 w-3 mr-1" />
                          Hapus
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
