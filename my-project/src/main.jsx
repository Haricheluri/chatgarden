import { createRoot } from 'react-dom/client'
import './index.css'
import app from './Routes/AppRouter'
import { RouterProvider } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <>
    <RouterProvider router={app}/>
  </>
)
