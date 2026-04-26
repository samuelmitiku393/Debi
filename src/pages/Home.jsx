import { Link } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import ServiceCard from '../components/ServiceCard'
import TestimonialCard from '../components/TestimonialCard'
import CaseStudyCard from '../components/CaseStudyCard'
import { services } from '../data/services'
import { testimonials } from '../data/testimonials'
import { caseStudies } from '../data/caseStudies'

export default function Home() {
  return (
    <>
      <HeroSection />

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">What We Do Best</h2>
            <p className="section-subtitle">
              Comprehensive agricultural consulting services tailored to your specific needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.slice(0, 4).map((service) => (
              <ServiceCard key={service.id} {...service} slug={service.id} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="btn-primary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Why Farms Choose Debi</h2>
            <p className="section-subtitle">
              We're not just consultants—we're partners in your agricultural success
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🎯',
                title: 'Data-Driven Approach',
                description: 'Every recommendation is backed by soil science, market data, and proven methodologies.'
              },
              {
                icon: '🤝',
                title: 'Local Expertise',
                description: 'Deep understanding of Ethiopian agriculture, climate patterns, and market dynamics.'
              },
              {
                icon: '📈',
                title: 'Measurable Results',
                description: 'We track and report on key metrics, ensuring you see real returns on your investment.'
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-6xl mb-6">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Success Stories</h2>
            <p className="section-subtitle">
              See how we've helped agricultural businesses transform their operations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {caseStudies.slice(0, 3).map((study) => (
              <CaseStudyCard key={study.id} {...study} slug={study.id} />
            ))}
          </div>

          <div className="text-center">
            <Link to="/case-studies" className="btn-primary">
              View All Case Studies
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">What Clients Say</h2>
            <p className="section-subtitle">
              Hear from farm managers and agribusiness leaders we've worked with
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Farm?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Schedule a free consultation and discover how we can help you achieve your goals
          </p>
          <Link to="/contact" className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-50 transition-colors">
            Get Started Today
          </Link>
        </div>
      </section>
    </>
  )
}