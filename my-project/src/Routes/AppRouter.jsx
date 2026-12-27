import Login from "../components/Login";
import Signup from "../components/Signup";
import Chat from "../components/Chat";
import AuthLayout from "../components/AuthLayout";
import { createBrowserRouter } from "react-router-dom";
import Error from "../components/Error";
const app=createBrowserRouter([
    {
        path:'/',
        element:<AuthLayout/>,

        children:[
            {
                index:true,
                element:<Login/>
            },
            {
                path:"signup",
                element:<Signup />
            },
   
        ]
    },
    { 
        path:"/protected/chat",
        element:<Chat />    
    },
    {
        path: "*",
        element: <Error />
    }


]);


export default app;