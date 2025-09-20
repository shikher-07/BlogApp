import axios from 'axios'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { deletecomment } from '../store/slices/selected_Blog';
import toast from 'react-hot-toast';

export default function CommnetCard({ name, desc, id, commentcreator }) {
  const us = useSelector((state) => state.user);
  const blog = useSelector((state) => state.blog);
  const dispatch = useDispatch();

  async function handleDelete() {
    try {
      const res = await axios.delete(
        `${import.meta.env.VITE_BACKEND_URL}/blogs/deletecomment/${id}`,
        {
          headers: {
            "Content-Type": "application/json",
            authorization: `bearer ${us.token}`,
          },
        }
      );
      dispatch(deletecomment(id));
      toast.success(res.data.message);
    } catch (err) {
      console.log(err);
      console.log(err.response.data.message);
    }
  }

  return (
    <div className="w-full border rounded-xl shadow-md p-4 bg-gray-50 hover:shadow-lg transition">
      {/* Header with name + delete option */}
      <div className="flex justify-between items-center mb-2">
        <p className="font-semibold text-gray-800">{name}</p>
        {(us._id === blog.creator._id || commentcreator === us._id) && (
          <button
            onClick={handleDelete}
            className="text-sm text-red-500 hover:text-red-700 font-medium"
          >
            Delete
          </button>
        )}
      </div>

      {/* Comment text */}
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}
