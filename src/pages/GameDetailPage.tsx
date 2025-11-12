import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, ShoppingCart, TrendingUp, Check, MessageCircle, ThumbsUp, Heart } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useWishlistStore } from '../store/useWishlistStore';
import { reviewAPI, transactionAPI, paymentAPI } from '../services/api';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { gamesData } from '../data/games';
import toast from 'react-hot-toast';

interface TopUpOption {
  id: string;
  amount: string;
  price: string;
  priceNumber: number;
  bonus?: string;
  popular?: boolean;
}

const topUpOptions: TopUpOption[] = [
  { id: '1', amount: '50 Diamonds', price: 'Rp 15.000', priceNumber: 15000 },
  { id: '2', amount: '100 Diamonds', price: 'Rp 25.000', priceNumber: 25000, bonus: '+5 Bonus' },
  { id: '3', amount: '250 Diamonds', price: 'Rp 60.000', priceNumber: 60000, bonus: '+15 Bonus', popular: true },
  { id: '4', amount: '500 Diamonds', price: 'Rp 120.000', priceNumber: 120000, bonus: '+50 Bonus' },
  { id: '5', amount: '1000 Diamonds', price: 'Rp 220.000', priceNumber: 220000, bonus: '+100 Bonus' },
];

const paymentMethods = [
  { id: 'gopay', name: 'GoPay', icon: '💳' },
  { id: 'ovo', name: 'OVO', icon: '💳' },
  { id: 'dana', name: 'DANA', icon: '💳' },
  { id: 'qris', name: 'QRIS', icon: '📱' },
  { id: 'bca', name: 'BCA Virtual Account', icon: '🏦' },
];

export const GameDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlistStore();
  
  const [selectedTopUp, setSelectedTopUp] = useState<TopUpOption | null>(null);
  const [userGameId, setUserGameId] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('');
  const [reviews, setReviews] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const inWishlist = isInWishlist(id || '1');

  // Get game data from gamesData
  const game = gamesData.find(g => g.id === id) || gamesData[0];

  useEffect(() => {
    loadReviews();
  }, [id]);

  const loadReviews = async () => {
    try {
      const response = await reviewAPI.getByGame(parseInt(id || '1'), { limit: 5 });
      setReviews(response.data.data.reviews);
    } catch (error) {
      console.error('Failed to load reviews:', error);
    }
  };

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      toast.error('Silakan login terlebih dahulu!');
      navigate('/login');
      return;
    }

    if (!selectedTopUp) {
      toast.error('Pilih nominal top-up terlebih dahulu!');
      return;
    }

    if (!userGameId.trim()) {
      toast.error('Masukkan User ID game Anda!');
      return;
    }

    setIsLoading(true);
    try {
      // Create transaction
      const transactionResponse = await transactionAPI.create({
        gameId: parseInt(game.id),
        gameName: game.name,
        amount: selectedTopUp.amount,
        price: selectedTopUp.priceNumber,
        userGameId: userGameId,
        paymentMethod: 'midtrans',
      });

      const transactionId = transactionResponse.data.data.transactionId;

      // Get Midtrans payment token
      const paymentResponse = await paymentAPI.createToken(transactionId);
      const snapToken = paymentResponse.data.data.token;

      // Open Midtrans Snap
      // @ts-ignore
      window.snap.pay(snapToken, {
        onSuccess: function() {
          toast.success('Pembayaran berhasil!');
          navigate(`/transaction/${transactionId}`);
        },
        onPending: function() {
          toast.success('Menunggu pembayaran...');
          navigate(`/transaction/${transactionId}`);
        },
        onError: function() {
          toast.error('Pembayaran gagal!');
          navigate(`/transaction/${transactionId}`);
        },
        onClose: function() {
          navigate(`/transaction/${transactionId}`);
        }
      });
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Checkout gagal!');
    } finally {
      setIsLoading(false);
    }
  };

  const handleMarkHelpful = async (reviewId: number) => {
    if (!isAuthenticated) {
      toast.error('Login untuk menandai review membantu');
      return;
    }

    try {
      await reviewAPI.markHelpful(reviewId);
      loadReviews();
      toast.success('Terima kasih atas feedback Anda!');
    } catch (error) {
      toast.error('Gagal menandai review');
    }
  };

  const handleToggleWishlist = () => {
    if (!isAuthenticated) {
      toast.error('Silakan login terlebih dahulu!');
      navigate('/login');
      return;
    }

    if (inWishlist) {
      removeFromWishlist(game.id);
      toast.success('Dihapus dari wishlist');
    } else {
      addToWishlist(game.id);
      toast.success('Ditambahkan ke wishlist');
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-neutral-600 hover:text-primary-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Kembali
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Game Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Game Header */}
            <div className="bg-white rounded-lg p-6 border border-neutral-200">
              <div className="flex gap-6">
                <img
                  src={game.image}
                  alt={game.name}
                  className="w-32 h-32 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h1 className="text-3xl font-bold text-primary-900 mb-2">
                        {game.name}
                      </h1>
                      <Badge variant="info">{game.category}</Badge>
                    </div>
                    <button
                      onClick={handleToggleWishlist}
                      className={`p-3 rounded-full transition-all ${
                        inWishlist
                          ? 'bg-red-50 text-red-500 hover:bg-red-100'
                          : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                      }`}
                      title={inWishlist ? 'Hapus dari wishlist' : 'Tambah ke wishlist'}
                    >
                      <Heart
                        className={`h-6 w-6 ${inWishlist ? 'fill-red-500' : ''}`}
                      />
                    </button>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-neutral-600 mt-4">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-1" />
                      <span className="font-medium">{game.rating}</span>
                    </div>
                    <div className="flex items-center">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      <span>{game.sold.toLocaleString()} terjual</span>
                    </div>
                  </div>
                  <p className="text-neutral-600 mt-4">{game.description}</p>
                </div>
              </div>
            </div>

            {/* Top-Up Options */}
            <div className="bg-white rounded-lg p-6 border border-neutral-200">
              <h2 className="text-xl font-semibold text-primary-900 mb-4">
                Pilih Nominal Top-Up
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {topUpOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setSelectedTopUp(option)}
                    className={`relative p-4 rounded-lg border-2 transition-all text-left ${
                      selectedTopUp?.id === option.id
                        ? 'border-secondary-500 bg-secondary-50'
                        : 'border-neutral-200 hover:border-secondary-300'
                    }`}
                  >
                    {option.popular && (
                      <Badge
                        variant="warning"
                        size="sm"
                        className="absolute top-2 right-2"
                      >
                        Popular
                      </Badge>
                    )}
                    <div className="font-semibold text-primary-900">
                      {option.amount}
                    </div>
                    <div className="text-secondary-500 font-bold mt-1">
                      {option.price}
                    </div>
                    {option.bonus && (
                      <div className="text-xs text-green-600 mt-1">
                        {option.bonus}
                      </div>
                    )}
                    {selectedTopUp?.id === option.id && (
                      <Check className="absolute top-4 right-4 h-5 w-5 text-secondary-500" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-lg p-6 border border-neutral-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-primary-900">
                  Review Pengguna
                </h2>
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-400 fill-yellow-400 mr-1" />
                  <span className="font-semibold">{game.rating}</span>
                  <span className="text-neutral-600 ml-1">
                    ({reviews.length} review)
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {reviews.map((review) => (
                  <div
                    key={review.id}
                    className="border-b border-neutral-200 pb-4 last:border-0"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-secondary-500 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                          {review.username.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-semibold text-primary-900">
                            {review.username}
                          </div>
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3 w-3 ${
                                  i < review.rating
                                    ? 'text-yellow-400 fill-yellow-400'
                                    : 'text-neutral-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs text-neutral-500">
                        {new Date(review.created_at).toLocaleDateString('id-ID')}
                      </span>
                    </div>
                    <p className="text-neutral-700 mb-2">{review.comment}</p>
                    <button
                      onClick={() => handleMarkHelpful(review.id)}
                      className="flex items-center text-sm text-neutral-600 hover:text-secondary-500 transition-colors"
                    >
                      <ThumbsUp className="h-4 w-4 mr-1" />
                      Membantu ({review.helpful_count})
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Checkout Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 border border-neutral-200 sticky top-4">
              <h2 className="text-xl font-semibold text-primary-900 mb-4">
                Detail Pembelian
              </h2>

              {/* User ID Input */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  User ID / Zone ID
                </label>
                <input
                  type="text"
                  value={userGameId}
                  onChange={(e) => setUserGameId(e.target.value)}
                  placeholder="Masukkan User ID Anda"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500"
                />
                <p className="text-xs text-neutral-500 mt-1">
                  Pastikan User ID Anda benar
                </p>
              </div>

              {/* Payment Info */}
              <div className="mb-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <span className="text-2xl">💳</span>
                    </div>
                    <div className="ml-3">
                      <h4 className="text-sm font-semibold text-blue-900 mb-1">
                        Pembayaran via Midtrans
                      </h4>
                      <p className="text-xs text-blue-700">
                        Anda akan diarahkan ke halaman pembayaran Midtrans yang aman. 
                        Tersedia berbagai metode: GoPay, OVO, DANA, QRIS, Transfer Bank, dan Kartu Kredit.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Summary */}
              {selectedTopUp && (
                <div className="bg-neutral-50 rounded-lg p-4 mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-neutral-600">Item:</span>
                    <span className="font-medium">{selectedTopUp.amount}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-neutral-600">Harga:</span>
                    <span className="font-medium">{selectedTopUp.price}</span>
                  </div>
                  <div className="border-t border-neutral-200 pt-2 mt-2">
                    <div className="flex justify-between">
                      <span className="font-semibold">Total:</span>
                      <span className="font-bold text-secondary-500 text-lg">
                        {selectedTopUp.price}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Checkout Button */}
              <Button
                onClick={handleCheckout}
                isLoading={isLoading}
                disabled={!selectedTopUp || !userGameId}
                className="w-full"
                leftIcon={<ShoppingCart className="h-5 w-5" />}
              >
                Bayar Sekarang
              </Button>

              <p className="text-xs text-neutral-500 text-center mt-4">
                Dengan melakukan pembelian, Anda menyetujui syarat dan ketentuan
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
