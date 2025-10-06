import React, { useState } from 'react'
import AdminHeader from '../components/AdminHeader';
import AdminSidebar from '../components/AdminSideBar';
import Footer from '../../components/Footer';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faSquareArrowUpRight, faTrash } from '@fortawesome/free-solid-svg-icons';

function CareerAdmin() {
  const [jobListStatus, setJobListStatus] = useState(true)
  const [listApplicationStatus, setListApplicationStatus] = useState(true)

  return (
    <>
      <AdminHeader />
      <div className="md:grid grid-cols-5 gap-2">
        <div>
          <AdminSidebar />
        </div>
        <div className="col-span-4 ms-10">
          <div className='py-10'>
            <h1 className='text-center text-3xl'>Wedding Careers</h1>
          </div>
          {/* tabs  */}
          <div className="flex justify-center items-center my-8 font-medium text-lg">
            <p onClick={() => { setJobListStatus(true); setListApplicationStatus(false) }} className={jobListStatus ? 'text-pink-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>Job Posts</p>
            <p onClick={() => { setListApplicationStatus(true); setJobListStatus(false) }} className={listApplicationStatus ? 'text-pink-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>Applications</p>
          </div>
          {/* content */}
          {jobListStatus &&
            <div>
              <div className="flex justify-between">
                <div className='md:mx-80 grid grid-cols-2 justify-center items-center text-center md:w-200 w-100'>
                  <input type="text" placeholder='Search by Role or Service' className='h-10 ' />
                  <button className='text-white bg-pink-600 md:w-50 w-30 h-10 hover:bg-pink-700'>Search</button>
                </div>
                <button className='font-bold mx-10'>Add Wedding Role</button>
              </div>
              <div className="md:mx-45 bg-white shadow rounded p-5">
                <div className="flex justify-between items-center border-b pb-2 mb-4">
                  <h3 className="font-semibold text-lg">Wedding Planner</h3>
                  <button className="bg-white-600 text-red-600 px-4 py-2 rounded-md hover:bg-red-700 hover:text-white-500 flex items-center gap-1">
                    Delete
                    <FontAwesomeIcon size='2x' icon={faTrash} />
                  </button>
                </div>

                {/* Job Details */}
                <div className="space-y-2 text-sm text-gray-700">
                  <p className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faLocationDot} className="text-pink-500" /> Location: Mumbai, India
                  </p>
                  <p>
                    <span className="font-semibold">Job Type:</span> Full-Time
                  </p>
                  <p>
                    <span className="font-semibold">Salary:</span> Competitive / Negotiable
                  </p>
                  <p>
                    <span className="font-semibold">Qualification:</span> Diploma / Degree in Event Management / Hospitality
                  </p>
                  <p>
                    <span className="font-semibold">Experience:</span> 3-5 years in wedding planning
                  </p>
                </div>

                {/* Description */}
                <p className="mt-4 text-gray-600 text-sm">
                  Description: As a Wedding Planner, the candidate will design and manage unforgettable weddings. Work closely with couples, vendors, and our team to ensure every detail, from décor to catering, photography to entertainment, exceeds expectations. Creativity, professionalism, and passion for weddings are required.
                </p>
              </div>
            </div>
          }

          {listApplicationStatus &&
            <div className='p-10 overflow-x-hidden'>
              <table className='w-full my-3 shadow'>
                <thead>
                  <tr>
                    <th className='p-3 text-center bg-pink-600 text-white border border-gray-300'>SL NO</th>
                    <th className='p-3 text-center bg-pink-600 text-white border border-gray-300'>Role</th>
                    <th className='p-3 text-center bg-pink-600 text-white border border-gray-300'>Name</th>
                    <th className='p-3 text-center bg-pink-600 text-white border border-gray-300'>Qualification</th>
                    <th className='p-3 text-center bg-pink-600 text-white border border-gray-300'>Email</th>
                    <th className='p-3 text-center bg-pink-600 text-white border border-gray-300'>Phone</th>
                    <th className='p-3 text-center bg-pink-600 text-white border border-gray-300'>Cover Letter</th>
                    <th className='p-3 text-center bg-pink-600 text-white border border-gray-300'>Resume</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className='border border-gray-500 p-3 text-center'>1</td>
                    <td className='border border-gray-500 p-3 text-center'>Wedding Photographer</td>
                    <td className='border border-gray-500 p-3 text-center'>Anna Smith</td>
                    <td className='border border-gray-500 p-3 text-center'>Diploma in Photography</td>
                    <td className='border border-gray-500 p-3 text-center'>anna@gmail.com</td>
                    <td className='border border-gray-500 p-3 text-center'>98765 43210</td>
                    <td className='border border-gray-500 p-3 text-center'>Passionate about capturing magical moments and creating lasting memories for couples. Experienced in wedding photography and videography.</td>
                    <td className='border border-gray-500 p-3 text-center'><Link className="text-pink-500 underline">Resume</Link></td>
                  </tr>
                </tbody>
              </table>
            </div>
          }
        </div>
      </div>

      <Footer />
    </>
  )
}

export default CareerAdmin
