import React, { useEffect, useState } from 'react'
import './Home.css'
import Card from './../Card/Card';
import axios from 'axios';
import Category from '../Category/Category';
import { ScaleLoader } from 'react-spinners'


export default function Home() {
  const [recipes, setRecipes] = useState([])
  const [loading, setloading] = useState(true)

  // https://www.themealdb.com/api/json/v1/1/filter.php?c=beef
  function getRecipe() {
    const { data } = axios('https://www.themealdb.com/api/json/v1/1/search.php?s')
      .then((res) => {
        setRecipes(res.data.meals)
      })
      .catch((rej) => { console.log(rej); })
      .finally(
        () => { setloading(false) }
      )
  }

  useEffect(() => {
    getRecipe()
  }, [])

  return (
    <>
        <Category/>
          {loading && <div className="flex justify-center items-center mx-auto mt-50 "><ScaleLoader color='#ed8936' /></div>}
        <section className="meals mt-24 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-20">
          {recipes.map((recp) =>
            <Card recp={recp} key={recp.idMeal} />
          )}
        </section>
    </>
  )
}
