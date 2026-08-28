import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  return (
    <div className='flex flex-col items-center mt-10   gap-10'>
      <div className='text-6xl font-bold'>
        <h1>Generation Thailand</h1>
        <h2>React - Assessment</h2>
      </div>
      <div className='flex gap-60 font-bold'>
        <button onClick={() => navigate('/home')} className='border rounded-2xl p-4 shadow-xl hover:bg-neutral-300'>User Home Section</button>
        <button onClick={() => navigate('/admin')} className='border rounded-2xl p-4 shadow-xl hover:bg-neutral-300'>Admin Home Section</button>
      </div>
    </div>
  )
}

export default Header