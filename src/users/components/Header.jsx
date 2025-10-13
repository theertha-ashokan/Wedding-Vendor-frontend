import { faFacebook, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faCircleUser } from '@fortawesome/free-regular-svg-icons'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'


function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>

      <nav className='flex items-center  md:justify-between p-4'>
        <div>
          <img src="https://i.pinimg.com/736x/b3/0f/53/b30f5329dc24ee41c74523491df36f7a.jpg" alt="" width={"40px"} />
        </div>
        {/* heading */}
      <div className="w-full flex justify-center items-center">
     <h1 className="text-5xl font-extrabold bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-transparent bg-clip-text drop-shadow-lg tracking-wide text-center">
    Amora Wed
    </h1>
</div>


        <div className='hidden md:flex items-center justify-center '>
          <FontAwesomeIcon icon={faInstagram} />
          <FontAwesomeIcon className='ms-3' icon={faTwitter} />
          <FontAwesomeIcon className='ms-3' icon={faFacebook} />
          {/* login */}
          <Link to='/login'><FontAwesomeIcon className='ms-3' icon={faCircleUser} style={{ height: "25px", width: "25px" }} /></Link>
        </div>
      </nav>

      {/* resposive code for mobile */}
      <nav className='bg-red-900'>
        <div className='md:hidden flex items-center justify-between p-3 text-white'>
          <FontAwesomeIcon icon={faBars} onClick={() => setIsOpen(!isOpen)} />
          <Link to='/login'><FontAwesomeIcon className='ms-3' icon={faCircleUser} style={{ height: "25px", width: "25px" }} /></Link>
        </div>
        {isOpen && (
          <div className='flex flex-col  justify-center bg-cyan-900 text-white md:hidden p-3'>
            <Link className='mb-2' to={'/'}>Home</Link>
            <Link className='mb-2' to={'/all-books'}>collections</Link>
            <Link className='mb-2' to={'/Careers'}>Careers</Link>
            <Link className='mb-2' to={'/Contact'}>Contact</Link>
          </div>
        )}
        <nav className='hidden md:flex items-center justify-center  p-3 text-white'>
          <Link to={'/'}>Home</Link>
          <Link className='ms-4 ' to={'/all-books'}>Collections</Link>
          <Link className='ms-4 ' to={'/Careers'}>Careers</Link>
          <Link className='ms-4' to={'/Contact'}>Contact</Link>
        </nav>
      </nav>

    </div>
  )
}

export default Header