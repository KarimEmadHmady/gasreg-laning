'use client';
// src/components/common/Navbar/Navbar.tsx

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {usePathname} from 'next/navigation';

const locales = [
    {
        code: 'en',
        label: 'English'
    }, {
        code: 'ar',
        label: 'العربية'
    }
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [theme, setTheme] = useState('light');
    const pathname = usePathname();
    const currentLocale = pathname.split('/')[1];
    const basePath = pathname.replace(/^\/(en|ar)(?=\/|$)/, '');

    useEffect(() => {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }, [theme]);

    const toggleTheme = () => {
      setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    return (<>
        <nav className="absolute inset-x-0 top-4 z-50 sm:mx-10 mx-1 px-8 rounded-full backdrop-blur-xl backdrop-saturate-150 bg-white/20 dark:bg-gray-900/20 border border-white/20 dark:border-white/10 shadow-lg">
            <div className="container px-6 py-4 mx-auto">
                <div className="lg:flex lg:items-center">
                  <div className="flex items-center justify-between">
                      <Link href="#">
                          <Image className="w-auto h-6 sm:h-7" src="/logo.png" alt="" width={100} height={28} />
                      </Link>

                      {/* Mobile menu button */}
                      <div className="flex lg:hidden">
                          <button
                            type="button"
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-500 dark:text-gray-200 hover:text-gray-600 dark:hover:text-gray-400 focus:outline-none focus:text-gray-600 dark:focus:text-gray-400"
                            aria-label="toggle menu"
                          >
                            {!isOpen ? (
                              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
                              </svg>
                            ) : (
                              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            )}
                          </button>
                      </div>
                  </div>

                  <div
                    className={`absolute inset-x-0 z-20 flex-1 w-full px-6 py-4 transition-all  duration-300 ease-in-out bg-black rounded-lg lg:mt-0 lg:p-0 lg:top-0 lg:relative lg:bg-transparent lg:w-auto lg:opacity-100 lg:translate-x-0 lg:flex lg:items-center lg:justify-between top-16 ${isOpen ? 'translate-x-0 opacity-100' : 'opacity-0 -translate-x-full'}`} >
                      <div className="flex flex-col text-white capitalize dark:text-gray-300 lg:text-gray-600 lg:flex lg:px-16 lg:-mx-4 lg:flex-row lg:items-center">
                          <Link href={`/${currentLocale}#home`} className="mt-2 transition-all duration-500 transform lg:mt-0 lg:mx-4 hover:-translate-y-0.5 hover:bg-[#00a997] hover:text-white px-3 py-1 rounded-full">Home</Link>
                          <Link href={`/${currentLocale}#about-us`} className="mt-2 transition-all duration-500 transform lg:mt-0 lg:mx-4 hover:-translate-y-0.5 hover:bg-[#00a997] hover:text-white px-3 py-1 rounded-full">About Us</Link>
                          <Link href={`/${currentLocale}#gasreg`} className="mt-2 transition-all duration-500 transform lg:mt-0 lg:mx-4 hover:-translate-y-0.5 hover:bg-[#00a997] hover:text-white px-3 py-1 rounded-full">Services</Link>
                          <Link href={`/${currentLocale}#latest-news`} className="mt-2 transition-all duration-500 transform lg:mt-0 lg:mx-4 hover:-translate-y-0.5 hover:bg-[#00a997] hover:text-white px-3 py-1 rounded-full">News</Link>
                          <Link href={`/${currentLocale}#gallery`} className="mt-2 transition-all duration-500 transform lg:mt-0 lg:mx-4 hover:-translate-y-0.5 hover:bg-[#00a997] hover:text-white px-3 py-1 rounded-full">Gallery</Link>
                          <Link href={`/${currentLocale}#contact-us`} className="mt-2 transition-all duration-500 transform lg:mt-0 lg:mx-4 hover:-translate-y-0.5 hover:bg-[#00a997] hover:text-white px-3 py-1 rounded-full">Contact</Link>
  
                          {/* <div className="relative mt-4 lg:mt-0 lg:mx-4">
                              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                  <svg className="w-4 h-4 text-gray-600 dark:text-gray-300" viewBox="0 0 24 24" fill="none">
                                      <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                                  </svg>
                              </span>
  
                              <input type="text" className="w-full py-1 pl-10 pr-4 text-gray-700 placeholder-gray-600  border-b border-gray-600 dark:placeholder-gray-300 dark:focus:border-gray-300 lg:w-56 lg:border-transparent  dark:text-gray-300 focus:outline-none focus:border-gray-600" placeholder="Search" />
                          </div> */}
                      </div>
  
                      <div className="flex justify-center mt-6 lg:flex lg:mt-0 lg:-mx-2 items-center">
                          <Link href="#" className="mx-2 text-gray-600 transition-all duration-500 transform dark:text-gray-300 hover:bg-[#00a997] hover:text-white p-2 rounded-full" aria-label="YouTube">
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path d="M23.498 6.186a2.994 2.994 0 0 0-2.107-2.12C19.403 3.5 12 3.5 12 3.5s-7.403 0-9.391.566A2.994 2.994 0 0 0 .502 6.186C0 8.18 0 12 0 12s0 3.82.502 5.814a2.994 2.994 0 0 0 2.107 2.12C4.597 20.5 12 20.5 12 20.5s7.403 0 9.391-.566a2.994 2.994 0 0 0 2.107-2.12C24 15.82 24 12 24 12s0-3.82-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                            </svg>
                          </Link>
                          <Link href="#" className="mx-2 text-gray-600 transition-all duration-500 transform dark:text-gray-300 hover:bg-[#00a997] hover:text-white p-2 rounded-full" aria-label="LinkedIn">
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm15.5 11.268h-3v-5.604c0-1.337-.026-3.063-1.868-3.063-1.868 0-2.154 1.459-2.154 2.967v5.7h-3v-10h2.881v1.367h.041c.401-.761 1.381-1.563 2.841-1.563 3.039 0 3.6 2.001 3.6 4.601v5.595z" />
                            </svg>
                          </Link>
                          <Link href="#" className="mx-2 text-gray-600 transition-all duration-500 transform dark:text-gray-300 hover:bg-[#00a997] hover:text-white p-2 rounded-full" aria-label="Facebook">
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path d="M22.675 0h-21.35c-.733 0-1.325.592-1.325 1.325v21.351c0 .732.592 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.312h3.587l-.467 3.622h-3.12v9.293h6.116c.729 0 1.321-.592 1.321-1.324v-21.35c0-.733-.592-1.325-1.325-1.325z" />
                            </svg>
                          </Link>
                          <button
                            onClick={toggleTheme}
                            className="mx-2 p-2 rounded-full transition-all duration-500 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-[#00a997] hover:text-white shadow"
                            aria-label="Toggle dark mode"
                            type="button"
                          >
                            {theme === 'dark' ? (
                              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m8.66-13.66l-.71.71M4.05 19.07l-.71.71M21 12h-1M4 12H3m16.66 5.66l-.71-.71M4.05 4.93l-.71-.71M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                              </svg>
                            ) : (
                              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" />
                              </svg>
                            )}
                          </button>
                      </div>
                  </div>
              </div>
          </div>
      </nav>
            </>);
}
