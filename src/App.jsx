import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout'
import Home from './Components/Home'
import About from './Components/About'
import NotFound from './Components/Notfound'
import Blog from './Components/Blog'



function App() {

const router = createBrowserRouter([
  {path:"/" , element:<Layout/> , children:[
    {index:true , element:<Home/>},
    {path:"blog" , element:<Blog/>},
    {path:"about" , element:<About/>},
  ]},
   {path:"*" , element:<NotFound/>},
])


  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App