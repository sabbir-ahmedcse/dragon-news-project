import React, { use } from 'react'
import { NavLink } from 'react-router'
const categoryPromise = fetch("/categories.json").then(res => res.json())

const Categories = () => {
  const categoryData= use(categoryPromise)
  // console.log(categoryData)
  return (
    <div>

        <h2 className='font-bold text-center'>All Category ({categoryData.length})</h2>

        <div className=" grid grid-cols-1 mt-5 gap-4 ">
          {
            categoryData.map(categories => 
           <NavLink to={`/category/${categories.id}`}
           key={categories.id}
           className={" hover:bg-gray-200 btn bg-white border-0 font-semibold justify-start"}>
            {categories.name}
           </NavLink>
           )
          }
        </div>
    </div>
  )
}

export default Categories