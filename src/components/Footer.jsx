import React from 'react';
import logo from '../assets/images/logo.png';
import {FaPhoneAlt, FaEnvelope, FaChevronRight, FaPaperPlane, FaFacebookF, FaInstagram} from 'react-icons/fa';
import { FaLocationDot, FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
  return (
    <>
      <div className="bg-[#10241d]">
        <section className="w-[90%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-10">
       
          <div className="bg-[#fdde77] py-10 px-5 flex flex-col items-center text-center rounded-lg">
            <img src={logo} alt="Logo" className="w-32 object-contain" />

            <div className="flex items-center gap-3 pt-6">
              <FaPhoneAlt />
              <p className="font-semibold">+5689 2589 6325</p>
            </div>

            <div className="flex items-center gap-3 py-4">
              <FaEnvelope />
              <p className="font-semibold">Info@cleanmax.com</p>
            </div>

            <div className="flex gap-3 items-start">
              <FaLocationDot className="mt-1" />
              <p className="font-semibold text-left"> 21 King Street Melbourne, 3000, Australia </p>
            </div>
          </div>

         <div>
            <h2 className=" text-white font-bold text-xl">Useful Links</h2>
            <ul className="text-white font-semibold pt-5 space-y-3">
              {['Home', 'About Us', 'Services', 'Blog', 'Contact Us'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <FaChevronRight className="text-xs text-[#fdde77]" />
                  <a href="#">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className=" text-white font-bold text-xl">Our Services</h2>
            <ul className="text-white font-semibold pt-5 space-y-3">
              {['Home Cleaning', 'Office Cleaning', 'Kitchen Cleaning', 'Bath Cleaning', 'Window Cleaning'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <FaChevronRight className="text-xs text-[#fdde77]" />
                  <a href="#">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-center text-white font-bold text-xl">Our Newsletter</h2>
            <div className="flex mt-6 bg-white rounded-full overflow-hidden w-full max-w-[300px] mx-auto">
              <input
                type="text"
                className="w-full px-4 py-2 outline-none text-sm"
                placeholder="Enter Email Address"
              />
              <button className="bg-[#fdde77] p-3 hover:bg-[#043929] hover:text-white transition duration-300">
                <FaPaperPlane />
              </button>
            </div>

            <div className="flex justify-center gap-5 text-white pt-6">
              <div className="h-10 w-10 border border-white rounded-full flex items-center justify-center hover:bg-blue-600 transition duration-300 cursor-pointer">
                <FaFacebookF />
              </div>
              <div className="h-10 w-10 border border-white rounded-full flex items-center justify-center hover:bg-black transition duration-300 cursor-pointer">
                <FaXTwitter />
              </div>
              <div className="h-10 w-10 border border-white rounded-full flex items-center justify-center hover:bg-pink-600 transition duration-300 cursor-pointer">
                <FaInstagram />
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="bg-[#0d1e18] text-center py-5">
        <p className="text-white text-sm">© 2025 cleanmax.com All Rights Reserved.</p>
      </div>
    </>
  );
};

export default Footer;
