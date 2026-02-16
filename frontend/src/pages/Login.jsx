import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

 const Login = ({setUser}) => {

const [form,setForm] = useState({
    email:"",
    password:"",
});
const [error,setError] =useState("");
const navigate = useNavigate();

const handleSubmit = async (e)=>{
    e.preventDefault();
    try {
        const res= await axios.post("/api/auth/login",
            form
        );
        setUser(res.data.user);
        navigate('/');
        console.log("data",res.data);
    } catch (err) {
        setError("Invalid email or password")
    }
}
  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100'>
        <form className='bg-white p-8 rounded-lg shadow-md w-full max-w-md' onSubmit={handleSubmit}>
            <h2 className='text-2xl font-bold mb-6 text-gray-800'>Login</h2>
            {error && <p className="text-red-500 mb-4 text-sm">{error}</p>}
            <input type='email'
            placeholder='Email'
            className='border border-gray-300 rounded p-3 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500'
            value={form.email}
            onChange={(e)=>setForm({...form,email:e.target.value})}
            />
            <input type='password'
            placeholder='Password'
            className='border border-gray-300 rounded p-3 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500'
            value={form.password}
            onChange={(e)=>setForm({...form,password:e.target.value})}
            />
            <button type='submit' className='bg-blue-500 hover:bg-blue-600 text-white font-semibold p-3 w-full rounded transition-colors'>Login</button>
        </form>
    </div>
  )
};

export default Login
