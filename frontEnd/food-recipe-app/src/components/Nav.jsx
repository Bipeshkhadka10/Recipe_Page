import React from 'react';
import food from '../assets/logo.png'
import{Link,NavLink,Outlet,Route,Routes} from 'react-router';
import { useNavigate } from 'react-router-dom';
import { useState,useEffect ,useContext} from 'react';
import { Authcontext } from './context';
import {jwtDecode} from 'jwt-decode';


export default function Nav() {
  const {isLogin,setIslogin,isOpen,setIsopen} = useContext(Authcontext);
  const navigate = useNavigate();
  let token = localStorage.getItem('token');
  var decodedToken=token? jwtDecode(token):null;
  useEffect(()=>{
    setIslogin(!!token)
  },[token])
  const checkLogin = () => {
    if (isLogin) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setIslogin(false);
      setIsopen(false);
    } else {
     setIsopen(true);
    }
  };

  return (
    <>
      <div className="navbar">
        <div className="logo">
          <Link className="link" to="/">
            <img src={food} alt="main_logo" />
          </Link>
        </div>

        <ul>
          <li><NavLink className="link" to="/">Home</NavLink></li>
          <li><NavLink className="link" to={isLogin ? "/myrecipe":"/login"} onClick={()=>setIsopen(true)}>MyRecipe</NavLink></li>
          <li><NavLink className="link" to={isLogin ? "/favourites": "/login"} onClick={()=>setIsopen(true)}>Favourites</NavLink></li>
          {decodedToken && <li><span>{`(${decodedToken.email})`}</span></li>}
          <li onClick={checkLogin}>
            <NavLink className="link" to="/login">
              <p>{isLogin ? "Logout" : "Login"}</p>
            </NavLink>
          </li>
        </ul>
      </div>
      <Outlet />
    </>
  );
}