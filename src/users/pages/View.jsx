import React, { useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEye, faBackward, faXmark } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { faCamera } from '@fortawesome/free-regular-svg-icons'

function View() {
  const [modalStatus, setModalstatus] = useState(false)
  return (
    <>
      <Header />
      <div className='md:m-10 m-5 '>
        <div className="border p-5 shadow border-gray-200">

          <div className='md:grid grid-cols-4 gap-10'>
            <div className='col-span-1'>
              <img className='w-full rounded-lg' src="https://images.unsplash.com/photo-1542838687-0e1e6e7d3d05?auto=format&fit=crop&w=400&q=80" alt="wedding setup" />
            </div>
            <div className='col-span-3'>
              <div className='flex justify-between'>
                <h1 className='text-xl font-bold'>Elegant Wedding Decor</h1>
                <button onClick={() => setModalstatus(true)} className='text-gray-400'>
                  <FontAwesomeIcon icon={faEye} />
                </button>
              </div>
              <p className='my-3 text-pink-700'>- By Dream Weddings</p>
              <div className='md:grid grid-cols-3 gap-5 my-10'>
                <p className='font-bold'>Location: New York</p>
                <p className='font-bold'>Capacity: 200 Guests</p>
                <p className='font-bold'>Event Type: Outdoor</p>
                <p className='font-bold'>Package: Premium</p>
                <p className='font-bold'>Price: $5000</p>
                <p className='font-bold'>Contact: +1 234 567 890</p>
              </div>
              <div className='md:my-10 my-4'>
                <p className='font-bold text-lg text-gray-700'>
                  Our Elegant Wedding Decor package transforms any venue into a dreamy wedding location. From floral arrangements to lighting and furniture styling, we make your special day unforgettable. Every detail is carefully curated to match your vision and create magical memories.
                </p>
                <div className='flex justify-end mt-5'>
                  <Link to={'/all-services'} className='bg-pink-600 text-white p-2 rounded flex items-center'>
                    <FontAwesomeIcon icon={faBackward} className='me-2' />Back
                  </Link>
                  <button className='bg-green-600 text-white p-2 ms-5 rounded'>Book Now</button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* modal */}
      {
        modalStatus &&
        <div className='relative z-10 overflow-y-auto' onClick={() => setModalstatus(false)}>
          <div className="bg-gray-500/75 fixed inset-0 transition-opacity">
            <div className="flex justify-center items-center min-h-screen">
              <div className='bg-white rounded-2xl md:w-250 w-100'>
                <div className='bg-pink-600 text-white flex justify-between items-center p-3 rounded-t-lg'>
                  <h3>Wedding Setup Images</h3>
                  <FontAwesomeIcon onClick={() => setModalstatus(false)} icon={faXmark} />
                </div>

                <p className='text-pink-600 my-5 ml-5 flex items-center gap-2'>
                  <FontAwesomeIcon icon={faCamera} />
                  Behind-the-scenes photos of the wedding setup
                </p>

                <div className="md:flex my-4 flex-wrap">
                  <img width={'250px'} height={'250px'} className='mx-2 my-3 rounded-lg' src="https://images.unsplash.com/photo-1558199132-19732c0d2f5b?auto=format&fit=crop&w=400&q=80" alt="wedding setup" />
                  <img width={'250px'} height={'250px'} className='mx-2 my-3 rounded-lg' src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80" alt="wedding setup" />
                </div>

              </div>
            </div>
          </div>
        </div>
      }

      <Footer />
    </>
  )
}

export default View
