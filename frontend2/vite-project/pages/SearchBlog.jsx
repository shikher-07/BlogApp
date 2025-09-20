import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Blogs from '../components/Blogs';
import axios from 'axios';

export default function SearchBlog() {
  const [blogs, setBlogs] = useState([]);
  const query = new URLSearchParams(useLocation().search);
  const val = query.get("search");

  async function getBlogs() {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/searchquery/?search=${val}`
      );
      setBlogs(res.data.blogs);
    } catch (err) {
      console.log(err);
      console.log(err.response?.data?.message);
    }
  }

  useEffect(() => {
    getBlogs();
  }, [val]);

  return (
    <div className="min-h-screen py-10 px-4 flex flex-col items-center">
      {/* Search Header */}
      <div className="w-full max-w-5xl text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800">
          Search Results for <span className="text-blue-600">"{val}"</span>
        </h1>
        <p className="text-gray-500 mt-2">
          {blogs.length} {blogs.length === 1 ? "blog found" : "blogs found"}
        </p>
        <div className="mt-4 border-b border-gray-300"></div>
      </div>

      {/* Blog Results */}
      {blogs.length > 0 ? (
        <div className="w-full max-w-5xl flex flex-col gap-8">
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
      ) : (
        <div className="text-center mt-20 text-gray-600">
          <h2 className="text-xl font-semibold">No results found 😕</h2>
          <p className="mt-2 text-gray-500">
            Try searching with different keywords.
          </p>
        </div>
      )}
    </div>
  );
}
