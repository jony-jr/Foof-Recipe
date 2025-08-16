import React from 'react'
import './Card.css'
import { MdOutlineFoodBank } from "react-icons/md";
import { Link } from 'react-router-dom';

export default function Card({recp}) {
  
  return (
    <>
      <section  >
        
        <div className="meal text-center hover:shadow-xl group  hover:scale-105 duration-300 transition-all bg-white p-12 pb-4  rounded-[35px]">
          <img src={recp.strMealThumb} className="w-full group-hover:rotate-[360deg] duration-700 transition-all rounded-full drop-shadow-xl  -translate-y-20  shadow-2xl" alt="Name" />
          <h3 className="font-semibold -mt-12 font-Pacifico tracking-wider	 text-xl select-none">{recp.strMeal.slice(0,10)}</h3>
          {recp.strArea &&  <h5 className="flex justify-center items-center gap-1 text-emerald-600 select-none my-2"> <MdOutlineFoodBank /> {recp.strArea}</h5>}
          <button className="text-white bg-green-900 mt-4 bg-secondary hover:bg-emerald-600 font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300  px-8 py-2 rounded-full">
            <Link to={`/mealdetails/${recp.idMeal}`} data-discover="true"> View Recipe</Link>
          </button>
        </div>

      </section>
    </>
  )
}
