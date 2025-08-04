import React, { useState } from 'react'

function Login({handleLogin}) {

  
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const SubmitHandler = (e) =>{

    e.preventDefault()
    handleLogin(email,password)
  
    setEmail("")
    setPassword("")
  }
  return (
    <div>
      <div className='flex h-screen overflow-auto w-screen items-center justify-center'>
        <div className=" rounded-lg">
          <form 
          onSubmit={(e)=>{
             SubmitHandler(e)
          }} className='flex flex-col items-center justify-center'>
            <input
            value={email}
            onChange={(e)=>{
              setEmail(e.target.value)
            }}
            required className='border-2 m-5 border-emerald-600 rounded-full py-3 text-xl text-white outline-none bg-transparent placeholder:text-white px-5' type="email" placeholder='enter your email' />
            <input
            value={password}
            onChange={(e)=>{
              setPassword(e.target.value)
            }}
            required className='border-2  border-emerald-600 rounded-full py-3 text-xl text-white outline-none bg-transparent placeholder:text-white px-5'  type="password" placeholder='enter your password' />
            <button className='border-none  mt-5 rounded-full py-3  text-xl text-white outline-none bg bg-emerald-600 placeholder:text-white px-28' >Login</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
