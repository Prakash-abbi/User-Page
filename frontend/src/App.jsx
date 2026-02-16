import {useEffect, useState} from 'react';
import {BrowserRouter as Router,Routes,Navigate, Route} from "react-router-dom" ;
import Navbar from './components/Navbar.jsx';
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import NotFound from "./components/NotFound.jsx";
import axios from "axios";


axios.defaults.withCredentials=true;

function App() {

  const [user,setUser] = useState(null);
  const[loading,setLoading] = useState(true);

  useEffect(()=>{
    const fetchUser = async()=>{
      try{
        const res= await axios.get("/api/auth/me")
        setUser(res.data);
      }catch(err){
          setUser(null)
      }finally{
        setLoading(false)
      }
    }
     fetchUser();
  },[]);

if(loading){
  return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
}

  return (
     <Router>
        <Navbar user={user} setUser={setUser}/>
      <Routes>
        <Route path="/" element={<Home/>}/>
         <Route path="/login" element={user ? <Navigate to="/"/> : <Login 
         setUser={setUser}
         />}/>
        <Route path="/register" element={user ? <Navigate to="/"/> : <Register setUser={setUser}/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
     </Router>
  )
}

export default App