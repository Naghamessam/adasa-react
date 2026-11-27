import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <>
    <Navbar/>

  <main className='mt-24 min-h-screen'>
    <Outlet/>
  </main>

    <Footer/>
    </>
  )
}








