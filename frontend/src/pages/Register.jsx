import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

 const Register = ({setUser}) => {

const [form,setForm] = useState({
    name:"",
    email:"",
    password:"",
});
const [error,setError] =useState("");
const navigate = useNavigate();

const handleSubmit = async (e)=>{
    e.preventDefault();
    try {
        const res= await axios.post("/api/auth/register",
            form
        );
        setUser(res.data.user);
        navigate('/');
        console.log("data",res.data);
    } catch (err) {
        setError("Registration failed");
    }
}
  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100'>
        <form className='bg-white p-8 rounded-lg shadow-md w-full max-w-md' onSubmit={handleSubmit}>
            <h2 className='text-2xl font-bold mb-6 text-gray-800'>Register</h2>
            {error && <p className="text-red-500 mb-4 text-sm">{error}</p>}
            <input type='text'
            placeholder='Name'
            className='border border-gray-300 rounded p-3 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500'
            value={form.name}
            onChange={(e)=>setForm({...form,name:e.target.value})}
            />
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
            <button type='submit' className='bg-blue-500 hover:bg-blue-600 text-white font-semibold p-3 w-full rounded transition-colors'>Register</button>
        </form>
    </div>
  )
};

export default Register
