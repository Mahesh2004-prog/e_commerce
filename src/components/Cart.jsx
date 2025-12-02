import { useCart, SHIPPING_OPTIONS, FREE_SHIPPING_THRESHOLD } from '../context/CartContext';

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    getCartTotal,
    clearCart,
    isCartOpen,
    setIsCartOpen,
    selectedShipping,
    setSelectedShipping,
    getSubtotal,
    getShippingCost,
    getTotalWithShipping,
    isEligibleForFreeShipping,
    getAmountNeededForFreeShipping,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-end sm:justify-center"
      onClick={() => setIsCartOpen(false)}
    >
      <div
        className="bg-white w-full sm:w-96 h-[90vh] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Shopping Cart</h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <span className="text-6xl mb-4">🛒</span>
              <p className="text-lg">Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center space-x-4 bg-gray-50 p-3 rounded-lg">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{item.name}</h3>
                    <p className="text-blue-600 font-bold">${item.price.toFixed(2)}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 bg-gray-300 rounded flex items-center justify-center hover:bg-gray-400"
                      >
                        −
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 bg-gray-300 rounded flex items-center justify-center hover:bg-gray-400"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700 text-xl"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="border-t p-4 space-y-4 overflow-y-auto">
            {/* Free Shipping Progress */}
            {!isEligibleForFreeShipping() && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-blue-800">
                    Add ${getAmountNeededForFreeShipping().toFixed(2)} more for free shipping!
                  </span>
                  <span className="text-xs text-blue-600">
                    ${getSubtotal().toFixed(2)} / ${FREE_SHIPPING_THRESHOLD}
                  </span>
                </div>
                <div className="w-full bg-blue-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min((getSubtotal() / FREE_SHIPPING_THRESHOLD) * 100, 100)}%`
                    }}
                  ></div>
                </div>
              </div>
            )}

            {/* Free Shipping Badge */}
            {isEligibleForFreeShipping() && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <span className="text-green-600 font-bold">✓</span>
                  <span className="text-green-800 font-semibold">Free Shipping Available!</span>
                </div>
                <p className="text-xs text-green-700 text-center">
                  Estimated delivery: {(() => {
                    const selectedOption = SHIPPING_OPTIONS[selectedShipping];
                    const deliveryDate = new Date();
                    deliveryDate.setDate(deliveryDate.getDate() + selectedOption.days);
                    return deliveryDate.toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      month: 'short', 
                      day: 'numeric' 
                    });
                  })()}
                </p>
              </div>
            )}

            {/* Shipping Options */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-800">Shipping Options</h3>
                {isEligibleForFreeShipping() && (
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded font-semibold">
                    🚚 Free Shipping
                  </span>
                )}
              </div>
              {Object.entries(SHIPPING_OPTIONS).map(([key, option]) => (
                <label
                  key={key}
                  className={`flex items-center justify-between p-3 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedShipping === key
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      value={key}
                      checked={selectedShipping === key}
                      onChange={(e) => setSelectedShipping(e.target.value)}
                      className="w-4 h-4 text-blue-600"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-800">{option.name}</span>
                        {option.badge && (
                          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                            {option.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-600">
                        Estimated delivery: {(() => {
                          const deliveryDate = new Date();
                          deliveryDate.setDate(deliveryDate.getDate() + option.days);
                          return deliveryDate.toLocaleDateString('en-US', { 
                            weekday: 'short', 
                            month: 'short', 
                            day: 'numeric' 
                          });
                        })()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    {isEligibleForFreeShipping() ? (
                      <span className="text-green-600 font-bold">FREE</span>
                    ) : (
                      <span className="font-semibold text-gray-800">${option.cost.toFixed(2)}</span>
                    )}
                  </div>
                </label>
              ))}
            </div>

            {/* Cost Breakdown */}
            <div className="border-t pt-3 space-y-2">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal:</span>
                <span>${getSubtotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Shipping:</span>
                <span>
                  {isEligibleForFreeShipping() ? (
                    <span className="text-green-600 font-semibold">FREE</span>
                  ) : (
                    `$${getShippingCost().toFixed(2)}`
                  )}
                </span>
              </div>
              <div className="flex justify-between items-center text-xl font-bold pt-2 border-t">
                <span>Total:</span>
                <span className="text-blue-600">${getTotalWithShipping().toFixed(2)}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-2">
              <button
                onClick={clearCart}
                className="w-full py-2 text-red-600 border-2 border-red-600 rounded-lg hover:bg-red-50 transition"
              >
                Clear Cart
              </button>
              <button
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold flex items-center justify-center gap-2"
              >
                <span>Proceed to Checkout</span>
                <span>→</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;



