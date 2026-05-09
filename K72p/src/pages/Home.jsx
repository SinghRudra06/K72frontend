import React from 'react'
import Video from '../components/Home/BackgroundVideo'
import HomeBottomText from '../components/Home/HomeBottomText'
import HomeheroText from '../components/Home/HomeheroText'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
const Home = () => {
  return (
    <div>
        <div className='h-screen w-screen fixed'>
            <Video/>
        </div>
        <div className='h-screen w-screen relative  pb-5 overflow-hidden flex flex-col justify-between'>
          <HomeheroText/>
          <HomeBottomText/>

        </div>
      
    </div>
  )
}

export default Home
