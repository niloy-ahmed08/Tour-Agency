import { createBrowserRouter } from "react-router"
import Home from "./Pages/Home";
import RootLayout from "./RootLayout";
import Destinations from "./Feautre/Destinations";
import FeaturedDestinations from "./Feautre/FeaturedDestinations";

export const router =createBrowserRouter([
  {
    path: "/",
    Component:RootLayout ,
    children: [
      { index: true, Component: Home},
      {path:'/destinations',Component:Destinations},
      {path:'/packages',Component:FeaturedDestinations}

    

    ],
  },
]);