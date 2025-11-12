import { useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Trash2, Plus, Minus } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { Button } from '../components/common/Button';
import toast from 'react-hot-toast';

export const CartPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const { items, removeItem, updateQuantity, clearCart, getTotalPrice } =
    useCartStore();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      toast.error('Silakan login terlebih dahulu!');
      navigate('/login');
      return;
    }

    if (items.length === 0) {
      toast.error('Keranjang masih kosong!');
      return;
    }

    toast.success('Checkout berhasil! (Demo)');
    clearCart();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <ShoppingCart className="h-8 w-8 text-secondary-500 mr-3" />
                <div>
                  <h1 className="text-2xl font-bold text-primary-900">
                    Keranjang Belanja
                  </h1>
                  <p className="text-neutral-600">{items.length} item</p>
                </div>
              </div>
              {items.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    clearCart();
                    toast.success('Keranjang dikosongkan');
                  }}
                >
                  Kosongkan
                </Button>
              )}
            </div>

            {items.length === 0 ? (
              <div className="bg-white rounded-lg p-12 text-center border border-neutral-200">
                <ShoppingCart className="h-16 w-16 text-neutral-300 mx-auto mb-4" />
                <h2 className="text-xl font-semibold text-neutral-900 mb-2">
                  Keranjang Kosong
                </h2>
                <p className="text-neutral-600 mb-6">
                  Belum ada item di keranjang. Yuk mulai belanja!
                </p>
                <Button onClick={() => navigate('/')}>
                  Mulai Belanja
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.game.id}
                    className="bg-white rounded-lg p-4 border border-neutral-200"
                  >
                    <div className="flex gap-4">
                      <img
                        src={item.game.image}
                        alt={item.game.name}
                        className="w-24 h-24 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-primary-900 mb-1">
                          {item.game.name}
                        </h3>
                        <p className="text-sm text-neutral-600 mb-2">
                          {item.topUpOption.amount}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.game.id,
                                  Math.max(1, item.quantity - 1)
                                )
                              }
                              className="p-1 rounded hover:bg-neutral-100"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="w-8 text-center font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.game.id, item.quantity + 1)
                              }
                              className="p-1 rounded hover:bg-neutral-100"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-secondary-500">
                              {formatCurrency(
                                item.topUpOption.priceNumber * item.quantity
                              )}
                            </div>
                            <button
                              onClick={() => {
                                removeItem(item.game.id);
                                toast.success('Item dihapus dari keranjang');
                              }}
                              className="text-sm text-red-500 hover:text-red-600 flex items-center mt-1"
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

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 border border-neutral-200 sticky top-4">
              <h2 className="text-lg font-semibold text-primary-900 mb-4">
                Ringkasan Belanja
              </h2>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-neutral-700">
                  <span>Subtotal ({items.length} item)</span>
                  <span>{formatCurrency(getTotalPrice())}</span>
                </div>
                <div className="flex justify-between text-neutral-700">
                  <span>Biaya Admin</span>
                  <span className="text-green-600">Gratis</span>
                </div>
                <div className="border-t border-neutral-200 pt-3">
                  <div className="flex justify-between">
                    <span className="font-semibold text-lg">Total</span>
                    <span className="font-bold text-xl text-secondary-500">
                      {formatCurrency(getTotalPrice())}
                    </span>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleCheckout}
                disabled={items.length === 0}
                className="w-full"
              >
                Checkout ({items.length})
              </Button>

              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-xs text-blue-800">
                  💡 Proses otomatis 24/7. Diamond langsung masuk ke akun Anda!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
