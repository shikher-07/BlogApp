// Blogs.jsx
import React from 'react'
import { Link } from 'react-router-dom'

export default function Blogs({ title, description, img, author, blogId }) {
  return (
    <Link to={`/blogs/${blogId}`} className="group">
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full">
        
        {/* Image Section */}
        <div className="h-48 w-full overflow-hidden">
          <img
            src={img}
            alt="blog thumbnail"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Text Section */}
        <div className="p-5 flex flex-col justify-between flex-1">
          <p className="text-sm text-gray-500 mb-2">✍️ {author}</p>
          <h1 className="font-bold text-lg text-gray-800 line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">
            {title}
          </h1>
          <p className="text-gray-600 text-sm line-clamp-3">{description}</p>
        </div>
      </div>
    </Link>
  )
}
