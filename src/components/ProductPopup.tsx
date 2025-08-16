import React, { useState, useEffect } from 'react';
import { X, Info, Share2, ShoppingCart, Plus, Minus } from 'lucide-react';
import AllergenTooltip from './AllergenTooltip';
import ShimmerLoader from './ShimmerLoader';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  ingredients: string[];
  allergens: string[];
  additives: string[];
  isVegetarian: boolean;
  isVegan: boolean;
  isGlutenFree: boolean;
  category: string;
}

interface ProductPopupProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

const ProductPopup: React.FC<ProductPopupProps> = ({ product, isOpen, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('Classic');
  const [selectedStyle, setSelectedStyle] = useState('Canotto Style');
  const [showAllergenInfo, setShowAllergenInfo] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  const handleAllergenClick = () => {
    setIsLoading(true);
    setShowAllergenInfo(true);
    
    // Simulate loading time
    setTimeout(() => {
      setIsLoading(false);
    }, 800);
  };

  const handleShare = async (platform: string) => {
    const productUrl = `https://calimeroshop.de/produkt/${product.id}`;
    const shareText = `${product.name} - ${product.description}. Jetzt bei CalimeroShop bestellen!`;
    
    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(productUrl)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + productUrl)}`,
      telegram: `https://t.me/share/url?url=${encodeURIComponent(productUrl)}&text=${encodeURIComponent(shareText)}`,
      copy: productUrl
    };

    if (platform === 'copy') {
      try {
        await navigator.clipboard.writeText(productUrl);
        alert('Link wurde in die Zwischenablage kopiert!');
      } catch (err) {
        console.error('Fehler beim Kopieren:', err);
      }
    } else {
      window.open(shareUrls[platform as keyof typeof shareUrls], '_blank');
    }
    
    setShowShareMenu(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 z-50 animate-in fade-in duration-300">
      <div className="bg-white dark:bg-gray-800 rounded-2xl sm:rounded-3xl max-w-4xl w-full max-h-[98vh] sm:max-h-[95vh] overflow-hidden shadow-2xl animate-in slide-in-from-bottom-4 duration-500 mx-2 sm:mx-0">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-4">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white line-clamp-1">{product.name}</h2>
            <div className="flex items-center gap-2">
              <button
                onClick={handleAllergenClick}
                className="bg-orange-100 dark:bg-orange-900/30 hover:bg-orange-200 dark:hover:bg-orange-900/50 p-2 rounded-full transition-all duration-200 hover:scale-110 group flex-shrink-0"
                title="Allergen-Informationen anzeigen"
              >
                <Info className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600 dark:text-orange-400 group-hover:text-orange-700 dark:group-hover:text-orange-300" />
              </button>
              <div className="relative">
                <button
                  onClick={() => setShowShareMenu(!showShareMenu)}
                  className="bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-900/50 p-2 rounded-full transition-all duration-200 hover:scale-110 group flex-shrink-0"
                  title="Produkt teilen"
                >
                  <Share2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300" />
                </button>
                
                {showShareMenu && (
                  <div className="absolute top-12 right-0 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-4 min-w-48 z-10">
                    <div className="space-y-2">
                      <button
                        onClick={() => handleShare('whatsapp')}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors"
                      >
                        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-bold">W</span>
                        </div>
                        <span className="text-gray-700 dark:text-gray-300">WhatsApp</span>
                      </button>
                      <button
                        onClick={() => handleShare('facebook')}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                      >
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-bold">f</span>
                        </div>
                        <span className="text-gray-700 dark:text-gray-300">Facebook</span>
                      </button>
                      <button
                        onClick={() => handleShare('telegram')}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                      >
                        <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-bold">T</span>
                        </div>
                        <span className="text-gray-700 dark:text-gray-300">Telegram</span>
                      </button>
                      <button
                        onClick={() => handleShare('copy')}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-bold">📋</span>
                        </div>
                        <span className="text-gray-700 dark:text-gray-300">Link kopieren</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 p-2 sm:p-3 rounded-xl sm:rounded-2xl transition-all duration-200 hover:scale-110 flex-shrink-0"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        <div className="overflow-y-auto max-h-[calc(98vh-140px)] sm:max-h-[calc(95vh-140px)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 p-4 sm:p-6">
            {/* Product Image */}
            <div className="flex items-center justify-center order-1 lg:order-1">
              <div className="relative">
                <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full border-4 border-dashed border-gray-200 dark:border-gray-700 flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-48 h-48 sm:w-64 sm:h-64 rounded-full object-cover shadow-lg"
                  />
                </div>
                <div className="absolute bottom-2 sm:bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-3 sm:gap-4 bg-white dark:bg-gray-800 rounded-full px-4 sm:px-6 py-2 sm:py-3 shadow-lg border border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <Minus className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600 dark:text-gray-400" />
                  </button>
                  <span className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white min-w-6 sm:min-w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-orange-500 text-white flex items-center justify-center hover:bg-orange-600 transition-colors"
                  >
                    <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-4 sm:space-y-6 order-2 lg:order-2">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 px-3 py-1 rounded-full text-sm font-medium">26cm</span>
                  <span className="text-gray-600 dark:text-gray-400 text-sm">Canotto Style</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4 text-sm sm:text-base leading-relaxed">{product.description}</p>
                
                {/* Ingredients */}
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm sm:text-base">Zutaten:</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.ingredients.map((ingredient, index) => (
                      <span key={index} className="bg-gray-100 dark:bg-gray-700 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                        {ingredient}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-sm sm:text-base">Größe wählen:</h4>
                <div className="flex gap-2">
                  {['Classic', 'Large', 'Jumbo'].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl font-medium transition-all duration-200 text-sm sm:text-base ${
                        selectedSize === size
                          ? 'bg-orange-500 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Style Selection */}
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-sm sm:text-base">Stil wählen:</h4>
                <div className="flex gap-2">
                  {['Canotto Style', 'Romana Style'].map((style) => (
                    <button
                      key={style}
                      onClick={() => setSelectedStyle(style)}
                      className={`px-3 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl font-medium transition-all duration-200 text-sm sm:text-base ${
                        selectedStyle === style
                          ? 'bg-orange-500 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Cart */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 sm:pt-6 border-t border-gray-100 dark:border-gray-700">
                <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white text-center sm:text-left">
                  {(product.price * quantity).toFixed(2)} €
                </div>
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-semibold transition-all duration-200 hover:scale-105 flex items-center justify-center gap-2 text-sm sm:text-base">
                  <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
                  Hinzufügen
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Allergen Info Overlay */}
      {showAllergenInfo && (
        <AllergenTooltip
          product={product}
          isOpen={showAllergenInfo}
          onClose={() => setShowAllergenInfo(false)}
          isLoading={isLoading}
        />
      )}
    </div>
  );
};

export default ProductPopup;