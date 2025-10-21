import React from 'react'
import { FaCableCar, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa6'

const FindUs = () => {
  return (
    <div className='mt-5'> 
        <div className=" grid grid-cols-1 ">
            <h2 className='font-black text-2xl my-3'>Find Us One</h2>
            <button className='btn join-item justify-start bg-gray-50 hover:bg-gray-200'><FaFacebook />Facebook</button>
            <button className='btn join-item justify-start  bg-gray-50 hover:bg-gray-200'> <FaTwitter></FaTwitter>Twitter </button>
            <button className='btn join-item justify-start  bg-gray-50 hover:bg-gray-200 '><FaInstagram></FaInstagram> Instagram</button>
        </div>
    </div>
  )
}

export default FindUs