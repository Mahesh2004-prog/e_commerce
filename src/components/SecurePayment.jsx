import { useState, useRef, useEffect } from 'react';
import { useCart } from '../context/CartContext';

const SecurePayment = () => {
  const { setIsCartOpen } = useCart();
  const [isPaymentInfoOpen, setIsPaymentInfoOpen] = useState(false);
  const paymentInfoRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (paymentInfoRef.current && !paymentInfoRef.current.contains(event.target)) {
        setIsPaymentInfoOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const paymentMethods = [
    { name: 'Credit/Debit Cards', icon: '💳', description: 'Visa, Mastercard, Amex, RuPay' },
    { name: 'UPI', icon: '📱', description: 'Google Pay, PhonePe, Paytm, BHIM' },
    { name: 'Digital Wallets', icon: '👛', description: 'Paytm, Amazon Pay, Mobikwik' },
    { name: 'Net Banking', icon: '🏦', description: 'All major banks supported' },
  ];

  const securityFeatures = [
    { 
      title: 'SSL Encryption', 
      description: 'All transactions are encrypted with 256-bit SSL encryption',
      icon: '🔒'
    },
    { 
      title: 'PCI DSS Compliant', 
      description: 'We follow Payment Card Industry Data Security Standards',
      icon: '🛡️'
    },
    { 
      title: 'No Card Storage', 
      description: 'We never store your sensitive card details on our servers',
      icon: '🚫'
    },
    { 
      title: 'Secure Gateways', 
      description: 'All payments processed through trusted payment gateways',
      icon: '✅'
    },
  ];

  return (
    <div className="relative" ref={paymentInfoRef}>
      <button
        onClick={() => setIsPaymentInfoOpen(!isPaymentInfoOpen)}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition flex items-center space-x-2 font-semibold text-lg shadow-lg"
      >
        <span>🔒</span>
        <span>Secure Payment</span>
        <span className="text-sm">▼</span>
      </button>
      {isPaymentInfoOpen && (
        <div className="absolute left-0 mt-2 w-96 bg-white rounded-lg shadow-xl border border-gray-200 p-6 z-50">
          <div className="space-y-4">
            <div className="border-b pb-3">
              <h3 className="font-bold text-xl text-gray-800 mb-2 flex items-center gap-2">
                <span>🔒</span>
                Secure Payment Information
              </h3>
              <div className="flex items-center gap-2 mt-2">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                  ✓ Payment Protected
                </span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                  🔐 Secure Checkout
                </span>
              </div>
            </div>

            {/* Security Features */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <span>🛡️</span>
                Security Features
              </h4>
              <div className="space-y-2">
                {securityFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <span className="text-2xl">{feature.icon}</span>
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-gray-800">{feature.title}</p>
                      <p className="text-xs text-gray-600 mt-1">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Methods */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <span>💳</span>
                Accepted Payment Methods
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {paymentMethods.map((method, index) => (
                  <div key={index} className="p-3 bg-blue-50 rounded-lg border border-blue-200 text-center">
                    <div className="text-2xl mb-1">{method.icon}</div>
                    <p className="font-semibold text-xs text-gray-800">{method.name}</p>
                    <p className="text-xs text-gray-600 mt-1">{method.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust Badges */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-green-600 font-bold text-xl">✓</span>
                <p className="font-semibold text-green-800">Your Payment is 100% Secure</p>
              </div>
              <p className="text-xs text-green-700 text-center">
                All transactions are processed through encrypted channels. Your financial information is never stored or shared.
              </p>
            </div>

            <div className="pt-3 border-t">
              <button
                onClick={() => {
                  setIsCartOpen(true);
                  setIsPaymentInfoOpen(false);
                }}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                Proceed to Secure Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SecurePayment;

