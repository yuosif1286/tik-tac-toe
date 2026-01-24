import { useEffect, useState } from "react";

export function useOnlineStatus(){
    const [isOnline,setOnline] = useState(true);

 useEffect(()=>{
        function handleOnline(){
        setOnline(true)
    }
    function handleOffLine(){
        setOnline(false)
    }
    window.addEventListener('online',handleOnline);
    window.addEventListener('offline',handleOffLine);
    return ()=>{
            window.addEventListener('online',handleOnline);
            window.addEventListener('offline',handleOffLine);
    }
 },[])
 return isOnline
}