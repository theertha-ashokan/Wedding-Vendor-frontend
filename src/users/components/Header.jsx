import { faFacebook, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faCircleUser } from '@fortawesome/free-regular-svg-icons'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'


function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [token,setToken] = useState("")
  const [userDp,setUserDp] = useState("")

  useEffect(()=>{
    if(sessionStorage.getItem("token")){
      const token = sessionStorage.getItem("token")
      setToken(token)
      const user = JSON.parse(sessionStorage.getItem("user"))
      setUserDp(user.profile)
    }
  },[])

  return (
    <div>

      <nav className='flex items-center  md:justify-between p-4'>
        <div>
          <img src="https://www.shutterstock.com/image-vector/gradient-red-pink-wedding-logo-260nw-735261874.jpg" alt="" width={"40px"} />
        </div>
        <div className="text-4xl font-bold ms-3 bg-gradient-to-r from-pink-500 via-yellow-400 to-red-500 bg-clip-text text-transparent">
  AMORA WED
</div>

        <div className='hidden md:flex items-center justify-center '>
          <FontAwesomeIcon icon={faInstagram} />
          <FontAwesomeIcon className='ms-3' icon={faTwitter} />
          <FontAwesomeIcon className='ms-3' icon={faFacebook} />

          {/* login */}
         { !token?
          <Link to={'/login'}><FontAwesomeIcon className='ms-3' icon={faCircleUser} style={{ height: "25px", width: "25px" }} /></Link>
          :
          <div>
            <button>
               <img width={'40px'} height={'40px'} src={userDp==""?"https://static.vecteezy.com/system/resources/previews/008/302/462/original/eps10-grey-user-icon-or-logo-in-simple-flat-trendy-modern-style-isolated-on-white-background-free-vector.jpg":""} alt="img" />
            </button>
          </div>
         }

         
        </div>
      </nav>
      {/* resposive code for mobile */}
      <nav className='bg-pink-900'>
        <div className='md:hidden flex items-center justify-between p-3 text-white'>
          <FontAwesomeIcon icon={faBars} onClick={() => setIsOpen(!isOpen)} />
          <Link to='/login'><FontAwesomeIcon className='ms-3' icon={faCircleUser} style={{ height: "25px", width: "25px" }} /></Link>
        </div>
        {isOpen && (
          <div className='flex flex-col  justify-center bg-cyan-900 text-white md:hidden p-3'>
            <Link className='mb-2' to={'/'}>Home</Link>
            <Link className='mb-2' to={'/all-books'}>Collections</Link>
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