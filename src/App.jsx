import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Admin from './pages/Admin'
import Owner from './pages/Owner'
import User from './pages/User'

const router = createBrowserRouter([
  {
    path: '/', 
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/home', element: <User />},
      { path: '/admin', element: <Admin />},
      { path: '/owner', element: <Owner />}
    ]
  }
])

function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App