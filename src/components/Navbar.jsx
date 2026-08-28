import { useNavigate } from 'react-router-dom'

const Navbar = () => {
    const navigate = useNavigate();
    return (
        <div className='h-20 px-20 flex justify-end gap-8 border-b font-bold'>
            <button onClick={() => navigate('/')}>Home</button>
            <button onClick={() => navigate('/owner')}>Owner</button>
        </div>
  )
}

export default Navbar