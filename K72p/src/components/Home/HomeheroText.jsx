import React from 'react'
import BackgroundVideo from './BackgroundVideo'
import InlineVideo from './InlineVideo'

const HomeheroText = () => {
  return (
    <div className='relative w-full h-screen flex flex-col justify-start items-center text-white'>

      {/* Background */}
      <BackgroundVideo />

      {/* Text */}
      <div className='text-[9vw] uppercase leading-[10vw] text-center'>
        The spark for
      </div>

      <div className='text-[9vw] flex items-center justify-center gap-6 uppercase leading-[10vw]'>
        all
        <InlineVideo />
        things
      </div>

      <div className='text-[9vw] uppercase leading-[10vw] text-center'>
        creative
      </div>

    </div>
  )
}

export default HomeheroText