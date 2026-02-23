import React, { useState } from 'react'


function Login({handleLogin}) {


    const [email, setemail] = useState('')
    const [password, setpassword] = useState('')




    const submitHandler = (e) => {
     e.preventDefault()
      handleLogin(email, password)
     console.log("Form submitted with email:", email, "and password:", password );
     setemail("")
     setpassword("")
    }
  return (
    <div className="relative flex h-screen w-screen items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-900 via-blue-900 to-indigo-950">

      {/* Animated 3D Background Blobs */}

{/* Deep Water 3D Background */}

<div className="absolute w-[32rem] h-[32rem] bg-gradient-to-br from-blue-700 via-blue-900 to-indigo-900 rounded-full opacity-60 blur-[120px] mix-blend-lighten animate-water1 top-10 left-10"></div>

<div className="absolute w-[30rem] h-[30rem] bg-gradient-to-tr from-cyan-600 via-blue-800 to-blue-950 rounded-full opacity-50 blur-[130px] mix-blend-lighten animate-water2 bottom-10 right-10"></div>

<div className="absolute w-[26rem] h-[26rem] bg-gradient-to-r from-blue-800 via-indigo-800 to-blue-900 rounded-full opacity-50 blur-[110px] mix-blend-lighten animate-water3 top-1/2 left-1/3"></div>


      <div className="relative z-10 backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-8">
         <form  onSubmit={(e) =>{
           submitHandler(e)
         }}  
          className='flex flex-col items-center justify-center p-4'>
            <input value={email}
            onChange={(e) => setemail(e.target.value)}
             required type="Email" placeholder='Enter your email' className=' outline-none placeholder-text-gray-500 text-white border-2 border-emerald-600 px-5 py-3 m-2 text-xl rounded-full' />
            <input value={password}
            onChange={(e) => setpassword(e.target.value)} required type="Password"  placeholder='Enter your password' className=' outline-none placeholder-text-gray-500 text-white border-2 border-emerald-600 px-5 py-3 m-2 text-xl rounded-full' />
            <button type='Login' className=' bg-blue-500 w-full hover:scale-98 hover:bg-blue-600 text-white p-2 m-2 rounded-full'>Login</button>
         </form>
      </div>
    </div>
  )
}

export default Login
