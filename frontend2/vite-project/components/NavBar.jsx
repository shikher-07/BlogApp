import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Search, User } from "lucide-react"; // icons
import { logout } from "../store/slices/userSlice";

export default function NavBar() {
  const { token, username,name } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const dispatch=useDispatch();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (location.pathname !== "/search") setSearchQuery("");
  }, [location.pathname]);

  return (
    <div className="h-[70px] w-full bg-white shadow-md sticky top-0 z-50 flex items-center justify-between px-6">
      {/* Left Section (Logo + Search) */}
      <div className="flex items-center gap-6 w-[60%]">
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600 hover:text-blue-800 transition"
        >
          BlogApp
        </Link>

        {/* Search Box */}
        <div className="relative w-[300px]">
          <input
            className="w-full h-[38px] rounded-full pl-10 pr-4 outline-none bg-gray-100 focus:bg-white border border-gray-300 focus:border-blue-400 transition shadow-sm"
            placeholder="Search blogs..."
            value={searchQuery}
            onKeyDown={(e) => {
              if (e.code === "Enter" && searchQuery.trim() !== "")
                navigate(`/search?search=${searchQuery}`);
            }}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search
            className="absolute left-3 top-2.5 text-gray-500 cursor-pointer"
            size={18}
            onClick={() =>
              searchQuery.trim() !== "" &&
              navigate(`/search?search=${searchQuery}`)
            }
          />
        </div>
      </div>

      {/* Right Section (Auth/Profile) */}
      <div className="flex items-center gap-6">
        {token ? (
          <>
          <Link
            to={`/${username}`}
            className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition"
          >
            <User size={20} />
            <span className="hidden sm:inline">{name}</span>
          </Link>
<Link
  onClick={()=>{dispatch(logout({}))}}
  to="/signin"
  className="px-4 py-2 text-sm font-medium rounded-full border border-red-500 text-red-600 hover:bg-red-500 hover:text-white transition"
>
  Log Out
</Link>

          </>
        ) : (
          <div className="flex gap-4">
            <Link
              to="/signin"
              className="px-4 py-2 text-sm font-medium rounded-full border border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white transition"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 text-sm font-medium rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
