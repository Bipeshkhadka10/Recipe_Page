import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { jwtDecode } from 'jwt-decode';
import { MdTimer, MdDeleteOutline } from "react-icons/md";
import { FaHeart } from "react-icons/fa";
import { BiEdit } from "react-icons/bi";
import { useNavigate ,Link } from 'react-router-dom';


export default function MyRecipe() {
  const [loading, setLoading] = useState(true);
  const [recipes, setRecipes] = useState([]);  // ✅ store recipes in state
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const path = window.location.pathname === '/myrecipe' ? true : false;
  // ✅ fetch all recipes
  const getAllRecipes = async () => {
    try {
      const response = await api.get('/getrecipes');
      return response.data.data; // assuming backend sends { data: [...] }
    } catch (error) {
      setError('Failed to load recipes');
      return [];
    }
  };

  // ✅ filter only logged-in user’s recipes
  const getMyRecipes = async () => {
    try {
      const token = localStorage.getItem('token');
      const userId = token ? jwtDecode(token).id : null;
      const allRecipes = await getAllRecipes();
      const myRecipes = allRecipes.filter(item => item.createdBy === userId);
      setRecipes(myRecipes);
    } catch (error) {
      console.error(error);
      setError('Error loading your recipes');
    } finally {
      setLoading(false);
    }
  };

  // ✅ Run once when component loads
  useEffect(() => {
    getMyRecipes();
  }, []);

  // ✅ Loading & Error states
  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;


  const deleteRecipe = async(recipeId)=>{
    const response = await api.delete(`/deleterecipe/${recipeId}`);
    if(response){
        alert("Recipe deleted successfully");
        setRecipes(prev => prev.filter(item => item._id !== recipeId))
        let favItem = JSON.parse(localStorage.getItem('fav')) ?? [];
        favItem = favItem.filter(item => item._id !== recipeId);
        localStorage.setItem('fav',JSON.stringify(favItem));  
    }
   
}

  return (
    <div style={{ textAlign: "center" ,minHeight:'80vh', paddingTop:'2rem'}}>
      <h1>My Recipes</h1>
      <div>
        {recipes.length > 0 ? (
          recipes.map((item, index) => (
            <div key={index} className='recipe-card' style={{width:"30vw", margin:'20px'}}>
              <img src={item.coverImage} alt="recipe_items" />
              <h3 style={{ textAlign: 'center', fontFamily: 'unset' }}>{item.title}</h3>
              <div style={{ display: 'flex', justifyContent: 'space-around' }}>
                <div>
                  <p style={{ marginTop: '2px', wordSpacing: '2px' }}>
                    <MdTimer /> {item.duration}
                  </p>
                </div>
                {!path ? <FaHeart />:
                                    <div className='action' style={{gap:'0.8rem', display:"flex", fontSize:'20px'}}>
                                      <span><Link to={`/editrecipe/${item._id}`} style={{color:"grey"}}><BiEdit /></Link></span>
                                      <span><MdDeleteOutline onClick={()=>{
                                        deleteRecipe(item._id)}} />
                                      </span>
                                   </div>
                }
                
              </div>
            </div>
          ))
        ) : (
          <p>No recipes found.</p>
        )}
      </div>
    </div>
  );
}
