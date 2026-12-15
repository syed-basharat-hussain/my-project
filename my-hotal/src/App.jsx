


// import React from 'react';
// import { Routes, Route } from 'react-router-dom';
// import Header from './component/header';

// // --- Placeholder Pages (replace with your real components) ---
// const Home = () => <div className="p-10 text-2xl">🏠 Home Page</div>;
// const About = () => <div className="p-10 text-2xl">ℹ️ About Us Page</div>;
// const Rooms = () => <div className="p-10 text-2xl">🛏️ Rooms Page</div>;
// const Gallery = () => <div className="p-10 text-2xl">🖼️ Gallery Page</div>;
// const TouristSpots = () => <div className="p-10 text-2xl">🌍 Tourist Spots Page</div>;
// const Contact = () => <div className="p-10 text-2xl">📞 Contact Page</div>;
// const Blog = () => <div className="p-10 text-2xl">📝 Blog Page</div>;
// const Restaurant = () => <div className="p-10 text-2xl">🍽️ Restaurant Page</div>;
// const VirtualTour = () => <div className="p-10 text-2xl">🎥 Virtual Tour Page</div>;
// const Search = () => <div className="p-10 text-2xl">🔍 Search Page</div>;
// const NotFound = () => <div className="p-10 text-2xl">❌ 404 - Page Not Found</div>;

// function App() {
//   return (
//     <>
//       <Header />
//       <main className="min-h-[calc(100vh-70px)]">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/rooms" element={<Rooms />} />
//           <Route path="/gallery" element={<Gallery />} />
//           <Route path="/tourist-spots" element={<TouristSpots />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="/blog" element={<Blog />} />
//           <Route path="/restaurant" element={<Restaurant />} />
//           <Route path="/virtual-tour" element={<VirtualTour />} />
//           <Route path="/search" element={<Search />} />
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </main>
//     </>
//   );
// }

// export default App;

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './component/header';

// ---- Pages ----
import Home from './pages/Home.jsx';
import About from './pages/About';
import Rooms from './pages/Rooms';
import Gallery from './pages/Gallery.jsx';
// import TouristSpots from './pages/TouristSpots.jsx/index.js';
// import Contact from './pages/Contact';
// import Blog from './pages/Blog';
// import Restaurant from './pages/Restaurant';
// import VirtualTour from './pages/VirtualTour';
// import Search from './pages/Search';
import NotFound from './pages/NotFound';
import Footers from './component/Footers.jsx';

function App() {
  return (
    <>
      <Header />
      <main className="min-h-[calc(100vh-70px)]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/gallery" element={<Gallery />} />
          {/* <Route path="/tourist-spots" element={<TouristSpots />} /> */}
          {/* <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/restaurant" element={<Restaurant />} />
          <Route path="/virtual-tour" element={<VirtualTour />} />
          <Route path="/search" element={<Search />} /> */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footers/>
    </>
  );
}

export default App;