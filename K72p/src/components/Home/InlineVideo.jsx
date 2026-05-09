import React from 'react'

const InlineVideo = () => {
  return (
    <div className='w-[6vw] aspect-[9/16] overflow-hidden rounded-full'>
      <video
        className='w-full h-full object-cover'
        autoPlay
        loop
        muted
        playsInline
        src='/stockvideo.mp4'
      />
    </div>
  )
}

export default InlineVideo