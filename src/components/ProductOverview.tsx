import React, { useState, useMemo } from 'react';
import { Search, Filter, Pizza, Leaf, Shield, Heart, Star, Clock, ChefHat } from 'lucide-react';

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
  rating?: number;
  preparationTime?: number;
  isPopular?: boolean;
}

interface ProductOverviewProps {
  onProductClick: (product: Product) => void;
}

const ProductOverview: React.FC<ProductOverviewProps> = ({ onProductClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Alle');
  const [selectedFilter, setSelectedFilter] = useState('Alle');

  // Korrekte Kategorien für Produkte
  const categories = [
    'Alle',
    'Pizza',
    'Pasta', 
    'Salate',
    'Desserts',
    'Getränke'
  ];

  // Korrekte Filter für Eigenschaften
  const filters = [
    'Alle',
    'Vegetarisch',
    'Vegan',
    'Glutenfrei',
    'Beliebt',
    'Neu'
  ];

  const sampleProducts: Product[] = [
    {
      id: 'pizza-margherita',
      name: 'Pizza Margherita',
      description: 'Die klassische italienische Pizza mit Tomatensauce, Mozzarella und frischem Basilikum',
      price: 10.90,
      image: 'https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=400',
      ingredients: ['Pizzateig', 'Tomatensauce', 'Mozzarella', 'Basilikum'],
      allergens: ['Gluten', 'Milch'],
      additives: ['Hefe', 'Citronensäure'],
      isVegetarian: true,
      isVegan: false,
      isGlutenFree: false,
      category: 'Pizza',
      rating: 4.8,
      preparationTime: 15,
      isPopular: true
    },
    {
      id: 'pizza-funghi',
      name: 'Pizza Funghi',
      description: 'Klassische Pizza mit frischen Champignons, Mozzarella und Tomatensauce auf knusprigem Teig',
      price: 12.50,
      image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=400',
      ingredients: ['Pizzateig', 'Tomatensauce', 'Mozzarella', 'Champignons', 'Basilikum'],
      allergens: ['Gluten', 'Milch'],
      additives: ['Hefe', 'Citronensäure'],
      isVegetarian: true,
      isVegan: false,
      isGlutenFree: false,
      category: 'Pizza',
      rating: 4.6,
      preparationTime: 18
    },
    {
      id: 'pizza-salami',
      name: 'Pizza Salami',
      description: 'Herzhafte Pizza mit würziger Salami, Mozzarella und Tomatensauce',
      price: 13.90,
      image: 'https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=400',
      ingredients: ['Pizzateig', 'Tomatensauce', 'Mozzarella', 'Salami'],
      allergens: ['Gluten', 'Milch'],
      additives: ['Hefe', 'Citronensäure', 'Nitritpökelsalz', 'E250', 'E252'],
      isVegetarian: false,
      isVegan: false,
      isGlutenFree: false,
      category: 'Pizza',
      rating: 4.7,
      preparationTime: 16,
      isPopular: true
    },
    {
      id: 'pizza-quattro-stagioni',
      name: 'Pizza Quattro Stagioni',
      description: 'Vierteilige Pizza mit Schinken, Champignons, Artischocken und Oliven',
      price: 15.90,
      image: 'https://images.pexels.com/photos/708587/pexels-photo-708587.jpeg?auto=compress&cs=tinysrgb&w=400',
      ingredients: ['Pizzateig', 'Tomatensauce', 'Mozzarella', 'Schinken', 'Champignons', 'Artischocken', 'Oliven'],
      allergens: ['Gluten', 'Milch'],
      additives: ['Hefe', 'Citronensäure', 'Nitritpökelsalz'],
      isVegetarian: false,
      isVegan: false,
      isGlutenFree: false,
      category: 'Pizza',
      rating: 4.9,
      preparationTime: 20
    },
    {
      id: 'pizza-vegana',
      name: 'Pizza Vegana',
      description: 'Vegane Pizza mit Gemüse, veganem Käse und Tomatensauce',
      price: 14.50,
      image: 'https://images.pexels.com/photos/1653877/pexels-photo-1653877.jpeg?auto=compress&cs=tinysrgb&w=400',
      ingredients: ['Pizzateig', 'Tomatensauce', 'Veganer Käse', 'Paprika', 'Zucchini', 'Rucola'],
      allergens: ['Gluten'],
      additives: ['Hefe', 'Citronensäure'],
      isVegetarian: true,
      isVegan: true,
      isGlutenFree: false,
      category: 'Pizza',
      rating: 4.4,
      preparationTime: 17
    },
    {
      id: 'pasta-carbonara',
      name: 'Pasta Carbonara',
      description: 'Klassische Carbonara mit Speck, Ei, Parmesan und schwarzem Pfeffer',
      price: 11.90,
      image: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=400',
      ingredients: ['Spaghetti', 'Speck', 'Eier', 'Parmesan', 'Schwarzer Pfeffer'],
      allergens: ['Gluten', 'Eier', 'Milch'],
      additives: ['Nitritpökelsalz'],
      isVegetarian: false,
      isVegan: false,
      isGlutenFree: false,
      category: 'Pasta',
      rating: 4.8,
      preparationTime: 12
    }
  ];

  const filteredProducts = useMemo(() => {
    let filtered = sampleProducts;

    // Filter nach Kategorie
    if (selectedCategory !== 'Alle') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter nach Eigenschaften
    if (selectedFilter !== 'Alle') {
      switch (selectedFilter) {
        case 'Vegetarisch':
          filtered = filtered.filter(product => product.isVegetarian);
          break;
        case 'Vegan':
          filtered = filtered.filter(product => product.isVegan);
          break;
        case 'Glutenfrei':
          filtered = filtered.filter(product => product.isGlutenFree);
          break;
        case 'Beliebt':
          filtered = filtered.filter(product => product.isPopular);
          break;
        case 'Neu':
          // Hier könnten neue Produkte gefiltert werden
          break;
      }
    }

    // Filter nach Suchbegriff
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.ingredients.some(ingredient => 
          ingredient.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    return filtered;
  }, [selectedCategory, selectedFilter, searchTerm]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-lg border-b-4 border-gradient-to-r from-blue-500 to-purple-500 dark:from-orange-500 dark:to-orange-600">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 dark:from-orange-500 dark:to-orange-600 p-3 rounded-2xl shadow-lg">
                <ChefHat className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-orange-400 dark:to-orange-500 bg-clip-text text-transparent">
                  CalimeroShop
                </h1>
                <p className="text-gray-600 dark:text-gray-200">Alle Produkte im Überblick</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Search and Filter Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Produkt suchen..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Filter Button */}
            <button className="lg:hidden flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-700 px-4 py-3 rounded-xl">
              <Filter className="w-5 h-5" />
              <span>Filter</span>
            </button>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mt-6">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-blue-500 dark:bg-orange-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mt-4">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedFilter === filter
                    ? 'bg-purple-500 dark:bg-orange-400 text-white'
                    : 'bg-gray-50 dark:bg-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-500'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {selectedCategory === 'Alle' ? 'Alle Produkte' : selectedCategory}
            <span className="text-gray-500 dark:text-gray-400 ml-2">({filteredProducts.length})</span>
          </h2>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => onProductClick(product)}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group overflow-hidden"
            >
              {/* Product Image */}
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  {product.isPopular && (
                    <div className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      Beliebt
                    </div>
                  )}
                  {product.isVegan && (
                    <div className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <Leaf className="w-3 h-3" />
                      Vegan
                    </div>
                  )}
                </div>
                <div className="absolute bottom-3 left-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{product.preparationTime} Min</span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-1">{product.name}</h3>
                  {product.rating && (
                    <div className="flex items-center gap-1 bg-yellow-100 dark:bg-yellow-900/30 px-2 py-1 rounded-full">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium text-yellow-700 dark:text-yellow-300">{product.rating}</span>
                    </div>
                  )}
                </div>

                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">{product.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.isVegetarian && (
                    <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-2 py-1 rounded-full text-xs font-medium">
                      Vegetarisch
                    </span>
                  )}
                  {product.allergens.length > 0 && (
                    <span className="bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 px-2 py-1 rounded-full text-xs font-medium">
                      {product.allergens.length} Allergen{product.allergens.length > 1 ? 'e' : ''}
                    </span>
                  )}
                  {product.isGlutenFree && (
                    <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-2 py-1 rounded-full text-xs font-medium">
                      Glutenfrei
                    </span>
                  )}
                </div>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-orange-600 dark:text-orange-400">{product.price.toFixed(2)} €</span>
                  <button className="bg-blue-500 dark:bg-orange-500 hover:bg-blue-600 dark:hover:bg-orange-600 text-white px-4 py-2 rounded-xl font-medium transition-colors duration-200">
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Pizza className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Keine Produkte gefunden</h3>
            <p className="text-gray-600 dark:text-gray-400">Versuchen Sie andere Suchbegriffe oder Filter.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default ProductOverview;