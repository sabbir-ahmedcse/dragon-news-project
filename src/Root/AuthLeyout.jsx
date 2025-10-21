import React from 'react'
import Navbar from '../Components/Navbar'
import { Outlet } from 'react-router'

const AuthLeyout = () => {
  return (
    <div>

      <div className=" bg-gray-100 min-h-screen ">
         <header className='w-11/12 mx-auto py-4'>
        <Navbar></Navbar>
      </header>
      <main>
        <Outlet></Outlet>
      </main>
      </div>

    </div>
  )
}

export default AuthLeyout