import React ,{useEffect, useState}from 'react'
import { Link } from 'react-router-dom';
import { MdTimer, MdDeleteOutline } from "react-icons/md";
import { FaHeart } from "react-icons/fa";

export default function Favourites() {

  const favRecipe = JSON.parse(localStorage.getItem('fav')) ?? [];
  
  
  const handlefav = (item)=>{
    const isAlreadyFav = favRecipe.some(recipe => recipe._id === item._id);
    if(isAlreadyFav){
      const updateFac = favRecipe.filter(recipe => recipe._id !== item._id);
      localStorage.setItem('fav',JSON.stringify(updateFac));
      alert("Recipe removed from favourites");
      window.location.reload();
    }
  
  }
  

  

  
  return (
    <div style={{textAlign:'center',minHeight:'80vh'}}>
      
       { favRecipe && <div style={{display:'flex',marginTop:"2rem"}}>{favRecipe.map((item,index)=>(
                    <div key={index} className='recipe-card' style={{ width:"30vw", margin:"20px"}}>
                      
                        <img src={item.coverImage} alt="recipe_items" />
                        <h3 style={{textAlign:'center', fontFamily:'unset'}}>{item.title}</h3>
                        <div style={{display:'flex', justifyContent:'space-around', padding:'0.7rem'}}>
                            <div>
                                <p style={{justifySelf:'center' , alignSelf:'center', wordSpacing:'2px'}}><MdTimer />{item.duration}</p>
                            </div>
                            <FaHeart onClick={()=>{handlefav(item)}} style={{ color: favRecipe.some(recipe => recipe._id === item._id) ? 'red' : 'gray'}}/>       
                        </div>
                    </div>
                ))}
      </div>}
    </div>
  )
}
