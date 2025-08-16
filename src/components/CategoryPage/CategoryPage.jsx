import React, { useEffect, useState } from 'react'
import './CategoryPage.css'
import { useParams } from 'react-router-dom';
import Category from '../Category/Category';
import { ScaleLoader } from 'react-spinners';
import axios from 'axios';
import Card from '../Card/Card';
export default function CategoryPage() {
  const { name } = useParams()
  const [category, setCategory] = useState([])
  const [loading, setloading] = useState(true)

  // https://www.themealdb.com/api/json/v1/1/filter.php?c=beef
  function getCategory() {
    const { data } = axios(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${name}`)
      .then((res) => {
        setCategory(res.data.meals)
        console.log(res);
        
      })
      .catch((rej) => { console.log(rej); })
      .finally(
        () => { setloading(false) }
      )
  }

  useEffect(() => {
    getCategory()
  }, [name])

  return (
    <>
      {<Category />}
      {loading && <div className="flex justify-center items-center mx-auto mt-50 "><ScaleLoader color='#ed8936' /></div>}
      <section className="meals mt-24 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-20">
        {category.map((recp) =>
          <Card recp={recp} key={recp.idMeal} />
        )}
      </section>

    </>
  )
}
