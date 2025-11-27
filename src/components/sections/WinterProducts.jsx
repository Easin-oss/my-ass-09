import React from 'react';
import winterProductsData from '../../data/WinterProducts.json';

const WinterProducts = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-purple-500 to-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Winter Essentials Shop
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Discover our curated collection of winter pet products to keep your furry friends warm and safe
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {winterProductsData?.map((product, index) => (
            <div 
              key={product.id}
              className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-opacity-20 transition-all duration-300 hover:scale-105"
              data-aos="flip-up"
              data-aos-delay={index * 150}
            >
              <img 
                src={product.image} 
                alt={product.name}
                className="w-20 h-20 mx-auto mb-4 object-cover rounded-lg"
              />
              <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
              <p className="text-blue-200 font-bold text-xl mb-3">${product.price}</p>
              <p className="text-sm opacity-90 mb-4 line-clamp-2">{product.description}</p>
              
              <div className="space-y-1">
                {/* FIX: Added optional chaining here to prevent crash if features are missing */}
                {product.features?.map((feature, idx) => (
                  <span 
                    key={idx}
                    className="block text-xs bg-white bg-opacity-20 rounded px-2 py-1"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center" data-aos="zoom-in">
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg">
            Shop Winter Collection
          </button>
        </div>
      </div>
    </section>
  );
};

export default WinterProducts;