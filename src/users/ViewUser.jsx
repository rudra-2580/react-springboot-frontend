import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const ViewUser = () => {
  const API_URL =import.meta.env.VITE_API_URL;

const {id}=useParams();
const [user,setUser]=useState({});

useEffect(()=>{
userDetails();
},[])

const userDetails= async ()=>{
  const res=await axios.get(`${API_URL}/viewuser/${id}`);
  setUser(res.data);
}

  return (
   <div className='m-auto mt-10 shadow-xl/30 border-2 rounded-2xl w-xl pb-5'>
      <h1 className='text-3xl font-bold text-center'>User Details Page</h1>
      <hr />
      <div className='mt-5 p-10 font-serif '>
       <p>Id : <span className='ml-2 font-bold'>{user.id}</span></p>
       <p>Name : <span className='ml-2 font-bold'>{user.name}</span></p>
       <p>User Name : <span className='ml-2 font-bold'>{user.username}</span></p>
       <p>Email: <span className='ml-2 font-bold'>{user.email}</span></p>
      </div>
      <div className='text-center'><Link to="/" className='bg-slate-400 rounded-md p-1 border shadow-lg shadow-gray-500 w-40' >Go Home</Link></div>
    </div>
  )
}

export default ViewUser
