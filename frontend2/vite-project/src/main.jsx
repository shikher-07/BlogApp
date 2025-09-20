import React from 'react'
import ReactDOM, { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'  // <-- Tailwind CSS file

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AuthForm from '../pages/AuthForm.jsx'
import { Toaster } from 'react-hot-toast'
import HomePage from '../pages/HomePage.jsx'
import AddBlog from '../pages/AddBlog.jsx'
import Ind_Blog from '../pages/Ind_Blog.jsx'
import { store } from '../store/main.js'
import { Provider } from 'react-redux'
import Checker from '../pages/Checker.jsx'
import Verify_user from '../pages/Verify_user.jsx'
import ProfilePage from '../pages/ProfilePage.jsx'
import EditProfile from '../pages/EditProfile.jsx'
import SearchBlog from '../pages/SearchBlog.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    // errorElement: <ErrorPage/>,
    children: [
      {
        path: "/signin",
        element: <AuthForm which_form="signin"/>,
      },
      {
        path: "/",
        element: <HomePage/>,
      },
      {
        path: "/blogs/:id",
        element: <Ind_Blog/>,
      },
      {
        path: "/edit/:id",
        element: <AddBlog/>,
      },
       {
        path: "/addblogs",
        element: <AddBlog/>,
      },
      {
        path: "/signup",
        element: <AuthForm which_form="signup"/>,
      },
      {
        path: "/verify-email/:verificationtoken",
        element:<Verify_user/> ,
      },
      {
        path: "/:username",
        element:<ProfilePage/> ,
      },
      {
        path: "/editprofile",
        element:<EditProfile/> ,
      },
      {
        path: "/search",
        element:<SearchBlog/> ,
      },
      {
        path: "/check",
        element: <Checker/>,
      },
    ],
  },
]);

const root = createRoot(document.querySelector("#root"));
root.render(<Provider store={store}>
<RouterProvider router={router} />
<Toaster position="top-center" reverseOrder={false} />
</Provider>);

