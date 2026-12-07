// import React from 'react'

// function Hero(props) {
//   const titles = [
//     {
//       title: 'Ambrina Hotel near Islamabad International Airport',
//       something: 'Lorem ipsum dolor sit amet...'
//     }
//   ]

//   return (
//     <div>
//       {titles.map((titl) => (
//         <h1 key={titl}>{titl.title}</h1>
//         <p>{titl.title}</p>
//       ))}
//     </div>
//   )
// }

// export default Hero

// import React from 'react'
// import bgImage from  './images/1webp'
// function Hero() {
//   const titles = [
//     {
//       id: 1,
//       title: 'Ambrina Hotel near Islamabad International Airport',
//       description: 'Lorem ipsum dolor sit amet.Lorem ipsum, dolor sit amet consectetur adipisicing elit. Asperiores sit saepe neque reprehenderit quo ea quibusda',
//       bggg: 'bgImage'
//     }
//   ]

//   return (
//     <div className="w-full h-screen bg-[url('.//images/1.webp')] bg-cover bg-center bg-no-repeat">
//       {titles.map((item) => (
//         <React.Fragment key={item.id}>
//           <h1>{item.title}</h1>
//           <p>{item.description}</p>
//         </React.Fragment>
//       ))}
//     </div>
//   )
// }

// export default Hero

import React from 'react'
import bgImage from './images/1.webp'
function Hero() {
  const titles = [
    {
      title: 'Ambrina Hotel near Islamabad International Airport',
      description: 'Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet.Lorem ipsum, dolor sit amet consectetur adipisicing elit. Asperiores sit saepe neque reprehenderit quo ea quibusda',
    },
  ]

  return (
    <div
      className="w-full h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {titles.map((item) => (
        <React.Fragment key={item}>
          <h1>{item.title}</h1>
          <p>{item.description}</p>
        </React.Fragment>
      ))}
    </div>
  )
}

export default Hero