import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Bgimg from '../assets/images/Needbg.jpg';
import { FaArrowRight } from 'react-icons/fa6';

const Need = () => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 800,
      easing: 'ease-in-sine',
      delay: 100,
    });
  }, []);

  return (
    <div>
      <div
        style={{ backgroundImage: `url(${Bgimg})` }}
        className='bg-cover bg-center px-5 sm:px-10 md:px-20 lg:px-32 py-16 sm:py-20 md:py-28 text-center sm:text-left'
      >
        <p
          data-aos='fade-right'
          className='text-[#fdde77] text-sm sm:text-base md:text-lg font-semibold'
        >
          Need a Deep Clean?
        </p>
        <h2
          data-aos='fade-right'
          className='text-white text-3xl sm:text-4xl md:text-5xl font-bold leading-tight py-4'
        >
          Experience the Best <br /> Cleaning Service Today!
        </h2>
        <div data-aos='fade-right' className='mt-6 flex justify-center sm:justify-start'>
          <button className='bg-[#fdde77] text-sm sm:text-base h-12 px-6 sm:px-8 md:px-10 font-semibold rounded-full flex items-center hover:bg-[#043929] hover:text-white transform hover:scale-105 transition-transform duration-300'>
            Request a Quote
            <FaArrowRight className='text-sm ml-2 mt-0.5' />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Need;
