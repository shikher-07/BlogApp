import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { login } from "../store/slices/userSlice";
import { googleAuth } from "../utils/firebase";
import { FcGoogle } from "react-icons/fc";

export default function AuthForm({ which_form }) {
  const [user, setUser] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      //    const  response = await fetch(`http://localhost:3000/api/v1/${which_form}`, {
      //       method: "POST",
      //       headers: {
      //         "Content-Type": "application/json",
      //       },
      //       body: JSON.stringify(user),
      //     });
      //   const data = await response.json();
      //   if (!data.success) {
      //     return toast.error("wrong credentials")
      //   }

      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/${which_form}`,
        user
      ); //agar status code error hogi to yhi se catch me chala jayega
      // localStorage.setItem("user",JSON.stringify(res.data.user))
      // localStorage.setItem("token",res.data.token)
      if (which_form == "signup") {
        console.log("hiop");
        toast.success(res.data.message);
        navigate("/signin");
      } else {
        dispatch(login(res.data.user));
        toast.success("done");
        navigate("/");
      }
    } catch (error) {
      toast.error(error.response.data.message);
      console.error("Error:", error);
    }
  };

  async function handleGoogleAuth() {
    try {
      let data = await googleAuth();
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/google_auth`,
        { accessToken: data.user.accessToken }
      );
      dispatch(login(res.data.user));
      toast.success(res.data.message);
      navigate("/");
    } catch (err) {
      console.log(err);
      console.log(err.response.data.error);
      toast.error(err.response.data.message);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-[85vh] bg-gradient-to-r from-blue-50 to-indigo-100 px-4">
      <form
        className="bg-white shadow-2xl rounded-2xl w-full max-w-md p-8 flex flex-col gap-6"
        onSubmit={handleSubmit}
      >
        <h1 className="font-bold text-3xl text-center text-gray-800">
          {which_form == "signin" ? "Welcome Back 👋" : "Create Account 🚀"}
        </h1>

        {which_form == "signin" ? null : (
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-gray-600">Name</p>
            <input
              placeholder="Enter name"
              className="rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              onChange={(e) => {
                setUser((prev) => ({ ...prev, name: e.target.value }));
              }}
            />
          </div>
        )}

        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-gray-600">Email</p>
          <input
            placeholder="Enter email"
            type="email"
            className="rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            onChange={(e) => {
              setUser((prev) => ({ ...prev, email: e.target.value }));
            }}
          />
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-gray-600">Password</p>
          <input
            placeholder="Enter password"
            type="password"
            className="rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            onChange={(e) => {
              setUser((prev) => ({ ...prev, password: e.target.value }));
            }}
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white rounded-lg py-3 w-full mt-4 font-semibold hover:bg-blue-700 transition-all"
        >
          {which_form == "signup" ? "Register" : "Login"}
        </button>

        {which_form == "signup" ? (
          <p className="text-center text-gray-600 text-sm">
            Already logged in?{" "}
            <NavLink to="/signin" className="text-blue-600 font-semibold">
              Sign In
            </NavLink>
          </p>
        ) : (
          <p className="text-center text-gray-600 text-sm">
            New User?{" "}
            <NavLink to="/signup" className="text-blue-600 font-semibold">
              Sign Up
            </NavLink>
          </p>
        )}

        <button
          type="button"
          onClick={handleGoogleAuth}
          className="flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-3 w-full font-medium hover:bg-gray-100 transition-all"
        >
          <FcGoogle size={22} /> Continue with Google
        </button>
      </form>
    </div>
  );
}
