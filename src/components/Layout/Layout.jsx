import React from 'react'
import Aside from './../Aside/Aside';
import { Outlet } from 'react-router-dom';
import Footer from './../Footer/Footer';
import logo from '../../assets/images/logo.png'

export default function Layout() {
  return (
    <>
      <Aside logo={logo} />
      <div className="p-5 sm:ml-64  bg-[#f4f2ee]">
        <div className="p-10   min-h-screen">
          <Outlet />
        </div>
      </div>
      <Footer logo={logo} />
    </>
  )
}
