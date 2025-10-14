import { faFacebook, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faCircleUser, faBars } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relative">
      {/* Top Bar */}
      <div className='flex items-center justify-between p-4 bg-white shadow-md relative z-50'>
        {/* Logo */}
        <div>
          <img src="https://www.creativefabrica.com/wp-content/uploads/2021/05/14/Wedding-Planner-Logo-Design-Graphics-12024269-1.jpg" alt="logo" width={70} height={70} />
        </div>

        {/* Heading */}
        <h1 className="absolute left-1/2 transform -translate-x-1/2 text-3xl md:text-5xl font-extrabold bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-transparent bg-clip-text drop-shadow-lg text-center">
          Amora Wed
        </h1>

        {/* Social & Login */}
        <div className='hidden md:flex items-center space-x-3'>
          <FontAwesomeIcon icon={faInstagram} className="text-pink-500 hover:text-pink-600 transition" />
          <FontAwesomeIcon icon={faTwitter} className="text-pink-500 hover:text-blue-500 transition" />
          <FontAwesomeIcon icon={faFacebook} className="text-pink-500 hover:text-blue-800 transition" />
          <Link to='/login'>
            <FontAwesomeIcon className="text-pink-500 hover:text-blue-800 transition" icon={faCircleUser} style={{ height: "25px", width: "25px" }} />
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <div className='md:hidden'>
          <FontAwesomeIcon
            icon={faBars}
            className="text-2xl cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          />
        </div>
      </div>

      {/* Desktop Navbar */}
      <nav className='hidden md:flex justify-center bg-pink-800 text-white space-x-6 py-2 font-medium'>
        <Link className="hover:text-yellow-300 transition" to={'/'}>Home</Link>
        <Link className="hover:text-yellow-300 transition" to={'/all-books'}>Collections</Link>
        <Link className="hover:text-yellow-300 transition" to={'/Careers'}>Careers</Link>
        <Link className="hover:text-yellow-300 transition" to={'/Contact'}>Contact</Link>
      </nav>

      {/* Mobile Navbar */}
      <div className={`md:hidden fixed top-0 left-0 w-2/3 h-screen bg-cyan-900 text-white flex flex-col justify-center p-5 transform transition-transform duration-500 ease-in-out z-50
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Link className='mb-4 text-lg hover:text-yellow-300' to={'/'} onClick={() => setIsOpen(false)}>Home</Link>
        <Link className='mb-4 text-lg hover:text-yellow-300' to={'/all-books'} onClick={() => setIsOpen(false)}>Collections</Link>
        <Link className='mb-4 text-lg hover:text-yellow-300' to={'/Careers'} onClick={() => setIsOpen(false)}>Careers</Link>
        <Link className='mb-4 text-lg hover:text-yellow-300' to={'/Contact'} onClick={() => setIsOpen(false)}>Contact</Link>
      </div>
    </header>
  )
}

export default Header
