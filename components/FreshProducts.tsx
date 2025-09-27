'use client';
import { useState } from 'react';

const products = [
  {
    id: 1,
    name: 'Mushroom',
    price: '$2.3/kg',
    image: '🍄',
    category: 'vegetables',
  },
  {
    id: 2,
    name: 'Mustard',
    price: '$1.3/kg',
    image: '🥬',
    category: 'vegetables',
  },
  {
    id: 3,
    name: 'Orange',
    price: '$4.2/kg',
    image: '🍊',
    category: 'fruits',
  },
  {
    id: 4,
    name: 'Pomegranate',
    price: '$11.2/kg',
    image: '🌰',
    category: 'fruits',
  },
  {
    id: 5,
    name: 'Kiwi',
    price: '$5.1/kg',
    image: '🥝',
    category: 'fruits',
  },
  {
    id: 6,
    name: 'Coconut',
    price: '$6.3/kg',
    image: '🥥',
    category: 'fruits',
  },
  {
    id: 7,
    name: 'Guava',
    price: '$2.9/kg',
    image: '🍈',
    category: 'fruits',
  },
  {
    id: 8,
    name: 'Eggplant',
    price: '$1.9/kg',
    image: '🍆',
    category: 'vegetables',
  },
];

const categories = [
  { id: 'all', name: 'All' },
  { id: 'fruits', name: 'Fruits' },
  { id: 'vegetables', name: 'Vegetables' },
  { id: 'salad', name: 'Salad' },
];

export default function FreshProducts() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [cart, setCart] = useState([]);

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter(product => product.category === activeCategory);

  const addToCart = productId => {
    setCart(prev => [...prev, productId]);
    
  };

  const isInCart = productId => cart.includes(productId);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Our Fresh Products
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We pride ourselves on offering a wide variety of fresh and flavorful
            fruits, vegetables, and salad ingredients.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-12">
          <div className="flex space-x-2 bg-white rounded-lg p-1 shadow-sm">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  activeCategory === category.id
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden group"
            >
              {/* Product Image */}
              <div className="bg-gray-100 h-48 flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                <span className="text-6xl">{product.image}</span>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-1">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{product.price}</p>

                {/* Add to Cart Button */}
                <button
                  onClick={() => addToCart(product.id)}
                  disabled={isInCart(product.id)}
                  className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
                    isInCart(product.id)
                      ? 'bg-green-100 text-green-800 border border-green-200'
                      : activeCategory === 'all' && product.name === 'Mustard'
                      ? 'bg-orange-500 text-white hover:bg-orange-600'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
                  }`}
                >
                  {isInCart(product.id) ? '✓ Added' : 'Add to cart'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No products found in this category.</p>
          </div>
        )}

        {/* Cart Summary */}
        {cart.length > 0 && (
          <div className="fixed bottom-6 right-6 bg-orange-500 text-white px-6 py-3 rounded-full shadow-lg">
            Cart: {cart.length} item{cart.length !== 1 ? 's' : ''}
          </div>
        )}
      </div>
    </div>
  );
}
