import axios from 'axios'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { addComment } from '../store/slices/selected_Blog'
import CommnetCard from './CommnetCard'
import { setOpen } from '../store/slices/commentSlice'

export default function Comment_popup() {
  const [commentss, setIsComment] = useState("")
  const us = useSelector((state) => state.user)
  const blog = useSelector((state) => state.blog)
  const dispatch = useDispatch()

  async function handleComment() {
    try {
      if (us.token) {
        const res = await axios.post(
          `${import.meta.env.VITE_BACKEND_URL}/blogs/comment/${blog.blogId}`,
          { "desc": commentss },
          {
            headers: {
              "Content-Type": "application/json",
              authorization: `bearer ${us.token}`,
            },
          }
        );
        dispatch(addComment(res.data.comment))
        setIsComment("")
      } else {
        toast.error("First sign in");
      }
    } catch (error) {
      console.log(error.response);
      console.log(error);
    }
  }

  return (
    <div className="absolute top-0 right-0 w-[350px] h-[88vh] bg-white shadow-2xl px-5 py-6 flex flex-col rounded-l-2xl">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-800">Comments</h2>
        <p
          onClick={() => dispatch(setOpen(false))}
          className="cursor-pointer text-gray-500 hover:text-gray-700 text-sm"
        >
          ✕ Close
        </p>
      </div>

      {/* Input box */}
      <textarea
        className="w-full h-[100px] p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        placeholder="Write a comment..."
        value={commentss}
        onChange={(e) => setIsComment(e.target.value)}
      />

      <button
        onClick={handleComment}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 mt-3 rounded-lg transition"
      >
        + Add Comment
      </button>

      {/* Comment list */}
      <div className="flex-1 overflow-y-auto mt-6 space-y-4 pr-1">
        {blog.comment?.map((commen) => (
          <CommnetCard
            key={commen._id}
            name={commen.userId.name}
            desc={commen.desc}
            id={commen._id}
            commentcreator={commen.userId._id}
          />
        ))}
      </div>
    </div>
  )
}
