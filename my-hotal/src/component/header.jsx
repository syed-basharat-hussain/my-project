import React from 'react'
// import image from './/images/logooo.png'
function header() {
  return (
    <>
      <nav className=' flex items-center justify-between'>
        <a href="#" className='mr-10'>
          <img src="./logooo.png" alt="" className='w-40 h-14 object-contain' />
        </a>
        <div className='mr-10'>
          <a href="#" className='ml-5 hover:text-amber-900'>HOME</a>
          <a href="#" className='ml-5 hover:text-amber-900'>ABOUT US</a>
          <a href="#" className='ml-5 hover:text-amber-900'>ROOMS</a>
          <a href="#" className='ml-5 hover:text-amber-900'>GALLERY</a>
          <a href="#" className='ml-5 hover:text-amber-900'>TOURIST SPOTS</a>
          <a href="#" className='ml-5 hover:text-amber-900'>CONTACT</a>
          <a href="#" className='ml-5 hover:text-amber-900'>BLOG</a>
          <a href="#" className='ml-5 hover:text-amber-900'>RESTAURANT</a>
          <a href="#" className='ml-30'>icon</a>
          <a href="#" className='bg-amber-900 ml-5 pl-5 pr-5 pt-2 pb-2 rounded-3xl text-white hover:bg-amber-600'>Virtual tour</a>
        </div>
      </nav>
    </>
  )
}

export default header
