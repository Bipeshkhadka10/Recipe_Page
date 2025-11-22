import React from 'react'
import { Routes,Route } from 'react-router';
import Home from '../pages/Home';
import Nav from '../components/Nav';
import MyRecipe from '../pages/MyRecipe';
import Favourites from '../pages/Favourites';
import Login from '../pages/Login';
import AddRecipe from '../pages/addRecipe';
import EditRecipe from '../pages/EditRecipe';

export default function RouteNav() {
  return (
    <>
    <Routes>
        <Route element = {<Nav/>} >
          <Route path='/' element={<Home/>}/>
          <Route path='/myrecipe' element={<MyRecipe/>}/>
          <Route path='/favourites' element={<Favourites/>}/>
          <Route path='/login' element={<Login/>}/>
          
        </Route>
       <Route path='/addrecipe' element={<AddRecipe />} />
       <Route path='/editrecipe/:id' element={<EditRecipe />} />
       
      </Routes>
    </>
  )
}
