import React from 'react'
import winterTipsData from '../../../data/winterTips.json'

const WinterTips = () => {
  return (
    <section className="py-16 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Winter Care Tips for Pets
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Essential tips to keep your furry friends safe and comfortable during winter months.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {winterTipsData.map((tip, index) => (
            <div 
              key={tip.id}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              data-aos="flip-left"
              data-aos-delay={index * 100}
            >
              <div className="text-4xl mb-4 text-center">{tip.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3 text-center">
                {tip.title}
              </h3>
              <p className="text-gray-600 text-center">
                {tip.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WinterTips