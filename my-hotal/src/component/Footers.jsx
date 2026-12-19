// import React from 'react'
// import Image from './images/logooo.png'
// function Footers() {
//   return (
//     <div>
//       Footer
//     </div>
//   )
// }

// export default Footers
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-500 text-sm">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} Ambrina Hotel</p>
        <div className="flex gap-5">
          <Link to="/about" className="hover:text-amber-400 transition-colors">About</Link>
          <Link to="/contact" className="hover:text-amber-400 transition-colors">Contact</Link>
          <Link to="/privacy" className="hover:text-amber-400 transition-colors">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;