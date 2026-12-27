import axios from "axios";
import { useEffect } from "react";


const API=axios.create({
    baseURL:'https://chatgarden-5ne8.onrender.com/api/'
});


export function useApi(){
    const token=sessionStorage.getItem("token")

    useEffect(()=>{
        const interceptor=API.interceptors.request.use((config)=>{
            if(token){
                config.headers.Authorization=`Bearer ${token}`
            }
            return config;
        });
        return()=>API.interceptors.request.eject(interceptor);
    },
    
    [token]);
    return API;

};


export default API;