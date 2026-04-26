import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { caseStudies } from '../data/caseStudies'

export default function CaseStudies() {
  return (
    <>
      <Helmet>
        <title>Case Studies | Agricultural Consulting Success Stories</title>
        <meta name="description" content="Real results from our agricultural consulting projects. See how we've helped farms increase yields, access markets, and transform operations." />
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">Case Studies</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Real results from real farms. See how our consulting transforms agricultural businesses.
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {caseStudies.map((study, index) => (
              <div 
                key={study.id}
                id={study.id}
                className="grid md:grid-cols-2 gap-12 items-start"
              >
                {/* Metrics */}
                <div className={`bg-gray-50 rounded-2xl p-8 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                  <h2 className="text-3xl font-bold mb-6">{study.title}</h2>
                  <p className="text-primary-600 font-semibold mb-8">{study.client}</p>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Challenge</h3>
                      <p className="text-gray-700">{study.challenge}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Solution</h3>
                      <p className="text-gray-700">{study.solution}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Result</h3>
                      <p className="text-gray-700">{study.result}</p>
                    </div>
                  </div>
                </div>

                {/* Metrics & Testimonial */}
                <div className={`${index % 2 === 1 ? 'md:order-1' : ''}`}>
                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {study.metrics.map((metric, i) => (
                      <div key={i} className="card text-center">
                        <div className="text-3xl font-bold text-primary-600 mb-1">{metric.value}</div>
                        <div className="text-sm text-gray-600">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Testimonial */}
                  {study.testimonial && (
                    <div className="card bg-primary-50">
                      <div className="text-4xl mb-4">💬</div>
                      <p className="text-gray-700 italic mb-6">"{study.testimonial.quote}"</p>
                      <div>
                        <div className="font-semibold">{study.testimonial.name}</div>
                        <div className="text-sm text-gray-600">{study.testimonial.role}</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Be Our Next Success Story?</h2>
          <p className="text-xl text-primary-100 mb-8">
            Let's discuss how we can help you achieve similar results for your agricultural business.
          </p>
          <Link to="/contact" className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-50 transition-colors">
            Start Your Success Story
          </Link>
        </div>
      </section>
    </>
  )
}