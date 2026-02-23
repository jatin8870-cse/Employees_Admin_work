import React from 'react'
import { useState } from 'react-dom'
import { setLocalStorage } from '../../utils/localStorage'


const Header = (props) => {
  //  console.log(props.data.firstName)

const logOutUser = () => {
localStorage.setItem('loggedInUser','');
props.changeUser('')
}


  return (
    
    <div  className='flex items-end justify-between '>
      {/* console.log(props) */}
      <h1 className='text-2xl font-medium '>Hello <br/> <span className='text-3xl  font-semibold'>  {props.data?.firstName|| "Admin"} 👋</span></h1>
      <button onClick={logOutUser}
      className='bg-red-500 text-lg font-medium text-white px-4 py-2 rounded-small'>Logout</button>
    </div>
  )
}

export default Header
