import React from "react";
import { BsViewList } from "react-icons/bs";
import { FaRegStar } from "react-icons/fa";
import { GrView } from "react-icons/gr";
import { NavLink } from "react-router";

const NewsCard = ({ news }) => {
    const {
        title,
        author,
        image_url,
        details,
        rating,
        total_view,
        tags,
        others,
        id
    } = news;

    return (
        <div className="bg-white shadow-md rounded-lg overflow-hidden mb-6">
            {/* Author Info */}
            <div className="">
                <div className="flex items-center p-4">
                    <img
                        src={author.img}
                        alt={author.name}
                        className="w-10 h-10 rounded-full mr-3"
                    />

                    <div>
                        <p className="font-semibold">{author.name}</p>
                        <p className="text-sm text-gray-500">
                            {new Date(author.published_date).toLocaleDateString()}
                        </p>
                    </div>
                </div>

                <div className="">
                    
                </div>
            </div>

            {/* Title */}
            <h2 className="text-xl font-bold px-4">{title}</h2>

            {/* Image */}
            <img src={image_url} alt={title} className="w-full h-64 object-cover mt-2 rounded-md" />

            {/* Details snippet */}
            <p className="px-4 py-2 text-gray-700">
                {details.length > 250 ? <> {details.slice(0, 150)}...<NavLink to={`/news-details/${id}`} className="text-red-500 font-semibold hover:underline cursor-pointer">Read More</NavLink></> : details}
            </p>

            {/* Tags & Others */}
            <div className="px-4 py-2 flex flex-wrap gap-2">
                {tags.map((tag) => (
                    <span
                        key={tag}
                        className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm"
                    >
                        {tag}
                    </span>
                ))}
                {others.is_today_pick && (
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                        Today’s Pick
                    </span>
                )}
                {others.is_trending && (
                    <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm">
                        Trending
                    </span>
                )}
            </div>

            {/* Rating & Views */}
            <div className="px-4 py-2 flex justify-between items-center text-gray-600 text-sm">
                <div className="flex gap-1 text-yellow-600 "> <FaRegStar /> <FaRegStar></FaRegStar> <FaRegStar /> <FaRegStar /> {rating?.number || 0}</div>
                <div className="flex gap-1"><GrView />{total_view || 0}</div>
            </div>

            {/* Read More */}
            <div className="px-4 py-2">

            </div>
        </div>
    );
};

export default NewsCard;
