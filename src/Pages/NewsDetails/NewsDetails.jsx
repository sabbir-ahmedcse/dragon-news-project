import React, { useEffect, useState } from 'react'
import Navbar from '../../Components/Navbar'
import RightAside from '../../Components/HomeLayOut/RightAside'
import Header from '../../Components/Header/Header'
import NewsDetailsCard from '../../Components/NewsDetailsCard'
import { useLoaderData, useParams } from 'react-router'

const NewsDetails = () => {
    const [news ,setNews] = useState([])

    const data = useLoaderData()
    const {id} = useParams()

    useEffect(()=>{
        const newsData = data.find(singletNews => singletNews.id == id)
        setNews(newsData)

    },[data , id])

  return (
    <div>
        <header className='mt-8'>
           <Header></Header>
        </header>
        <main className='w-11/12 mx-auto grid grid-cols-12 gap-5  mt-8'>
            <section className='col-span-9'>
                <NewsDetailsCard news={news}></NewsDetailsCard>
            </section>
            <section className='col-span-3'>
                <RightAside></RightAside>
            </section>
        </main>
    </div>
  )
}

export default NewsDetails