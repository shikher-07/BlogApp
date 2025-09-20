import axios from 'axios'
import React, { useEffect } from 'react'
import toast from 'react-hot-toast'
import { Navigate, useNavigate, useParams } from 'react-router-dom'

export default function Verify_user() {
    const navigate=useNavigate()
    const {verificationtoken}=useParams()
    async function verify() {
            try{
            const res = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/users/verify_email/${verificationtoken}`)
          toast.success(res.data.message)
            navigate("/signin")
            }catch(err){
                console.log(err.response.data.message);
            }
        }
    useEffect(()=>{
        verify()
    },[verificationtoken])
  return (
    <div>Verify_user</div>
  )
}
