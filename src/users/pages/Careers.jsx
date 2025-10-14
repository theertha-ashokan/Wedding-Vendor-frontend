import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faXmark } from "@fortawesome/free-solid-svg-icons";
import Header from '../components/Header';
import Footer from '../../components/Footer';

function Careers() {
  const [modalStatus, setModalstatus] = useState(false);

  return (
    <>
      <Header />
      <div className="px-6 md:px-20 py-10 bg-pink-100">
        {/* Page Title */}
        <h1 className="text-3xl text-pink-700 font-bold text-center mb-4">Join Our Wedding Team</h1>
        <p className="text-gray-600 text-center max-w-3xl mx-auto mb-10">
          Be part of our mission to create unforgettable weddings! We're looking for passionate professionals in planning, décor, photography, catering, and more. Help couples celebrate their special day with elegance and joy.
        </p>
        <h1>Current Openings</h1>

        {/* Search Bar */}
        <div className="flex justify-center mb-10">
          <div className="flex border rounded overflow-hidden w-full max-w-lg">
            <input
              type="text"
              placeholder="Search by role or service"
              className="w-full px-3 py-2 focus:outline-none"
            />
            <button className="bg-pink-600 text-white px-6 hover:bg-pink-700">Search</button>
          </div>
        </div>

        {/* Job Listing Card */}
        <div className="bg-white shadow-md rounded-md p-6 max-w-4xl mx-auto border border-gray-500">
          {/* Title + Button */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Wedding Planner</h2>
            <button 
              onClick={() => setModalstatus(true)} 
              className="bg-pink-600 text-white px-5 py-2 rounded hover:bg-pink-700 flex items-center gap-2"
            >
              Apply <span>↗</span>
            </button>
          </div>
          <hr />
          <div className="flex items-center text-gray-600 mb-3">
            <FontAwesomeIcon icon={faLocationDot} className="mr-2 text-pink-500" />
            Mumbai, India
          </div>
          <p className="mb-1">
            <span className="font-semibold">Job Type:</span> Full-Time
          </p>
          <p className="mb-1">
            <span className="font-semibold">Salary:</span> Competitive / Negotiable
          </p>
          <p className="mb-1">
            <span className="font-semibold">Qualification:</span> Diploma or Degree in Event Management / Hospitality
          </p>
          <p className="mb-4">
            <span className="font-semibold">Experience:</span> 3–5 years in wedding/event planning
          </p>
          <p className="text-gray-700 mb-6">
            Description: As a Wedding Planner, you will design and manage unforgettable wedding experiences. Work closely with couples and vendors to ensure every detail, from décor to catering, photography to entertainment, exceeds expectations.
          </p>
        </div>
      </div>

      {/* Modal */}
      {modalStatus && (
        <div className="fixed inset-0 bg-gray-500/75 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl">
            {/* Header */}
            <div className="bg-pink-600 text-white flex justify-between items-center p-3 rounded-t-lg">
              <h1 className="text-lg font-semibold">Application Form</h1>
              <button onClick={() => setModalStatus(false)}>
                <FontAwesomeIcon icon={faXmark} className="text-white hover:text-pink-200" />
              </button>
            </div>
            {/* Form */}
            <form className="p-6 space-y-4">
              <div className="md:grid grid-cols-2 gap-4">
                <input type="text" placeholder="Full Name" className="w-full border mb-3 rounded px-3 py-2" />
                <input type="text" placeholder="Role Applying For" className="w-full border mb-3 rounded px-3 py-2" />
                <input type="email" placeholder="Email ID" className="w-full border mb-3 rounded px-3 py-2" />
                <input type="tel" placeholder="Phone" className="w-full border mb-3 rounded px-3 py-2" />
                <div className='col-span-2'>
                  <textarea placeholder="Cover Letter" rows="4" className="w-full border rounded px-3 py-2"></textarea>
                </div>
                <div className='col-span-2'>
                  <label htmlFor="">Resume</label>
                  <input type="file" className='w-full border rounded file:p-1 file:bg-gray-200' />
                </div>
              </div>
              <div className="flex justify-end space-x-4 pt-4">
                <button type="reset" className="bg-yellow-400 hover:bg-yellow-500 text-white font-semibold px-6 py-2 rounded">
                  Reset
                </button>
                <button type="submit" className="bg-pink-600 hover:bg-pink-700 text-white font-semibold px-6 py-2 rounded">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
        {/* Call to Action Section */}
<div className="bg-pink-100 py-12 text-center ">
  <h2 className="text-3xl font-bold text-pink-800 mb-3">
    Ready to Create Magical Weddings?
  </h2>
  <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
    Join our talented family of designers, planners, and dream-makers. Let’s make every love story shine beautifully!
  </p>
</div>

      <Footer />
    </>
  );
}

export default Careers;
