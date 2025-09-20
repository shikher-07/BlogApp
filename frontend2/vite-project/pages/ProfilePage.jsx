import React, { useEffect, useState } from 'react'
import axios from "axios";
import { useSelector } from 'react-redux';
import Blogs from '../components/Blogs';
import { Link } from 'react-router-dom';

export default function ProfilePage() {
  const us = useSelector((state) => state.user)
  const [userData, setUserData] = useState({})

  async function fetchUser() {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/users/username/${us.username}`
      );
      setUserData(res.data.message)
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    fetchUser()
  }, [])

  return (
    <div className="w-full min-h-screen flex flex-col lg:flex-row pt-[80px] px-6 lg:px-20 bg-gray-50">
      
      {/* Left Side - Blogs */}
      <div className="w-full lg:w-[65%] flex flex-col gap-10">
        <h1 className="text-3xl font-bold text-gray-900">{userData.name}</h1>
        <p className="opacity-50 text-sm">Blogs by {userData.name}</p>

        {userData?.blogs?.length > 0 ? (
          userData.blogs.map((eachBlog) => (
            <Blogs 
              key={eachBlog.blogId}
              title={eachBlog.title}
              description={eachBlog.description}
              img={eachBlog.image}
              author={eachBlog.creator.name}
              blogId={eachBlog.blogId}
              flag={true}
            />
          ))
        ) : (
          <p className="text-gray-500 italic">No blogs posted yet.</p>
        )}
      </div>

      {/* Right Side - Profile Info */}
      <div className="w-full lg:w-[30%] mt-10 lg:mt-0 lg:ml-12">
        <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col gap-4">
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-green-200 flex items-center justify-center text-3xl font-bold text-green-700">
              {userData?.name?.charAt(0) || "U"}
            </div>
            <h2 className="text-xl font-semibold mt-3">{userData?.name}</h2>
            <p className="text-gray-500 text-sm">{userData?.followers?.length} followers</p>
          </div>

          <p className="text-gray-600 text-sm leading-6 text-center">
            {userData?.bio || "No bio available. Add one in Edit Profile."}
          </p>

          <Link 
            to="/editprofile" 
            className="bg-green-500 hover:bg-green-600 transition-all text-white rounded-md py-2 px-4 text-sm font-semibold text-center"
          >
            Edit Profile
          </Link>

          <div>
            <p className="text-md font-bold mt-4">Following</p>
            <div className="flex flex-col gap-2 mt-2">
              {userData?.following?.length > 0 ? (
                userData.following.map((eachFollowing, idx) => (
                  <p key={idx} className="text-sm font-medium text-gray-700">
                    • {eachFollowing.name}
                  </p>
                ))
              ) : (
                <p className="text-sm text-gray-500 italic">Not following anyone yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
