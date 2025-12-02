import { useState, useRef, useEffect } from 'react';
import { useCart, SHIPPING_OPTIONS, FREE_SHIPPING_THRESHOLD } from '../context/CartContext';
import { getAllCategories } from '../data/products';
import ShippingInfo from './ShippingInfo';
import SecurePayment from './SecurePayment';
import ReturnPolicy from './ReturnPolicy';
import Help from './Help';

// Compact button components for header - using full components with compact styling
const CompactShippingButton = () => {
  return (
    <div className="[&_button]:px-3 [&_button]:py-1.5 [&_button]:text-xs [&_button]:text-sm [&_button>span:nth-child(2)]:hidden">
      <ShippingInfo />
    </div>
  );
};

const CompactSecurePaymentButton = () => {
  return (
    <div className="[&_button]:px-3 [&_button]:py-1.5 [&_button]:text-xs [&_button]:text-sm [&_button>span:nth-child(2)]:hidden">
      <SecurePayment />
    </div>
  );
};

const CompactReturnButton = () => {
  return (
    <div className="[&_button]:px-3 [&_button]:py-1.5 [&_button]:text-xs [&_button]:text-sm [&_button>span:nth-child(2)]:hidden">
      <ReturnPolicy />
    </div>
  );
};

const CompactHelpButton = () => {
  return (
    <div className="[&_button]:px-3 [&_button]:py-1.5 [&_button]:text-xs [&_button]:text-sm [&_button>span:nth-child(2)]:hidden">
      <Help />
    </div>
  );
};

const Header = ({ onSearch, onCategorySelect, searchValue = '' }) => {
  const { getCartItemsCount, setIsCartOpen } = useCart();
  const cartCount = getCartItemsCount();
  const [searchTerm, setSearchTerm] = useState(searchValue);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const categoryDropdownRef = useRef(null);
  const categories = getAllCategories();

  // Sync local state with prop when it changes
  useEffect(() => {
    setSearchTerm(searchValue);
  }, [searchValue]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(event.target)) {
        setIsCategoryOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  const handleCategoryClick = (category) => {
    setIsCategoryOpen(false);
    if (onCategorySelect) {
      onCategorySelect(category);
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <button 
              onClick={(e) => handleNavClick(e, 'home')}
              className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition cursor-pointer"
            >
              🛍️ ShopHub
            </button>
          </div>
          
          {/* Search Bar */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <button 
              onClick={(e) => handleNavClick(e, 'home')}
              className="text-gray-700 hover:text-blue-600 transition cursor-pointer"
            >
              Home
            </button>
            <button 
              onClick={(e) => handleNavClick(e, 'men')}
              className="text-gray-700 hover:text-blue-600 transition cursor-pointer"
            >
              Men
            </button>
            <button 
              onClick={(e) => handleNavClick(e, 'women')}
              className="text-gray-700 hover:text-blue-600 transition cursor-pointer"
            >
              Women
            </button>
            <button 
              onClick={(e) => handleNavClick(e, 'about')}
              className="text-gray-700 hover:text-blue-600 transition cursor-pointer"
            >
              About
            </button>
          </nav>

          {/* Category Dropdown */}
          <div className="relative" ref={categoryDropdownRef}>
            <button
              onClick={() => setIsCategoryOpen(!isCategoryOpen)}
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition flex items-center space-x-2"
            >
              <span>📂</span>
              <span className="hidden sm:inline">Category</span>
              <span className="text-xs">▼</span>
            </button>
            {isCategoryOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50 max-h-96 overflow-y-auto">
                <button
                  onClick={() => handleCategoryClick(null)}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 transition text-gray-700"
                >
                  All Categories
                </button>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleCategoryClick(category)}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 transition text-gray-700"
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Policy Buttons and Cart */}
          <div className="flex items-center gap-2">
            {/* Compact Policy Buttons - Desktop */}
            <div className="hidden xl:flex items-center gap-1.5">
              <CompactShippingButton />
              <CompactSecurePaymentButton />
              <CompactReturnButton />
              <CompactHelpButton />
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center space-x-2"
            >
              <span>🛒</span>
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Policy Buttons Below Header (Mobile/Tablet) */}
        <div className="xl:hidden border-t border-gray-200 pt-3 mt-3">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <CompactShippingButton />
            <CompactSecurePaymentButton />
            <CompactReturnButton />
            <CompactHelpButton />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
