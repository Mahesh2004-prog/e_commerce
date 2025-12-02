import { useState, useMemo } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import ProductModal from './components/ProductModal';
import Cart from './components/Cart';
import { getMenProducts, getWomenProducts, getProductsByCategory, products } from './data/products';

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showFilteredView, setShowFilteredView] = useState(false);

  const handleViewDetails = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    // Show filtered view if there's a search term or a selected category
    if (term.length > 0 || selectedCategory !== null) {
      setShowFilteredView(true);
    } else {
      setShowFilteredView(false);
    }
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    // Show filtered view if category is selected or there's a search term
    if (category !== null || searchTerm.length > 0) {
      setShowFilteredView(true);
      // Scroll to filtered products section
      setTimeout(() => {
        const element = document.getElementById('filtered-products');
        if (element) {
          const headerOffset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 100);
    } else {
      setShowFilteredView(false);
    }
  };

  // Filter products based on search and category
  const filteredProducts = useMemo(() => {
    let result = products;

    // Apply category filter
    if (selectedCategory) {
      result = getProductsByCategory(selectedCategory);
    }

    // Apply search filter
    if (searchTerm.trim()) {
      result = result.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return result;
  }, [searchTerm, selectedCategory]);

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        {/* Shipping Banner */}
        <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white py-2 px-4">
          <div className="container mx-auto flex items-center justify-center gap-2 text-sm font-semibold">
            <span>🚚</span>
            <span>Fast Shipping Available</span>
            <span className="hidden md:inline">•</span>
            <span className="hidden md:inline">Free shipping on orders over $50</span>
          </div>
        </div>
        <Header onSearch={handleSearch} onCategorySelect={handleCategorySelect} searchValue={searchTerm} />
        <main className="container mx-auto px-4 py-8">
          {/* Filtered Products Section */}
          {showFilteredView && (
            <section id="filtered-products" className="mb-16 scroll-mt-20">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-800">
                      {selectedCategory ? `${selectedCategory} Products` : 'Search Results'}
                    </h2>
                    {searchTerm && (
                      <p className="text-gray-600 mt-1">
                        Searching for: <span className="font-semibold">"{searchTerm}"</span>
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-gray-500">({filteredProducts.length} items)</span>
                    <button
                      onClick={() => {
                        setSearchTerm('');
                        setSelectedCategory(null);
                        setShowFilteredView(false);
                      }}
                      className="text-blue-600 hover:text-blue-800 text-sm underline"
                    >
                      Clear Filters
                    </button>
                  </div>
                </div>
                {filteredProducts.length > 0 ? (
                  <ProductGrid products={filteredProducts} onViewDetails={handleViewDetails} />
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
                    <button
                      onClick={() => {
                        setSearchTerm('');
                        setSelectedCategory(null);
                        setShowFilteredView(false);
                      }}
                      className="mt-4 text-blue-600 hover:text-blue-800 underline"
                    >
                      Clear filters and view all products
                    </button>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Home Section */}
          {!showFilteredView && (
            <section id="home" className="mb-16 scroll-mt-20">
            <div className="mb-12 text-center">
              <h2 className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3">
                Welcome to ShopHub
              </h2>
              <p className="text-gray-600 text-xl font-light">Discover amazing fashion at great prices</p>
            </div>
            
            {/* Modern Collection Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {/* Men's Collection Card */}
              <div 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('men').scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="group relative overflow-hidden rounded-2xl cursor-pointer transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl"
              >
                {/* Background Image with Overlay */}
                <div className="relative h-96 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=600&fit=crop" 
                    alt="Men's Collection" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  
                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
                    <div className="transform transition-all duration-500 group-hover:translate-y-0 translate-y-2">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-3xl font-bold">👔</span>
                        <span className="text-xs font-semibold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">
                          New Arrivals
                        </span>
                      </div>
                      <h3 className="text-4xl font-bold mb-2">Men's Collection</h3>
                      <p className="text-lg text-gray-200 mb-4">Shop the latest trends for men</p>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <span className="text-sm font-semibold">Explore Collection</span>
                        <span className="text-xl">→</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all duration-500"></div>
                  <div className="absolute bottom-4 left-4 w-16 h-16 bg-blue-500/20 rounded-full blur-xl group-hover:bg-blue-500/30 transition-all duration-500"></div>
                </div>
              </div>

              {/* Women's Collection Card */}
              <div 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('women').scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="group relative overflow-hidden rounded-2xl cursor-pointer transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl"
              >
                {/* Background Image with Overlay */}
                <div className="relative h-96 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&h=600&fit=crop" 
                    alt="Women's Collection" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  
                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
                    <div className="transform transition-all duration-500 group-hover:translate-y-0 translate-y-2">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-3xl font-bold">👗</span>
                        <span className="text-xs font-semibold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">
                          New Arrivals
                        </span>
                      </div>
                      <h3 className="text-4xl font-bold mb-2">Women's Collection</h3>
                      <p className="text-lg text-gray-200 mb-4">Discover elegant fashion for women</p>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <span className="text-sm font-semibold">Explore Collection</span>
                        <span className="text-xl">→</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all duration-500"></div>
                  <div className="absolute bottom-4 left-4 w-16 h-16 bg-pink-500/20 rounded-full blur-xl group-hover:bg-pink-500/30 transition-all duration-500"></div>
                </div>
              </div>
            </div>
          </section>
          )}

          {/* Men's Section */}
          {!showFilteredView && (
          <section id="men" className="mb-16 scroll-mt-20">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-gray-800">Men's Collection</h2>
                <span className="text-gray-500">({getMenProducts().length} items)</span>
              </div>
              <ProductGrid products={getMenProducts()} onViewDetails={handleViewDetails} />
            </div>
          </section>
          )}

          {/* Women's Section */}
          {!showFilteredView && (
          <section id="women" className="mb-16 scroll-mt-20">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-gray-800">Women's Collection</h2>
                <span className="text-gray-500">({getWomenProducts().length} items)</span>
              </div>
              <ProductGrid products={getWomenProducts()} onViewDetails={handleViewDetails} />
            </div>
          </section>
          )}

          {/* About Section */}
          {!showFilteredView && (
          <section id="about" className="mb-16 scroll-mt-20">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">About ShopHub</h2>
              <div className="space-y-4 text-gray-700">
                <p className="text-lg leading-relaxed">
                  Welcome to ShopHub, your one-stop destination for premium electronics and accessories. 
                  We are committed to providing high-quality products at competitive prices.
                </p>
                <p className="leading-relaxed">
                  Our mission is to make technology accessible to everyone by offering a wide range of 
                  products from top brands, all in one convenient place. Whether you're looking for 
                  the latest gadgets or essential accessories, ShopHub has you covered.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-3xl mb-2">🚚</div>
                    <h4 className="font-semibold mb-2">Fast Shipping</h4>
                    <p className="text-sm text-gray-600">Free shipping on orders over $50</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-3xl mb-2">🔒</div>
                    <h4 className="font-semibold mb-2">Secure Payment</h4>
                    <p className="text-sm text-gray-600">Your transactions are safe and secure</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-3xl mb-2">↩️</div>
                    <h4 className="font-semibold mb-2">Easy Returns</h4>
                    <p className="text-sm text-gray-600">30-day return policy on all items</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          )}
        </main>

        <ProductModal
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
        <Cart />
      </div>
    </CartProvider>
  );
}

export default App;