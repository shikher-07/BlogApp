// HomePage.jsx
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Blogs from '../components/Blogs'
import { Link } from 'react-router-dom'

export default function HomePage() {
  const [blogs, setBlogs] = useState([])

  const fetchBlogs = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/blogs`)
      setBlogs(res.data.message)
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    fetchBlogs()
  }, [])

  return (
    !blogs ? null : (
      <div className="min-h-screen bg-gray-50 py-12 px-6">
        {/* Header with Add Blog Button */}
        <div className="flex justify-between items-center max-w-7xl mx-auto mb-14">
          <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">
            Latest Blogs ✨
          </h1>
          <Link
            to="/addblogs"
            className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg font-semibold shadow-md transition"
          >
            + Add Blog
          </Link>
        </div>

        {/* Blog list container */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          {blogs.map((eachBlog) => (
            <Blogs
              key={eachBlog.blogId}
              title={eachBlog.title}
              description={eachBlog.description}
              img={eachBlog.image}
              blogId={eachBlog.blogId}
              author={eachBlog.creator.name}
            />
          ))}
        </div>
      </div>
    )
  )
}
