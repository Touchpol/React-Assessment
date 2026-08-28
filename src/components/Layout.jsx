import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className='min-h-screen bg-gray-200 text-gray-800'>
      <Navbar />
      <Outlet />
    </div>
  )
}

export default Layout