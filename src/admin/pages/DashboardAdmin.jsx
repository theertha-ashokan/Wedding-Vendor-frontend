import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSideBar'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faRing, faUsers, faUserTie } from '@fortawesome/free-solid-svg-icons'

function AdminDashBoard() {
  return (
    <>
      <AdminHeader />
      <div className="md:grid grid-cols-5 gap-3">
        <div className="col-span-1">
          <AdminSidebar />
        </div>
        <div className="col-span-4 ms-15 p-10">
          <div className='md:grid grid-cols-3'>
            <div className="md:px-5 my-5 md:my-0">
              <div className="bg-pink-600 grid grid-cols-2 p-4 items-center rounded text-white text-6xl">
                <FontAwesomeIcon icon={faRing} />
                <div className='text-center'>
                  <h3 className='text-xl'>Total Weddings Managed</h3>
                  <h3 className="text-4xl">50+</h3>
                </div>
              </div>
            </div>
            <div className="md:px-5 my-5 md:my-0">
              <div className="bg-purple-600 grid grid-cols-2 p-4 items-center rounded text-white text-6xl">
                <FontAwesomeIcon icon={faUsers} />
                <div className='text-center'>
                  <h3 className='text-xl'>Total Couples Served</h3>
                  <h3 className="text-4xl">120+</h3>
                </div>
              </div>
            </div>

            <div className="md:px-5 my-5 md:my-0">
              <div className="bg-yellow-600 grid grid-cols-2 p-4 items-center rounded text-white text-6xl">
                <FontAwesomeIcon icon={faUserTie} />
                <div className='text-center'>
                  <h3 className='text-xl'>Total Wedding Staff</h3>
                  <h3 className="text-4xl">30+</h3>
                </div>
              </div>
            </div>
          </div>

          <div className='md:grid grid-cols-2 p-5 my-5'>
            <div> {/* Bar Chart Placeholder */} Weddings per Month </div>
            <div> {/* Pie Chart Placeholder */} Staff Allocation </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default AdminDashBoard
