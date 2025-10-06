import React, { useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons'

function Profile() {
  const [sellServiceStatus, setSellServiceStatus] = useState(true)
  const [serviceStatus, setServiceStatus] = useState(false)
  const [bookingStatus, setBookingStatus] = useState(false)

  return (
    <>
      <Header />
      <div className="bg-pink-900 " style={{ height: "180px" }}></div>
      <div className="bg-white p-3" style={{ width: "200px", height: "200px", borderRadius: "50%", marginLeft: "70px", marginTop: "-110px" }}>
        <img style={{ width: "200px", height: "200px", borderRadius: "50%" }} src="https://images.unsplash.com/photo-1503457574460-38a21f1b57b7?auto=format&fit=crop&w=180&q=80" alt="profile" />
      </div>
      <div className="md:flex justify-between px-20 mt-5">
        <div className="flex items-center">
          <h1 className='font-bold md:text-3xl text-2xl'>UserName</h1>
          <FontAwesomeIcon icon={faCircleCheck} className='text-pink-400 ms-2' />
        </div>
        <div>Edit Profile</div>
      </div>
      <p className="md:px-20 px-5 text-justify">
        This profile contains details of your wedding services, bookings, and packages. You can add new services, track their status, and review your completed bookings.
      </p>

      <div className="md:px-40">
        <div className="flex justify-center items-center">
          <p onClick={() => { setSellServiceStatus(true); setBookingStatus(false); setServiceStatus(false) }} className={sellServiceStatus ? 'text-pink-500 p-4 border border-gray-200 border-t border-l border-r rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>Add Service</p>
          <p onClick={() => { setServiceStatus(true); setBookingStatus(false); setSellServiceStatus(false) }} className={serviceStatus ? 'text-pink-500 p-4 border border-gray-200 border-t border-l border-r rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>Service Status</p>
          <p onClick={() => { setBookingStatus(true); setSellServiceStatus(false); setServiceStatus(false) }} className={bookingStatus ? 'text-pink-500 p-4 border border-gray-200 border-t border-l border-r rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>Bookings</p>
        </div>

        {/* Add Service */}
        {sellServiceStatus &&
          <div>
            <div className="p-10 my-20 mx-5 bg-gray-100 rounded">
              <div className="text-center text-3xl font-medium text-pink-700">Wedding Service Details</div>
              <div className="md:grid grid-cols-2 mt-10 w-full">
                <div className='px-3'>
                  <div className="mb-3 px-3">
                    <input type="text" placeholder='Service Name' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                  </div>
                  <div className="mb-3 px-3">
                    <input type="text" placeholder='Category' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                  </div>
                  <div className="mb-3 px-3">
                    <input type="text" placeholder='Location' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                  </div>
                  <div className="mb-3 px-3">
                    <input type="text" placeholder='Image URL' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                  </div>
                  <div className="mb-3 px-3">
                    <input type="text" placeholder='Price' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                  </div>
                  <div className="mb-3 px-3">
                    <textarea rows={5} type="text" placeholder='Description' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                  </div>
                </div>

                <div className="px-3">
                  <div className="mb-3 px-3">
                    <input type="text" placeholder='Vendor Name' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                  </div>
                  <div className="mb-3 px-3">
                    <input type="text" placeholder='Capacity / Guests' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                  </div>
                  <div className="mb-3 flex w-full justify-center">
                    <label htmlFor="serviceImage">
                      <input type="file" name="" id="" className='hidden' />
                      <img src="https://cdn.pixabay.com/photo/2016/01/03/00/43/upload-1118929_1280.png" alt="upload" className='w-60 h-60' />
                    </label>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className='flex justify-end w-220 my-4 col-span-2'>
                  <button className='rounded bg-green-500 text-white w-30 p-2 m-2'>Reset</button>
                  <button className='rounded bg-pink-700 text-white w-30 p-2 m-2'>Submit</button>
                </div>

              </div>
            </div>
          </div>
        }

        {/* Service Status */}
        {serviceStatus &&
          <div className="p-10 shadow my-20 rounded">
            <div className="p-5 rounded mt-4 bg-gray-100">
              <div className="md:grid grid-cols-[3fr_1fr]">
                <div className="px-4">
                  <h1 className="text-2xl">Elegant Wedding Decor</h1>
                  <h2 className='text-xl'>Dream Weddings</h2>
                  <h3 className="text-lg text-pink-500">$5000</h3>
                  <div className="text-justify">Beautiful wedding decor package including flowers, lighting, and furniture styling.</div>
                  <div className="flex mt-3">
                    <img src='https://psdstamps.com/wp-content/uploads/2022/04/round-pending-stamp-png.png' alt='pending' className='w-30 h-30' />
                    <img src='https://pngimg.com/uploads/approved/approved_PNG1.png' alt='approved' className='w-24 h-24' />
                  </div>
                </div>
                <div className="px-4 mt-4 md:mt-0">
                  <img className='h-60 w-40 rounded-lg' src="https://images.unsplash.com/photo-1542838687-0e1e6e7d3d05?auto=format&fit=crop&w=180&q=80" alt="service" />
                  <div className="mt-4 flex justify-end">
                    <button className='py-2 px-3 bg-red-600 text-white ms-3 hover:bg-white hover:border hover:text-red-600 hover:border-red-600'>Delete</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        }

        {/* Bookings */}
        {bookingStatus &&
          <div className="p-10 shadow my-20 rounded">
            <div className="p-5 rounded mt-4 bg-gray-100">
              <div className="md:grid grid-cols-[3fr_1fr]">
                <div className="px-4">
                  <h1 className="text-2xl">Elegant Wedding Decor</h1>
                  <h2 className='text-xl'>Dream Weddings</h2>
                  <h3 className="text-lg text-pink-500">$5000</h3>
                  <div className="text-justify">Booked by John Doe for a 200-guest outdoor wedding.</div>
                  <div className="flex mt-3">
                    <img src='https://www.pngmart.com/files/7/Sold-PNG-Photo.png' alt='booked' className='w-24 h-24' />
                  </div>
                </div>
                <div className="px-4 mt-4 md:mt-0">
                  <img className='h-60 w-40 rounded-lg' src="https://images.unsplash.com/photo-1542838687-0e1e6e7d3d05?auto=format&fit=crop&w=180&q=80" alt="booking" />
                </div>
              </div>
            </div>
          </div>
        }

      </div>

      <Footer />
    </>
  )
}

export default Profile
