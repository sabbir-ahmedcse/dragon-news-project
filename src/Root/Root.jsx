import React from 'react'
import Header from '../Components/Header/Header'
import { Outlet, useNavigation } from 'react-router'
import Latest from '../Components/Latest'
import Navbar from '../Components/Navbar'
import LeftAside from '../Components/HomeLayOut/LeftAside'
import RightAside from '../Components/HomeLayOut/RightAside'
import { useNavigate } from 'react-router'
import Loader from '../Components/Loader'

const Root = () => {
    const {state}=useNavigation()
  return (
    <div>
    <header className='mt-6'> 
            <Header></Header>
            <section className='w-11/12 mx-auto my-4'>
                <Latest></Latest>
            </section>
            <section className='w-11/12 mx-auto my-4'>
                <Navbar></Navbar> 
            </section>
    </header>
        <main className='w-11/12 mx-auto grid grid-cols-12 gap-5 mt-8'>
            <section className='left-nav col-span-3 sticky h-fit top-0'>
                <LeftAside></LeftAside>
            </section>
            <section className='main col-span-6' >
                {state=="loading"? <Loader></Loader>:<Outlet></Outlet>}
            </section>
            <section className='right-nav col-span-3 sticky h-fit top-0'>
                <RightAside></RightAside>
            </section>
        </main>
    </div>
  )
}

export default Root