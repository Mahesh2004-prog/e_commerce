import { useState, useRef, useEffect } from 'react';
import { useCart, SHIPPING_OPTIONS, FREE_SHIPPING_THRESHOLD } from '../context/CartContext';

const ShippingInfo = () => {
  const { 
    getSubtotal, 
    isEligibleForFreeShipping, 
    getAmountNeededForFreeShipping,
    setIsCartOpen 
  } = useCart();
  const [isShippingInfoOpen, setIsShippingInfoOpen] = useState(false);
  const shippingInfoRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (shippingInfoRef.current && !shippingInfoRef.current.contains(event.target)) {
        setIsShippingInfoOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={shippingInfoRef}>
      <button
        onClick={() => setIsShippingInfoOpen(!isShippingInfoOpen)}
        className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition flex items-center space-x-2 font-semibold text-lg shadow-lg"
      >
        <span>🚚</span>
        <span>Fast Shipping</span>
        <span className="text-sm">▼</span>
      </button>
      {isShippingInfoOpen && (
        <div className="absolute left-0 mt-2 w-96 bg-white rounded-lg shadow-xl border border-gray-200 p-6 z-50">
          <div className="space-y-4">
            <div className="border-b pb-3">
              <h3 className="font-bold text-xl text-gray-800 mb-2 flex items-center gap-2">
                <span>🚚</span>
                Shipping Information
              </h3>
              <p className="text-sm text-gray-600">
                Free shipping on orders over ${FREE_SHIPPING_THRESHOLD}
              </p>
            </div>

            {/* Current Cart Status */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              {isEligibleForFreeShipping() ? (
                <div className="flex items-center gap-2">
                  <span className="text-green-600 font-bold text-xl">✓</span>
                  <div>
                    <p className="font-semibold text-green-800">Free Shipping Available!</p>
                    <p className="text-xs text-green-700">Your order qualifies for free shipping</p>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-sm font-semibold text-blue-800 mb-2">
                    Add ${getAmountNeededForFreeShipping().toFixed(2)} more for free shipping!
                  </p>
                  <div className="w-full bg-blue-200 rounded-full h-2.5">
                    <div
                      className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.min((getSubtotal() / FREE_SHIPPING_THRESHOLD) * 100, 100)}%`
                      }}
                    ></div>
                  </div>
                  <p className="text-xs text-blue-600 mt-2">
                    ${getSubtotal().toFixed(2)} / ${FREE_SHIPPING_THRESHOLD}
                  </p>
                </div>
              )}
            </div>

            {/* Shipping Options */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Shipping Options:</h4>
              <div className="space-y-2">
                {Object.entries(SHIPPING_OPTIONS).map(([key, option]) => {
                  const deliveryDate = new Date();
                  deliveryDate.setDate(deliveryDate.getDate() + option.days);
                  return (
                    <div key={key} className="flex items-start justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-gray-800">{option.name}</span>
                          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded font-semibold">
                            {option.badge}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600">
                          Estimated delivery: {deliveryDate.toLocaleDateString('en-US', { 
                            weekday: 'long', 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </p>
                      </div>
                      <div className="text-right">
                        {isEligibleForFreeShipping() ? (
                          <span className="text-green-600 font-bold">FREE</span>
                        ) : (
                          <span className="text-sm font-semibold text-gray-800">
                            ${option.cost.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t">
              <button
                onClick={() => {
                  setIsCartOpen(true);
                  setIsShippingInfoOpen(false);
                }}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                View Cart & Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShippingInfo;

