import { createBrowserRouter } from "react-router"
import Home from "./Pages/Home";
import RootLayout from "./RootLayout";
import Destinations from "./Feautre/Destinations";
import FeaturedDestinations from "./Feautre/FeaturedDestinations";
import Contact from "./Feautre/Contact";
import VisaServices from "./Feautre/VisaServices";
import Hero from "./Feautre/Hero";

export const router =createBrowserRouter([
  {
    path: "/",
    Component:RootLayout ,
    children: [
      { index: true, Component: Home},
      {path:'/packages',Component:Destinations},
      {path:'/destinations',Component:FeaturedDestinations},
      {path:'/visa',Component:VisaServices},
      {path:'/about',Component:Hero},
       {path:'//contact',Component:Contact}
    

    ],
  },
]);