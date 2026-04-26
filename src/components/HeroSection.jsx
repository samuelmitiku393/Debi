import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

export default function HeroSection() {
  return (
    <>
      <Helmet>
        <title>Debi AgroConsult | Agricultural Consulting Services Ethiopia</title>
        <meta name="description" content="Expert agricultural consulting for farm optimization, market analysis, and agribusiness growth. Based in Ethiopia." />
      </Helmet>

      <section className="relative bg-gradient-to-br from-primary-50 via-white to-earth-50 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2322c55e' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-block bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                🌾 Trusted by 200+ Farms Across East Africa
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Growing Farms, 
                <span className="text-primary-600"> Growing Futures</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Expert agricultural consulting that transforms your farm's potential into measurable results. 
                From soil to market, we provide data-driven strategies that increase yields by 30-50%.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary text-center text-lg">
                  Get Free Consultation
                </Link>
                <Link to="/case-studies" className="btn-secondary text-center text-lg">
                  View Success Stories
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="mt-12 grid grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl font-bold text-primary-600">200+</div>
                  <div className="text-sm text-gray-600">Farms Served</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600">85%</div>
                  <div className="text-sm text-gray-600">Client Retention</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600">45%</div>
                  <div className="text-sm text-gray-600">Avg. Yield Increase</div>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="hidden md:block">
              <div className="relative">
                <div className="absolute -top-4 -right-4 w-full h-full bg-primary-200 rounded-3xl" />
                <div className="relative bg-white rounded-3xl shadow-2xl p-8">
                  <div className="aspect-w-4 aspect-h-3 bg-gradient-to-br from-primary-100 to-earth-100 rounded-2xl flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="text-6xl mb-4">🌱</div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Your Farm's Potential</h3>
                      <p className="text-gray-600">Unlocked with Science & Strategy</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}