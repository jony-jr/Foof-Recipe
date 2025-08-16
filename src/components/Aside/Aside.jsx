import React, { useState } from 'react'
import './Aside.css'
import Home from '../Home/Home'
import { Link } from 'react-router-dom'
import { GiMeal } from "react-icons/gi";
import { TbListDetails } from "react-icons/tb";
import { PiMapPinSimpleAreaBold } from "react-icons/pi";



export default function Aside({ logo }) {

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  //Close sidebar when clicking outside
  const handleOutsideClick = (e) => {
    if (isSidebarOpen && e.target.closest('#logo-sidebar') === null && e.target.closest('[data-drawer-toggle="logo-sidebar"]') === null) {
      setIsSidebarOpen(false);
    }
  };
  return (
    <section onClick={handleOutsideClick}>
      <button
        data-drawer-target="logo-sidebar"
        data-drawer-toggle="logo-sidebar"
        aria-controls="logo-sidebar"
        type="button"
        className="inline-flex items-center p-2 mt-2 ms-3 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 "
        onClick={toggleSidebar}
      >
        <span className="sr-only">Open sidebar</span>
        <svg className="w-6 h-6" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path
            clipRule="evenodd"
            fillRule="evenodd"
            d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"
          />
        </svg>
      </button>
      <aside
        id="logo-sidebar"
        className={`fixed top-0 left-0 z-40 w-64 h-screen transition-transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } sm:translate-x-0`}
        aria-label="Sidebar"
      >
        <div className="h-full px-3 py-4 overflow-y-auto bg-gray-50">
          {/* Close Button */}
          <button
            type="button"
            className="text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200  p-2 rounded-lg sm:hidden"
            onClick={toggleSidebar}
          >
            <span className="sr-only">Close sidebar</span>
            <svg className="w-6 h-6" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
          <Link to="/" className="flex items-center ps-2.5 mb-5">
            <img src={logo} alt="Recipe logo" className="select-none" />
          </Link>
          <ul className="space-y-2 font-medium">
            <li className="px-4 bg-orange-400 hover:scale-105 hover:shadow-xl hover:shadow-orange-50 transition-all mb-6 rounded-xl text-lg shadow-lg shadow-orange-300 font-semibold text-white">
              <Link className="flex items-center p-2 rounded-lg" to="/" data-discover="true">
                <GiMeal />
                <span className="ms-2">Meals</span>
              </Link>
            </li>
            <li className="px-4 bg-orange-50 hover:scale-105 hover:shadow-xl hover:shadow-orange-50 transition-all mb-6 rounded-xl text-lg shadow-lg shadow-orange-300 font-semibold text-black">
              <Link className="flex items-center p-2 rounded-lg" to="/" data-discover="true">
                <TbListDetails />
                <span className="ms-2">Ingredients</span>
              </Link>
            </li>
            <li className="px-4 bg-orange-50 hover:scale-105 hover:shadow-xl hover:shadow-orange-50 transition-all mb-6 rounded-xl text-lg shadow-lg shadow-orange-300 font-semibold text-black">
              <Link className="flex items-center p-2 rounded-lg" to="/" data-discover="true">
                <PiMapPinSimpleAreaBold />
                <span className="ms-2">Area</span>
              </Link>
            </li>
          </ul>
        </div>
      </aside>
      {isSidebarOpen && <div className="sm:hidden fixed inset-0 z-[10] bg-black opacity-10"></div>}
    </section>
  );
}
