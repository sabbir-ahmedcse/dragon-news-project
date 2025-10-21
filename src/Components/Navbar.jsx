import React, { use } from 'react'
import { Link, NavLink } from 'react-router'
import User from '../assets/user.png'
import { AuthContext } from '../Providar/AuthProvider'

const Navbar = () => {

  const {user, logOut} = use(AuthContext)

  const handleSignOut =()=>{
   logOut()
   .then(()=>{
    alert(" You Logged Successful ")
   }).catch(error =>{
    console.log(error.message)
   })
  }
  return (
    <div className='flex justify-around items-center '>
        <div className=""></div>
        <div className=" flex gap-5">
            <NavLink to='/'>Home</NavLink>
            <NavLink to='/about'>About</NavLink>
            <NavLink to='/career'>Career</NavLink>
        </div>
        <div className=" flex gap-5">
            <img src={`${ user? user.photoURL : User}`} alt="" className='w-12 h-12 rounded-full'/>
           {

            user ? <button onClick={handleSignOut} className='btn bg-gray-600 px-8 text-white '>SignOUT</button>:
             <NavLink to="/auth/login"  className='btn bg-gray-600 px-8 text-white '>Login</NavLink>
  
           }
        </div>
    </div>
  )
}

export default Navbar