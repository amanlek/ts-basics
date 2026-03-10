import { useState } from "react";

export function useAuth(){
    const [isLoggedIn, setIsLoggedIn]= useState<boolean>(false);

    const login =()=>{
        setIsLoggedIn(true);
    }
    
    const logout = ()=>{
        setIsLoggedIn(false);
    }

    return{
        isLoggedIn,
        login,
        logout,
    }
}
