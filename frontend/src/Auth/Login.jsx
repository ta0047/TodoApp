import React, { useState } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

export const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [, setisAuthenticated] = useState(!!localStorage.getItem('token'));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:3000/api/user/login", { email, password });

      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));

        setisAuthenticated(true);
        toast.success("Login Successful");

        navigate("/");
      } else {
        toast.error(response.data.msg || "Login failed");
      }
    } catch (error) {
      toast.error(error.response?.data?.msg || "Login failed");
    }
  };


  return (
    <div className='w-72 shadow-[0px_0px_10px_0px_rgba(0,0,0.8)] rounded-xl m-auto p-5 mt-32'>
      <p className='text-center text-3xl text-slate-200'>Login</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input
          type="email"
          name='email'
          className='input input-primary w-full'
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          name='password'
          className='input input-primary w-full'
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="flex justify-between">
          <input type="submit" value="Login" className='btn btn-secondary mt-5' />
          <Link to="/signup" className='btn btn-link mt-5'>New Here?</Link>
        </div>
      </form>
    </div>
  );
};
