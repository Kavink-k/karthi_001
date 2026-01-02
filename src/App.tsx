import { Star, ShoppingCart, Heart, Share2, Shield, Zap, Clock, ThumbsUp } from 'lucide-react';
import { useState } from 'react';

function App() {
  const [mainImageIndex, setMainImageIndex] = useState(0);
  const phoneNumber = '8248850063';
  // Use images from the `public/` folder
  // Files are served from the project root by Vite, so reference them with a leading '/'
  const images = [
        '/WhatsApp Image 2026-01-02 at 10.10.49 PM (1).jpeg',
            '/WhatsApp Image 2026-01-02 at 10.10.48 PM (1).jpeg',
            '/WhatsApp Image 2026-01-02 at 10.10.48 PM (2).jpeg',


    '/WhatsApp Image 2026-01-02 at 10.10.48 PM.jpeg',

    '/WhatsApp Image 2026-01-02 at 10.10.49 PM.jpeg',
  ];

  const handleClaim = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-blue-600 shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShoppingCart className="text-white" size={28} />
            <span className="text-white font-bold text-2xl">KarthiKart</span>
          </div>
          <div className="text-white text-sm">
            <span className="font-semibold">Special Limited Edition</span> 🎁
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-6 min-h-[500px] border-2 border-gray-200 relative overflow-hidden">
                <div className="w-full">
                  {/* Removed title and instruction text as requested */}
                  {/* Main image: show at natural/full size. Allow scrolling if image is larger than container. */}
                  {/* Main image: responsive sizing using viewport units/percent so it adapts on mobile */}
                  <div
                    className="mt-2 w-full rounded-lg overflow-auto bg-gray-50 flex items-center justify-center"
                    style={{ height: '60vh', maxHeight: '70vh' }}
                  >
                    <img
                      src={images[mainImageIndex]}
                      alt={`Photo ${mainImageIndex + 1}`}
                      className="max-w-full max-h-full object-contain"
                      style={{ width: '100%', height: 'auto' }}
                    />
                  </div>
                </div>
              </div>

            <div className="space-y-3">
              {/* Thumbnails: responsive grid and heights using viewport percentages */}
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setMainImageIndex(idx)}
                    className={`relative p-0 rounded cursor-pointer transition overflow-hidden ${
                      mainImageIndex === idx ? 'ring-4 ring-blue-300 bg-blue-50' : 'border-2 border-gray-300 bg-gray-100 hover:bg-gray-200'
                    }`}
                    title={`Image ${idx + 1}`}
                    style={{ height: '10vh', minHeight: '56px' }}
                  >
                    <img src={img} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover rounded" />
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-500 text-center">Click any photo to view</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Premium Boyfriend Material - Limited Edition
              </h1>
              <div className="flex items-center space-x-2 mb-3">
                <div className="flex items-center bg-green-600 text-white px-2 py-1 rounded text-sm font-semibold">
                  4.9 <Star size={14} className="ml-1 fill-white" />
                </div>
                <span className="text-gray-600">1 Rating & 1 Review (Very Exclusive!)</span>
              </div>
              <p className="text-green-600 font-semibold">Special Offer - Available NOW!</p>
            </div>

            <div className="border-t border-b py-4">
              <div className="flex items-baseline space-x-3">
                <span className="text-4xl font-bold text-gray-900">₹0</span>
                <span className="text-2xl text-gray-400 line-through">₹Priceless</span>
                <span className="text-green-600 font-semibold text-lg">100% FREE</span>
              </div>
              <p className="text-sm text-gray-600 mt-2">Includes: Free Delivery, Free Installation, Free Updates Forever!</p>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
              <h3 className="font-bold text-yellow-800 mb-2">🎉 UNBELIEVABLE FEATURES!</h3>
              <ul className="space-y-2 text-sm text-yellow-900">
                <li className="flex items-center space-x-2">
                  <Zap size={16} className="text-yellow-600" />
                  <span><strong>Zero Maintenance Required</strong> - Self-sustaining model!</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Clock size={16} className="text-yellow-600" />
                  <span><strong>24/7 Availability</strong> - Always on standby mode</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Shield size={16} className="text-yellow-600" />
                  <span><strong>Lifetime Warranty</strong> - No questions asked!</span>
                </li>
                <li className="flex items-center space-x-2">
                  <ThumbsUp size={16} className="text-yellow-600" />
                  <span><strong>100% Returnable</strong> - But why would you? 😏</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleClaim}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-6 rounded-lg shadow-lg transition flex items-center justify-center space-x-2 text-lg"
              >
                <ShoppingCart size={24} />
                <span>CLAIM YOUR FREE DEAL</span>
              </button>
              <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 px-6 rounded-lg shadow transition flex items-center justify-center space-x-2 text-lg">
                <Heart size={24} />
                <span>ADD TO WISHLIST</span>
              </button>
            </div>

            <div className="flex space-x-4 pt-4">
              <button className="flex items-center space-x-1 text-blue-600 hover:text-blue-800">
                <Share2 size={20} />
                <span className="text-sm">Share</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-lg border p-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Product Description</h2>
          <div className="prose max-w-none text-gray-700 space-y-4">
            <p className="text-lg">
              Introducing the most revolutionary product in the relationship market - <strong>absolutely FREE</strong> and comes with unlimited entertainment value!
            </p>
            <p>
              This premium model features cutting-edge technology in companionship, with zero hidden costs, zero drama (mostly), and 100% genuine material.
              Why spend money on expensive subscriptions when you can get the deluxe package for FREE?
            </p>
            <p className="font-semibold text-blue-600">
              ⚡ Limited Time Offer: Book now and get a lifetime of dad jokes, spontaneous adventures, and someone who'll actually listen to your day!
            </p>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-lg border p-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Specifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border-b pb-3">
              <span className="text-gray-600">Price</span>
              <p className="font-semibold">₹0 (Yes, ZERO!)</p>
            </div>
            <div className="border-b pb-3">
              <span className="text-gray-600">Maintenance Cost</span>
              <p className="font-semibold">₹0/month (Completely Free!)</p>
            </div>
            <div className="border-b pb-3">
              <span className="text-gray-600">Energy Source</span>
              <p className="font-semibold">Coffee & Your Smile ☕😊</p>
            </div>
            <div className="border-b pb-3">
              <span className="text-gray-600">Battery Life</span>
              <p className="font-semibold">Unlimited (when around you)</p>
            </div>
            <div className="border-b pb-3">
              <span className="text-gray-600">Compatibility</span>
              <p className="font-semibold">100% Compatible with You!</p>
            </div>
            <div className="border-b pb-3">
              <span className="text-gray-600">Return Policy</span>
              <p className="font-semibold">Not applicable (too good to return)</p>
            </div>
            <div className="border-b pb-3">
              <span className="text-gray-600">Special Features</span>
              <p className="font-semibold">Humor, Loyalty, Good Listener</p>
            </div>
            <div className="border-b pb-3">
              <span className="text-gray-600">Availability</span>
              <p className="font-semibold text-green-600">In Stock - Just for You!</p>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-lg border p-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Customer Reviews</h2>
          <div className="space-y-4">
            {/* Mom */}
            <div className="border-b pb-4">
              <div className="flex items-center space-x-2 mb-2">
                <div className="flex">
                  {[1,2,3,4,5].map((i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="font-semibold">Amazing Companion</span>
              </div>
              <p className="text-gray-600 text-sm mb-2">By: Mom</p>
              <p className="text-gray-700">
                "Sweet, reliable, and always there to listen. Such a thoughtful presence — love it!"
              </p>
            </div>

            {/* Dad */}
            <div className="border-b pb-4">
              <div className="flex items-center space-x-2 mb-2">
                <div className="flex">
                  {[1,2,3,4,5].map((i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="font-semibold">Solid Choice</span>
              </div>
              <p className="text-gray-600 text-sm mb-2">By: Dad</p>
              <p className="text-gray-700">
                "Practical, dependable, and surprisingly funny. Gets along with the family very well."
              </p>
            </div>

            {/* Sister */}
            <div className="border-b pb-4">
              <div className="flex items-center space-x-2 mb-2">
                <div className="flex">
                  {[1,2,3,4,5].map((i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="font-semibold">Totally Gets You</span>
              </div>
              <p className="text-gray-600 text-sm mb-2">By: Sister</p>
              <p className="text-gray-700">
                "So much fun and always up for an adventure. Definitely one of the best 'free' finds!"
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg border-2 border-pink-300 p-8 text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">⚠️ FLASH SALE ALERT! ⚠️</h2>
          <p className="text-xl text-gray-700 mb-2">
            This exclusive deal won't last forever!
          </p>
          <p className="text-lg text-gray-600 mb-6">
            Premium quality at ₹0? That's unheard of! Grab this opportunity before someone else does! 😄
          </p>
          <button className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 px-8 rounded-full shadow-lg transition text-lg">
            CLAIM YOUR FREE DEAL NOW! 💝
          </button>
        </div>
      </div>

      <footer className="bg-gray-900 text-white mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">Made with ❤️ for someone special</p>
          <p className="text-sm text-gray-500 mt-2">© 2026 KarthiKart - Where Love is Always Free</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
