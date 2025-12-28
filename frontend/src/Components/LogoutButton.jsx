import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { LuLogOut } from "react-icons/lu";
export const LogoutButton = () => {
  const [, setisAuthenticated] = useState(!!localStorage.getItem('token'));

  const navigate = useNavigate();
  const HandleLogout = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("No token found");
      navigate('/login');
      await axios.post(
        "http://localhost:3000/api/user/logout/",
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setisAuthenticated(false);

      toast.success("Logged out successfully");

      navigate("/login");
    } catch (error) {
      console.error("Error while logging out:", error);
      toast.error(error.response?.data?.msg || error.message || "Logout failed");
    }
  };

  return (
    <button onClick={HandleLogout} className='btn btn-active border-1 border-collapse border-green-500 active:scale-90 transition-all duration-200 '><LuLogOut className="text-xl text-green-400 font-bold"/></button>
  )
}
