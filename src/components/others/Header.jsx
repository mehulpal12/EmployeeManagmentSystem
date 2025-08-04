import React, { useState } from 'react'

const Header = (props) => {
  // console.log(data.firstName)
  

  const logOut = ()=>{
    localStorage.setItem("loggedInUser",'')
    // localStorage.clear()
    // window.location.reload();
    // console.log(props.changeUser);
    props.changeUser("")
    
  }
  // const [username, setUsername] = useState('')
  // if(!data) {
  //   setUsername('admin');
  // }else{
  //   setUsername(data.firstName);
  // }
  return (
    <div className='text-white flex items-end justify-between'>
     <h1 className='text-2xl font-medium'> hello  <span className='text-3xl font-semibold'></span>  <br /></h1>
      <button className='bg-red-500 text-white mt-5 px-5 py-2 rounded-sm  text-lg font-medium' onClick={logOut}>logout</button>
    </div>
  )
}

export default Header
