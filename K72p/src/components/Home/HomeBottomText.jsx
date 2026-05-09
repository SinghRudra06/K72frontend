import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='absolute bottom-10 w-full flex items-center justify-center gap-4 font-[font2]'>
      
      <Link 
        to='/projects'
        className='text-white text-[5vw] border-2 border-white rounded-full px-8 py-2 uppercase hover:bg-white hover:text-black transition'
      >
        Projects
      </Link>

      <Link 
        to='/agence'
        className='text-white text-[5vw] uppercase text-[2vw] border-2 border-white rounded-full px-8 py-2 uppercase hover:bg-white hover:text-black transition'
      >
        Agence
      </Link>

    </div>
  )
}

export default HomeBottomText