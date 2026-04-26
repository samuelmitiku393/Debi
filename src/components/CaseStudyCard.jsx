import { Link } from 'react-router-dom'

export default function CaseStudyCard({ title, client, challenge, result, metrics, slug }) {
  return (
    <div className="card group">
      <div className="bg-gradient-to-br from-primary-50 to-earth-50 rounded-xl p-6 mb-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-primary-600 font-semibold">{client}</p>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <h4 className="text-sm font-semibold text-gray-500 uppercase mb-1">Challenge</h4>
          <p className="text-gray-700">{challenge}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-500 uppercase mb-1">Result</h4>
          <p className="text-gray-700">{result}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        {metrics.map((metric, index) => (
          <div key={index} className="text-center bg-gray-50 rounded-lg p-3">
            <div className="text-2xl font-bold text-primary-600">{metric.value}</div>
            <div className="text-xs text-gray-600">{metric.label}</div>
          </div>
        ))}
      </div>

      <Link
        to={`/case-studies#${slug}`}
        className="text-primary-600 font-semibold group-hover:text-primary-700 inline-flex items-center"
      >
        Read Full Case Study
        <svg className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </Link>
    </div>
  )
}