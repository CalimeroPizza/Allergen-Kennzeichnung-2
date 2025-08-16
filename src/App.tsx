import React, { useState, useMemo, useEffect } from 'react';
import { 
  X, 
  Info, 
  AlertTriangle, 
  Wheat, 
  Milk, 
  Egg, 
  Fish, 
  Shell, 
  Nut, 
  Apple,
  Droplets,
  Leaf,
  Zap,
  Circle,
  Search,
  ChefHat,
  Filter,
  Heart,
  Shield,
  CheckCircle,
  Pizza
} from 'lucide-react';
import ProductPopup from './components/ProductPopup';
import ProductOverview from './components/ProductOverview';
import ThemeSwitcher from './components/ThemeSwitcher';

interface Allergen {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  examples: string[];
  color: string;
  bgColor: string;
  category: string;
}

interface Ingredient {
  name: string;
  allergens: string[];
  additives: string[];
  category: string[];
  isGlutenFree: boolean;
  isVegan: boolean;
  isVegetarian: boolean;
}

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

function App() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [hoveredAllergen, setHoveredAllergen] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductPopupOpen, setIsProductPopupOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'home' | 'products'>('home');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('calimero-theme');
    if (savedTheme) {
      const parsedTheme = JSON.parse(savedTheme);
      setIsDarkMode(parsedTheme.mode === 'dark');
    }
  }, []);

  // Listen for theme changes
  useEffect(() => {
    const handleStorageChange = () => {
      const savedTheme = localStorage.getItem('calimero-theme');
      if (savedTheme) {
        const parsedTheme = JSON.parse(savedTheme);
        setIsDarkMode(parsedTheme.mode === 'dark');
      }
    };

    window.addEventListener('storage', handleStorageChange);
    // Also listen for custom theme change events
    window.addEventListener('themeChange', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('themeChange', handleStorageChange);
    };
  }, []);

  const allergens: Allergen[] = [
    {
      id: 'gluten',
      name: 'Glutenhaltiges Getreide',
      icon: <Wheat className="w-8 h-8" />,
      description: 'Protein in Weizen, Roggen, Gerste, Hafer, Dinkel, Kamut oder deren Hybridstämme',
      examples: ['Brot', 'Nudeln', 'Bier', 'Kekse', 'Pizzateig', 'Sojasauce'],
      color: 'text-amber-600',
      bgColor: 'bg-amber-50 border-amber-200',
      category: 'Getreide'
    },
    {
      id: 'krebstiere',
      name: 'Krebstiere',
      icon: <Shell className="w-8 h-8" />,
      description: 'Garnelen, Krabben, Hummer, Langusten und daraus hergestellte Erzeugnisse',
      examples: ['Garnelen', 'Krabben', 'Hummer', 'Krebsfleisch', 'Shrimp-Paste'],
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 border-orange-200',
      category: 'Meeresfrüchte'
    },
    {
      id: 'eier',
      name: 'Eier',
      icon: <Egg className="w-8 h-8" />,
      description: 'Hühnereier und daraus hergestellte Erzeugnisse',
      examples: ['Mayonnaise', 'Nudeln', 'Kuchen', 'Eiweißpulver', 'Lecithin'],
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 border-yellow-200',
      category: 'Tierische Produkte'
    },
    {
      id: 'fisch',
      name: 'Fisch',
      icon: <Fish className="w-8 h-8" />,
      description: 'Alle Fischarten und daraus hergestellte Erzeugnisse',
      examples: ['Thunfisch', 'Anchovis', 'Fischsauce', 'Kaviar', 'Worcestersauce'],
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 border-blue-200',
      category: 'Meeresfrüchte'
    },
    {
      id: 'erdnuesse',
      name: 'Erdnüsse',
      icon: <Circle className="w-8 h-8" />,
      description: 'Erdnüsse und daraus hergestellte Erzeugnisse',
      examples: ['Erdnussbutter', 'Erdnussöl', 'Satay-Sauce', 'Marzipan'],
      color: 'text-red-600',
      bgColor: 'bg-red-50 border-red-200',
      category: 'Nüsse & Samen'
    },
    {
      id: 'soja',
      name: 'Soja',
      icon: <Leaf className="w-8 h-8" />,
      description: 'Sojabohnen und daraus hergestellte Erzeugnisse',
      examples: ['Sojasauce', 'Tofu', 'Sojaöl', 'Lecithin', 'Tempeh'],
      color: 'text-green-600',
      bgColor: 'bg-green-50 border-green-200',
      category: 'Hülsenfrüchte'
    },
    {
      id: 'milch',
      name: 'Milch/Laktose',
      icon: <Milk className="w-8 h-8" />,
      description: 'Milch und daraus hergestellte Erzeugnisse (einschließlich Laktose)',
      examples: ['Käse', 'Butter', 'Sahne', 'Joghurt', 'Molkenpulver', 'Kasein'],
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 border-indigo-200',
      category: 'Milchprodukte'
    },
    {
      id: 'schalenfrüchte',
      name: 'Schalenfrüchte',
      icon: <Nut className="w-8 h-8" />,
      description: 'Mandeln, Haselnüsse, Walnüsse, Cashews, Pekannüsse, Paranüsse, Pistazien, Macadamianüsse',
      examples: ['Mandeln', 'Haselnüsse', 'Walnüsse', 'Pistazien', 'Cashews', 'Nougat'],
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 border-purple-200',
      category: 'Nüsse & Samen'
    },
    {
      id: 'sellerie',
      name: 'Sellerie',
      icon: <Apple className="w-8 h-8" />,
      description: 'Sellerie und daraus hergestellte Erzeugnisse',
      examples: ['Selleriesalz', 'Gewürzmischungen', 'Suppen', 'Brühwürfel'],
      color: 'text-teal-600',
      bgColor: 'bg-teal-50 border-teal-200',
      category: 'Gemüse'
    },
    {
      id: 'senf',
      name: 'Senf',
      icon: <Zap className="w-8 h-8" />,
      description: 'Senf und daraus hergestellte Erzeugnisse',
      examples: ['Senf', 'Senfkörner', 'Gewürzmischungen', 'Curry'],
      color: 'text-lime-600',
      bgColor: 'bg-lime-50 border-lime-200',
      category: 'Gewürze'
    },
    {
      id: 'sesam',
      name: 'Sesamsamen',
      icon: <Circle className="w-8 h-8" />,
      description: 'Sesamsamen und daraus hergestellte Erzeugnisse',
      examples: ['Sesamöl', 'Tahini', 'Sesamsamen auf Brot', 'Hummus'],
      color: 'text-rose-600',
      bgColor: 'bg-rose-50 border-rose-200',
      category: 'Nüsse & Samen'
    },
    {
      id: 'schwefeldioxid',
      name: 'Schwefeldioxid/Sulfite',
      icon: <Droplets className="w-8 h-8" />,
      description: 'Schwefeldioxid und Sulfite in Konzentrationen von mehr als 10 mg/kg oder 10 mg/l',
      examples: ['Trockenfrüchte', 'Wein', 'Essig', 'Kartoffelprodukte', 'Meerrettich'],
      color: 'text-gray-600',
      bgColor: 'bg-gray-50 border-gray-200',
      category: 'Zusatzstoffe'
    },
    {
      id: 'lupine',
      name: 'Lupine',
      icon: <Leaf className="w-8 h-8" />,
      description: 'Lupine und daraus hergestellte Erzeugnisse',
      examples: ['Lupinenmehl', 'Fleischersatz', 'Backwaren', 'Lupinenprotein'],
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50 border-emerald-200',
      category: 'Hülsenfrüchte'
    },
    {
      id: 'weichtiere',
      name: 'Weichtiere',
      icon: <Shell className="w-8 h-8" />,
      description: 'Schnecken, Muscheln, Tintenfisch, Austern und daraus hergestellte Erzeugnisse',
      examples: ['Muscheln', 'Tintenfisch', 'Austern', 'Schnecken', 'Calamari'],
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 border-cyan-200',
      category: 'Meeresfrüchte'
    }
  ];

  const ingredients: Ingredient[] = [
    { name: 'Pizzateig', allergens: ['Gluten'], additives: ['Hefe'], category: ['Vegetarisch'], isGlutenFree: false, isVegan: true, isVegetarian: true },
    { name: 'Tomatensauce', allergens: [], additives: ['Citronensäure'], category: ['Vegan', 'Glutenfrei'], isGlutenFree: true, isVegan: true, isVegetarian: true },
    { name: 'Mozzarella', allergens: ['Milch'], additives: [], category: ['Vegetarisch'], isGlutenFree: true, isVegan: false, isVegetarian: true },
    { name: 'Parmesankäse', allergens: ['Milch'], additives: [], category: ['Vegetarisch'], isGlutenFree: true, isVegan: false, isVegetarian: true },
    { name: 'Gorgonzola', allergens: ['Milch'], additives: [], category: ['Vegetarisch'], isGlutenFree: true, isVegan: false, isVegetarian: true },
    { name: 'Schinken', allergens: [], additives: ['Nitritpökelsalz', 'E250'], category: [], isGlutenFree: true, isVegan: false, isVegetarian: false },
    { name: 'Salami', allergens: [], additives: ['Nitritpökelsalz', 'E250', 'E252'], category: [], isGlutenFree: true, isVegan: false, isVegetarian: false },
    { name: 'Thunfisch', allergens: ['Fisch'], additives: [], category: [], isGlutenFree: true, isVegan: false, isVegetarian: false },
    { name: 'Anchovis', allergens: ['Fisch'], additives: ['Salz'], category: [], isGlutenFree: true, isVegan: false, isVegetarian: false },
    { name: 'Garnelen', allergens: ['Krebstiere'], additives: [], category: [], isGlutenFree: true, isVegan: false, isVegetarian: false },
    { name: 'Champignons', allergens: [], additives: [], category: ['Vegan', 'Glutenfrei'], isGlutenFree: true, isVegan: true, isVegetarian: true },
    { name: 'Paprika', allergens: [], additives: [], category: ['Vegan', 'Glutenfrei'], isGlutenFree: true, isVegan: true, isVegetarian: true },
    { name: 'Zwiebeln', allergens: [], additives: [], category: ['Vegan', 'Glutenfrei'], isGlutenFree: true, isVegan: true, isVegetarian: true },
    { name: 'Oliven', allergens: [], additives: ['Milchsäure'], category: ['Vegan'], isGlutenFree: true, isVegan: true, isVegetarian: true },
    { name: 'Rucola', allergens: [], additives: [], category: ['Vegan', 'Glutenfrei'], isGlutenFree: true, isVegan: true, isVegetarian: true },
    { name: 'Spinat', allergens: [], additives: [], category: ['Vegan', 'Glutenfrei'], isGlutenFree: true, isVegan: true, isVegetarian: true },
    { name: 'Basilikum', allergens: [], additives: [], category: ['Vegan', 'Glutenfrei'], isGlutenFree: true, isVegan: true, isVegetarian: true },
    { name: 'Knoblauch', allergens: [], additives: [], category: ['Vegan', 'Glutenfrei'], isGlutenFree: true, isVegan: true, isVegetarian: true },
    { name: 'Pesto', allergens: ['Milch', 'Schalenfrüchte'], additives: [], category: ['Vegetarisch'], isGlutenFree: true, isVegan: false, isVegetarian: true },
    { name: 'Ei (für Carbonara)', allergens: ['Eier'], additives: [], category: ['Vegetarisch'], isGlutenFree: true, isVegan: false, isVegetarian: true }
  ];

  const sampleProducts: Product[] = [
    {
      id: 'pizza-funghi-4',
      name: 'Pizza Funghi-4',
      description: 'Klassische Pizza mit frischen Champignons, Mozzarella und Tomatensauce auf knusprigem Teig',
      price: 12.50,
      image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=400',
      ingredients: ['Pizzateig', 'Tomatensauce', 'Mozzarella', 'Champignons', 'Basilikum'],
      allergens: ['Gluten', 'Milch'],
      additives: ['Hefe', 'Citronensäure'],
      isVegetarian: true,
      isVegan: false,
      isGlutenFree: false,
      category: 'Pizza'
    },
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
      category: 'Pizza'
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
      category: 'Pizza'
    }
  ];
  const categories = [
    'all',
    'Getreide',
    'Nüsse & Samen', 
    'Milchprodukte',
    'Meeresfrüchte',
    'Tierische Produkte',
    'Hülsenfrüchte',
    'Gemüse',
    'Gewürze',
    'Zusatzstoffe'
  ];

  const filteredAllergens = useMemo(() => {
    let filtered = allergens;
    
    if (selectedFilter !== 'all') {
      filtered = filtered.filter(allergen => allergen.category === selectedFilter);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(allergen => 
        allergen.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        allergen.examples.some(example => example.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    return filtered;
  }, [selectedFilter, searchTerm]);

  const filteredIngredients = ingredients.filter(ingredient =>
    ingredient.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsProductPopupOpen(true);
  };

  if (currentView === 'products') {
    return (
      <div className={isDarkMode ? 'dark' : ''}>
        {/* Navigation */}
        <div className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <button
              onClick={() => setCurrentView('home')}
              className="text-blue-600 dark:text-orange-400 hover:text-blue-700 dark:hover:text-orange-300 font-medium"
            >
              ← Zurück zur Startseite
            </button>
          </div>
        </div>
        
        <ProductOverview onProductClick={handleProductClick} />
        
        {/* Product Popup */}
        {selectedProduct && (
          <ProductPopup
            product={selectedProduct}
            isOpen={isProductPopupOpen}
            onClose={() => {
              setIsProductPopupOpen(false);
              setSelectedProduct(null);
            }}
          />
        )}
      </div>
    );
  }

  return (
    <>
    <div className={`min-h-screen ${isDarkMode ? 'dark bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' : 'bg-gray-50'}`} style={!isDarkMode ? { backgroundColor: '#F7F8F9' } : {}}>
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 shadow-lg border-b-4 border-gradient-to-r from-blue-500 to-purple-500 dark:from-orange-500 dark:to-orange-600">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6 lg:py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 dark:from-orange-500 dark:to-orange-600 p-2 sm:p-3 lg:p-4 rounded-xl sm:rounded-2xl shadow-lg">
                <ChefHat className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-orange-400 dark:to-orange-500 bg-clip-text text-transparent">
                  CalimeroShop
                </h1>
                <p className="text-gray-600 dark:text-gray-200 text-sm sm:text-base lg:text-lg xl:text-xl">Allergen-Informationen für Ihre Sicherheit</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 lg:gap-4 w-full sm:w-auto">
              <div className="hidden lg:flex items-center gap-3 sm:gap-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 px-4 sm:px-6 py-3 sm:py-4 rounded-full border border-green-200 dark:border-green-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-2 sm:p-2.5 rounded-full shadow-md">
                  <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <span className="text-green-700 dark:text-green-300 font-semibold text-base sm:text-lg">Geprüfte Qualität</span>
              </div>
              <button
                onClick={() => setIsPopupOpen(true)}
                className="bg-gradient-to-r from-blue-500 to-purple-600 dark:from-orange-500 dark:to-orange-600 hover:from-blue-600 hover:to-purple-700 dark:hover:from-orange-600 dark:hover:to-orange-700 text-white px-4 sm:px-6 lg:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl text-sm sm:text-base"
              >
                <div className="flex items-center justify-center gap-2">
                  <Info className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="hidden sm:inline">Alle Allergene anzeigen</span>
                  <span className="sm:hidden">Allergene</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-8 lg:py-12">
        {/* Hero Section */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 bg-white dark:bg-gray-800 px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-lg mb-4 sm:mb-6">
            <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
            <span className="text-gray-700 dark:text-gray-100 font-medium text-sm sm:text-base lg:text-lg">Ihre Gesundheit liegt uns am Herzen</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-gray-900 dark:text-white mb-4 sm:mb-6 lg:mb-8 leading-tight tracking-tight px-2">
            Transparente
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-orange-400 dark:to-orange-500 bg-clip-text text-transparent"> Allergen-Kennzeichnung</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 dark:text-gray-200 max-w-4xl mx-auto leading-relaxed font-medium px-4">
            Entdecken Sie unsere sorgfältig zusammengestellten Produkte mit vollständiger Transparenz über alle Inhaltsstoffe. 
            Wir kennzeichnen alle 14 EU-Hauptallergene für Ihre Sicherheit und Ihr Vertrauen.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-8 sm:mb-12 lg:mb-16">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4">
              <div className="bg-green-100 dark:bg-green-900/30 p-2 sm:p-3 rounded-lg sm:rounded-xl">
                <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">14</div>
                <div className="text-gray-600 dark:text-gray-200 text-xs sm:text-sm lg:text-base font-medium">Hauptallergene</div>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-2 sm:p-3 rounded-lg sm:rounded-xl">
                <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">100%</div>
                <div className="text-gray-600 dark:text-gray-200 text-xs sm:text-sm lg:text-base font-medium">Transparenz</div>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4">
              <div className="bg-purple-100 dark:bg-purple-900/30 p-2 sm:p-3 rounded-lg sm:rounded-xl">
                <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">24/7</div>
                <div className="text-gray-600 dark:text-gray-200 text-xs sm:text-sm lg:text-base font-medium">Verfügbar</div>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4">
              <div className="bg-orange-100 dark:bg-orange-900/30 p-2 sm:p-3 rounded-lg sm:rounded-xl">
                <Info className="w-6 h-6 sm:w-8 sm:h-8 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">EU</div>
                <div className="text-gray-600 dark:text-gray-200 text-xs sm:text-sm lg:text-base font-medium">Standard</div>
              </div>
            </div>
          </div>
        </div>

        {/* Sample Allergen Preview */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl sm:rounded-3xl shadow-xl p-4 sm:p-6 lg:p-8 mb-8 sm:mb-12 lg:mb-16">
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 lg:mb-8 text-center">Häufigste Allergene im Überblick</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 lg:gap-6">
            {allergens.slice(0, 6).map((allergen) => (
              <div
                key={allergen.id}
                className={`${allergen.bgColor} dark:bg-gray-700 dark:border-gray-600 border-2 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-2 cursor-pointer group`}
                onMouseEnter={() => setHoveredAllergen(allergen.id)}
                onMouseLeave={() => setHoveredAllergen(null)}
              >
                <div className={`${allergen.color} dark:text-orange-400 mb-3 sm:mb-4 lg:mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300`}>
                  {allergen.icon}
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm lg:text-base mb-2 sm:mb-3 leading-tight">{allergen.name}</h4>
                <div className={`transition-all duration-300 ${hoveredAllergen === allergen.id ? 'opacity-100 max-h-20' : 'opacity-0 max-h-0'} overflow-hidden`}>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-200 font-medium">{allergen.examples.slice(0, 2).join(', ')}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sample Products */}
        <div className="mb-8 sm:mb-12 lg:mb-16 text-center">
          {/* Button direkt über Pizzen-Sektion */}
          <div className="mb-6 sm:mb-8">
            <button
              onClick={() => setCurrentView('products')}
              className="bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl border border-gray-200 dark:border-gray-600 text-base sm:text-lg"
            >
              <div className="flex items-center justify-center gap-2 sm:gap-3">
                <Pizza className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="hidden sm:inline">Alle Produkte anzeigen</span>
                <span className="sm:hidden">Produkte</span>
              </div>
            </button>
          </div>
          
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 lg:mb-8">Unsere Pizzen</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
            {sampleProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => handleProductClick(product)}
                className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-40 sm:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 sm:top-4 right-2 sm:right-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full p-1.5 sm:p-2">
                    <Pizza className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />
                  </div>
                </div>
                <div className="p-4 sm:p-6">
                  <h4 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">{product.name}</h4>
                  <p className="text-gray-600 dark:text-gray-200 text-sm mb-3 sm:mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
                    <span className="text-xl sm:text-2xl font-bold text-orange-600 dark:text-orange-400">{product.price.toFixed(2)} €</span>
                    <div className="flex items-center gap-1 sm:gap-2">
                      {product.isVegetarian && (
                        <span className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200 px-2 sm:px-3 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-bold">
                          Vegetarisch
                        </span>
                      )}
                      {product.allergens.length > 0 && (
                        <span className="bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200 px-2 sm:px-3 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-bold">
                          Allergene
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Schöner gestaltete Gesundheits-Nachricht */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-3 sm:gap-4 bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 px-6 sm:px-8 py-4 sm:py-5 rounded-2xl shadow-lg border border-red-100 dark:border-red-800 hover:shadow-xl transition-all duration-300">
            <div className="bg-gradient-to-br from-red-400 to-pink-500 p-2 sm:p-3 rounded-full shadow-lg">
              <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-white fill-current" />
            </div>
            <span className="text-gray-700 dark:text-gray-100 font-medium text-base sm:text-lg lg:text-xl">
              Ihre Gesundheit liegt uns am Herzen
            </span>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={() => setIsPopupOpen(true)}
            className="bg-gradient-to-r from-blue-500 to-purple-600 dark:from-orange-500 dark:to-orange-600 hover:from-blue-600 hover:to-purple-700 dark:hover:from-orange-600 dark:hover:to-orange-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl"
          >
            <div className="flex items-center justify-center gap-2 sm:gap-3">
              <Info className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="hidden sm:inline">Vollständige Allergen-Übersicht öffnen</span>
              <span className="sm:hidden">Allergen-Übersicht öffnen</span>
            </div>
          </button>
        </div>
      </main>

      {/* Allergen Popup */}
      {isPopupOpen && (
        <div className={`fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-300 ${isDarkMode ? 'dark' : ''}`}>
          <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-7xl w-full max-h-[95vh] overflow-hidden shadow-2xl animate-in slide-in-from-bottom-4 duration-500">
            {/* Popup Header */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 dark:from-orange-500 dark:to-orange-600 text-white p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
                    <Info className="w-10 h-10" />
                  </div>
                  <div>
                    <h2 className="text-4xl font-bold mb-3">Allergen-Informationen</h2>
                    <p className="text-blue-100 dark:text-orange-100 text-lg">Vollständige Transparenz für Ihre Sicherheit</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsPopupOpen(false)}
                  className="bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-2xl transition-all duration-200 hover:scale-110"
                >
                  <X className="w-8 h-8" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto max-h-[calc(95vh-140px)]">
              {/* Introduction */}
              <div className="p-8 border-b border-gray-100 dark:border-gray-700">
                <div className="max-w-5xl mx-auto">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Was sind Allergene und warum kennzeichnen wir sie?</h3>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <p className="text-gray-700 dark:text-gray-100 leading-relaxed text-2xl font-medium">
                        <strong>Allergene</strong> sind Stoffe, die bei empfindlichen Personen allergische Reaktionen auslösen können. 
                        Diese reichen von milden Beschwerden bis hin zu lebensbedrohlichen Reaktionen.
                      </p>
                      <p className="text-gray-700 dark:text-gray-100 leading-relaxed text-2xl font-medium">
                        Als verantwortungsvolles Unternehmen sind wir gesetzlich verpflichtet, alle 14 EU-Hauptallergene 
                        klar und verständlich zu kennzeichnen.
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-6">
                      <h4 className="font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2 text-2xl">
                        <Shield className="w-5 h-5 text-blue-600" />
                        Warum ist das wichtig?
                      </h4>
                      <ul className="space-y-4 text-gray-700 dark:text-gray-100 text-xl">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="font-medium">Schutz vor allergischen Reaktionen</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="font-medium">Informierte Kaufentscheidungen</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="font-medium">Gesetzliche Transparenzpflicht</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="font-medium">Vertrauen und Sicherheit</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-400 dark:border-amber-600 p-6 rounded-r-2xl mt-6">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-6 h-6 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-amber-800 dark:text-amber-200 font-bold mb-3 text-xl">Wichtiger Hinweis bei schweren Allergien:</p>
                        <p className="text-amber-700 dark:text-amber-100 text-lg font-medium">
                          Kontaktieren Sie uns vor der Bestellung, wenn Sie unter schweren Allergien leiden. 
                          Unser geschultes Team berät Sie gerne und achtet auf mögliche Kreuzkontaminationen.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Search and Filter */}
              <div className="p-8 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                <div className="max-w-5xl mx-auto">
                  <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        placeholder="Allergen oder Zutat suchen..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-2xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-orange-500 focus:border-transparent text-lg"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <Filter className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      <select
                        value={selectedFilter}
                        onChange={(e) => setSelectedFilter(e.target.value)}
                        className="px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-orange-500 focus:border-transparent"
                      >
                        {categories.map(category => (
                          <option key={category} value={category}>
                            {category === 'all' ? 'Alle Kategorien' : category}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* 14 Main Allergens */}
              <div className="p-8 border-b border-gray-100 dark:border-gray-700">
                <div className="max-w-5xl mx-auto">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">Die 14 EU-Hauptallergene</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {allergens.map((allergen) => (
                      <div 
                        key={allergen.id} 
                        className={`${allergen.bgColor} dark:bg-gray-700 dark:border-gray-500 border-2 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group min-h-[320px] flex flex-col`}
                        onMouseEnter={() => setHoveredAllergen(allergen.id)}
                        onMouseLeave={() => setHoveredAllergen(null)}
                      >
                        <div className="flex items-start gap-3 mb-4">
                          <div className={`${allergen.color} dark:text-orange-300 p-3 rounded-xl bg-white/50 dark:bg-gray-600/80 group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                            {allergen.icon}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-900 dark:text-white text-base mb-2 leading-tight">{allergen.name}</h4>
                            <span className="text-xs font-medium px-2 py-1 bg-white/70 dark:bg-gray-600 rounded-full text-gray-600 dark:text-gray-200 inline-block">
                              {allergen.category}
                            </span>
                          </div>
                        </div>
                        <div className="flex-1 flex flex-col">
                          <p className="text-gray-700 dark:text-gray-200 text-sm mb-4 leading-relaxed flex-shrink-0">{allergen.description}</p>
                          <div className={`transition-all duration-300 ${hoveredAllergen === allergen.id ? 'opacity-100 max-h-32' : 'opacity-70 max-h-16'} overflow-hidden flex-1`}>
                            <p className="text-xs font-semibold text-gray-600 dark:text-gray-200 mb-2">Häufige Vorkommen:</p>
                            <div className="flex flex-wrap gap-1">
                            {allergen.examples.slice(0, hoveredAllergen === allergen.id ? 6 : 3).map((example, index) => (
                                <span key={index} className="text-xs font-medium bg-white/80 dark:bg-gray-600 px-2 py-1 rounded-full text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-500 whitespace-nowrap">
                                {example}
                              </span>
                            ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Ingredients Table */}
              <div className="p-8">
                <div className="max-w-5xl mx-auto">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">Unsere Zutaten im Detail</h3>
                  
                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600">
                          <tr>
                            <th className="px-6 py-4 text-left text-base font-bold text-gray-900 dark:text-white">Zutat</th>
                            <th className="px-6 py-4 text-left text-base font-bold text-gray-900 dark:text-white">Allergene</th>
                            <th className="px-6 py-4 text-left text-base font-bold text-gray-900 dark:text-white">Zusatzstoffe</th>
                            <th className="px-6 py-4 text-left text-base font-bold text-gray-900 dark:text-white">Eigenschaften</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                          {filteredIngredients.map((ingredient, index) => (
                            <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 dark:from-orange-400 dark:to-orange-500"></div>
                                  <span className="font-semibold text-gray-900 dark:text-white text-base">{ingredient.name}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4">
                                {ingredient.allergens.length > 0 ? (
                                  <div className="flex flex-wrap gap-1">
                                    {ingredient.allergens.map((allergen, i) => (
                                      <span key={i} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-200 border border-red-200 dark:border-red-600">
                                        <AlertTriangle className="w-3 h-3 mr-1" />
                                        {allergen}
                                      </span>
                                    ))}
                                  </div>
                                ) : (
                                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-200 border border-green-200 dark:border-green-600">
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    Allergenfrei
                                  </span>
                                )}
                              </td>
                              <td className="px-6 py-4">
                                {ingredient.additives.length > 0 ? (
                                  <div className="flex flex-wrap gap-1">
                                    {ingredient.additives.map((additive, i) => (
                                      <span key={i} className="inline-flex px-3 py-1 rounded-full text-sm font-medium bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-200 border border-amber-200 dark:border-amber-600">
                                        {additive}
                                      </span>
                                    ))}
                                  </div>
                                ) : (
                                  <span className="text-sm text-gray-500 dark:text-gray-300">Keine</span>
                                )}
                              </td>
                              <td className="px-6 py-4">
                                <div className="flex flex-wrap gap-1">
                                  {ingredient.isVegan && (
                                    <span className="inline-flex px-3 py-1 rounded-full text-sm font-medium bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-200">
                                      Vegan
                                    </span>
                                  )}
                                  {ingredient.isVegetarian && !ingredient.isVegan && (
                                    <span className="inline-flex px-3 py-1 rounded-full text-sm font-medium bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-200">
                                      Vegetarisch
                                    </span>
                                  )}
                                  {ingredient.isGlutenFree && (
                                    <span className="inline-flex px-3 py-1 rounded-full text-sm font-medium bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-200">
                                      Glutenfrei
                                    </span>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 p-8">
                <div className="max-w-5xl mx-auto text-center">
                  <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Haben Sie Fragen zu Allergenen?</h4>
                  <p className="text-gray-600 dark:text-gray-100 mb-8 text-2xl font-medium">
                    Unser Kundenservice steht Ihnen gerne zur Verfügung
                  </p>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-white dark:bg-gray-700 rounded-2xl px-8 py-6 shadow-lg">
                      <div className="flex items-center justify-center gap-2 text-blue-600 dark:text-orange-400 mb-2">
                        <Info className="w-5 h-5" />
                        <span className="font-bold text-lg">E-Mail</span>
                      </div>
                      <span className="text-gray-700 dark:text-gray-200 text-base">info@calimeroshop.de</span>
                    </div>
                    <div className="bg-white dark:bg-gray-700 rounded-2xl px-8 py-6 shadow-lg">
                      <div className="flex items-center justify-center gap-2 text-green-600 dark:text-orange-400 mb-2">
                        <Shield className="w-5 h-5" />
                        <span className="font-bold text-lg">Hotline</span>
                      </div>
                      <span className="text-gray-700 dark:text-gray-200 text-base">+49 123 456 789</span>
                    </div>
                    <div className="bg-white dark:bg-gray-700 rounded-2xl px-8 py-6 shadow-lg">
                      <div className="flex items-center justify-center gap-2 text-purple-600 dark:text-orange-400 mb-2">
                        <Heart className="w-5 h-5" />
                        <span className="font-bold text-lg">Chat</span>
                      </div>
                      <span className="text-gray-700 dark:text-gray-200 text-base">24/7 verfügbar</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Product Popup */}
      {selectedProduct && (
        <ProductPopup
          product={selectedProduct}
          isOpen={isProductPopupOpen}
          onClose={() => {
            setIsProductPopupOpen(false);
            setSelectedProduct(null);
          }}
        />
      )}
    </div>
    {/* Theme Switcher */}
    <ThemeSwitcher />
    </>
  );
}

export default App;