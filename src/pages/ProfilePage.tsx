import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Camera, Save, ArrowLeft } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { profileAPI } from '../services/api';
import { Button } from '../components/common/Button';
import toast from 'react-hot-toast';

export const ProfilePage = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: user?.username || '',
    email: user?.email || '',
    phone: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await profileAPI.update(formData);
      updateUser(response.data.data);
      toast.success('Profile berhasil diupdate!');
      setIsEditing(false);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Gagal update profile');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error('Ukuran file maksimal 2MB');
      return;
    }

    try {
      const response = await profileAPI.uploadAvatar(file);
      updateUser({ avatar: response.data.data.avatar });
      toast.success('Avatar berhasil diupload!');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Gagal upload avatar');
    }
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
        <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-primary-900 to-secondary-600 p-8 text-white">
            <div className="flex items-center space-x-6">
              <div className="relative">
                <div className="h-24 w-24 bg-white rounded-full flex items-center justify-center text-primary-900 text-3xl font-bold">
                  {user?.username.charAt(0).toUpperCase()}
                </div>
                <label className="absolute bottom-0 right-0 bg-secondary-500 rounded-full p-2 cursor-pointer hover:bg-secondary-600 transition-colors">
                  <Camera className="h-4 w-4 text-white" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                </label>
              </div>
              <div>
                <h1 className="text-2xl font-bold">{user?.username}</h1>
                <p className="text-neutral-200">{user?.email}</p>
              </div>
            </div>
          </div>

          {/* Profile Form */}
          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-primary-900">
                Informasi Profile
              </h2>
              {!isEditing && (
                <Button
                  variant="outline"
                  onClick={() => setIsEditing(true)}
                >
                  Edit Profile
                </Button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Username (Read-only) */}
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Username
                </label>
                <div className="flex items-center px-4 py-3 bg-neutral-100 border border-neutral-300 rounded-lg">
                  <User className="h-5 w-5 text-neutral-400 mr-3" />
                  <input
                    type="text"
                    value={user?.username}
                    disabled
                    className="flex-1 bg-transparent text-neutral-500"
                  />
                </div>
                <p className="text-xs text-neutral-500 mt-1">
                  Username tidak dapat diubah
                </p>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Nama Lengkap
                </label>
                <div className="flex items-center px-4 py-3 bg-white border border-neutral-300 rounded-lg focus-within:ring-2 focus-within:ring-secondary-500">
                  <User className="h-5 w-5 text-neutral-400 mr-3" />
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    disabled={!isEditing}
                    className="flex-1 outline-none"
                    placeholder="Masukkan nama lengkap"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Email
                </label>
                <div className="flex items-center px-4 py-3 bg-white border border-neutral-300 rounded-lg focus-within:ring-2 focus-within:ring-secondary-500">
                  <Mail className="h-5 w-5 text-neutral-400 mr-3" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    disabled={!isEditing}
                    className="flex-1 outline-none"
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Nomor HP
                </label>
                <div className="flex items-center px-4 py-3 bg-white border border-neutral-300 rounded-lg focus-within:ring-2 focus-within:ring-secondary-500">
                  <Phone className="h-5 w-5 text-neutral-400 mr-3" />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    disabled={!isEditing}
                    className="flex-1 outline-none"
                    placeholder="081234567890"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              {isEditing && (
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsEditing(false)}
                    className="flex-1"
                  >
                    Batal
                  </Button>
                  <Button
                    type="submit"
                    isLoading={isLoading}
                    leftIcon={<Save className="h-5 w-5" />}
                    className="flex-1"
                  >
                    Simpan
                  </Button>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-white rounded-lg p-6 border border-neutral-200 text-center">
            <div className="text-3xl font-bold text-secondary-500">
              {user?.balance || 0}
            </div>
            <div className="text-sm text-neutral-600 mt-1">Saldo</div>
          </div>
          <div className="bg-white rounded-lg p-6 border border-neutral-200 text-center">
            <div className="text-3xl font-bold text-secondary-500">
              {user?.loyaltyPoints || 0}
            </div>
            <div className="text-sm text-neutral-600 mt-1">Poin</div>
          </div>
          <div className="bg-white rounded-lg p-6 border border-neutral-200 text-center">
            <div className="text-3xl font-bold text-secondary-500">0</div>
            <div className="text-sm text-neutral-600 mt-1">Transaksi</div>
          </div>
        </div>
      </div>
    </div>
  );
};
