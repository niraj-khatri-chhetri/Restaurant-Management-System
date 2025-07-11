import React, { useState } from 'react';
import { ShoppingCart, Search, Menu, X, Star, Heart, Plus, Minus, Leaf, Shield, Truck, Filter, Grid, List, ChevronDown, ChevronUp } from 'lucide-react';

const ProductListPage = () => {
  const [cart, setCart] = useState([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('name');
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');

  const products = [
    {
      id: 1,
      name: "Organic Green Tea Set",
      price: 49.99,
      image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop",
      rating: 4.8,
      category: "beverages",
      subcategory: "tea",
      description: "Premium organic green tea collection with 6 different flavors",
      eco: true,
      inStock: true
    },
    {
      id: 2,
      name: "Herbal Wellness Tea",
      price: 39.99,
      image: "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=400&h=300&fit=crop",
      rating: 4.6,
      category: "beverages",
      subcategory: "tea",
      description: "Calming herbal blend with chamomile and lavender",
      eco: true,
      inStock: true
    },
    {
      id: 3,
      name: "Cold Brew Coffee Kit",
      price: 59.99,
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop",
      rating: 4.7,
      category: "beverages",
      subcategory: "coffee",
      description: "Complete cold brew coffee making kit with organic beans",
      eco: true,
      inStock: true
    },
    {
      id: 4,
      name: "Bamboo Cutting Board Set",
      price: 29.99,
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
      rating: 4.9,
      category: "kitchen",
      subcategory: "tools",
      description: "Sustainable bamboo cutting board set with antimicrobial properties",
      eco: true,
      inStock: true
    },
    {
      id: 5,
      name: "Stainless Steel Cookware",
      price: 149.99,
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
      rating: 4.8,
      category: "kitchen",
      subcategory: "cookware",
      description: "Professional-grade stainless steel cookware set",
      eco: true,
      inStock: false
    },
    {
      id: 6,
      name: "Glass Food Storage",
      price: 44.99,
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
      rating: 4.5,
      category: "kitchen",
      subcategory: "storage",
      description: "BPA-free glass food storage containers with bamboo lids",
      eco: true,
      inStock: true
    },
    {
      id: 7,
      name: "Succulent Garden Kit",
      price: 39.99,
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
      rating: 4.7,
      category: "plants",
      subcategory: "indoor",
      description: "Complete succulent garden starter kit with 5 plants",
      eco: true,
      inStock: true
    },
    {
      id: 8,
      name: "Herb Garden Starter",
      price: 34.99,
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
      rating: 4.6,
      category: "plants",
      subcategory: "herbs",
      description: "Grow your own herbs with this complete starter kit",
      eco: true,
      inStock: true
    },
    {
      id: 9,
      name: "Air Purifying Plants",
      price: 54.99,
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
      rating: 4.8,
      category: "plants",
      subcategory: "indoor",
      description: "Collection of 3 air-purifying plants for your home",
      eco: true,
      inStock: true
    },
    {
      id: 10,
      name: "Eco-Friendly Yoga Mat",
      price: 79.99,
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
      rating: 4.6,
      category: "fitness",
      subcategory: "yoga",
      description: "Natural rubber yoga mat with alignment guides",
      eco: true,
      inStock: true
    },
    {
      id: 11,
      name: "Resistance Band Set",
      price: 24.99,
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
      rating: 4.4,
      category: "fitness",
      subcategory: "equipment",
      description: "Complete resistance band workout set with guide",
      eco: true,
      inStock: true
    },
    {
      id: 12,
      name: "Meditation Cushion",
      price: 49.99,
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
      rating: 4.7,
      category: "fitness",
      subcategory: "yoga",
      description: "Organic buckwheat hull meditation cushion",
      eco: true,
      inStock: true
    },
    {
      id: 13,
      name: "Organic Skincare Set",
      price: 89.99,
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=300&fit=crop",
      rating: 4.8,
      category: "beauty",
      subcategory: "skincare",
      description: "Complete organic skincare routine with natural ingredients",
      eco: true,
      inStock: true
    },
    {
      id: 14,
      name: "Natural Lip Balm Set",
      price: 19.99,
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=300&fit=crop",
      rating: 4.5,
      category: "beauty",
      subcategory: "lips",
      description: "Nourishing lip balm set with organic oils",
      eco: true,
      inStock: true
    },
    {
      id: 15,
      name: "Bamboo Makeup Brushes",
      price: 34.99,
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=300&fit=crop",
      rating: 4.6,
      category: "beauty",
      subcategory: "makeup",
      description: "Professional makeup brush set with bamboo handles",
      eco: true,
      inStock: true
    },
    {
      id: 16,
      name: "Reusable Water Bottle",
      price: 24.99,
      image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=300&fit=crop",
      rating: 4.5,
      category: "lifestyle",
      subcategory: "drinkware",
      description: "Insulated stainless steel water bottle with temperature control",
      eco: true,
      inStock: true
    },
    {
      id: 17,
      name: "Organic Cotton Tote Bag",
      price: 16.99,
      image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=300&fit=crop",
      rating: 4.3,
      category: "lifestyle",
      subcategory: "bags",
      description: "Durable organic cotton tote bag for everyday use",
      eco: true,
      inStock: true
    },
    {
      id: 18,
      name: "Beeswax Food Wraps",
      price: 22.99,
      image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=300&fit=crop",
      rating: 4.4,
      category: "lifestyle",
      subcategory: "storage",
      description: "Reusable beeswax wraps for food storage",
      eco: true,
      inStock: true
    }
  ];

  const categories = [
    { 
      id: 'all', 
      name: 'All Products',
      subcategories: [{ id: 'all', name: 'All' }]
    },
    { 
      id: 'beverages', 
      name: 'Beverages',
      subcategories: [
        { id: 'all', name: 'All Beverages' },
        { id: 'tea', name: 'Tea' },
        { id: 'coffee', name: 'Coffee' }
      ]
    },
    { 
      id: 'kitchen', 
      name: 'Kitchen',
      subcategories: [
        { id: 'all', name: 'All Kitchen' },
        { id: 'tools', name: 'Tools' },
        { id: 'cookware', name: 'Cookware' },
        { id: 'storage', name: 'Storage' }
      ]
    },
    { 
      id: 'plants', 
      name: 'Plants',
      subcategories: [
        { id: 'all', name: 'All Plants' },
        { id: 'indoor', name: 'Indoor Plants' },
        { id: 'herbs', name: 'Herbs' }
      ]
    },
    { 
      id: 'fitness', 
      name: 'Fitness',
      subcategories: [
        { id: 'all', name: 'All Fitness' },
        { id: 'yoga', name: 'Yoga' },
        { id: 'equipment', name: 'Equipment' }
      ]
    },
    { 
      id: 'beauty', 
      name: 'Beauty',
      subcategories: [
        { id: 'all', name: 'All Beauty' },
        { id: 'skincare', name: 'Skincare' },
        { id: 'lips', name: 'Lips' },
        { id: 'makeup', name: 'Makeup' }
      ]
    },
    { 
      id: 'lifestyle', 
      name: 'Lifestyle',
      subcategories: [
        { id: 'all', name: 'All Lifestyle' },
        { id: 'drinkware', name: 'Drinkware' },
        { id: 'bags', name: 'Bags' },
        { id: 'storage', name: 'Storage' }
      ]
    }
  ];

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, change) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }));
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSubcategory = selectedSubcategory === 'all' || product.subcategory === selectedSubcategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    return matchesCategory && matchesSubcategory && matchesSearch && matchesPrice;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'name':
      default:
        return a.name.localeCompare(b.name);
    }
  });

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const currentCategory = categories.find(cat => cat.id === selectedCategory);
  const subcategories = currentCategory?.subcategories || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-white" />
              <h1 className="text-2xl font-bold text-white">EcoShop</h1>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-white hover:text-green-200 transition-colors">Home</a>
              <a href="#" className="text-white hover:text-green-200 transition-colors font-semibold">Products</a>
              <a href="#" className="text-white hover:text-green-200 transition-colors">About</a>
              <a href="#" className="text-white hover:text-green-200 transition-colors">Contact</a>
            </nav>

            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setIsCartOpen(!isCartOpen)}
                className="relative p-2 text-white hover:text-green-200 transition-colors"
              >
                <ShoppingCart className="h-6 w-6" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-white text-green-600 text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
                    {cartItemCount}
                  </span>
                )}
              </button>
              
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 text-white hover:text-green-200"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-green-700 border-t border-green-600">
          <nav className="container mx-auto px-4 py-4 space-y-4">
            <a href="#" className="block text-white hover:text-green-200">Home</a>
            <a href="#" className="block text-white hover:text-green-200 font-semibold">Products</a>
            <a href="#" className="block text-white hover:text-green-200">About</a>
            <a href="#" className="block text-white hover:text-green-200">Contact</a>
          </nav>
        </div>
      )}

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <a href="#" className="hover:text-green-600">Home</a>
          <span>/</span>
          <span className="text-green-600 font-semibold">Products</span>
          {selectedCategory !== 'all' && (
            <>
              <span>/</span>
              <span className="text-green-600 font-semibold capitalize">{selectedCategory}</span>
            </>
          )}
        </div>
      </div>

      {/* Page Header */}
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">
            {selectedCategory === 'all' ? 'All Products' : `${currentCategory?.name} Products`}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our carefully curated collection of eco-friendly products that make sustainable living simple and enjoyable.
          </p>
        </div>
      </div>

      {/* Category Navigation */}
      <div className="container mx-auto px-4 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => {
                  setSelectedCategory(category.id);
                  setSelectedSubcategory('all');
                }}
                className={`px-4 py-2 rounded-full transition-all ${
                  selectedCategory === category.id 
                    ? 'bg-green-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-green-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
          
          {/* Subcategories */}
          {selectedCategory !== 'all' && subcategories.length > 1 && (
            <div className="flex flex-wrap gap-2 border-t pt-4">
              {subcategories.map(subcategory => (
                <button
                  key={subcategory.id}
                  onClick={() => setSelectedSubcategory(subcategory.id)}
                  className={`px-3 py-1 rounded-full text-sm transition-all ${
                    selectedSubcategory === subcategory.id 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-gray-50 text-gray-600 hover:bg-emerald-50'
                  }`}
                >
                  {subcategory.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Search and Filters */}
      <div className="container mx-auto px-4 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-col lg:flex-row gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="name">Sort by Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Filter className="h-5 w-5" />
              <span>Filters</span>
              {showFilters ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="border-t pt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price Range: ${priceRange[0]} - ${priceRange[1]}
                </label>
                <div className="flex items-center space-x-4">
                  <input
                    type="range"
                    min="0"
                    max="200"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                    className="flex-1"
                  />
                  <input
                    type="range"
                    min="0"
                    max="200"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="flex-1"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Products Section */}
      <div className="container mx-auto px-4 pb-16">
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Showing {sortedProducts.length} of {products.length} products
          </p>
        </div>

        {/* Product Grid/List */}
        <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-6'}>
          {sortedProducts.map(product => (
            <div key={product.id} className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow group ${
              viewMode === 'list' ? 'flex' : ''
            }`}>
              <div className={`relative overflow-hidden ${viewMode === 'list' ? 'w-48' : ''}`}>
                <img 
                  src={product.image} 
                  alt={product.name}
                  className={`object-cover group-hover:scale-105 transition-transform duration-300 ${
                    viewMode === 'list' ? 'w-full h-48' : 'w-full h-48'
                  }`}
                />
                {product.eco && (
                  <div className="absolute top-4 left-4 bg-green-500 text-white px-2 py-1 rounded-full text-sm font-semibold">
                    Eco-Friendly
                  </div>
                )}
                {!product.inStock && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-semibold">
                    Out of Stock
                  </div>
                )}
                <button className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors">
                  <Heart className="h-5 w-5 text-gray-600" />
                </button>
              </div>
              
              <div className={`p-6 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                
                <div className="flex items-center mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600">({product.rating})</span>
                </div>
                
                <div className={`flex items-center ${viewMode === 'list' ? 'justify-between' : 'justify-between'}`}>
                  <span className="text-2xl font-bold text-green-600">${product.price}</span>
                  <button 
                    onClick={() => addToCart(product)}
                    disabled={!product.inStock}
                    className={`px-6 py-2 rounded-lg transition-colors flex items-center space-x-2 ${
                      product.inStock 
                        ? 'bg-green-600 text-white hover:bg-green-700' 
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                    <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {sortedProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
            <button 
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedSubcategory('all');
                setPriceRange([0, 200]);
              }}
              className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">Shopping Cart</h3>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <p className="text-center text-gray-500 mt-8">Your cart is empty</p>
              ) : (
                <div className="space-y-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                      <div className="flex-1">
                        <h4 className="font-semibold">{item.name}</h4>
                        <p className="text-green-600 font-bold">${item.price}</p>
                        <div className="flex items-center space-x-2 mt-2">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="font-semibold">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {cart.length > 0 && (
              <div className="border-t p-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xl font-semibold">Total</span>
                  <span className="text-2xl font-bold text-green-600">${cartTotal.toFixed(2)}</span>
                </div>
                <button className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors">
                  Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gradient-to-r from-green-800 via-emerald-800 to-green-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Leaf className="h-8 w-8" />
                <h3 className="text-xl font-bold">EcoShop</h3>
              </div>
              <p className="text-green-100">Making sustainable living accessible to everyone.</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-green-100">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Products</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-green-100">
                <li><a href="#" className="hover:text-white">FAQ</a></li>
                <li><a href="#" className="hover:text-white">Shipping</a></li>
                <li><a href="#" className="hover:text-white">Returns</a></li>
                <li><a href="#" className="hover:text-white">Size Guide</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Newsletter</h4>
              <p className="text-green-100 mb-4">Subscribe for eco-tips and exclusive offers</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded-l-lg text-gray-800"
                />
                <button className="bg-green-600 px-4 py-2 rounded-r-lg hover:bg-green-700 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-green-700 mt-8 pt-8 text-center text-green-100">
            <p>&copy; 2025 EcoShop. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ProductListPage;