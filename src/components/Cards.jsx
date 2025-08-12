import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Cardimg1 from "../assets/images/card-icon1.png";
import Cardimg2 from "../assets/images/card-icon2.png";
import Cardimg3 from "../assets/images/card-icon3.png";
import { FaCircleCheck, FaArrowRight } from 'react-icons/fa6';

const Cards = () => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 800,
      easing: 'ease-in-sine',
      delay: 100,
    });
  }, []);

  return (
    <div className='bg-gray-100 w-full'>
      <section className='w-[90%] max-w-screen-xl mx-auto py-20 flex flex-col items-center'>
      
        <div className='text-center mb-10 px-4'>
          <p data-aos="zoom-in" className='text-[#043929] font-semibold text-sm md:text-base'>
            Plans and Pricing
          </p>
          <h1 data-aos="zoom-in" className='text-3xl md:text-5xl font-semibold leading-tight my-4'>
            Affordable Cleaning Plans for Every Need
          </h1>
          <p data-aos='zoom-in' className='text-gray-500 font-medium max-w-2xl mx-auto text-sm md:text-base'>
            Choose from flexible, affordable cleaning plans designed to fit your needs, from one-time deep cleans to regular maintenance services.
          </p>
        </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full'>
          {[
            {
              title: 'Basic',
              price: '49.99',
              features: ['Dusting & wipe-down', 'Vacuuming & mopping', 'Full sanitization', 'Every trash removal'],
              img: Cardimg1,
              desc: 'Dolore aeu fugiat nulla pariatur excenteur sint occa.',
            },
            {
              title: 'Standard',
              price: '79.99',
              features: ['Full sanitization', 'Scrubbing of sinks', 'Exterior full cleaning', 'Window polishing'],
              img: Cardimg2,
              desc: 'Nolore aeu fugiat nulla pariatur excenteur sint occa.',
            },
            {
              title: 'Premium',
              price: '99.99',
              features: ['Exterior full cleaning', 'Fridge & oven cleaning', 'Carpet deep cleaning', 'Extra focus on areas'],
              img: Cardimg3,
              desc: 'Rolore aeu fugiat nulla pariatur excenteur sint occa.',
            },
          ].map((card, idx) => (
            <div key={idx} data-aos='zoom-in' className='bg-[#f1f1f1] text-center rounded-3xl shadow-md p-6 flex flex-col items-center border-1 border-transparent hover:border hover:border-black transition duration-300'
            >
              <div className='bg-[#043929] h-20 w-20 rounded-full flex justify-center items-center mb-4'>
                <img src={card.img} alt={`card-img-${idx}`} className='h-10 w-10 object-contain' />
              </div>

              <h2 className='text-xl font-semibold'>{card.title}</h2>
              <h1 className='text-[#043929] my-2'>
                <sup className='text-base'>$</sup>
                <span className='text-4xl font-semibold'>{card.price}</span>
                <span className='text-gray-600 text-sm'>month</span>
              </h1>
            
              <p className='text-gray-500 font-medium mb-6 px-4'>{card.desc}</p>

              <div className='w-full border-t border-gray-300 pt-6 space-y-3 '>
                {card.features.map((feature, fIdx) => (
                  <div key={fIdx} className='flex items-center lg:pl-20'>
                    <FaCircleCheck className='text-[#043929] text-sm' />
                    <h3 className='font-medium text-sm pl-2'>{feature}</h3>
                  </div>
                ))}
              </div>

              <button className='mt-7 bg-[#fdde77] h-12 w-[70%] font-semibold rounded-full flex justify-center items-center hover:bg-[#043929] hover:text-white transform hover:scale-105 transition-transform duration-300'>
                Get Started <FaArrowRight className='text-sm ml-2 mt-1' />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Cards;
