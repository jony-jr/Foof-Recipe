import React from 'react'
import './Footer.css'
import { Link } from 'react-router-dom'

export default function Footer({ logo }) {
  return (
    <>
      <footer className="absolute start-0 end-0 z-40 bg-white  shadow-sm ">
        <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">
          <div className="flex items-center justify-between  ">
            <Link to="" className="flex items-center  sm:mb-0 space-x-3 rtl:space-x-reverse">
              <img src={logo} className='w-20' alt="" />
              <span className="text-orange-500 font-serif self-center text-2xl font-semibold whitespace-nowrap">Rcipe</span>
            </Link>
            <Link to="" className="text-[#9cdea0] text-2xl  me-4 md:me-6">Details</Link>
          </div>
          <hr className="my-6 border-gray-200 sm:mx-auto  lg:my-5" />
          <span className="block text-sm text-gray-500 sm:text-center ">© 2025 <Link to="" className="hover:underline">Ahmed Wael™</Link> . All Rights Reserved.</span>
        </div>
      </footer>
    </>
  )
}
