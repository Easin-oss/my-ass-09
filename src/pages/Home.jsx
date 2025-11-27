import React from 'react';
import HeroSlider from '../components/sections/HeroSlider';
import ServicesSection from '../components/sections/ServicesSection';
import WinterTips from '../components/sections/WinterTips';
import ExpertVets from '../components/sections/ExpertVets';
import WinterProducts from '../components/sections/WinterProducts';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Slider */}
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <HeroSlider />
        </div>
      </section>

      {/* Popular Services */}
      <ServicesSection limit={3} showViewAll={true} />

      {/* Winter Care Tips */}
      <WinterTips />

      {/* Expert Vets */}
      <ExpertVets />

      {/* Winter Products */}
      <WinterProducts />

      {/* Newsletter Section */}
      <section className="py-16 bg-gray-800 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-aos="fade-up">
            Stay Updated with Winter Pet Care Tips
          </h2>
          <p className="text-lg text-gray-300 mb-8" data-aos="fade-up" data-aos-delay="100">
            Subscribe to our newsletter for seasonal pet care advice, exclusive offers, and expert insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" data-aos="fade-up" data-aos-delay="200">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors duration-200">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;