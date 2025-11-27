import React from 'react'
import { Link } from 'react-router-dom'
import ServiceCard from '../ui/ServiceCard'
import servicesData from '../../../data/services.json'

const ServicesSection = ({ limit = 6, showViewAll = true }) => {
  const displayedServices = servicesData.slice(0, limit)

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Popular Winter Care Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our curated winter care services to keep your pets warm, healthy, and happy during the cold season.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {displayedServices.map((service, index ) => (
            <ServiceCard key={service.serviceId} service={service} />
          ))}
        </div>

        {showViewAll && (
          <div className="text-center" data-aos="fade-up">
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
  )
}

export default ServicesSection;