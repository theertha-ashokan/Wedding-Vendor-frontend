import React, { useState } from 'react'
import AdminSideBar from '../components/AdminSideBar'
import Footer from '../../components/Footer'
import AdminHeader from '../components/AdminHeader'
import { faUserPen } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function SettingAdmin() {
  return (
    <div>
      <AdminHeader />
      <div className='md:flex'>
        <div className='col-span-1'><AdminSideBar /></div>
        <div className='col-span-3 p-8 '>
          <h1 className='text-3xl text-center font-bold '>Wedding Vendor Settings</h1>
          <div>

            <div className='md:grid grid-cols-2 mt-5 gap-6'>
              <div className=''>
                <h1 className='text-justify'>
                  Welcome to your wedding vendor dashboard! Here you can update your profile, manage services, and ensure your clients get the best experience. Keep your business details accurate and make your profile shine for upcoming weddings.
                </h1>
                <br />
                <br />
                <h1 className='text-justify'>
                  Update your password, profile picture, and username to maintain a secure and professional account. A complete profile helps couples trust your services and choose you for their special day.
                </h1>
              </div>

              <div>
                <div className="bg-pink-100 md:mt-0 mt-5 rounded-lg flex flex-col justify-center items-center py-5 w-full max-w-[350px] aspect-[5/4] mx-auto">

                  {/* Profile Picture with Edit Icon */}
                  <div className="relative w-[100px] h-[100px]">
                    {/* Hidden File Input */}
                    <input type="file" id="adminpic" className="hidden" />

                    {/* Profile Image */}
                    <label htmlFor="adminpic">
                      <img
                        src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=400&q=80"
                        alt="profile"
                        className="w-[100px] h-[100px] rounded-full border-2 border-gray-400 object-cover"
                      />
                    </label>

                    {/* Edit Icon */}
                    <label
                      htmlFor="adminpic"
                      className="absolute bottom-2 right-2 bg-yellow-100 text-white p-2 rounded-full cursor-pointer hover:bg-gray-600"
                    >
                      <FontAwesomeIcon icon={faUserPen} className="w-4 h-4 text-black" />
                    </label>
                  </div>

                  <form action="" className="w-full px-5 mt-4 space-y-2">
                    <input
                      type="text"
                      className="w-full bg-white p-2 rounded border"
                      placeholder="Vendor Name"
                    />
                    <input
                      type="text"
                      className="w-full bg-white p-2 rounded border"
                      placeholder="New Password"
                    />
                    <input
                      type="text"
                      className="w-full bg-white p-2 rounded border"
                      placeholder="Confirm Password"
                    />
                  </form>

                  <div className='grid grid-cols-2 gap-3 w-full px-5'>
                    <button className="bg-pink-400 text-white text-center px-3 py-2 mt-3 rounded-lg">Reset</button>
                    <button className="bg-green-600 text-white text-center px-3 py-2 mt-3 rounded-lg">Update</button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default SettingAdmin
