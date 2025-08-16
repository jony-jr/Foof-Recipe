import React from 'react'
import './Category.css'
import { Link, useNavigate } from 'react-router-dom'
const categoryInfo = [
  { name: "All", to: '/' },
  { name: "Beaf", to: '/category/Beef' },
  { name: "BreakFast", to: '/category/Breakfast' },
  { name: "Chicken", to: '/category/Chicken' },
  { name: "Desert", to: '/category/Dessert' },
  { name: "Goat", to: '/category/Goat' },
  { name: "Lamb", to: '/category/Lamb' },
  { name: "Miscellaneous", to: '/category/Miscellaneous' },
  { name: "Pasta", to: '/category/Pasta' },
  { name: "Pork", to: '/category/Pork' },
  { name: "Seafood", to: '/category/Seafood' },
  { name: "Side", to: '/category/Side' },
  { name: "Starter", to: '/category/Starter' },
  { name: "Vegan", to: '/category/Vegan' },
  { name: "Vegetarian", to: '/category/Vegetarian' },
]
export default function Category() {
  const navigate = useNavigate();

  const handleCategoryChange = (event) => {
    const selectedCategory = event.target.value;
    // Find the corresponding category object to get the correct URL
    const selected = categoryInfo.find((term) => term.name === selectedCategory);
    if (selected) {
      navigate(selected.to); // Navigate to the category URL
    }
  };
  return (
    <>
      <h1 className="font-[Pacifico] text-3xl md:text-5xl text-center font-bold py-5 bg-gradient-to-r from-[#f19524]  to-[#c90519]  bg-clip-text text-transparent select-none">Learn, Cook, Eat Your Food</h1>
      <ul className="sm:flex hidden mt-8 flex-wrap gap-4  font-medium text-center text-gray-500 border-b border-gray-200 ">
        {categoryInfo.map((catg, indx) =>
          <li className="me-2" key={indx}>
            <Link aria-current="page" className="inline-block catLink px-4 py-2  border transition-all hover:shadow-xl shadow duration-300 rounded-full hover:text-gray-600 hover:bg-gray-50 " to={catg.to} data-discover="true">{catg.name}</Link>
          </li>

        )}

      </ul>

      <form className="max-w-sm mx-auto sm:hidden ">
        <label htmlFor="underline_select" className="sr-only">Underline select</label>
        <select id="underline_select" className="block py-2.5 px-0 w-full text-xl text-gray-900 bg-transparent border-0 border-b-2 border-gray-200 appearance-none  focus:outline-none focus:ring-0 focus:border-gray-200 peer" onChange={handleCategoryChange}>
          <option defaultValue="" disabled  >
            Choose Recipe
          </option>
          
          {categoryInfo.map((category) => (
            <option key={category.name} defaultValue={category.name}>
              {category.name}
            </option>
          ))}
        </select>
      </form>


    </>
  )
}
