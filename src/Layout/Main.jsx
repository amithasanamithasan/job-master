import React from 'react'
import { Outlet } from 'react-router-dom'

import '../App.css'
 const Main = () => {
   return (
     <div>
        <Outlet></Outlet>
     </div>
   )
 }

 export default Main