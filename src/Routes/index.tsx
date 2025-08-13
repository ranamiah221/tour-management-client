import App from "@/App";
import About from "@/Pages/About";
import Login from "@/Pages/Login";
import Register from "@/Pages/Register";
import { createBrowserRouter } from "react-router";


export const router = createBrowserRouter([
    {
        Component:App,
        path:'/',
        children:[{
            Component:About,
            path:'about'
        }]
    },
    {
        Component:Login,
        path:'login'
    },
     {
        Component:Register,
        path:'register'
    }
   
])