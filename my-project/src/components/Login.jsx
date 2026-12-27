import React from 'react'
import { Mail,LockKeyhole,MessageCircle,Eye,EyeOff } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import API from '../utils/api'
import { useNavigate } from 'react-router-dom'



export default function Login() {

  const navigate=useNavigate();
  const [formData,setformData]=useState({
    email:"",
    password:""

  });


  function handleChange(e){
      setformData({...formData,[e.target.name]:e.target.value})
  }

  const [showIcon,setShowIcon]=useState(false)

  function changeIcon(){
      setShowIcon(!showIcon)

  }
  


  async function handleLogin(){
    try{

      const response=  await API.post('/login',formData)
      console.log("response",response)
      alert(response.data?.message || "Login Failed")
      const userData = response.data?.user;
      const tokenData = response.data?.token;

      sessionStorage.setItem("token", tokenData);
      sessionStorage.setItem("user", JSON.stringify(userData));

      navigate('/protected/chat')
    }
    catch(err){
        alert(err.response?.data|| "Login Failed")
        console.log(err)
    }
  }
  return (
   
         <div className='flex flex-col  items-center border rounded-lg w-fit h-5/6 md:w-75  border-white/20 lg:mr-24 bg-white/5 backdrop-blur-3xl shadow-[0_0_40px_rgba(168,85,247,0.15)]'>
            <div className='flex justify-center items-center px-8'>
               <MessageCircle size={55}></MessageCircle>
               <div className='flex flex-col justify-center items-center p-3'>
                   <h1 className='text-2xl font-bold'> Chat<span className='text-purple-600'>Garden</span></h1>
                  <h6 className='text-xs'>connect . chat . share</h6>
               </div>
            </div>

            <div className='flex flex-col justify-center items-center px-8'>
              <h1 className='text-3xl'>Welcome back!</h1>
              <h3 className='text-xs'>Sign in to continue to your account</h3>
            </div>

            <div className='flex items-center justify-center border rounded-lg gap-3 px-3 mt-6'>
              <Mail size={20} className='text-gray-400' ></Mail>
              <input name="email" value={formData.email} onChange={handleChange} placeholder='Email address' type='email' className='outline-none w-full py-2 caret-purple-600'/>
               <Eye size={20} className='invisible'></Eye>
            </div>

            <div className='flex items-center justify-center border rounded-lg gap-3 px-3 mt-4'>
                 <LockKeyhole size={20} className='text-gray-400'></LockKeyhole>
                 <input name="password" value={formData.password} onChange={handleChange} type={showIcon? "text":"password"} placeholder='Password' className='outline-none py-2 w-full caret-purple-600'/>
                 <button onClick={changeIcon}>{showIcon ? (<Eye size={20} className='text-gray-400'></Eye>):(<EyeOff size={20} className='text-gray-400'></EyeOff>)}</button>
                 
            </div>

        

             <div className='w-full gap-3 px-3 mt-6 mb-3'>
                 <button onClick={handleLogin} className='w-full py-2 font-semibold text-white border border-white/20 rounded-lg bg-purple-600 hover:bg-purple-800'>Login</button>
            </div>


            <div className='mb-3'>
              <h1 className='text-xs'>Don't you have any account? <Link to='/signup' className='text-purple-600 text-xs cursor-pointer'>SignUp</Link></h1>
            </div>
         </div>
  
  )
}