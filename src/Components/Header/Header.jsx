import React from 'react'
import Logo from '../../assets/logo.png'
import { format } from 'date-fns'

const Header = () => {
    return (
        <div className='flex flex-col items-center text-center
   space-y-3 '>
            <img src={Logo} alt="" className='w-[350px]' />
            <p className='text-accent'>Journalism Without Fear or Favour</p>
            <p className='text-accent font-semibold'>{format(new Date(), "EEEE , MMMM dd , YYY  ")}</p>
        </div>
    )
}

export default Header