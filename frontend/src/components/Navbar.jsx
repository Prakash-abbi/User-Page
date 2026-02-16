import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const Navbar=({user,setUser})=> {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post("/api/auth/logout");
      setUser(null);
      navigate('/login');
    } catch (err) {
      console.error("Logout failed:", err);
    }
  }

  return (
   <nav className='bg-gray-800 p-4 text-white flex justify-between items-center'>
    <Link to="/" className='font-bold text-xl'>
    PERN Auth
    </Link>
    <div>
      {user ? (
            <button 
              onClick={handleLogout}
              className='bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition-colors'
            >
              Logout
            </button>
      ) : (
        <>
        <Link to="/login" className='mx-2 hover:text-gray-300 transition-colors'>Login</Link>
        <Link to="/register" className='mx-2 hover:text-gray-300 transition-colors'>
        Register
        </Link>
        </>
      )}
    </div>

   </nav>
  )
}

export default Navbar