import React from 'react'

const BackgroundVideo = () => {
  return (
    <div className='fixed top-0 left-0 w-full h-full -z-10'>
      <video
        className='w-full h-full object-cover'
        autoPlay
        loop
        muted
        playsInline
        src='/stockvideo.mp4'
      />
      {/* overlay for readability */}
      <div className='absolute top-0 left-0 w-full h-full bg-black/40'></div>
    </div>
  )
}

export default BackgroundVideo