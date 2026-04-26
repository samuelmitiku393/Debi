import { Helmet } from 'react-helmet-async'
import { services } from '../data/services'

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Our Services | Agricultural Consulting Solutions</title>
        <meta name="description" content="Comprehensive agricultural consulting services including farm optimization, market analysis, sustainable practices, and farmer training programs." />
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">Our Services</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Science-backed agricultural consulting tailored to your specific needs and goals.
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {services.map((service, index) => (
            <div 
              key={service.id}
              id={service.id}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                index !== services.length - 1 ? 'mb-24 pb-24 border-b' : ''
              }`}
            >
              {/* Content */}
              <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                <div className="text-6xl mb-6">{service.icon}</div>
                <h2 className="text-4xl font-bold mb-6">{service.title}</h2>
                <p className="text-xl text-gray-600 mb-8">{service.details}</p>
                
                <h3 className="text-lg font-semibold mb-4">Our Process:</h3>
                <div className="space-y-3">
                  {service.process.map((step, i) => (
                    <div key={i} className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                        {i + 1}
                      </div>
                      <span className="text-gray-700">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div className={`bg-gray-50 rounded-2xl p-8 ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                <h3 className="text-2xl font-bold mb-6">Key Benefits</h3>
                <div className="space-y-4">
                  {service.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center space-x-3">
                      <svg className="h-6 w-6 text-primary-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-800">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-white mb-6">Not Sure Which Service You Need?</h2>
          <p className="text-xl text-primary-100 mb-8">
            Schedule a free consultation and we'll help you identify the right approach for your farm.
          </p>
          <a href="/contact" className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-50 transition-colors">
            Get Free Consultation
          </a>
        </div>
      </section>
    </>
  )
}