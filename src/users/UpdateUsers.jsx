import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useParams } from 'react-router-dom';

const UpdateUsers = () => {

  const API_URL =import.meta.env.VITE_API_URL;

  const navigate = useNavigate();
  const { id } = useParams();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm();

  useEffect(() => {
    const userDetails = async () => {
      const res = await axios.get(`${API_URL}/viewuser/${id}`);
      reset(res.data); // Populates all registered fields cleanly
    };
    userDetails();
  }, [id, reset]);

  async function formSbmt(data) {
    const updatedUser = {
      name: data.name,
      username: data.username,
      email: data.email
    };
    await axios.put(`${API_URL}/edituser/${id}`, updatedUser);
    navigate("/");
  }



  return (
    <div className='m-auto mt-10 shadow-xl/30 border-2 rounded-2xl text-center w-xl pb-5'>
      <h1 className='text-3xl font-bold'>Edit User Page</h1>

      <form onSubmit={handleSubmit(formSbmt)} className="m-10">
        <label > Name : </label><input type="text" className="border-2 rounded m-2" {...register(
          'name',
          {
            required: { value: true, message: '* fill the box' },
            minLength: { value: 3, message: '* minimum length 3' }
          })}

        /> {errors.name && <span className='text-red-500'>{errors.name.message}</span>} <br />


        <label>User Name : </label><input type="text" className="border-2 rounded m-2" {...register(
          'username',
          {
            required: { value: true, message: '* fill the box' },
            minLength: { value: 3, message: '* minimum length 3' }
          })}
        /> {errors.username && <span className='text-red-500'>{errors.username.message}</span>} <br />


        <label> Email Name : </label><input type="email" className="border-2 rounded m-2" {...register(
          'email',
          {
            required: { value: true, message: '* fill the box' },
            minLength: { value: 3, message: '* minimum length 3' }
          })}
        /> {errors.email && <span className='text-red-500'>{errors.email.message}</span>} <br />


        <div className='flex justify-evenly'>
          <button type='submit' className='bg-blue-400 rounded-md p-1 border shadow-lg shadow-gray-500 w-40 cursor-pointer'>Submit</button>
          <Link to="/" className='bg-red-400 rounded-md p-1 border shadow-lg shadow-gray-500 w-40' >Cancel</Link>
        </div>
      </form>


    </div>
  )
}

export default UpdateUsers
