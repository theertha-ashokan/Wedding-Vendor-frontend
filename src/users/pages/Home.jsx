import React from 'react'
import Header from "../components/Header"
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass, faRing, faCameraRetro, faUtensils, faMusic, faBuilding, faGift } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'


function Home() {
  return (
    <>
      <Header />
      {/* Landing section */}
     <div className="relative flex flex-col h-screen justify-center items-center text-white overflow-hidden  ">
  {/* Background YouTube video */}
  <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
    <iframe
      className="absolute top-0 left-0 w-[120vw] h-[120vh] -translate-x-[10vw] -translate-y-[10vh] scale-110"
      src="https://www.youtube.com/embed/Kni0Nd76X5A?autoplay=1&mute=1&loop=1&playlist=Kni0Nd76X5A&controls=0&showinfo=0&modestbranding=1"
      title="Wedding Video Background"
      frameBorder="0"
      allow="autoplay; fullscreen"
    ></iframe>
  </div>

        {/* Overlay layer just for opacity */}
        <div
          className="absolute inset-0"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
        ></div>

        {/* Content */}
       <h1 className="relative text-5xl font-extrabold text-pink-400 drop-shadow-md tracking-wide">
        Celebrate Love & Joy
        </h1>
        <p className="relative text-lg text-pink-200 mt-2">
          Find the Perfect Services for Your Dream Wedding
         </p>

        <div className="relative mt-9 w-100 ">
          <input
            type="text"
            placeholder="Search"
            className="text-center bg-pink-200 text-black rounded-full w-full py-1 pr-10 focus:outline-none relative"
          />
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-600 hover:text-red-500 cursor-pointer"
          />
        </div>
      </div>

     

      {/* Arrival section */}
      <section className="md:px-40 p-5 flex flex-col justify-center items-center text-center bg-pink-100  mt-10 ">
  <h1 className="text-2xl font-semibold text-pink-600 tracking-wide">Just Arrived</h1>
  <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mt-2">
    Discover Our Elegant Wedding Collections
  </h1>
  <p className="text-gray-600 mt-2 max-w-xl">
    From stunning decor to beautiful gifts, explore everything to make your special day unforgettable.
  </p>

  {/* Responsive grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full mt-5">
    <div className="p-3">
      <div className="shadow-lg rounded-lg p-3 hover:scale-105 transition-transform duration-300">
        <img
          src="https://i.pinimg.com/originals/55/f5/29/55f5299e772ccca220147b08c8e06ce8.jpg"
          alt="img"
          className="w-full h-64 object-cover rounded-md"
        />
        <div className="p-5 flex flex-col justify-center items-center mt-4">
          <p className="text-pink-700">name</p>
          <p className="text-pink-700">designer name</p>
          <p className="font-semibold">$400</p>
        </div>
      </div>
    </div>
  </div>


  {/* Button */}
  <div className="text-center py-5">
    <Link
      to="/all-books"
      className="bg-pink-500 hover:bg-blue-600 px-6 py-2 rounded-lg text-white font-semibold shadow-md transition-colors duration-300"
    >
      Explore More
    </Link>
  </div>
     </section>


      {/* Author section */}
     <section className="md:grid grid-cols-2 my-10 gap-6 md:px-40 p-5 items-center bg-pink-100 mt-10 ">
  <div className="text-center md:text-left">
    <h1 className="text-2xl font-semibold text-pink-600 tracking-wide">FEATURED VENDORS</h1>
    <h2 className="text-3xl font-extrabold text-gray-800 mt-2">Making Your Dream Wedding Come True</h2>
    <p className="text-gray-600 text-justify my-5">
      Discover our handpicked vendors who specialize in creating unforgettable weddings. From stunning venues to exquisite décor and photography, we connect you with the best to make your special day perfect.
    </p>
    <p className="text-gray-600 text-justify my-5">
      Each vendor is carefully selected for their creativity, professionalism, and passion for weddings. Whether you need floral arrangements, catering, or entertainment, our featured experts will ensure every detail is magical.
    </p>
  </div>
  <div className="p-5 flex justify-center">
    <img 
      className="w-full md:w-90 rounded-xl shadow-lg object-cover" 
      height={"300px"} 
      src="https://tse1.mm.bing.net/th/id/OIP.cMem9iR69kY7cGrNUMUkmQHaE8?pid=Api&P=0&h=180" 
      alt="Featured Wedding Vendor" 
    />
  </div>
</section>

      
      {/* Testimony section */}

<section className="md:px-40 p-5 flex flex-col justify-center items-center text-center mt-10 bg-pink-100 ">
  <h1 className="text-2xl font-semibold text-pink-600 tracking-wide">TESTIMONIALS</h1>
  <h2 className="text-3xl font-extrabold text-gray-800 mt-2">Hear From Our Happy Couples</h2>

  <div className="my-8 flex flex-col items-center max-w-2xl text-center">
    <img
      width="120px"
      height="120px"
      className="rounded-full shadow-lg object-cover"
      src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80"
      alt="Happy Couple"
    />
    <h4 className="mt-4 font-semibold text-lg text-gray-800">Treesa & Joseph</h4>
    <p className="mt-3 text-gray-600 text-justify">
      “We couldn’t have asked for a more perfect wedding! The vendors recommended by this platform were professional, creative, and attentive to every detail. From the décor to the photography, everything exceeded our expectations. Our day felt magical, and our guests couldn’t stop complimenting how beautiful everything looked. Highly recommended for anyone planning their dream wedding!”
    </p>
  </div>
</section>

  {/* categories */}
       <section className="md:px-40 p-5 py-10 text-center mt-10 bg-pink-100">
        <h1 className="text-2xl font-semibold text-pink-600 tracking-wide">Our Categories</h1>
        <h2 className="text-3xl font-extrabold text-gray-800 mt-2">
          Everything You Need for the Perfect Wedding
        </h2>
        <p className="text-gray-600 mt-2 mb-8 max-w-xl mx-auto">
          Choose from our carefully curated wedding categories to make your big day truly special.
        </p>

        {/* Grid of Categories */}
        <section className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 justify-center">
          <div className="p-5 bg-white rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition">
            <FontAwesomeIcon icon={faRing} className="text-3xl text-pink-500 mb-3" />
            <p className="font-semibold text-gray-700">Bridal Wear</p>
          </div>

          <div className="p-5 bg-white rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition">
            <FontAwesomeIcon icon={faBuilding} className="text-3xl text-pink-500 mb-3" />
            <p className="font-semibold text-gray-700">Venues</p>
          </div>

          <div className="p-5 bg-white rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition">
            <FontAwesomeIcon icon={faCameraRetro} className="text-3xl text-pink-500 mb-3" />
            <p className="font-semibold text-gray-700">Photography</p>
          </div>

          <div className="p-5 bg-white rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition">
            <FontAwesomeIcon icon={faUtensils} className="text-3xl text-pink-500 mb-3" />
            <p className="font-semibold text-gray-700">Catering</p>
          </div>

          <div className="p-5 bg-white rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition">
            <FontAwesomeIcon icon={faMusic} className="text-3xl text-pink-500 mb-3" />
            <p className="font-semibold text-gray-700">Music & Events</p>
          </div>

          <div className="p-5 bg-white rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition">
            <FontAwesomeIcon icon={faGift} className="text-3xl text-pink-500 mb-3" />
            <p className="font-semibold text-gray-700">Decor & Gifts</p>
          </div>
        </section>
      </section>

      <Footer />
    </>
  )
}

export default Home