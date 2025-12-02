import { useState, useRef, useEffect } from 'react';
import { useCart } from '../context/CartContext';

const ReturnPolicy = () => {
  const { setIsCartOpen } = useCart();
  const [isReturnInfoOpen, setIsReturnInfoOpen] = useState(false);
  const returnInfoRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (returnInfoRef.current && !returnInfoRef.current.contains(event.target)) {
        setIsReturnInfoOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const returnFeatures = [
    { 
      title: '30-Day Return Window', 
      description: 'Return eligible items within 30 days of delivery',
      icon: '📅',
      color: 'blue'
    },
    { 
      title: 'Free Doorstep Pickup', 
      description: 'We pick up returns from your doorstep at no extra cost',
      icon: '🚚',
      color: 'green'
    },
    { 
      title: 'Instant Approval', 
      description: 'Get instant approval for eligible products',
      icon: '⚡',
      color: 'yellow'
    },
    { 
      title: 'Real-Time Tracking', 
      description: 'Track your return status in real-time',
      icon: '📍',
      color: 'purple'
    },
  ];

  const returnOptions = [
    { 
      name: 'Full Refund', 
      icon: '💰', 
      description: 'Get your money back to original payment method',
      time: '5-7 business days'
    },
    { 
      name: 'Exchange', 
      icon: '🔄', 
      description: 'Exchange for a different size, color, or product',
      time: 'New item shipped within 2-3 days'
    },
    { 
      name: 'Store Credit', 
      icon: '🎁', 
      description: 'Get store credit for future purchases',
      time: 'Instant credit to your account'
    },
  ];

  const conditionRequirements = [
    { requirement: 'Product must be unused and in original condition', icon: '✓' },
    { requirement: 'Original packaging and tags should be intact', icon: '✓' },
    { requirement: 'All accessories and free items included', icon: '✓' },
    { requirement: 'Proof of purchase required', icon: '✓' },
  ];

  const returnProcess = [
    { step: 1, title: 'Request Return', description: 'Initiate return request from your orders page' },
    { step: 2, title: 'Get Approval', description: 'Instant approval for eligible products' },
    { step: 3, title: 'Schedule Pickup', description: 'Free doorstep pickup scheduled at your convenience' },
    { step: 4, title: 'Track Status', description: 'Real-time tracking of your return status' },
    { step: 5, title: 'Get Refund', description: 'Automatic refund processed once item is received' },
  ];

  return (
    <div className="relative" ref={returnInfoRef}>
      <button
        onClick={() => setIsReturnInfoOpen(!isReturnInfoOpen)}
        className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition flex items-center space-x-2 font-semibold text-lg shadow-lg"
      >
        <span>↩️</span>
        <span>Easy Returns</span>
        <span className="text-sm">▼</span>
      </button>
      {isReturnInfoOpen && (
        <div className="absolute left-0 mt-2 w-[500px] max-w-[90vw] bg-white rounded-lg shadow-xl border border-gray-200 p-6 z-50 max-h-[90vh] overflow-y-auto">
          <div className="space-y-5">
            <div className="border-b pb-3">
              <h3 className="font-bold text-xl text-gray-800 mb-2 flex items-center gap-2">
                <span>↩️</span>
                Easy Return Policy
              </h3>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                  ✓ 30-Day Returns
                </span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                  🚚 Free Pickup
                </span>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-semibold">
                  ⚡ Instant Approval
                </span>
              </div>
            </div>

            {/* Return Features */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <span>✨</span>
                Key Features
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {returnFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <span className="text-xl">{feature.icon}</span>
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-gray-800">{feature.title}</p>
                      <p className="text-xs text-gray-600 mt-1">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Return Options */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <span>🎯</span>
                Return Options
              </h4>
              <div className="space-y-2">
                {returnOptions.map((option, index) => (
                  <div key={index} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{option.icon}</span>
                      <div className="flex-1">
                        <p className="font-semibold text-sm text-gray-800">{option.name}</p>
                        <p className="text-xs text-gray-600 mt-1">{option.description}</p>
                        <p className="text-xs text-blue-600 mt-1 font-semibold">⏱️ {option.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Return Process */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <span>📋</span>
                Return Process
              </h4>
              <div className="space-y-2">
                {returnProcess.map((step) => (
                  <div key={step.step} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                      {step.step}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-gray-800">{step.title}</p>
                      <p className="text-xs text-gray-600 mt-1">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Product Condition Requirements */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <span>📝</span>
                Product Condition Requirements
              </h4>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <ul className="space-y-2">
                  {conditionRequirements.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-green-600 font-bold">{item.icon}</span>
                      <span>{item.requirement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Trust Message */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-green-600 font-bold text-xl">✓</span>
                <p className="font-semibold text-green-800">Hassle-Free Returns Guaranteed</p>
              </div>
              <p className="text-xs text-green-700 text-center">
                Our automated system processes refunds instantly once your return is received. 
                Track everything in real-time for complete transparency.
              </p>
            </div>

            <div className="pt-3 border-t">
              <button
                onClick={() => {
                  setIsCartOpen(true);
                  setIsReturnInfoOpen(false);
                }}
                className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition font-semibold"
              >
                Start Shopping with Confidence
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReturnPolicy;

