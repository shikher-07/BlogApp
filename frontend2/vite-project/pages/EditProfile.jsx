import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { login } from "../store/slices/userSlice";
import toast from "react-hot-toast";

export default function EditProfile() {
  const us = useSelector((state) => state.user);
  const [isDisable, setIsDisable] = useState(true);

  const initialState = {
    profilepic: us.profilepic,
    name: us.name,
    bio: us.bio,
    username: us.username,
  };

  const dispatch = useDispatch();
  const [userData, setUserData] = useState(initialState);

  async function handleUpdate() {
    try {
      let formData = new FormData();
      formData.append("name", userData.name);
      formData.append("bio", userData.bio);
      formData.append("username", userData.username);
      formData.append("profilepic", userData.profilepic);

      const res = await axios.patch(
        `${import.meta.env.VITE_BACKEND_URL}/users/edit/${us._id}`,
        formData,
        {
          headers: {
            authorization: `bearer ${us.token}`,
          },
        }
      );

      dispatch(login(res.data.user));
      toast.success(res.data.message);
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    }
  }

  useEffect(() => {
    setUserData(initialState);
  }, [us]);

  useEffect(() => {
    let isEqual = JSON.stringify(initialState) === JSON.stringify(userData);
    setIsDisable(isEqual);
  }, [userData]);

  return (
    <div className="flex w-full py-10 justify-center bg-gray-50 min-h-[85vh]">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg flex flex-col gap-6">
        <h1 className="text-center font-bold text-3xl text-gray-800">
          Edit Profile ✨
        </h1>

        {/* Profile Picture */}
        <div className="flex flex-col items-center gap-3">
          <label
            htmlFor="img"
            className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-blue-200 cursor-pointer group"
          >
            {userData.profilepic ? (
              <img
                src={
                  typeof userData.profilepic === "string"
                    ? userData.profilepic
                    : URL.createObjectURL(userData.profilepic)
                }
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">
                Upload
              </div>
            )}
            <div className="absolute inset-0 bg-black bg-opacity-40 hidden group-hover:flex items-center justify-center text-white text-sm">
              Change
            </div>
          </label>
          <input
            id="img"
            className="hidden"
            type="file"
            accept="image/*"
            onChange={(e) => {
              setUserData((prev) => ({
                ...prev,
                profilepic: e.target.files[0],
              }));
            }}
          />
          {userData.profilepic && (
            <p
              className="text-red-500 text-sm cursor-pointer hover:underline"
              onClick={() =>
                setUserData((prev) => ({ ...prev, profilepic: null }))
              }
            >
              Remove Photo
            </p>
          )}
        </div>

        {/* Name */}
        <div>
          <p className="font-semibold text-gray-700 mb-1">Name</p>
          <input
            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            defaultValue={userData.name}
            onChange={(e) =>
              setUserData((prev) => ({ ...prev, name: e.target.value }))
            }
          />
        </div>

        {/* Username */}
        <div>
          <p className="font-semibold text-gray-700 mb-1">Username</p>
          <input
            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            defaultValue={userData.username}
            onChange={(e) =>
              setUserData((prev) => ({ ...prev, username: e.target.value }))
            }
          />
        </div>

        {/* Bio */}
        <div>
          <p className="font-semibold text-gray-700 mb-1">Bio</p>
          <textarea
            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            rows="4"
            defaultValue={userData.bio}
            onChange={(e) =>
              setUserData((prev) => ({ ...prev, bio: e.target.value }))
            }
          />
        </div>

        {/* Update Button */}
        <button
          disabled={isDisable}
          className={`w-full py-3 rounded-lg font-semibold text-white transition-all ${
            isDisable
              ? "bg-green-300 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700"
          }`}
          onClick={handleUpdate}
        >
          Update Profile
        </button>
      </div>
    </div>
  );
}
