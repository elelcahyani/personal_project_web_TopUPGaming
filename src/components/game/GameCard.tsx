import React from 'react';
import { motion } from 'framer-motion';
import { Star, TrendingUp, ShoppingCart } from 'lucide-react';
import { Game } from '../../types';
import { formatCurrency, formatNumber } from '../../utils/format';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';

interface GameCardProps {
  game: Game;
  onSelect: (game: Game) => void;
  viewMode?: 'grid' | 'list';
}

export const GameCard: React.FC<GameCardProps> = ({
  game,
  onSelect,
  viewMode = 'grid',
}) => {
  if (viewMode === 'list') {
    return (
      <motion.div
        whileHover={{ x: 4 }}
        className="bg-white rounded-lg shadow-sm border border-neutral-200 overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
        onClick={() => onSelect(game)}
      >
        <div className="flex">
          <div className="relative w-48 h-32 flex-shrink-0">
            <img
              src={game.image}
              alt={game.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            {game.discount && (
              <div className="absolute top-2 left-2">
                <Badge variant="danger" size="sm">
                  -{game.discount}%
                </Badge>
              </div>
            )}
            {game.popular && (
              <div className="absolute top-2 right-2">
                <Badge variant="warning" size="sm">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Popular
                </Badge>
              </div>
            )}
          </div>
          <div className="flex-1 p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-primary-900 text-lg mb-1">
                    {game.name}
                  </h3>
                  <Badge variant="info" size="sm">
                    {game.category}
                  </Badge>
                </div>
              </div>
              <div className="flex items-center text-sm text-neutral-600 mb-2">
                <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-1" />
                <span className="font-medium">{game.rating}</span>
                <span className="mx-2">•</span>
                <span>{formatNumber(game.sold)} terjual</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                {game.discount && game.originalPrice && (
                  <p className="text-sm text-neutral-400 line-through">
                    {game.originalPrice}
                  </p>
                )}
                <p className="text-xl font-bold text-secondary-500">
                  {game.currentPrice}
                </p>
              </div>
              <Button
                size="sm"
                leftIcon={<ShoppingCart className="h-4 w-4" />}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(game);
                }}
              >
                Beli
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -8, boxShadow: '0 10px 30px rgba(0,0,0,0.15)' }}
      className="bg-white rounded-lg shadow-sm border border-neutral-200 overflow-hidden cursor-pointer transition-all"
      onClick={() => onSelect(game)}
    >
      <div className="relative">
        <img
          src={game.image}
          alt={game.name}
          className="w-full h-48 object-cover"
          loading="lazy"
        />
        {game.discount && (
          <div className="absolute top-3 left-3">
            <Badge variant="danger">-{game.discount}%</Badge>
          </div>
        )}
        {game.popular && (
          <div className="absolute top-3 right-3">
            <Badge variant="warning">
              <TrendingUp className="h-3 w-3 mr-1" />
              Popular
            </Badge>
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="mb-2">
          <Badge variant="info" size="sm">
            {game.category}
          </Badge>
        </div>
        <h3 className="font-semibold text-primary-900 mb-2 line-clamp-1">
          {game.name}
        </h3>
        <div className="flex items-center text-sm text-neutral-600 mb-3">
          <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-1" />
          <span className="font-medium">{game.rating}</span>
          <span className="mx-2">•</span>
          <span>{formatNumber(game.sold)} terjual</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            {game.discount && game.originalPrice && (
              <p className="text-xs text-neutral-400 line-through">
                {game.originalPrice}
              </p>
            )}
            <p className="text-lg font-bold text-secondary-500">
              {game.currentPrice}
            </p>
          </div>
          <Button
            size="sm"
            leftIcon={<ShoppingCart className="h-4 w-4" />}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(game);
            }}
          >
            Beli
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
