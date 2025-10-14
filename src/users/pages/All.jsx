import React, { useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { Link } from 'react-router-dom'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'


const All = () => {
  const [listStatus, setListStatus] = useState(false)
  return (
    <>
      <Header />
      <div className='flex flex-col my-5 justify-center items-center '>
        <h1 className='text-4xl'>Collections</h1>
        <div className="flex my-5">
          <input type="text" className="p-2 rounded border text-black bg-pink-100 w-100 placeholder-pink-600" placeholder='Search by Title' />
          <button className='p-2 text-white bg-pink-700'>Search</button>
        </div>
      </div>

      {/* grid  */}
      <div className="md:grid grid-cols-4 md:px-20 p-5">
        {/* filter  */}
        <div className="col-span-1">
          <div className='flex justify-between'>
            <h1 className="text-xl font-semibold">Filter</h1>
            <button onClick={() => setListStatus(!listStatus)} className='text-2xl md:hidden'><FontAwesomeIcon icon={faBars} /></button>
          </div>

          <div className={listStatus ? 'block' : 'md:block hidden'}>
  <div className="mt-3">
    <input type="radio" name="filter" id="venue" />
    <label className="ms-3 text-pink-700 font-medium" htmlFor="venue">Venue</label>
  </div>

  <div className="mt-3">
    <input type="radio" name="filter" id="catering" />
    <label className="ms-3 text-pink-700 font-medium" htmlFor="catering">Catering</label>
  </div>

  <div className="mt-3">
    <input type="radio" name="filter" id="photography" />
    <label className="ms-3 text-pink-700 font-medium" htmlFor="photography">Photography / Videography</label>
  </div>

  <div className="mt-3">
    <input type="radio" name="filter" id="decor" />
    <label className="ms-3 text-pink-700 font-medium" htmlFor="decor">Decor & Flowers</label>
  </div>

  <div className="mt-3">
    <input type="radio" name="filter" id="entertainment" />
    <label className="ms-3 text-pink-700 font-medium" htmlFor="entertainment">Entertainment / Music</label>
  </div>

  <div className="mt-3">
    <input type="radio" name="filter" id="makeup" />
    <label className="ms-3 text-pink-700 font-medium" htmlFor="makeup">Makeup & Styling</label>
  </div>

  <div className="mt-3">
    <input type="radio" name="filter" id="invitations" />
    <label className="ms-3 text-pink-700 font-medium" htmlFor="invitations">Invitations & Stationery</label>
  </div>

  <div className="mt-3">
    <input type="radio" name="filter" id="gifts" />
    <label className="ms-3 text-pink-700 font-medium" htmlFor="gifts">Gifts & Favors</label>
  </div>
          </div>

        </div>

        {/* Books  */}
        <div className="col-span-3">
          <div className="md:grid grid-cols-4">

            <div className="shadow p-3 rounded mx-4">
              <img width={'100%'} height={'300px'} src="https://studioblush.com/wp-content/uploads/2013/02/I_0176.jpg" alt="book" />
              <div className="flex flex-col justify-center items-center">
                <p className="text-pink-700 font-bold">Designer</p>
                <p className='text-pink-700'>name </p>
                <Link to={'/books/:id/view'} className='border bg-pink-700 p-2 border-none text-white'>Viewdress</Link>
              </div>
            </div>
            </div>

          </div>
        </div>
      
      <Footer />
    </>
  )
}

export default All