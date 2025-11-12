import React, { useState } from 'react';
import { Eye, EyeOff, ArrowLeft, Lock, User } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import toast from 'react-hot-toast';

interface LoginPageProps {
  onBack: () => void;
  onLogin: (username: string) => void;
  onGoToRegister: () => void;
}

export default function LoginPage({ onBack, onLogin, onGoToRegister }: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      toast.error('Username dan password wajib diisi!');
      return;
    }
    
    setIsLoading(true);
    try {
      await login(username, password);
      toast.success('Login berhasil!');
      onLogin(username);
    } catch (error: any) {
      toast.error(error.message || 'Login gagal!');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-100 flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center text-secondary-500 hover:text-secondary-600 mb-8 transition-colors duration-200"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Kembali ke Beranda
        </button>

        {/* Login Card */}
        <div className="bg-white rounded-2xl border border-neutral-200 p-8 shadow-lg">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-900 rounded-full mb-4">
              <Lock className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-3xl font-semibold text-primary-900 mb-2">Masuk Akun</h2>
            <p className="text-neutral-600">Masuk untuk melanjutkan top up game favorit</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username Field */}
            <div>
              <label className="block text-sm font-normal text-neutral-700 mb-2">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 h-5 w-5" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-300 rounded-lg pl-10 pr-4 py-3 text-primary-900 placeholder-neutral-400 focus:ring-2 focus:ring-secondary-500 focus:border-transparent transition-all duration-200"
                  placeholder="Masukkan username"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-normal text-neutral-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 h-5 w-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-300 rounded-lg pl-10 pr-12 py-3 text-primary-900 placeholder-neutral-400 focus:ring-2 focus:ring-secondary-500 focus:border-transparent transition-all duration-200"
                  placeholder="Masukkan password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-500"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-secondary-600 bg-neutral-50 border-neutral-300 rounded focus:ring-secondary-500 focus:ring-offset-white focus:ring-2"
                />
                <span className="ml-2 text-sm text-neutral-700 font-normal">Ingat saya</span>
              </label>
              <button
                type="button"
                className="text-sm text-secondary-500 hover:text-secondary-600 transition-colors duration-200"
              >
                Lupa password?
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading || !username || !password}
              className="w-full bg-secondary-500 text-white py-3 rounded-lg font-medium hover:bg-secondary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Masuk...
                </div>
              ) : (
                'Masuk'
              )}
            </button>
          </form>

          {/* Register Link */}
          <div className="mt-8 text-center">
            <p className="text-neutral-600 text-sm font-normal">
              Jika belum memiliki akun,{' '}
              <button
                onClick={onGoToRegister}
                className="text-secondary-500 hover:text-secondary-600 font-normal transition-colors duration-200"
              >
                silahkan register disini
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}