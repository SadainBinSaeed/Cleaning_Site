// import React, { useEffect } from 'react'
// import AOS from 'aos';
// import 'aos/dist/aos.css';
// import { FaStar } from 'react-icons/fa6';
// import Clientimg1 from '../assets/images/client-img1.jpg'
// import Clientimg2 from '../assets/images/client-img2.jpg'
// import Clientimg3 from '../assets/images/client-img3.jpg'
// import Clientimg4 from '../assets/images/client-img4.jpg'
// import Clientimg5 from '../assets/images/client-img5.jpg'

// const Reviews = () => {

//      useEffect(() => {
//         AOS.init({
//           offset: 200,
//           duration: 800,
//           easing: 'ease-in-sine',
//           delay: 100,
//         });
//       }, []);
    

//   return (
//     <div>
//       <section  className='max-w-screen-xl mx-auto py-20 flex flex-col items-center bg-white mt-25 rounded-3xl'>
//         <p data-aos='flip-right' className='text-[#043929] font-semibold'>Reviews</p>
//         <h1 data-aos='flip-right' className='text-[46px] font-bold leading-13 text-center' >What Our Clients are Saying <br/> About Us</h1>
//         <div className='flex flex-col items-center w-[75%]  text-center rounded-3xl border-1 border-gray-200 shadow-xl mt-10'>
//             <div data-aos='flip-right' className='text-yellow-300 gap-1 flex py-6'>
//             <FaStar/>
//             <FaStar/>
//             <FaStar/>
//             <FaStar/>
//             <FaStar/>
//             </div>
            
//             <p data-aos='fade-up' className='text-[18px] px-15 text-gray-400  leading-9 pb-12'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci sit veniam fuga possimus placeat distinctio deserunt quaerat laboriosam consectetur voluptatum temporibus, dolorum, facilis libero culpa accusamus officiis nam. Odit necessitatibus odio et a illum nisi qui laudantium nihil amet, sint asperiores esse libero, voluptatem dicta saepe blanditiis. Molestias, culpa quam.</p>
//         </div>

// <div data-aos='fade-right' className='flex justify-center items-center mt-10 gap-3'>
//     <img className='rounded-full' src={Clientimg1} alt="clientimg1" />
//     <img className='rounded-full' src={Clientimg2} alt="clientimg2" />
//     <img className='rounded-full' src={Clientimg3} alt="clientimg3" />
//     <img className='rounded-full' src={Clientimg4} alt="clientimg4" />
//     <img className='rounded-full' src={Clientimg5} alt="clientimg5" />
// </div>
// <h2 data-aos='fade-up' className='font-semibold text-[17px] mt-5'>Clare Smyth</h2>
// <p data-aos='fade-up'>Happy Customer</p>

//       </section>
//     </div>
//   )
// }

// export default Reviews







import React, { useEffect } from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaStar } from 'react-icons/fa6';
import Clientimg1 from '../assets/images/client-img1.jpg';
import Clientimg2 from '../assets/images/client-img2.jpg';
import Clientimg3 from '../assets/images/client-img3.jpg';
import Clientimg4 from '../assets/images/client-img4.jpg';
import Clientimg5 from '../assets/images/client-img5.jpg';

const Reviews = () => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 800,
      easing: 'ease-in-sine',
      delay: 100,
    });
  }, []);

  return (
    <div className="px-4 sm:px-6 lg:px-8 bg-white">
      <section className="max-w-screen-xl mx-auto py-16 sm:py-20 flex flex-col items-center rounded-3xl">
        <p data-aos="flip-right" className="text-[#043929] font-semibold text-sm sm:text-base">
          Reviews
        </p>
        <h1
          data-aos="flip-right"
          className="text-2xl sm:text-4xl lg:text-[46px] font-bold leading-snug text-center"
        >
          What Our Clients are Saying <br className="hidden sm:block" /> About Us
        </h1>

        <div className="flex flex-col items-center w-full sm:w-[90%] md:w-[80%] lg:w-[75%] text-center bg-white rounded-3xl border border-gray-200 shadow-xl mt-10 px-4 sm:px-8">
          <div data-aos="flip-right" className="text-yellow-300 flex gap-1 py-6 text-lg">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>

          <p
            data-aos="fade-up"
            className="text-base sm:text-lg text-gray-500 leading-7 sm:leading-8 pb-10"
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci sit veniam fuga
            possimus placeat distinctio deserunt quaerat laboriosam consectetur voluptatum
            temporibus, dolorum, facilis libero culpa accusamus officiis nam. Odit necessitatibus
            odio et a illum nisi qui laudantium nihil amet, sint asperiores esse libero, voluptatem
            dicta saepe blanditiis. Molestias, culpa quam.
          </p>
        </div>

        <div
          data-aos="fade-right"
          className="flex flex-wrap justify-center items-center mt-10 gap-3 sm:gap-4"
        >
          {[Clientimg1, Clientimg2, Clientimg3, Clientimg4, Clientimg5].map((img, i) => (
            <img
              key={i}
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover"
              src={img}
              alt={`clientimg${i + 1}`}
            />
          ))}
        </div>

        <h2 data-aos="fade-up" className="font-semibold text-base sm:text-lg mt-6">
          Clare Smyth
        </h2>
        <p data-aos="fade-up" className="text-sm sm:text-base text-gray-500">
          Happy Customer
        </p>
      </section>
    </div>
  );
};

export default Reviews;
