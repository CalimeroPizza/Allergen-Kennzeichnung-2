import React from 'react';
import { X, AlertTriangle, CheckCircle, Wheat, Milk, Egg, Fish, Shell, Nut, Apple, Droplets, Leaf, Zap, Circle } from 'lucide-react';
import ShimmerLoader from './ShimmerLoader';

interface Product {
  id: string;
  name: string;
  allergens: string[];
  additives: string[];
  isVegetarian: boolean;
  isVegan: boolean;
  isGlutenFree: boolean;
}

interface AllergenTooltipProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  isLoading: boolean;
}

const AllergenTooltip: React.FC<AllergenTooltipProps> = ({ product, isOpen, onClose, isLoading }) => {
  const allergenIcons: { [key: string]: React.ReactNode } = {
    'Gluten': <Wheat className="w-6 h-6" />,
    'Milch': <Milk className="w-6 h-6" />,
    'Eier': <Egg className="w-6 h-6" />,
    'Fisch': <Fish className="w-6 h-6" />,
    'Krebstiere': <Shell className="w-6 h-6" />,
    'Schalenfrüchte': <Nut className="w-6 h-6" />,
    'Erdnüsse': <Circle className="w-6 h-6" />,
    'Soja': <Leaf className="w-6 h-6" />,
    'Sellerie': <Apple className="w-6 h-6" />,
    'Senf': <Zap className="w-6 h-6" />,
    'Sesam': <Circle className="w-6 h-6" />,
    'Schwefeldioxid': <Droplets className="w-6 h-6" />,
    'Lupine': <Leaf className="w-6 h-6" />,
    'Weichtiere': <Shell className="w-6 h-6" />
  };

  const allergenColors: { [key: string]: string } = {
    'Gluten': 'text-amber-600 bg-amber-50 border-amber-200',
    'Milch': 'text-indigo-600 bg-indigo-50 border-indigo-200',
    'Eier': 'text-yellow-600 bg-yellow-50 border-yellow-200',
    'Fisch': 'text-blue-600 bg-blue-50 border-blue-200',
    'Krebstiere': 'text-orange-600 bg-orange-50 border-orange-200',
    'Schalenfrüchte': 'text-purple-600 bg-purple-50 border-purple-200',
    'Erdnüsse': 'text-red-600 bg-red-50 border-red-200',
    'Soja': 'text-green-600 bg-green-50 border-green-200',
    'Sellerie': 'text-teal-600 bg-teal-50 border-teal-200',
    'Senf': 'text-lime-600 bg-lime-50 border-lime-200',
    'Sesam': 'text-rose-600 bg-rose-50 border-rose-200',
    'Schwefeldioxid': 'text-gray-600 bg-gray-50 border-gray-200',
    'Lupine': 'text-emerald-600 bg-emerald-50 border-emerald-200',
    'Weichtiere': 'text-cyan-600 bg-cyan-50 border-cyan-200'
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 z-[60] animate-in fade-in duration-300">
      <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl max-w-2xl w-full max-h-[90vh] sm:max-h-[80vh] overflow-hidden shadow-2xl animate-in slide-in-from-bottom-4 duration-500 mx-2 sm:mx-0">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-1">Allergen-Informationen</h3>
              <p className="text-orange-100 text-sm sm:text-base line-clamp-1">{product.name}</p>
            </div>
            <button
              onClick={onClose}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm p-2 rounded-xl transition-all duration-200 hover:scale-110 flex-shrink-0"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-120px)] sm:max-h-[calc(80vh-120px)]">
          {isLoading ? (
            <div className="p-4 sm:p-6">
              <ShimmerLoader />
            </div>
          ) : (
            <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
              {/* Allergens Section */}
              <div>
                <h4 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-3 sm:mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                  Enthaltene Allergene
                </h4>
                
                {product.allergens.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {product.allergens.map((allergen, index) => (
                      <div
                        key={index}
                        className={`border-2 rounded-xl p-3 sm:p-4 ${allergenColors[allergen] || 'text-gray-600 dark:text-gray-200 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-600'}`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex-shrink-0">
                            {allergenIcons[allergen] || <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-orange-500 dark:text-orange-400" />}
                          </div>
                          <div>
                            <h5 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white">{allergen}</h5>
                            <p className="text-xs sm:text-sm opacity-80 text-gray-700 dark:text-gray-300">Kann Spuren enthalten</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800 rounded-xl p-3 sm:p-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 dark:text-green-400 flex-shrink-0" />
                      <div>
                        <h5 className="font-semibold text-green-800 dark:text-green-300 text-sm sm:text-base">Keine bekannten Allergene</h5>
                        <p className="text-xs sm:text-sm text-green-700 dark:text-green-400">Dieses Produkt enthält keine der 14 Hauptallergene</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Additives Section */}
              {product.additives.length > 0 && (
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">Zusatzstoffe</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.additives.map((additive, index) => (
                      <span
                        key={index}
                        className="bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 px-2 sm:px-3 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-medium border border-amber-200 dark:border-amber-700"
                      >
                        {additive}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Properties Section */}
              <div>
                <h4 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">Eigenschaften</h4>
                <div className="flex flex-wrap gap-3">
                  {product.isVegan && (
                    <div className="bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-200 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium border border-green-200 dark:border-green-700 flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                      Vegan
                    </div>
                  )}
                  {product.isVegetarian && !product.isVegan && (
                    <div className="bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-200 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium border border-blue-200 dark:border-blue-700 flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                      Vegetarisch
                    </div>
                  )}
                  {product.isGlutenFree && (
                    <div className="bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-200 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium border border-purple-200 dark:border-purple-700 flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                      Glutenfrei
                    </div>
                  )}
                </div>
              </div>

              {/* Warning */}
              <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-400 dark:border-amber-600 p-3 sm:p-4 rounded-r-xl">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-amber-800 dark:text-amber-300 font-medium mb-1 text-sm sm:text-base">Wichtiger Hinweis:</p>
                    <p className="text-amber-700 dark:text-amber-400 text-xs sm:text-sm leading-relaxed">
                      Trotz sorgfältiger Zubereitung können Spuren von Allergenen durch Kreuzkontamination auftreten. 
                      Bei schweren Allergien kontaktieren Sie uns bitte vor der Bestellung.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllergenTooltip;