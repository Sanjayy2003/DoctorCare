import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate,Outlet } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import ChatbotIcon from './ChatbotIcon';

const Navbar = () => {

  const navigate = useNavigate()

  const [showMenu, setShowMenu] = useState(false)
  const { token, setToken, userData, getCartCount } = useContext(AppContext)

  const logout = () => {
    localStorage.removeItem('token')
    setToken(false)
    navigate('/login')
  }

  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-indigo-100 animate-slide-down'>
      <img onClick={() => navigate('/')} className='w-44 cursor-pointer hover:scale-105 transition-transform duration-300' src={assets.logo} alt="DoctorCare" />
      <ul className='md:flex items-start gap-7 font-medium hidden'>
        <NavLink to='/' >
          <li className='py-1 nav-link text-gray-700 hover:text-primary transition-colors duration-300'>HOME</li>
          <hr className='border-none outline-none h-0.5 bg-gradient-to-r from-primary to-accent w-3/5 m-auto hidden' />
        </NavLink>
        <NavLink to='/doctors' >
          <li className='py-1 nav-link text-gray-700 hover:text-primary transition-colors duration-300'>ALL DOCTORS</li>
          <hr className='border-none outline-none h-0.5 bg-gradient-to-r from-primary to-accent w-3/5 m-auto hidden' />
        </NavLink>
        <NavLink to='/medicines' >
          <li className='py-1 nav-link text-gray-700 hover:text-primary transition-colors duration-300'>MEDICINES</li>
          <hr className='border-none outline-none h-0.5 bg-gradient-to-r from-primary to-accent w-3/5 m-auto hidden' />
        </NavLink>
        <NavLink to='/about' >
          <li className='py-1 nav-link text-gray-700 hover:text-primary transition-colors duration-300'>ABOUT</li>
          <hr className='border-none outline-none h-0.5 bg-gradient-to-r from-primary to-accent w-3/5 m-auto hidden' />
        </NavLink>
        <NavLink to='/contact' >
          <li className='py-1 nav-link text-gray-700 hover:text-primary transition-colors duration-300'>CONTACT</li>
          <hr className='border-none outline-none h-0.5 bg-gradient-to-r from-primary to-accent w-3/5 m-auto hidden' />
        </NavLink>
        <NavLink to='/emergency' >
          <li className='py-1 text-red-600 hover:text-red-700 transition-colors duration-300'>EMERGENCY</li>
        </NavLink>

         <li>
    <ChatbotIcon />
  </li>
      </ul>

      <div className='flex items-center gap-4 '>
        {/* Cart Icon */}
        <div onClick={() => navigate('/cart')} className='relative cursor-pointer group'>
          <i className='fas fa-shopping-cart text-lg text-gray-600 group-hover:text-primary transition-colors duration-300'></i>
          {getCartCount() > 0 && (
            <span className='absolute -top-2 -right-2 w-5 h-5 bg-gradient-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-scale-in'>
              {getCartCount()}
            </span>
          )}
        </div>

        {
          token && userData
            ? <div className='flex items-center gap-2 cursor-pointer group relative'>
              <img className='w-8 rounded-full ring-2 ring-primary/20 hover:ring-primary/50 transition-all duration-300' src={userData.image} alt="" />
              <img className='w-2.5' src={assets.dropdown_icon} alt="" />
              <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
                <div className='min-w-48 glass rounded-xl flex flex-col gap-4 p-4 shadow-glass dropdown-animated'>
                  <p onClick={() => navigate('/my-profile')} className='hover:text-primary cursor-pointer transition-colors duration-200'>My Profile</p>
                  <p onClick={() => navigate('/my-appointments')} className='hover:text-primary cursor-pointer transition-colors duration-200'>My Appointments</p>
                  <p onClick={() => navigate('/my-orders')} className='hover:text-primary cursor-pointer transition-colors duration-200'>My Orders</p>
                  <p onClick={logout} className='hover:text-red-500 cursor-pointer transition-colors duration-200'>Logout</p>
                </div>
              </div>
            </div>
            : <button onClick={() => navigate('/login')} className='btn-glow px-8 py-3 rounded-full font-light hidden md:block text-sm'>Create account</button>
        }
        <img onClick={() => setShowMenu(true)} className='w-6 md:hidden cursor-pointer' src={assets.menu_icon} alt="" />

        {/* ---- Mobile Menu ---- */}
        <div className={`md:hidden ${showMenu ? 'fixed w-full' : 'h-0 w-0'} right-0 top-0 bottom-0 z-20 overflow-hidden bg-white/95 backdrop-blur-xl transition-all duration-500`}>
          <div className='flex items-center justify-between px-5 py-6'>
            <img src={assets.logo} className='w-36' alt="" />
            <img onClick={() => setShowMenu(false)} src={assets.cross_icon} className='w-7 cursor-pointer hover:rotate-90 transition-transform duration-300' alt="" />
          </div>
          <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
            <NavLink onClick={() => setShowMenu(false)} to='/'><p className='px-4 py-2 rounded-full inline-block hover:bg-primary/10 transition-colors duration-300'>HOME</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/doctors' ><p className='px-4 py-2 rounded-full inline-block hover:bg-primary/10 transition-colors duration-300'>ALL DOCTORS</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/medicines' ><p className='px-4 py-2 rounded-full inline-block hover:bg-primary/10 transition-colors duration-300'>MEDICINES</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/about' ><p className='px-4 py-2 rounded-full inline-block hover:bg-primary/10 transition-colors duration-300'>ABOUT</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/contact' ><p className='px-4 py-2 rounded-full inline-block hover:bg-primary/10 transition-colors duration-300'>CONTACT</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/emergency' ><p className='px-4 py-2 rounded-full inline-block text-red-600 hover:bg-red-50 transition-colors duration-300'>EMERGENCY</p></NavLink>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Navbar
