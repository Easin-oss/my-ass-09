import { useState, useEffect } from 'react'
import servicesData from '../data/services.json'

export const useServices = () => {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Simulate API call
    const loadServices = async () => {
      try {
        setLoading(true)
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        setServices(servicesData)
        setError(null)
      } catch (err) {
        setError('Failed to load services')
        console.error('Error loading services:', err)
      } finally {
        setLoading(false)
      }
    }

    loadServices()
  }, [])

  const getServiceById = (id) => {
    return services.find(service => service.serviceId === parseInt(id))
  }

  const getServicesByCategory = (category) => {
    if (category === 'All') return services
    return services.filter(service => service.category === category)
  }

  const searchServices = (query) => {
    const lowerQuery = query.toLowerCase()
    return services.filter(service =>
      service.serviceName.toLowerCase().includes(lowerQuery) ||
      service.description.toLowerCase().includes(lowerQuery) ||
      service.providerName.toLowerCase().includes(lowerQuery) ||
      service.category.toLowerCase().includes(lowerQuery)
    )
  }

  return {
    services,
    loading,
    error,
    getServiceById,
    getServicesByCategory,
    searchServices
  }
}