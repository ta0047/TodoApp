import React, { useState } from 'react'
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';
export const Signup = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const HandleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:3000/api/user", { username, email, password });
      localStorage.setItem("token", response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      toast.success("Registration Successful");
      navigate('/');
    } catch (error) {
      toast.error("Registration Failed",error);
    }
  }


  return (
    <div className='w-80  shadow-[0px_0px_10px_0px_rgba(0,0,0.8)] rounded-xl m-auto p-5 mt-32'>
      <p className='text-center text-3xl text-slate-200'>Signup</p>
      <form action="" method="post" onSubmit={HandleSubmit}>

        <label htmlFor="username">Username</label>
        <input type="text" name='username' className='input input-primary w-full' required
          value={username} onChange={(e) => { setUsername(e.target.value) }} />

        <label htmlFor="email">Email</label>
        <input type="email" name='email' className='input input-primary w-full' required
          value={email} onChange={(e) => { setEmail(e.target.value) }} />

        <label htmlFor="password">Password</label>
        <input type="password" name='password' className='input input-primary w-full' required
          value={password} onChange={(e) => { setPassword(e.target.value) }} />
        <div className="flex justify-between">
          <input type="submit" value="Signup" className='btn btn-secondary mt-5'
          />
          <Link to="/login" className='btn btn-link mt-5' > Already Account ? </Link>
        </div>
      </form>
    </div>
  )
}
