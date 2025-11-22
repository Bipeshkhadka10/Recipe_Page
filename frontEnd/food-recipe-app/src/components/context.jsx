import { createContext, useState } from "react";


export const Authcontext = createContext();

export function AuthProvider({children}){
    const [isLogin,setIslogin] = useState(!!localStorage.getItem('token'));
    const [isOpen,setIsopen] = useState(false);
    return(
        <Authcontext.Provider value={{isOpen,setIsopen,isLogin,setIslogin}}>
            {children}
        </Authcontext.Provider>
    )
}