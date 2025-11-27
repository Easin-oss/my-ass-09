import React from 'react'
import expertsData from '../../../data/experts.json'

const ExpertVets = () => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Meet Our Expert Vets
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our team of experienced veterinarians specializes in winter pet care and seasonal health issues.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {expertsData.map((expert, index) => (
            <div 
              key={expert.id}
              className="text-center bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            >
              <img 
                src={expert.image} 
                alt={expert.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-blue-500 shadow-md"
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {expert.name}
              </h3>
              <p className="text-blue-600 font-medium mb-2">
                {expert.specialty}
              </p>
              <p className="text-gray-500 text-sm mb-3">
                Experience: {expert.experience}
              </p>
              <p className="text-gray-600 text-sm mb-4">
                {expert.description}
              </p>
              <div className="bg-gray-100 rounded-lg p-3">
                <p className="text-sm text-gray-700">
                  {expert.education}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ExpertVets