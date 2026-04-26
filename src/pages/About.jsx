import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Debi AgroConsult | Our Story & Mission</title>
        <meta name="description" content="Learn about Debi AgroConsult's mission to transform African agriculture through data-driven consulting. Meet our team and understand our approach." />
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">About Debi AgroConsult</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Founded in 2018 with a mission to bridge the gap between traditional farming and modern agricultural science.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Debi AgroConsult was born from a simple observation: Ethiopian farmers were working harder than ever 
                  but not seeing proportional returns. The missing piece wasn't effort—it was access to modern agricultural 
                  science and data-driven decision making.
                </p>
                <p>
                  Our founder, Dr. Dejene Bekele, spent 15 years researching agricultural systems across East Africa before 
                  realizing that the biggest impact would come not from academic papers, but from hands-on consulting that 
                  puts scientific knowledge directly into farmers' hands.
                </p>
                <p>
                  Since our founding, we've worked with over 200 farms, cooperatives, and agribusinesses across Ethiopia 
                  and neighboring countries. Our approach combines cutting-edge agricultural science with deep respect for 
                  local farming knowledge and practices.
                </p>
              </div>
            </div>
            <div className="bg-gray-100 rounded-2xl p-12 text-center">
              <div className="text-8xl mb-6">🌱</div>
              <h3 className="text-2xl font-bold mb-4">2018 - Present</h3>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div>
                  <div className="text-3xl font-bold text-primary-600">200+</div>
                  <div className="text-gray-600">Clients Served</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600">5</div>
                  <div className="text-gray-600">Countries</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600">85%</div>
                  <div className="text-gray-600">Retention Rate</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600">15+</div>
                  <div className="text-gray-600">Expert Consultants</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Mission & Values</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🎯',
                title: 'Our Mission',
                description: 'To empower agricultural enterprises with science-based solutions that increase productivity, profitability, and sustainability.'
              },
              {
                icon: '👁️',
                title: 'Our Vision',
                description: 'A thriving agricultural sector in Africa where every farm has access to the knowledge and tools needed to reach its full potential.'
              },
              {
                icon: '💎',
                title: 'Our Values',
                description: 'Scientific rigor, local respect, measurable results, and unwavering commitment to our clients\' success.'
              }
            ].map((item, index) => (
              <div key={index} className="card text-center">
                <div className="text-5xl mb-6">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team (Placeholder) */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-title mb-6">Our Team</h2>
          <p className="section-subtitle mb-12">
            Led by agricultural scientists, agronomists, and market specialists with deep roots in East African agriculture
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Dr. Dejene Bekele', role: 'Founder & Lead Consultant', expertise: 'Soil Science & Agronomy' },
              { name: 'Meron Tadesse', role: 'Market Strategy Director', expertise: 'Agricultural Economics' },
              { name: 'Kaleb Worku', role: 'Training Program Lead', expertise: 'Extension & Education' }
            ].map((member, index) => (
              <div key={index} className="card text-center">
                <div className="w-24 h-24 bg-primary-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-3xl font-bold text-primary-600">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-primary-600 font-semibold mb-2">{member.role}</p>
                <p className="text-gray-600">{member.expertise}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-white mb-6">Let's Work Together</h2>
          <p className="text-xl text-primary-100 mb-8">
            Join the 200+ agricultural enterprises that have transformed their operations with Debi
          </p>
          <Link to="/contact" className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-50 transition-colors">
            Start Your Journey
          </Link>
        </div>
      </section>
    </>
  )
}