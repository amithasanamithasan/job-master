import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { router } from './Routes/Routes.jsx'
import { RouterProvider } from 'react-router-dom'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='max-w-screen-xl mx-auto bg-cyan-500 '>
   <RouterProvider router={router} />
    </div>
  </StrictMode>,
)
