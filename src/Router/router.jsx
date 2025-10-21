import React from 'react'
import { createBrowserRouter } from 'react-router';
import Root from '../Root/Root';
import Home from '../Pages/Home/Home';
import About from '../Pages/About/About';
import Career from '../Pages/Career/Career';
import CategoryNews from '../Pages/CategoryNews/CategoryNews';
import AuthLeyout from '../Root/AuthLeyout';
import Login from '../Pages/Login/Login';
import Register from '../Pages/Register/Register';
import NewsDetails from '../Pages/NewsDetails/NewsDetails';
import PrivetProvider from '../Providar/PrivetProvider';
import Error from '../Pages/Error/Error';
import Loader from '../Components/Loader';

const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            {
                path: '/',
                Component: Home
            },
            {
                path: '/about',
                Component: About
            },
            {
                path: '/career',
                Component: Career
            },






            {
                path: '/category/:id',
                Component: CategoryNews,
                loader: () => fetch("/news.json"),
                hydrateFallbackElement: <Loader></Loader>

            }
        ]

    },
    {
        path: '/auth',
        Component: AuthLeyout,
        children: [
            {
                path: "/auth/login",
                Component: Login
            },
            {
                path: '/auth/register',
                Component: Register
            }
        ]
    },

    {
        path: "/news-details/:id",
        loader: () => fetch("/news.json"),
        element: <PrivetProvider><NewsDetails></NewsDetails></PrivetProvider>,
        hydrateFallbackElement: <Loader></Loader>

    },


])

export default router;