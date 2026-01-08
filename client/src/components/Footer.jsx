import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='flex justify-between items-center gap-4 py-3 mt-20'>
      <img src={assets.logo} alt="" width={150} />
      <p className='flex-1 border-l border-gray-800  pl-4 text-sm text-gray-800 max-sm:hidden'>Copyright @Prince | All rights reserved.</p>
      <div className='flex gap-2.5'>
        <img src={assets.facebook_icon} alt="" width={35} />
        <img src={assets.twitter_icon} alt="" width={35} />
        <img src={assets.instagram_icon} alt="" width={35} />
      </div>
    </div>
  )
}

export default Footer
