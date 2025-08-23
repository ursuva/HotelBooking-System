import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { assets, facilityIcons, roomsDummyData } from '../assets/assets';
import StarRating from '../components/StarRating';
import { BrowserRouter } from 'react-router-dom';


const AllRooms = () => {
  const navigate = useNavigate();
  const [openFilters, setOpenFilters] = useState(false);
  return (
    <div className='pt-28 md:pt-35 px-4 md:px-16 lg:px-24 xl:px-32'>
      {/* Title Section */}
      <div className='mb-10'>
        <h1 className='font-playfair text-4xl md:text-[40px]'>Hotel Rooms</h1>
        <p className='text-sm md:text-base text-gray-500/90 mt-2 max-w-174'>
          Take advantage of our limited time offers and special packages to enhance your stay and create unforgettable memories.
        </p>
      </div>

      {/* Main Content: Rooms + Filters */}
      <div className='flex flex-col lg:flex-row gap-12'>
        {/* Room Listings */}
        <div className='flex flex-col gap-12 lg:w-3/4'>
          {roomsDummyData.map((room) => (
            <div key={room._id} className='flex flex-col md:flex-row gap-6'>
              <img
                onClick={() => {
                  navigate(`/rooms/${room._id}`);
                  scrollTo(0, 0);
                }}
                src={room.images[0]}
                alt="hotel"
                title="View Room Details"
                className='max-h-65 md:w-1/2 rounded-xl shadow-lg object-cover cursor-pointer'
              />
              <div className='md:w-1/2 flex flex-col gap-2'>
                <p className='text-gray-500'>{room.hotel.city}</p>
                <p
                  onClick={() => {
                    navigate(`/rooms/${room._id}`);
                    scrollTo(0, 0);
                  }}
                  className='text-gray-800 text-3xl font-playfair cursor-pointer'
                >
                  {room.hotel.name}
                </p>
                <div className='flex items-center'>
                  <StarRating />
                  <p className='ml-2'>200+ reviews</p>
                </div>
                <div className='flex items-center gap-1 text-gray-500 mt-2 text-sm'>
                  <img src={assets.locationIcon} alt="location-icon" />
                  <span>{room.hotel.address}</span>
                </div>
                <div className='flex flex-wrap items-center mt-3 mb-6 gap-4'>
                  {room.amenities.map((item, index) => (
                    <div
                      key={index}
                      className='flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F5F5FF]/70'
                    >
                      <img src={facilityIcons[item]} alt={item} className='w-5 h-5' />
                      <p className='text-xs'>{item}</p>
                    </div>
                  ))}
                </div>
                <p className='text-xl font-medium text-gray-700'>${room.pricePerNight}/night</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filters Sidebar */}
        <div className='w-full lg:w-1/4'>
          <div className='border border-gray-300 rounded-lg bg-white shadow-sm'>
            {/* Header */}
            <div className='flex items-center justify-between px-5 py-3 border-b border-gray-200'>
              <p className='text-sm font-semibold text-gray-800 uppercase'>Filters</p>
              <span
                onClick={() => setOpenFilters(!openFilters)}
                className='text-sm text-gray-500 hover:text-gray-700 cursor-pointer lg:hidden'
              >
                {openFilters ? 'HIDE' : 'SHOW'}
              </span>
              <span className='hidden lg:inline text-sm text-gray-500 hover:underline cursor-pointer'>
                CLEAR
              </span>
            </div>

            {/* Filter Options */}
            <div className={`${openFilters ? 'h-auto' : 'h-0 lg:h-auto'} overflow-hidden transition-all duration-500`}>
              <div className='px-5 pt-4 pb-6 space-y-6'>

                {/* Popular Filters */}
                <div>
                  <p className='text-sm font-semibold text-gray-800 mb-3'>Popular filters</p>
                  {['Single Bed', 'Family Suite', 'Double Bed', 'Luxury Room'].map((label, idx) => (
                    <label key={idx} className='flex items-center space-x-2 text-sm text-gray-700 mb-2 cursor-pointer'>
                      <input type='checkbox' className='accent-gray-700 w-4 h-4' />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>

                {/* Price Range */}
                <div>
                  <p className='text-sm font-semibold text-gray-800 mb-3'>Price</p>
                  {['₹2500 to ₹5000', '₹5000 to ₹8000', '₹8000 to ₹15000'].map((range, idx) => (
                    <label key={idx} className='flex items-center space-x-2 text-sm text-gray-700 mb-2 cursor-pointer'>
                      <input type='checkbox' className='accent-gray-700 w-4 h-4' />
                      <span>{range}</span>
                    </label>
                  ))}
                </div>

                {/* Sort By */}
                <div>
                  <p className='text-sm font-semibold text-gray-800 mb-3'>Sort By</p>
                  {['Price Low to High', 'Price High to Low', 'Newest First'].map((sort, idx) => (
                    <label key={idx} className='flex items-center space-x-2 text-sm text-gray-700 mb-2 cursor-pointer'>
                      <input type='checkbox' className='accent-gray-700 w-4 h-4' />
                      <span>{sort}</span>
                    </label>
                  ))}
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllRooms;
