import React, { useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import Footer from '../../components/Footer'
import AdminSidebar from '../components/AdminSideBar'
import { Link } from 'react-router-dom'

function ResourceAdmin() {
  const [serviceListStatus,setServiceListStatus] = useState(true)
  const [vendorsListStatus, setVendorsListStatus] = useState(false)

  return (
    <>
      <AdminHeader />
      <div className="md:grid grid-cols-5 gap-2">
        <div>
          <AdminSidebar/>
        </div>
        <div className="col-span-4">
          <div className='py-10'>
            <h1 className='text-center text-3xl'>All Wedding Resources</h1>
          </div>
          {/* tabs  */}
          <div className="flex justify-center items-center my-8 font-medium text-lg">
            <p onClick={() => { setServiceListStatus(true); setVendorsListStatus(false) }} className={serviceListStatus ? 'text-pink-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>Wedding Services</p>
            <p onClick={() => { setVendorsListStatus(true); setServiceListStatus(false) }} className={vendorsListStatus ? 'text-pink-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>Vendors</p>
          </div>
          {/* content */}
          { serviceListStatus && 
            <div className="md:grid grid-cols-4 justify-center">
              <div className="shadow rounded p-3 mx-4 w-50">
                <img src="https://images.unsplash.com/photo-1508697014387-87f7c5ff57db?auto=format&fit=crop&w=400&q=80" alt="wedding service" className='w-40' />
                <div className="flex flex-col justify-center items-center">
                  <p className='text-pink-700 font-bold'>Florist</p>
                  <p>Wedding Decoration</p>
                  <Link to={'/services/:id/view'} className='bg-pink-600 text-white w-24 h-8 text-center rounded'>View Service</Link>
                </div>
              </div>

              <div className="shadow rounded p-3 mx-4 w-50">
                <img src="https://images.unsplash.com/photo-1519682577862-22b62b24e493?auto=format&fit=crop&w=400&q=80" alt="wedding service" className='w-40' />
                <div className="flex flex-col justify-center items-center">
                  <p className='text-pink-700 font-bold'>Photographer</p>
                  <p>Wedding Photography</p>
                  <Link to={'/services/:id/view'} className='bg-pink-600 text-white w-24 h-8 text-center rounded'>View Service</Link>
                </div>
              </div>

              <div className="shadow rounded p-3 mx-4 w-50">
                <img src="https://images.unsplash.com/photo-1508923567004-3a6b8004f3d2?auto=format&fit=crop&w=400&q=80" alt="wedding service" className='w-40' />
                <div className="flex flex-col justify-center items-center">
                  <p className='text-pink-700 font-bold'>Caterer</p>
                  <p>Food & Beverages</p>
                  <Link to={'/services/:id/view'} className='bg-pink-600 text-white w-24 h-8 text-center rounded'>View Service</Link>
                </div>
              </div>

              <div className="shadow rounded p-3 mx-4 w-50">
                <img src="https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=400&q=80" alt="wedding service" className='w-40' />
                <div className="flex flex-col justify-center items-center">
                  <p className='text-pink-700 font-bold'>Makeup Artist</p>
                  <p>Bridal Makeup</p>
                  <Link to={'/services/:id/view'} className='bg-pink-600 text-white w-24 h-8 text-center rounded'>View Service</Link>
                </div>
              </div>
            </div>
          }

          { vendorsListStatus &&
            <div className="md:grid grid-cols-3 w-full justify-center ms-10">
              <div className="shadow rounded p-3 mx-4 w-50 bg-gray-200">
                <p className='text-red-600 font-bold'>Vendor ID: WED12345</p>
                <div className="grid grid-cols-2 justify-center items-center">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" alt="vendor" className='w-40' style={{borderRadius:'50%'}}/>
                  <div>
                    <p className='text-pink-700 font-bold'>Anna Smith</p>
                    <p>anna@weddingservices.com</p>
                  </div>
                </div>
              </div>
            </div>
          }
        </div>
      </div>

      <Footer />
    </>
  )
}

export default ResourceAdmin
