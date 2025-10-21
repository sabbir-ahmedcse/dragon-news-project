import React from 'react'
import { NavLink, useParams } from 'react-router'

const NewsDetailsCard = ({news}) => {
    const {id} = useParams()
  return (
    <div className='space-y-5'>
         <img src={news.image_url} alt=""  className='object-cover w-full h-[350px] rounded-md '/>
         <h2 className='text-2xl'>{news.title}</h2>
         <p>{news.details}</p>

         <NavLink to={`/category/${id}`} className="btn bg-blue-600 text-white">All news in this category</NavLink>
    </div>
  )
}

export default NewsDetailsCard