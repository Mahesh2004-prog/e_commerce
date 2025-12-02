import { useState, useRef, useEffect } from 'react';
import { useCart } from '../context/CartContext';

const Help = () => {
  const { setIsCartOpen } = useCart();
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const helpRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (helpRef.current && !helpRef.current.contains(event.target)) {
        setIsHelpOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const helpCategories = [
    { 
      title: 'Orders & Shipping', 
      icon: '📦', 
      description: 'Track orders, shipping info, delivery updates',
      topics: ['Order Status', 'Shipping Options', 'Delivery Tracking', 'Order Cancellation']
    },
    { 
      title: 'Returns & Refunds', 
      icon: '↩️', 
      description: 'Return process, refunds, exchanges',
      topics: ['Return Request', 'Refund Status', 'Exchange Products', 'Return Policy']
    },
    { 
      title: 'Payment & Billing', 
      icon: '💳', 
      description: 'Payment methods, billing, payment issues',
      topics: ['Payment Methods', 'Billing Questions', 'Payment Failed', 'Refund Processing']
    },
    { 
      title: 'Account & Profile', 
      icon: '👤', 
      description: 'Account settings, profile, login issues',
      topics: ['Account Settings', 'Password Reset', 'Profile Update', 'Login Help']
    },
  ];

  const supportOptions = [
    { 
      name: 'Live Chat', 
      icon: '💬', 
      description: 'Chat with our support team instantly',
      availability: 'Available 24/7',
      action: 'Start Chat'
    },
    { 
      name: 'Email Support', 
      icon: '📧', 
      description: 'Send us an email, we\'ll respond within 24 hours',
      availability: 'Response within 24h',
      action: 'Send Email'
    },
    { 
      name: 'Phone Support', 
      icon: '📞', 
      description: 'Call us for immediate assistance',
      availability: 'Mon-Sun 9AM-9PM',
      action: 'Call Now'
    },
  ];

  const faqTopics = [
    { question: 'How do I track my order?', answer: 'You can track your order from your account dashboard or using the tracking number sent to your email.' },
    { question: 'What is your return policy?', answer: 'We offer 30-day returns with free doorstep pickup. Items must be unused and in original packaging.' },
    { question: 'What payment methods do you accept?', answer: 'We accept credit/debit cards, UPI, digital wallets, and net banking through secure payment gateways.' },
    { question: 'How long does shipping take?', answer: 'Standard shipping takes 5 days, Fast shipping takes 3 days, and Express shipping takes 1 day.' },
    { question: 'Is my payment information secure?', answer: 'Yes, all payments are processed through encrypted channels. We never store your card details.' },
  ];

  const quickGuides = [
    { title: 'How to Place an Order', steps: ['Browse products', 'Add to cart', 'Select shipping', 'Complete payment'] },
    { title: 'How to Return an Item', steps: ['Go to My Orders', 'Select item to return', 'Choose return reason', 'Schedule pickup'] },
    { title: 'How to Track Your Order', steps: ['Login to your account', 'Go to My Orders', 'Click on order', 'View tracking details'] },
    { title: 'How to Update Profile', steps: ['Go to Account Settings', 'Edit your information', 'Save changes', 'Verify email if needed'] },
  ];

  return (
    <div className="relative" ref={helpRef}>
      <button
        onClick={() => setIsHelpOpen(!isHelpOpen)}
        className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition flex items-center space-x-2 font-semibold text-lg shadow-lg"
      >
        <span>HELP</span>
        <span className="text-sm">▼</span>
      </button>
      {isHelpOpen && (
        <div className="absolute left-0 mt-2 w-[600px] max-w-[90vw] bg-white rounded-lg shadow-xl border border-gray-200 p-6 z-50 max-h-[90vh] overflow-y-auto">
          <div className="space-y-5">
            <div className="border-b pb-3">
              <h3 className="font-bold text-xl text-gray-800 mb-2 flex items-center gap-2">
                <span>❓</span>
                Help & Support Center
              </h3>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                  ✓ 24/7 Available
                </span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                  💬 Instant Support
                </span>
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-semibold">
                  📚 Step-by-Step Guides
                </span>
              </div>
            </div>

            {/* Support Options */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <span>💬</span>
                Get Support
              </h4>
              <div className="grid grid-cols-1 gap-2">
                {supportOptions.map((option, index) => (
                  <div key={index} className="p-4 bg-blue-50 rounded-lg border border-blue-200 hover:bg-blue-100 transition cursor-pointer">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <span className="text-2xl">{option.icon}</span>
                        <div className="flex-1">
                          <p className="font-semibold text-gray-800">{option.name}</p>
                          <p className="text-xs text-gray-600 mt-1">{option.description}</p>
                          <p className="text-xs text-blue-600 mt-1 font-semibold">⏱️ {option.availability}</p>
                        </div>
                      </div>
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-xs font-semibold whitespace-nowrap">
                        {option.action}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Help Categories */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <span>📋</span>
                Help by Category
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {helpCategories.map((category, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition cursor-pointer">
                    <div className="flex items-start gap-2 mb-2">
                      <span className="text-xl">{category.icon}</span>
                      <div className="flex-1">
                        <p className="font-semibold text-sm text-gray-800">{category.title}</p>
                        <p className="text-xs text-gray-600 mt-1">{category.description}</p>
                      </div>
                    </div>
                    <div className="mt-2 space-y-1">
                      {category.topics.map((topic, topicIndex) => (
                        <div key={topicIndex} className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1">
                          <span>•</span>
                          <span>{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Guides */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <span>📚</span>
                Step-by-Step Guides
              </h4>
              <div className="space-y-2">
                {quickGuides.map((guide, index) => (
                  <div key={index} className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <p className="font-semibold text-sm text-gray-800 mb-2">{guide.title}</p>
                    <ol className="list-decimal list-inside space-y-1 text-xs text-gray-700">
                      {guide.steps.map((step, stepIndex) => (
                        <li key={stepIndex}>{step}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <span>❓</span>
                Frequently Asked Questions
              </h4>
              <div className="space-y-2">
                {faqTopics.map((faq, index) => (
                  <div key={index} className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                    <p className="font-semibold text-sm text-gray-800 mb-1">{faq.question}</p>
                    <p className="text-xs text-gray-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Troubleshooting Tips */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <span>🔧</span>
                Troubleshooting Tips
              </h4>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Clear your browser cache if pages aren't loading properly</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Check your internet connection if payment fails</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Verify your email address for order confirmations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Ensure your card has sufficient funds before payment</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Trust Message */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-green-600 font-bold text-xl">✓</span>
                <p className="font-semibold text-green-800">We're Here to Help!</p>
              </div>
              <p className="text-xs text-green-700 text-center">
                Our support team is available 24/7 to assist you with any questions or issues. 
                Get personalized help based on your needs for a smooth shopping experience.
              </p>
            </div>

            <div className="pt-3 border-t">
              <button
                onClick={() => {
                  setIsCartOpen(true);
                  setIsHelpOpen(false);
                }}
                className="w-full bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 transition font-semibold"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Help;

