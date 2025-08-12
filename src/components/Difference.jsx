import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import bgImg from '../assets/images/difference-bg.jpg';

const Difference = () => {
    useEffect(() => {
        AOS.init({
            offset: 200,
            duration: 800,
            easing: 'ease-in-sine',
            delay: 100,
        });
    }, []);

    return (
        
        <div className="relative">
            <div style={{ backgroundImage: `url(${bgImg})` }} className="bg-center bg-cover min-h-screen">
                <div className="absolute inset-0 bg-[rgba(10,50,39,0.9)]">
                    <section className="w-full mx-auto px-6 lg:px-40 py-20 grid lg:grid-cols-2 grid-cols-1 gap-10 items-center ">
                        <div data-aos="fade-up">
                            <p className="text-[#fdde77] font-semibold text-lg lg:text-xl">
                                Why Choose Us
                            </p>
                            <h1 className="text-white text-3xl lg:text-4xl font-semibold leading-tight">
                                Making a Difference, One Clean at a Time
                            </h1>
                        </div>

                        <div data-aos="fade-up" className="border-l-4 border-[#fdde77] pl-5">
                            <p className="text-white font-semibold text-base lg:text-lg">
                                Ruis aute irure dolor in reprehenderit in voluptate
                                velit esse dolore aeu fugiat nulla pariatur excepteur
                                sint occanon proident, sunt in culpa rui officia.
                            </p>
                        </div>
                    </section>

                    <div data-aos="fade-up" className="w-full mx-auto px-6 lg:px-40 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
                        {[
                            { value: '100%', label: 'Satisfaction Rate' },
                            { value: '180+', label: 'Successful Projects' },
                            { value: '370+', label: 'Happy Clients Served' },
                            { value: '90+', label: 'Cleaning Professionals' },
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="bg-[#043929] text-center w-full rounded-3xl py-6"
                            >
                                <h1 className="text-4xl lg:text-5xl font-medium text-[#fdde77]">
                                    {item.value}
                                </h1>
                                <p className="text-white font-semibold mt-2">
                                    {item.label}
                                </p>
                            </div>
                        ))}
                    </div>
              
                
                    </div>
        </div>
        </div>     
    );
};

export default Difference;