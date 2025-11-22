import React, { useContext } from 'react'
import foodRecipe from '../assets/food-recipe.png'
import { useEffect, useState } from 'react';
import api from '../api/axios';
import RecipeItems from './RecipeItems';
import {useNavigate} from 'react-router-dom';
import { Authcontext } from '../components/context';
export default function Home() {
  const navigate = useNavigate();
  const {isLogin,setIslogin,isOpen,setIsopen} = useContext(Authcontext);
  const [recipe, setRecipe] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
    useEffect(()=>{
    getRecipes();
  },[])


  const getRecipes =async()=>{
    try {
      const response = await api.get('/getrecipes');
      setRecipe(response.data.data);
      
    } catch (error) {
      setError('failed to load recipes')
    }finally{
      setLoading(false)
    }
  }

  const handleAddRecipe = ()=>{
  if(isLogin){
    navigate('/addrecipe');
    setIsopen(false)
  }else{
    setIsopen(true);
    navigate('/login');
  }    

  }
  return (
    <>
        <section>
            <div className="left">
                <h1>Food Recipe</h1>
                <h4>A refreshing quinoa salad packed with colorful veggies, feta cheese, and a zesty lemon dressing — light, healthy, and full of flavor.</h4>
                <button onClick={handleAddRecipe}>Share your recipe</button>
            </div>
            <div className="right">
                <img src={foodRecipe} alt="food_logo" />
            </div>
        </section>
        <div className='bg-wave'>
         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#0099ff9c" fill-opacity="1" d="M0,256L34.3,240C68.6,224,137,192,206,197.3C274.3,203,343,245,411,234.7C480,224,549,160,617,128C685.7,96,754,96,823,106.7C891.4,117,960,139,1029,165.3C1097.1,192,1166,224,1234,202.7C1302.9,181,1371,107,1406,69.3L1440,32L1440,320L1405.7,320C1371.4,320,1303,320,1234,320C1165.7,320,1097,320,1029,320C960,320,891,320,823,320C754.3,320,686,320,617,320C548.6,320,480,320,411,320C342.9,320,274,320,206,320C137.1,320,69,320,34,320L0,320Z"></path></svg>
        </div>
        
        <RecipeItems recipeData ={recipe} error={error} loading = {loading}/>
    </>
  )
}

