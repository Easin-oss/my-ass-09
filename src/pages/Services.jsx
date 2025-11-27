import React, { useState } from 'react'
import ServiceCard from '../components/ui/ServiceCard'
import servicesData from '../../data/services.json'

const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  // Get unique categories
  const categories = ['All', ...new Set(servicesData.map(service => service.category))]

  // Filter services based on category and search term
  const filteredServices = servicesData.filter(service => {
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory
    const matchesSearch = service.serviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12" data-aos="fade-up">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Winter Care Services
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our comprehensive range of winter pet care services to keep your furry friends warm and healthy.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="mb-8" data-aos="fade-up">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            {/* Search Input */}
            <div className="w-full md:w-auto">
              <input
                type="text"
                placeholder="Search services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full md:w-80 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                    selectedCategory === category
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Services Count */}
        <div className="mb-6" data-aos="fade-up">
          <p className="text-gray-600">
            Showing {filteredServices.length} of {servicesData.length} services
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            {searchTerm && ` matching "${searchTerm}"`}
          </p>
        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => (
              <ServiceCard key={service.serviceId} service={service} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12" data-aos="fade-up">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold text-gray-600 mb-2">
              No services found
            </h3>
            <p className="text-gray-500">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}

        {/* Additional Info */}
        <div className="mt-16 bg-blue-50 rounded-2xl p-8" data-aos="fade-up">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Why Choose Our Winter Services?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-4xl mb-4">❄️</div>
                <h3 className="text-xl font-semibold mb-2">Winter Specialized</h3>
                <p className="text-gray-600">Services specifically designed for cold weather conditions</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">👨‍⚕️</div>
                <h3 className="text-xl font-semibold mb-2">Expert Care</h3>
                <p className="text-gray-600">Professional veterinarians and pet care specialists</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">🚚</div>
                <h3 className="text-xl font-semibold mb-2">Convenient Booking</h3>
                <p className="text-gray-600">Easy online booking with flexible scheduling</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Services