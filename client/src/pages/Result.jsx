import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import {motion} from 'motion/react'
import { AppContext } from '../context/AppContext'

const Result = () => {
  const [images,setImage] = useState(assets.sample_img_1)
  const [isImageLoaded, setIsImageLoaded] = useState(false)
  const [loading, setLoading] = useState(false)
  const [input, setInput] = useState('')
  const {generateImage} = useContext(AppContext)
  const onSubmitHandler = async (e)=>{
    e.preventDefault();
    setLoading(true);
    if(input){
      const image = await generateImage(input)
      if(image){
        setIsImageLoaded(true)
        setImage(image)
      }
    }
    setLoading(false)
  }
  return (
    <motion.form
    initial={{ opacity: 0.2, y: 100 }} transition={{ duration: 1 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} 
    onSubmit={onSubmitHandler}
    className='flex flex-col justify-center items-center min-h-[90vh]'>
    <div className=''>
      <div className='relative'>
        <img src={images} className='max-w-sm:rounded rounded-lg' width={590} />
        <span className={`absolute bottom-0 left-0 h-1 bg-blue-500 ${ loading ? 'w-full transition-all duration-[8s]' : 'w-0'} `}/>
      </div>
        <p className={!loading ? 'hidden' : ''}>Loading....</p>
    </div>
    {
      !isImageLoaded &&
   
    <div className='flex w-full max-w-xl bg-neutral-500 text-white text-sm p-0.5 mt-10 rounded-full'>
      <input
      value={input} onChange={(e)=>setInput(e.target.value)}
      type="text" placeholder='Describe what you want to generate' className='flex-1 bg-transparent outline-none ml-8 max-sm:w-20 placeholder:text-[#e0e0e0] placeholder:font-[300]' />
      <button type='submit'
      className='bg-zinc-900 px-10 sm:px-16 py-3 rounded-full active:scale-105 transition-all duration-150 cursor-pointer'
      >Generate</button>
    </div>
     }
     {isImageLoaded && 
    <div className='flex gap-2 flex-warp justify-center text-white text-sm p-0.5 mt-10 rounded-full'>
      <p 
      onClick={()=>{setIsImageLoaded(false)}}
      className='bg-transparent border border-zinc-900 text-black px-8 py-3 rounded-full cursor-pointer '>Generate Another</p>
      <a className='bg-zinc-900 px-10 py-3 rounded-full cursor-pointer ' download href={images} >Download</a>
    </div>
    }
    </motion.form>
  )
}

export default Result
