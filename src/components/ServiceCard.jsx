import { Link } from 'react-router-dom'

export default function ServiceCard({ icon, title, description, benefits, slug }) {
  return (
    <div className="card group cursor-pointer">
      <div className="text-5xl mb-6">{icon}</div>
      <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>
      <p className="text-gray-600 mb-6">{description}</p>
      
      <div className="space-y-3 mb-8">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex items-center space-x-2">
            <svg className="h-5 w-5 text-primary-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">{benefit}</span>
          </div>
        ))}
      </div>

      <Link 
        to={`/services#${slug}`}
        className="text-primary-600 font-semibold group-hover:text-primary-700 inline-flex items-center"
      >
        Learn More 
        <svg className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </Link>
    </div>
  )
}