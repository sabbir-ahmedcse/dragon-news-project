import React from 'react'

import Swimming from '../assets/swimming.png'
import Class from '../assets/class.png'
import Playground from '../assets/playground.png'
import Bg from '../assets/bg.png'

const QZone = () => {
  return (
    <div className='bg-gray-100 mt-5'>
        <h2 className='font-semibold p-2'>Q-Zone</h2>

      <img src={Swimming} alt="" className='text-center mx-auto' />

      <img src={Class} alt="" className='text-center mx-auto' />
      <img src={Playground} alt="" className='text-center mx-auto' />
      <img src={Bg} alt="" className='text-center mx-auto mt-5 rounded-md' />
      
    </div>
  )
}

export default QZone;