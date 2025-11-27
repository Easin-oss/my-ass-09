import React from 'react'
import { Link } from 'react-router-dom'

const ServiceCard = ({ service }) => {
  return (
    <div 
      className="card group hover:scale-105 transition-transform duration-300"
      data-aos="fade-up"
    >
      <div className="relative overflow-hidden">
        <img 
          src={service.image} 
          alt={service.serviceName}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-blue-500 text-white px-2 py-1 rounded-full text-sm font-semibold">
          ${service.price}
        </div>
        <div className="absolute top-3 left-3 bg-green-500 text-white px-2 py-1 rounded-full text-sm font-semibold flex items-center">
          ⭐ {service.rating}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-gray-800 line-clamp-1">
            {service.serviceName}
          </h3>
        </div>
        
        <p className="text-gray-600 mb-4 line-clamp-2">
          {service.description}
        </p>
        
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {service.category}
          </span>
          <span className="text-sm text-gray-500">
            {service.slotsAvailable} slots left
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-green-600">
            ${service.price}
          </span>
          <Link 
            to={`/services/${service.serviceId}`}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200 font-medium"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ServiceCard