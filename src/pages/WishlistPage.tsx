import { useNavigate } from 'react-router-dom';
import { Heart, ArrowLeft, Trash2, ShoppingCart } from 'lucide-react';
import { gamesData } from '../data/games';
import { Button } from '../components/common/Button';
import { useWishlistStore } from '../store/useWishlistStore';
import toast from 'react-hot-toast';

export const WishlistPage = () => {
  const navigate = useNavigate();
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlistStore();

  const wishlistGames = gamesData.filter((game) => wishlist.includes(game.id));

  const handleRemove = (gameId: string) => {
    removeFromWishlist(gameId);
    toast.success('Dihapus dari wishlist');
  };

  const handleClear = () => {
    clearWishlist();
    toast.success('Wishlist dikosongkan');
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
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Heart className="h-8 w-8 text-red-500 fill-red-500 mr-3" />
            <div>
              <h1 className="text-2xl font-bold text-primary-900">
                Wishlist Saya
              </h1>
              <p className="text-neutral-600">
                {wishlistGames.length} game favorit
              </p>
            </div>
          </div>
          {wishlistGames.length > 0 && (
            <Button variant="outline" onClick={handleClear}>
              Kosongkan Semua
            </Button>
          )}
        </div>

        {wishlistGames.length === 0 ? (
          <div className="bg-white rounded-lg p-12 text-center border border-neutral-200">
            <Heart className="h-16 w-16 text-neutral-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-neutral-900 mb-2">
              Wishlist Kosong
            </h2>
            <p className="text-neutral-600 mb-6">
              Belum ada game favorit. Mulai tambahkan game yang kamu suka!
            </p>
            <Button onClick={() => navigate('/')}>
              Jelajahi Game
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistGames.map((game) => (
              <div
                key={game.id}
                className="bg-white rounded-lg border border-neutral-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="relative">
                  <img
                    src={game.image}
                    alt={game.name}
                    className="w-full h-48 object-cover"
                  />
                  <button
                    onClick={() => handleRemove(game.id)}
                    className="absolute top-3 right-3 bg-white rounded-full p-2 hover:bg-red-50 transition-colors"
                  >
                    <Heart className="h-5 w-5 text-red-500 fill-red-500" />
                  </button>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-primary-900 mb-2">
                    {game.name}
                  </h3>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-neutral-600">
                      ⭐ {game.rating}
                    </span>
                    <span className="text-secondary-500 font-bold">
                      {game.currentPrice}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleRemove(game.id)}
                      leftIcon={<Trash2 className="h-4 w-4" />}
                      className="flex-1"
                    >
                      Hapus
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => navigate(`/game/${game.id}`)}
                      leftIcon={<ShoppingCart className="h-4 w-4" />}
                      className="flex-1"
                    >
                      Beli
                    </Button>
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
