import React, { useState } from 'react';
import { Link } from 'react-scroll';
import logo from '../assets/images/logo.png';
import { FaXmark, FaBars } from 'react-icons/fa6'
import { FaPhoneAlt, FaUserCircle } from 'react-icons/fa'

const NavBar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    const navItems = [
        { link: 'HOME', path: 'home' },
        { link: 'PAGES', path: 'pages' },
        { link: 'SERVICES', path: 'services' },
        { link: 'PORTFOLIO', path: 'portfolio' },
        { link: 'BLOG', path: 'blog' },
        { link: 'CONTACT US', path: 'contact us' },
    ];

    return (
        <nav className="flex justify-between items-center lg:px-5 px-4 py-3  sticky top-0 z-50 bg-white shadow-md">
            <div>
                <img src={logo} alt="sitelogo" className="lg:w-[150px] w-[120px] cursor-pointer" />
            </div>
            <ul className="lg:flex hidden items-center gap-8">
                {navItems.map(({ link, path }) => (<Link key={path} to={path} spy={true} offset={-100} smooth={true} className="text-green-700 text-sm uppercase font-bold px-3 py-2 rounded-lg hover:bg-[#fdde77] hover:text-green-700 cursor-pointer"> {link} </Link>))}
            </ul>
            <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                    <div className="p-2 bg-[#fdde77] hover:bg-[#043929] text-[#043929] hover:text-yellow-300 rounded-full transition">
                        <FaPhoneAlt className="text-base" />
                    </div>
                    <h1 className="lg:text-lg text-sm text-green-700 font-semibold hidden sm:block">+1 (212) 251-521</h1>
                </div>
                <FaUserCircle className="text-green-700 text-3xl" />
                <div className="lg:hidden ml-2" onClick={toggleMenu}>
                    {isMenuOpen ? (
                        <FaXmark className="text-black text-2xl cursor-pointer" />
                    ) : (
                        <FaBars className="text-black text-2xl cursor-pointer" />
                    )}
                </div>
            </div>
            <div
                className={`${isMenuOpen ? 'flex' : 'hidden'
                    } flex-col gap-4 w-full top-30 bg-green-700 absolute h-fit left-0 p-4 z-40 transition-all duration-300`}
            >
                {navItems.map(({ link, path }) => (<Link key={path} to={path} spy={true} offset={-100} smooth={true} onClick={closeMenu} className="text-white uppercase font-semibold cursor-pointer p-3 rounded-lg hover:bg-yellow-200 hover:text-green-700 w-full text-center"> {link} </Link>
              
              
              
              
              
              ))}
            </div>
        </nav>
    );
};

export default NavBar;
