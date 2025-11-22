import React, { useState } from 'react'
import { MdTimer, MdDeleteOutline } from "react-icons/md";
import { FaHeart } from "react-icons/fa";
import { BiEdit } from "react-icons/bi";
import { Link } from 'react-router';

function RecipeItems({recipeData,error,loading}) {
  let favItem = JSON.parse(localStorage.getItem('fav')) ?? [];
 

  const favRecipe = (item)=>{
    const isAlreadyFav = favItem.some(recipe => recipe._id === item._id);
    if(!isAlreadyFav){
      favItem.push(item);
      localStorage.setItem('fav',JSON.stringify(favItem));
      alert("Recipe added to favourites");
      window.location.reload();
      
    }else{
      const updateFac = favItem.filter(recipe => recipe._id !== item._id);
      localStorage.setItem('fav',JSON.stringify(updateFac));
      alert("Recipe removed from favourites");
      window.location.reload();
    }
  
  }
  //  const path = window.location.pathname=== '/myrecipe' ? true : false;
  //  console.log(window.location.pathname);
  return (
    <>
    <h2 style={{marginTop:'2rem', padding:'1rem', textAlign:'center', fontSize:"2rem"}}>Food Recipes</h2>
    {loading && <p>Loading recipes...</p>}
      {error && <p style={{color:"red"}}>{error}</p>}
      {!loading && !error && recipeData.length === 0 && <p>no recipe found</p>}
      {!loading && !error && recipeData.length > 0 && <div className='recipe-list'>
        {recipeData.map((item,index)=>(
            <div key={index} className='recipe-card'>
              
                <img src={item.coverImage} alt="recipe_items" />
                <h3 style={{textAlign:'center', fontFamily:'unset'}}>{item.title}</h3>
                <div style={{display:'flex', justifyContent:'space-around', padding:'0.7rem'}}>
                    <div>
                        <p style={{justifySelf:'center' , alignSelf:'center', wordSpacing:'2px'}}><MdTimer />{item.duration}</p>
                    </div>
                    <FaHeart onClick={()=>favRecipe(item)} style={{ color: favItem.some(recipe => recipe._id === item._id) ? 'red' : 'gray'}} />
                </div>
            </div>
        ))}</div>}
    </>
  )
}


export default RecipeItems;