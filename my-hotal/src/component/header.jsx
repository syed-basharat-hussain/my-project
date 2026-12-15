// // import React from 'react'
// // // import image from './/images/logooo.png'
// // function header() {
// //   return (
// //     <>
// //       <nav className=' flex items-center justify-between'>
// //         <a href="#" className='mr-10'>
// //           <img src="./logooo.png" alt="" className='w-40 h-14 object-contain' />
// //         </a>
// //         <div className='mr-10 text-lg'>
// //           <a href="#" className='ml-5 hover:text-amber-900'>HOME</a>
// //           <a href="#" className='ml-5 hover:text-amber-900'>ABOUT US</a>
// //           <a href="#" className='ml-5 hover:text-amber-900'>ROOMS</a>
// //           <a href="#" className='ml-5 hover:text-amber-900'>GALLERY</a>
// //           <a href="#" className='ml-5 hover:text-amber-900'>TOURIST SPOTS</a>
// //           <a href="#" className='ml-5 hover:text-amber-900'>CONTACT</a>
// //           <a href="#" className='ml-5 hover:text-amber-900'>BLOG</a>
// //           <a href="#" className='ml-5 hover:text-amber-900'>RESTAURANT</a>
// //           <a href="#" className='ml-30'>icon</a>
// //           <a href="#" className='bg-amber-900 ml-5 pl-5 pr-5 pt-2 pb-2 rounded-3xl text-white hover:bg-amber-600'>Virtual tour</a>
// //         </div>
// //       </nav>
// //     </>
// //   )
// // }

// // export default header

// import React from 'react';
// import logo from './images/logooo.png';

// function Header() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [active, setActive] = useState('HOME');

//   const navLinks = [
//     'HOME',
//     'ABOUT US',
//     'ROOMS',
//     'GALLERY',
//     'TOURIST SPOTS',
//     'CONTACT',
//     'BLOG',
//     'RESTAURANT',
//   ];

//   return (
//     <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md shadow-sm">
//       <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-8 py-3">
//         {/* Logo */}
//         <a href="#" className="flex-shrink-0">
//           <img
//             src={logo}
//             alt="Logo"
//             className="w-32 h-12 object-contain"
//           />
//         </a>

//         {/* Desktop Nav */}
//         <div className="hidden lg:flex items-center gap-1">
//           {navLinks.map((link) => (
//             <a
//               key={link}
//               href="#"
//               onClick={() => setActive(link)}
//               className={`relative px-3 py-2 text-sm font-medium tracking-wide transition-colors duration-200 group ${
//                 active === link
//                   ? 'text-amber-900'
//                   : 'text-gray-700 hover:text-amber-900'
//               }`}
//             >
//               {link}
//               <span
//                 className={`absolute left-3 right-3 -bottom-0.5 h-0.5 bg-amber-900 rounded-full transition-transform duration-300 origin-left ${
//                   active === link
//                     ? 'scale-x-100'
//                     : 'scale-x-0 group-hover:scale-x-100'
//                 }`}
//               />
//             </a>
//           ))}
//         </div>

//         {/* Right side */}
//         <div className="flex items-center gap-3">
//           {/* Icon (search / user) */}
//           <button
//             aria-label="Search"
//             className="p-2 rounded-full hover:bg-amber-50 text-gray-700 hover:text-amber-900 transition"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="w-5 h-5"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//               strokeWidth={2}
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z"
//               />
//             </svg>
//           </button>

//           {/* CTA Button */}
//           <a
//             href="#"
//             className="hidden sm:inline-flex items-center gap-2 bg-amber-900 hover:bg-amber-800 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-200"
//           >
//             Virtual Tour
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="w-4 h-4"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//               strokeWidth={2}
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M9 5l7 7-7 7"
//               />
//             </svg>
//           </a>

//           {/* Mobile menu button */}
//           <button
//             onClick={() => setIsOpen(!isOpen)}
//             className="lg:hidden p-2 rounded-md hover:bg-amber-50 text-gray-700"
//             aria-label="Toggle menu"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="w-6 h-6"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//               strokeWidth={2}
//             >
//               {isOpen ? (
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   d="M6 18L18 6M6 6l12 12"
//                 />
//               ) : (
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   d="M4 6h16M4 12h16M4 18h16"
//                 />
//               )}
//             </svg>
//           </button>
//         </div>
//       </nav>

//       {/* Mobile menu */}
//       <div
//         className={`lg:hidden overflow-hidden transition-all duration-300 ${
//           isOpen ? 'max-h-screen border-t border-gray-100' : 'max-h-0'
//         }`}
//       >
//         <div className="px-6 py-4 flex flex-col gap-1 bg-white">
//           {navLinks.map((link) => (
//             <a
//               key={link}
//               href="#"
//               onClick={() => {
//                 setActive(link);
//                 setIsOpen(false);
//               }}
//               className={`py-2.5 px-3 rounded-lg text-sm font-medium transition ${
//                 active === link
//                   ? 'bg-amber-50 text-amber-900'
//                   : 'text-gray-700 hover:bg-amber-50 hover:text-amber-900'
//               }`}
//             >
//               {link}
//             </a>
//           ))}
//           <a
//             href="#"
//             className="mt-3 text-center bg-amber-900 hover:bg-amber-800 text-white text-sm font-semibold px-5 py-3 rounded-full"
//           >
//             Virtual Tour
//           </a>
//         </div>
//       </div>
//     </header>
//   );
// }

// export default Header;

import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from './images/logooo.png';

const navLinks = [
  { label: 'HOME', path: '/' },
  { label: 'ABOUT US', path: '/about' },
  { label: 'ROOMS', path: '/rooms' },
  { label: 'GALLERY', path: '/gallery' },
  { label: 'TOURIST SPOTS', path: '/tourist-spots' },
  { label: 'CONTACT', path: '/contact' },
  { label: 'BLOG', path: '/blog' },
  { label: 'RESTAURANT', path: '/restaurant' },
];

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md shadow-sm">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-8 py-3">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <img src={logo} alt="Logo" className="w-32 h-12 object-contain" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `relative px-3 py-2 text-sm font-medium tracking-wide transition-colors duration-200 group ${
                  isActive ? 'text-amber-900' : 'text-gray-700 hover:text-amber-900'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {label}
                  <span
                    className={`absolute left-3 right-3 -bottom-0.5 h-0.5 bg-amber-900 rounded-full transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <Link
            to="/search"
            aria-label="Search"
            className="p-2 rounded-full hover:bg-amber-50 text-gray-700 hover:text-amber-900 transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none"
                 viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                    d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </Link>

          <Link
            to="/virtual-tour"
            className="hidden sm:inline-flex items-center gap-2 bg-amber-900 hover:bg-amber-800 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-200"
          >
            Virtual Tour
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none"
                 viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md hover:bg-amber-50 text-gray-700"
            aria-label="Toggle menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none"
                 viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-screen border-t border-gray-100' : 'max-h-0'
        }`}
      >
        <div className="px-6 py-4 flex flex-col gap-1 bg-white">
          {navLinks.map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `py-2.5 px-3 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? 'bg-amber-50 text-amber-900'
                    : 'text-gray-700 hover:bg-amber-50 hover:text-amber-900'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/virtual-tour"
            onClick={() => setIsOpen(false)}
            className="mt-3 text-center bg-amber-900 hover:bg-amber-800 text-white text-sm font-semibold px-5 py-3 rounded-full"
          >
            Virtual Tour
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;