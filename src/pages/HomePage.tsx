import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Filter, Grid3X3, List, TrendingUp, Star, Award } from 'lucide-react';
import { gamesData } from '../data/games';
import { GameCard } from '../components/game/GameCard';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { useUIStore } from '../store/useUIStore';
import { useDebounce } from '../hooks/useDebounce';
import { CATEGORIES, SORT_OPTIONS } from '../utils/constants';
import { Game, SortOption } from '../types';

interface HomePageProps {
  searchTerm: string;
}

export const HomePage: React.FC<HomePageProps> = ({ searchTerm }) => {
  const navigate = useNavigate();
  const { viewMode, setViewMode } = useUIStore();
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  
  const debouncedSearch = useDebounce(searchTerm, 300);

  const filteredAndSortedGames = useMemo(() => {
    let filtered = gamesData.filter((game) => {
      const matchesSearch = game.name
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase());
      const matchesCategory =
        selectedCategory === 'Semua' || game.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    // Sort games
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'popular':
          return b.sold - a.sold;
        case 'price-low':
          return (
            parseFloat(a.currentPrice.replace(/[^0-9]/g, '')) -
            parseFloat(b.currentPrice.replace(/[^0-9]/g, ''))
          );
        case 'price-high':
          return (
            parseFloat(b.currentPrice.replace(/[^0-9]/g, '')) -
            parseFloat(a.currentPrice.replace(/[^0-9]/g, ''))
          );
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return 0; // Would need createdAt field
        default:
          return 0;
      }
    });

    return filtered;
  }, [debouncedSearch, selectedCategory, sortBy]);

  const popularGames = useMemo(
    () => gamesData.filter((game) => game.popular).slice(0, 4),
    []
  );

  const handleGameSelect = (game: Game) => {
    navigate(`/game/${game.id}`);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-900 to-secondary-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">
              Top Up Game Favorit Kamu
            </h1>
            <p className="text-xl text-neutral-100 mb-8">
              Proses cepat, harga terjangkau, dan terpercaya
            </p>
            <div className="flex justify-center space-x-8">
              <div className="text-center">
                <div className="text-3xl font-bold">15K+</div>
                <div className="text-neutral-200">Transaksi</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">4.8</div>
                <div className="text-neutral-200">Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">24/7</div>
                <div className="text-neutral-200">Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Games Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <TrendingUp className="h-6 w-6 text-secondary-500 mr-2" />
            <h2 className="text-2xl font-bold text-primary-900">
              Game Populer
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularGames.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                onSelect={handleGameSelect}
                viewMode="grid"
              />
            ))}
          </div>
        </div>
      </section>

      {/* All Games Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Categories */}
          <div className="mb-6 overflow-x-auto">
            <div className="flex space-x-2 pb-2">
              {CATEGORIES.map((category) => (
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

          {/* Filters and View Mode */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <Badge variant="info">
                {filteredAndSortedGames.length} game ditemukan
              </Badge>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-secondary-500 text-white'
                    : 'bg-white text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                <Grid3X3 className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list'
                    ? 'bg-secondary-500 text-white'
                    : 'bg-white text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Games Grid/List */}
          {filteredAndSortedGames.length > 0 ? (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                  : 'space-y-4'
              }
            >
              {filteredAndSortedGames.map((game) => (
                <GameCard
                  key={game.id}
                  game={game}
                  onSelect={handleGameSelect}
                  viewMode={viewMode}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-neutral-600 text-lg">
                Tidak ada game yang ditemukan
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary-900 text-center mb-8">
            Kenapa Pilih Kami?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-secondary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-secondary-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Proses Cepat</h3>
              <p className="text-neutral-600">
                Transaksi otomatis dalam hitungan detik
              </p>
            </div>
            <div className="text-center">
              <div className="bg-secondary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-secondary-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Harga Terbaik</h3>
              <p className="text-neutral-600">
                Harga kompetitif dengan promo menarik
              </p>
            </div>
            <div className="text-center">
              <div className="bg-secondary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-secondary-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Terpercaya</h3>
              <p className="text-neutral-600">
                Ribuan transaksi sukses setiap hari
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
