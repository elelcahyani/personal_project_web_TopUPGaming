import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';
import { Search, User, ShoppingCart, Gamepad2, Bell, Heart, LogOut, HelpCircle as HelpCircleIcon } from 'lucide-react';
import { useAuthStore } from './store/useAuthStore';
import { useCartStore } from './store/useCartStore';
import { useWishlistStore } from './store/useWishlistStore';

// Pages
import { GameDetailPage } from './pages/GameDetailPage';
import { TransactionDetailPage } from './pages/TransactionDetailPage';
import { ProfilePage } from './pages/ProfilePage';
import { WishlistPage } from './pages/WishlistPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { CartPage } from './pages/CartPage';
import { GuidePage } from './pages/GuidePage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import { Footer } from './components/layout/Footer';

// Import game data
import { gamesData } from './data/games';

// Wrapper components for auth pages
function LoginPageWrapper() {
  const navigate = useNavigate();
  return (
    <LoginPage
      onBack={() => navigate('/')}
      onLogin={() => navigate('/')}
      onGoToRegister={() => navigate('/register')}
    />
  );
}

function RegisterPageWrapper() {
  const navigate = useNavigate();
  return (
    <RegisterPage
      onBack={() => navigate('/')}
      onRegister={() => navigate('/')}
      onGoToLogin={() => navigate('/login')}
    />
  );
}

function Header() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuthStore();
  const { getTotalItems } = useCartStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);

  const cartItemsCount = getTotalItems();

  return (
    <header className="bg-white shadow-sm border-b border-neutral-200 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <button
            onClick={() => navigate('/')}
            className="flex items-center space-x-3 flex-shrink-0"
          >
            <div className="bg-primary-900 p-2 rounded-lg">
              <Gamepad2 className="h-6 w-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-semibold text-primary-900">TopUpGaming</h1>
              <p className="text-xs text-neutral-600">Marketplace Gaming Terpercaya</p>
            </div>
          </button>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-4 sm:mx-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Cari game..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-neutral-50 border border-neutral-300 rounded-lg pl-12 pr-4 py-3 text-primary-900 placeholder-neutral-400 focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500 focus:bg-white transition-all duration-200"
              />
            </div>
          </div>

          {/* Panduan Link */}
          <button
            onClick={() => navigate('/guide')}
            className="hidden md:flex items-center text-neutral-600 hover:text-primary-900 transition-colors px-3 py-2 rounded-lg hover:bg-neutral-100"
            title="Panduan"
          >
            <HelpCircleIcon className="h-5 w-5 mr-1" />
            <span className="text-sm font-medium">Panduan</span>
          </button>

          {/* Right Section */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Notifications */}
            {isAuthenticated && (
              <button
                onClick={() => navigate('/notifications')}
                className="relative p-2 text-neutral-600 hover:text-primary-900 transition-colors"
                title="Notifikasi"
              >
                <Bell className="h-6 w-6" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
              </button>
            )}

            {/* Wishlist */}
            {isAuthenticated && (
              <button
                onClick={() => navigate('/wishlist')}
                className="p-2 text-neutral-600 hover:text-primary-900 transition-colors"
                title="Wishlist"
              >
                <Heart className="h-6 w-6" />
              </button>
            )}

            {/* Cart */}
            <button
              onClick={() => navigate('/cart')}
              className="relative p-2 text-neutral-600 hover:text-primary-900 transition-colors"
              title="Keranjang"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* User Menu */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 p-2 rounded-lg hover:bg-neutral-100 transition-colors"
                >
                  <div className="h-8 w-8 bg-secondary-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {user?.username.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden sm:block font-medium text-primary-900">
                    {user?.username}
                  </span>
                </button>

                {showUserMenu && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setShowUserMenu(false)}
                    />
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-neutral-200 py-2 z-20">
                      <button
                        onClick={() => {
                          navigate('/profile');
                          setShowUserMenu(false);
                        }}
                        className="flex items-center w-full px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                      >
                        <User className="h-4 w-4 mr-2" />
                        Profile
                      </button>
                      <button
                        onClick={() => {
                          navigate('/transactions');
                          setShowUserMenu(false);
                        }}
                        className="flex items-center w-full px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Transaksi
                      </button>
                      <hr className="my-2" />
                      <button
                        onClick={() => {
                          logout();
                          setShowUserMenu(false);
                          navigate('/');
                        }}
                        className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-neutral-100"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Keluar
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => navigate('/register')}
                  className="text-primary-900 hover:text-secondary-500 font-medium transition-colors px-3 py-2"
                >
                  Daftar
                </button>
                <button
                  onClick={() => navigate('/login')}
                  className="bg-secondary-500 text-white px-4 py-2 rounded-lg hover:bg-secondary-600 transition-colors font-medium"
                >
                  Masuk
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

function HomePage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlistStore();
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const categories = ['Semua', 'MOBA', 'Battle Royale', 'RPG', 'FPS', 'Strategy', 'Racing'];

  const filteredGames = gamesData.filter(game => {
    const matchesCategory = selectedCategory === 'Semua' || game.category === selectedCategory;
    return matchesCategory;
  });

  const handleToggleWishlist = (e: React.MouseEvent, gameId: string) => {
    e.stopPropagation();
    
    if (!isAuthenticated) {
      toast.error('Silakan login terlebih dahulu!');
      navigate('/login');
      return;
    }

    if (isInWishlist(gameId)) {
      removeFromWishlist(gameId);
      toast.success('Dihapus dari wishlist');
    } else {
      addToWishlist(gameId);
      toast.success('Ditambahkan ke wishlist');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-primary-900 to-primary-700 text-white rounded-2xl p-8 mb-8">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">Top Up Game Favorit Kamu</h1>
            <p className="text-primary-100 mb-4">
              Dapatkan diamond, UC, dan currency game lainnya dengan harga terbaik
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center">
                <span className="mr-2">⚡</span>
                <span>Terpercaya</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2">💰</span>
                <span>Harga Terbaik</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2">🎮</span>
                <span>Proses Cepat</span>
              </div>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="w-24 h-24 bg-primary-800/50 rounded-full flex items-center justify-center">
              <Gamepad2 className="h-12 w-12 text-primary-200" />
            </div>
          </div>
        </div>
      </div>
      
      <div>
        {/* Categories */}
        <div className="mb-6 overflow-x-auto">
        <div className="flex space-x-2 pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-secondary-500 text-white'
                  : 'bg-white text-neutral-700 hover:bg-neutral-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Games Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredGames.map((game) => (
          <div
            key={game.id}
            onClick={() => navigate(`/game/${game.id}`)}
            className="bg-white rounded-lg shadow-sm border border-neutral-200 overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
          >
            <div className="relative">
              <img
                src={game.image}
                alt={game.name}
                className="w-full h-48 object-cover"
              />
              <button
                onClick={(e) => handleToggleWishlist(e, game.id)}
                className={`absolute top-3 right-3 p-2 rounded-full transition-all ${
                  isInWishlist(game.id)
                    ? 'bg-white text-red-500 hover:bg-red-50'
                    : 'bg-white/80 text-neutral-600 hover:bg-white'
                }`}
                title={isInWishlist(game.id) ? 'Hapus dari wishlist' : 'Tambah ke wishlist'}
              >
                <Heart
                  className={`h-5 w-5 ${isInWishlist(game.id) ? 'fill-red-500' : ''}`}
                />
              </button>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-primary-900 mb-2 line-clamp-1">
                {game.name}
              </h3>
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-600">
                  ⭐ {game.rating}
                </span>
                <span className="text-secondary-500 font-bold">
                  {game.currentPrice}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}

function AppContent() {
  const location = useLocation();
  const { loadUser } = useAuthStore();

  useEffect(() => {
    loadUser();
  }, []);

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div className="min-h-screen bg-neutral-50">
      <Toaster position="top-right" />

      {/* Header - Hide on auth pages */}
      {!isAuthPage && <Header />}

      {/* Routes */}
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<LoginPageWrapper />} />
        <Route path="/register" element={<RegisterPageWrapper />} />

        {/* Main Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/game/:id" element={<GameDetailPage />} />
        <Route path="/transaction/:id" element={<TransactionDetailPage />} />

        {/* Feature Pages */}
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/guide" element={<GuidePage />} />
        <Route path="/transactions" element={<div className="max-w-4xl mx-auto px-6 py-8"><div className="bg-white rounded-lg p-8 text-center"><h1 className="text-2xl font-bold mb-4">Transaction History</h1><p className="text-neutral-600">Coming Soon...</p></div></div>} />
      </Routes>

      {/* Footer - Hide on auth pages */}
      {!isAuthPage && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
