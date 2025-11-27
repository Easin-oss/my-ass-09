import React, { useState, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useServices } from '../hooks/useServices';
import toast from 'react-hot-toast';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const ServiceDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { getServiceById, loading } = useServices();
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Safely parse ID
  const service = getServiceById(parseInt(id));

  // Pre-fill user data if available
  useEffect(() => {
    if (user) {
      setBookingForm(prev => ({
        ...prev,
        name: user.displayName || '',
        email: user.email || ''
      }));
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate booking process
    setTimeout(() => {
      toast.success('Service booked successfully! We will contact you soon.');
      setBookingForm({
        name: '',
        email: '',
        phone: '',
        date: '',
        message: ''
      });
      setIsSubmitting(false);
    }, 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Service Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Service Image */}
          <div data-aos="fade-right">
            <img
              src={service.image}
              alt={service.serviceName}
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* Service Info */}
          <div className="flex flex-col justify-center" data-aos="fade-left">
            <div className="mb-4">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                {service.category}
              </span>
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              {service.serviceName}
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              {service.description}
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center text-gray-700">
                <span className="font-semibold w-32">Provider:</span>
                <span>{service.providerName}</span>
              </div>
              <div className="flex items-center text-gray-700">
                <span className="font-semibold w-32">Duration:</span>
                <span>{service.duration}</span>
              </div>
              <div className="flex items-center text-gray-700">
                <span className="font-semibold w-32">Available Slots:</span>
                <span className={`font-semibold ${service.slotsAvailable < 3 ? 'text-red-500' : 'text-green-500'}`}>
                  {service.slotsAvailable} left
                </span>
              </div>
              <div className="flex items-center text-gray-700">
                <span className="font-semibold w-32">Rating:</span>
                <span className="flex items-center">
                  ⭐ {service.rating}/5.0
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="text-3xl font-bold text-green-600">
                  ${service.price}
                </span>
                <span className="text-gray-500 ml-2">per session</span>
              </div>
              <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg font-semibold">
                Popular Choice
              </div>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2" data-aos="fade-up">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Book This Service
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={bookingForm.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={bookingForm.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={bookingForm.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={bookingForm.date}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Message
                  </label>
                  <textarea
                    name="message"
                    value={bookingForm.message}
                    onChange={handleInputChange}
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Any special requirements or notes..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || service.slotsAvailable === 0}
                  className="w-full bg-blue-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-600 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Booking...' : service.slotsAvailable === 0 ? 'No Slots Available' : 'Book Now'}
                </button>
              </form>
            </div>
          </div>

          {/* Service Summary */}
          <div data-aos="fade-left">
            <div className="bg-gray-50 rounded-2xl p-6 sticky top-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Service Summary
              </h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Service:</span>
                  <span className="font-semibold">{service.serviceName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Provider:</span>
                  <span>{service.providerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span>{service.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Category:</span>
                  <span>{service.category}</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold">Total:</span>
                  <span className="text-2xl font-bold text-green-600">${service.price}</span>
                </div>
                <p className="text-sm text-gray-500 text-center">
                  Payment will be processed after service confirmation
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetails;