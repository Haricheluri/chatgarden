import React from 'react'
import { Mail, LockKeyhole, MessageCircle, Eye, EyeOff, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import API from '../utils/api.jsx'

export default function Signup() {

    const navigate = useNavigate();

    const [showIcon, setShowIcon] = useState(false);
    const [showIcon2, setShowIcon2] = useState(false);

    const [formdata, setFormdata] = useState({
        name: "",
        email: "",
        password: "",
        confirmpassword: ""
    });

    function changeIcon() {
        setShowIcon(!showIcon);
    }

    function changeIcon2() {
        setShowIcon2(!showIcon2);
    }

    function handleChange(e) {
        setFormdata({
            ...formdata,
            [e.target.name]: e.target.value
        });
    }

    // Email format validation
    function validateEmail(email) {
        const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
        return pattern.test(email.trim());
    }

    async function handleSubmit(e) {
        e.preventDefault();

        const { name, email, password, confirmpassword } = formdata;

        if (!name.trim()) {
            alert('Please enter your full name');
            return;
        }

        if (!validateEmail(email)) {
            alert('Please enter a valid email address');
            return;
        }

        if (password.length < 8) {
            alert('Password must contain at least 8 characters');
            return;
        }

        if (password !== confirmpassword) {
            alert('Password is not matched');
            return;
        }

        const userData = {
            name: name.trim(),
            email: email.trim(),
            password: password
        };

        try {
            const response = await API.post('/user', userData);

            alert(response.data);
            navigate('/');

        } catch (err) {
            alert(err.response?.data || "Something went wrong");
        }
    }

    return (
        <>
            <div className='flex flex-col items-center border rounded-lg w-fit h-5/6 md:w-75 border-white/20 lg:mr-24 bg-white/5 backdrop-blur-3xl shadow-[0_0_40px_rgba(168,85,247,0.15)]'>

                <div className='flex justify-center items-center px-8'>
                    <MessageCircle size={55}></MessageCircle>
                    <div className='flex flex-col justify-center items-center p-3'>
                        <h1 className='text-2xl font-bold'> Chat<span className='text-purple-600'>Garden</span></h1>
                        <h6 className='text-xs'>connect . chat . share</h6>
                    </div>
                </div>

                <div className='flex flex-col justify-center items-center px-8'>
                    <h1 className='text-3xl'>Create Account</h1>
                    <h3 className='text-xs'>join ChatGarden and start chatting</h3>
                </div>

                <div className='flex items-center justify-center border rounded-lg gap-3 px-3 mt-6'>
                    <UserRound size={20} className='text-gray-400'></UserRound>
                    <input name='name' value={formdata.name} placeholder='Full Name' type='text' className='outline-none w-full py-2 caret-purple-600' onChange={handleChange} />
                    <Eye size={20} className='invisible'></Eye>
                </div>

                <div className='flex items-center justify-center border rounded-lg gap-3 px-3 mt-4'>
                    <Mail size={20} className='text-gray-400'></Mail>
                    <input name='email' value={formdata.email} placeholder='Email address' type='email' className='outline-none w-full py-2 caret-purple-600' onChange={handleChange} />
                    <Eye size={20} className='invisible'></Eye>
                </div>

                <div className='flex items-center justify-center border rounded-lg gap-3 px-3 mt-4'>
                    <LockKeyhole size={20} className='text-gray-400'></LockKeyhole>
                    <input name="password" value={formdata.password} type={showIcon ? "text" : "password"} placeholder='Password' className='outline-none py-2 w-full caret-purple-600' onChange={handleChange} />
                    <button type="button" onClick={changeIcon}>{showIcon ? (<Eye size={20} className='text-gray-400'></Eye>) : (<EyeOff size={20} className='text-gray-400'></EyeOff>)}</button>
                </div>

                <div className='flex items-center justify-center border rounded-lg gap-3 px-3 mt-4'>
                    <LockKeyhole size={20} className='text-gray-400'></LockKeyhole>
                    <input name='confirmpassword' value={formdata.confirmpassword} type={showIcon2 ? "text" : "password"} placeholder='Confirm Password' className='outline-none py-2 w-full caret-purple-600' onChange={handleChange} />
                    <button type="button" onClick={changeIcon2}>{showIcon2 ? (<Eye size={20} className='text-gray-400'></Eye>) : (<EyeOff size={20} className='text-gray-400'></EyeOff>)}</button>
                </div>

                <div className='flex justify-center items-center mt-2 w-fit'>
                    <input id="check" type='checkbox' className="accent-purple-500 cursor-pointer" />
                    <label htmlFor='check' className='text-xs pr-8'>I agree to the <span className='text-purple-600'>Terms & Conditions</span></label>
                </div>

                <div className='w-full gap-3 px-3 mt-5 mb-3'>
                    <button className='w-full py-2 font-semibold text-white border border-white/20 rounded-lg bg-purple-600 hover:bg-purple-800' onClick={handleSubmit}>Sign Up</button>
                </div>

                <div className='mb-3'>
                    <h1 className='text-xs'>Already have any account? <Link to='/' className='text-purple-600 text-xs cursor-pointer'>Login</Link></h1>
                </div>

            </div>
        </>
    )
}