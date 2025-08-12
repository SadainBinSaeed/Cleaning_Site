import React, { useEffect } from 'react';
import headerimg from '../assets/images/header.jpg';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaStar } from 'react-icons/fa6';
import { FaArrowAltCircleRight } from 'react-icons/fa';

const Header = () => {
    useEffect(() => {
        AOS.init({
            offset: 200,
            duration: 800,
            easing: 'ease-in-sine',
            delay: 100,
        });
    }, []);

    return (
        <div >
            <section className='w-[95%] h-[600px] m-auto bg-cover bg-center rounded-xl flex justify-center flex-col items-start lg:px-28 px-10 gap-6 z-20 ' style={{ backgroundImage: `url(${headerimg})` }} >
                <p data-aos='fade-right' className='text-yellow-400 font-bold text-lg sm:text-xl flex justify-center items-center gap-2'> YOUR CLEAN, OUR GUARANTEE <FaStar className='text-yellow-400 text-xl' />
                </p>

                <h1 data-aos='fade-right' className='text-white text-5xl sm:text-4xl md:text-6xl font-bold lg:max-w-[60%] leading-snug'> Cleaning with a Personal Touch </h1>

                <p data-aos='fade-up' className='text-black font-medium text-sm sm:text-base md:text-lg'>Hire us! We are a professional cleaning company offering services.</p>

                <button data-aos='fade-up'className='bg-yellow-400 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold flex items-center gap-2'> Our Services <FaArrowAltCircleRight className='text-xl' />
                </button>
            </section>
            </div>
        
    );
};

export default Header;
