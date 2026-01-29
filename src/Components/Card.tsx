import React from 'react'

function Card({ brandLogo, companyName, tag1, tag2, location, pay, post, datePosted }: { brandLogo: string; companyName: string; tag1: string; tag2: string; location: string; pay: string; post: string; datePosted?: string }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-md p-6 w-96 hover:shadow-lg transition-shadow duration-300">
      {/* Header with Logo and Save Button */}
      <div className="flex justify-between items-start mb-4">
        <div className="h-16 w-16 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
          <img src={brandLogo} alt={companyName} className="h-full w-full object-cover" />
        </div>
        <button className="border-2 border-gray-300 rounded-full p-2 hover:bg-gray-100 transition-colors">
          🔖
        </button>
      </div>

      {/* Company Name */}
      <h2 className="text-xl font-bold text-gray-900 mb-1">{companyName}</h2>

      {/* Job Title */}
      <h3 className="text-lg text-gray-700 font-semibold mb-3">{post}</h3>

      {/* Date Posted */}
      {datePosted && <p className="text-sm text-gray-500 mb-4">{datePosted}</p>}

      {/* Tags */}
      <div className="flex gap-2 mb-4">
        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
          {tag1}
        </span>
        <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
          {tag2}
        </span>
      </div>

      {/* Salary */}
      <p className="text-lg font-bold text-gray-900 mb-4">{pay}</p>

      {/* Location */}
      <div className="flex items-center text-gray-600 mb-4">
        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
        </svg>
        <p>{location}</p>
      </div>

      {/* Apply Button */}
      <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200">
        Apply Now
      </button>
    </div>
  )
}

export default Card
