import { da } from 'date-fns/locale'
import React, { useEffect, useState } from 'react'
import { useLoaderData, useParams } from 'react-router'
import NewsCard from '../../Components/NewsCard'

const CategoryNews = () => {
  const [categoriesNews, setCategoriesNews] = useState([])
  const { id } = useParams()

  const data = useLoaderData()
  // console.log(data)
  useEffect(() => {
    if (id == "0") {
      setCategoriesNews(data)
      return
    }
    else if (id == "1") {
      const filteredNews = data.filter((news) => news.others.is_today_pick == true)
      setCategoriesNews(filteredNews)
    }
    else {
      const filteredNews = data.filter(news => news.category_id == id)
      setCategoriesNews(filteredNews)
    }

  }, [data, id])

  return (
    <div>
      <div className=" ">
        {
        categoriesNews.map(news => <NewsCard news={news} key={news.id}></NewsCard>)
        }
      </div>

    </div>
  )
}

export default CategoryNews