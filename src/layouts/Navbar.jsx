import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='bg-blue-800 h-11 '>
     <div className='flex justify-between mr-5 ml-5 text-white'>
      <h1 className='mt-2 font-bold text-lg'>SpringBoot and React App</h1>
      <Link className='mt-2 border-1 rounded-md p-1 bg-green-500' to="/adduser">Add Users</Link>
     </div>
    </div>

   
  )
}

export default Navbar
