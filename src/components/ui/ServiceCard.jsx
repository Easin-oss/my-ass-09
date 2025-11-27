import React from 'react';
import { Link } from 'react-router-dom';

const ServiceCard = ({ service }) => {
  // Safety check: if service data is missing, don't render anything (or render a placeholder)
  if (!service) return null;

  // Destructure with fallbacks for safety
  const { 
    image, 
    serviceName, 
    price, 
    rating, 
    description, 
    category, 
    slotsAvailable, 
    serviceId, 
    id 
  } = service;

  return (
    <div 
      className="card group hover:scale-105 transition-transform duration-300 bg-white rounded-xl shadow-md overflow-hidden"
      data-aos="fade-up"
    >
      <div className="relative overflow-hidden">
        <img 
          src={image || 'https://via.placeholder.com/400x300?text=No+Image'} 
          alt={serviceName || 'Service'}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-blue-500 text-white px-2 py-1 rounded-full text-sm font-semibold">
          ${price || 0}
        </div>
        <div className="absolute top-3 left-3 bg-green-500 text-white px-2 py-1 rounded-full text-sm font-semibold flex items-center">
          ⭐ {rating || 'N/A'}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-gray-800 line-clamp-1">
            {serviceName || 'Untitled Service'}
          </h3>
        </div>
        
        <p className="text-gray-600 mb-4 line-clamp-2">
          {description || 'No description available.'}
        </p>
        
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {category || 'General'}
          </span>
          <span className="text-sm text-gray-500">
            {slotsAvailable ?? 0} slots left
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-green-600">
            ${price || 0}
          </span>
          {/* Support both 'serviceId' and 'id' just in case data formats vary */}
          <Link 
            to={`/services/${serviceId || id}`}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200 font-medium"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;