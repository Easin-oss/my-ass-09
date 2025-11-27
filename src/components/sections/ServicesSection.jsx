import React from 'react';
import { Link } from 'react-router-dom';

// Import services data correctly
import servicesData from '../../data/services.json';

// Simple ServiceCard component
const ServiceCard = ({ service }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img 
        src={service.image} 
        alt={service.serviceName}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-gray-800">{service.serviceName}</h3>
          <div className="flex items-center bg-blue-100 text-blue-800 px-2 py-1 rounded">
            <span>⭐ {service.rating}</span>
          </div>
        </div>
        <p className="text-gray-600 mb-4 line-clamp-2">{service.description}</p>
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {service.category}
          </span>
          <span className="text-sm text-gray-500">
            {service.slotsAvailable} slots left
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-green-600">${service.price}</span>
          <Link 
            to={`/services/${service.serviceId}`}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

const ServicesSection = ({ limit = 6, showViewAll = true }) => {
  const displayedServices = servicesData.slice(0, limit);

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Popular Winter Care Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our curated winter care services to keep your pets warm, healthy, and happy during the cold season.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {displayedServices.map((service) => (
            <ServiceCard key={service.serviceId} service={service} />
          ))}
        </div>

        {showViewAll && (
          <div className="text-center">
            <Link 
              to="/services" 
              className="bg-gray-800 text-white px-8 py-3 rounded-lg hover:bg-gray-900 transition-colors duration-200 font-semibold"
            >
              View All Services
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesSection;