import React, { useEffect } from 'react'
import Serviceimg1 from '../assets/images/serviceImg1.jpg'
import Serviceimg2 from '../assets/images/serviceImg2.jpg'
import Serviceimg3 from '../assets/images/serviceImg3.jpg'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { FaBroom } from 'react-icons/fa6'

const Service = () => {

  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 800,
      easing: 'ease-in-sine',
      delay: 100,
    });
  }, [])

  const services = [
    {
      image: Serviceimg1,
      icon: <FaBroom className='text-white size-6 sm:size-7' />,
      title: 'FREE SERVICES',
      description: 'Free Evaluation Of Your Cleaning Needs',
    },
    {
      image: Serviceimg2,
      description:'Professional and Experienced staff ready to help you'
    },
    {
      image: Serviceimg3,
      description:'Easy Booking & Fast Communication'
    },
  ]

  return (
    <section className='w-full max-w-7xl mx-auto rounded-xl flex flex-col items-start px-4 sm:px-6 lg:px-8 py-16 gap-10'>
      <div data-aos='zoom-in' className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full'>

        {services.map((service, index) => (
          <div
            key={index}
            style={{ backgroundImage: `url(${service.image})` }}
            className='h-[300px] w-full bg-center bg-cover rounded-lg relative overflow-hidden shadow-md'
          >
            {service.title && (
              <div className='absolute top-0 left-0 p-4 flex items-center gap-3 bg-black/50 rounded-br-xl'>
                {service.icon}
                <p className='text-white font-semibold text-sm sm:text-base'>{service.title}</p>
              </div>
            )}
            {service.description && (
              <div className='absolute bottom-0 left-0 p-6 bg-black/60 w-full'>
                <h1 className='text-white font-semibold text-xl sm:text-2xl'>
                  {service.description}
                </h1>
              </div>
            )}
          </div>
        ))}

      </div>
    </section>
  )
}

export default Service
