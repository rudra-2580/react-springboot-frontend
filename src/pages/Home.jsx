import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const Home = () => {
  const API_URL =import.meta.env.VITE_API_URL;

  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const result = await axios.get(API_URL+"/getusers");
    setUsers(result.data);
  }

  const deleteUser= async (id)=>{
    await axios.delete(`${API_URL}/deleteuser/${id}`);
    loadUsers();
  }







  return (
    <div className='m-10 shadow-xl/30'>


      <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
        <table className="w-full text-sm text-left rtl:text-right text-body">
          <thead className="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default bg-slate-400">
            <tr>
              <th scope="col" className="px-6 py-3 font-medium">
                Sl No
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Name
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                User Name
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Email Id
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Action
              </th>
            </tr>
          </thead>
          <tbody>

            {
              users.map((user, index) => (
                <tr className="bg-neutral-primary border-b border-default" key={user.id}>
                  <th scope="row" className="px-6 py-4 font-medium text-heading whitespace-nowrap">
                    {index+1}
                  </th>
                  <td className="px-6 py-4">
                    {user.name}
                  </td>
                  <td className="px-6 py-4">
                    {user.username}
                  </td>
                  <td className="px-6 py-4">
                    {user.email}
                  </td>
                  <td className="px-6 py-4 flex justify-around">
                    <Link to={`viewuser/${user.id}`}  className="text-white bg-gradient-to-r from-teal-400 via-teal-500 to-teal-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-teal-300 dark:focus:ring-teal-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-lg">View</Link>
                    <Link to={`edituser/${user.id}`}  className="text-heading bg-gradient-to-r from-lime-200 via-lime-400 to-lime-500 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-lime-300 dark:focus:ring-lime-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-lg">Edit</Link>
                    <button onClick={()=>deleteUser(user.id)}  className="text-white bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br cursor-pointer  focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-lg">Delete</button>

                  </td>
                </tr>
              )
              )
            }


          </tbody>
        </table>
      </div>

    </div>
  )
}

export default Home
