import React from 'react'
import Marquee from 'react-fast-marquee';

const Latest = () => {
    return (
        <div className='flex items-center bg-gray-200 '>
            <p className='bg-secondary  py-2 px-3 '>Latest</p>
            <Marquee pauseOnHover={true} speed={60}	> 
                <p>Match Highlights: Germany vs Spain — as it happened   !   Match Highlights: Germany vs Spain as...</p>
                
                </Marquee>
        </div>
    )
}

export default Latest;