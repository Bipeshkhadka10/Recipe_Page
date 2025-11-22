// import React, { createContext, useEffect, useState } from 'react'


// export const Authcontext = createContext();

// export default function AuthProvider({children}) {
//   const [token,setToken] = useState(localStorage.getItem("token"));
//   const [userEmail,setUserEmail] = useState(localStorage.getItem('user'));
//   const [islogin,setLogin] = useState(!!token);
//   const[isopen,setIsopen] = useState(false);

//   useEffect(()=>{
//    if(token){
//     localStorage.setItem("token",token);    
//     localStorage.setItem("user",userEmail);
//     setLogin(true);
//    }else{
//     localStorage.removeItem("token");    
//     localStorage.removeItem("user");
//     setLogin(false)
//    }
//   },[token])

//   const login=(tokenValue, userValue)=>{
//     setToken(tokenValue);
//     setUserEmail(userValue);  
//   }

//   const logout=()=>{
//     setToken(null);
//     setUserEmail(null);
    
//   }
//   return (
//     <Authcontext.Provider value={{islogin,userEmail,token,login,logout,isopen,setIsopen}}>
//       {children}
//     </Authcontext.Provider>
   
//   )
// }
