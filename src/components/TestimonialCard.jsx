import { FaQuoteLeft, FaStar } from 'react-icons/fa'

export default function TestimonialCard({ name, role, company, quote, rating, image }) {
  return (
    <div className="card">
      <FaQuoteLeft className="text-primary-200 text-4xl mb-4" />
      
      <div className="flex mb-4">
        {[...Array(rating)].map((_, i) => (
          <FaStar key={i} className="text-yellow-400 h-5 w-5" />
        ))}
      </div>

      <p className="text-gray-700 mb-6 italic leading-relaxed">"{quote}"</p>

      <div className="flex items-center">
        <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
          <span className="text-primary-600 font-bold text-lg">
            {name.split(' ').map(n => n[0]).join('')}
          </span>
        </div>
        <div>
          <div className="font-semibold text-gray-900">{name}</div>
          <div className="text-sm text-gray-600">{role}, {company}</div>
        </div>
      </div>
    </div>
  )
}