import React from 'react'
import Features from './Features'
import Testimonial from './Testimonial'
import Pricing from './Pricing'

function Home() {
  return (
    <>
 <div className='p-10'>
    <h1 className='font-semibold text-6xl text-center mt-30'>Accounting <span className='text-blue-600'> made simple</span>
    <br />
    
    for small businesses.</h1>
    <p className='text-center p-5'>Most bookkeeping software is accurate, but hard to use. We make the opposite <br /> trade-off, and hope you don't get audited.</p>
 <div className='flex gap-10 justify-center'>
 <button className='bg-linear-to-r from-blue-500 to-blue-400 p-3 font-semibold text-white rounded-full'>Get 6 months free</button>
 <button className='border-2 p-3 font-semibold text-gray-400 rounded-full'>Watch video</button>
 </div>
 
 
 </div>

 <div className='flex flex-col gap-10 items-center  p-20'>
    <h1 className='text-gray-400'>Trusted by these six companies so far</h1>
    <div className='flex gap-10 font-semibold text-2xl'>
        <h1>Transistor</h1>
        <h1>TUPLE</h1>
        <h1>StaticKit</h1>
        <h1>Mirage</h1>
        <h1>Laravel</h1>
        <h1>statamic</h1>
    </div>
 </div>
      <Features/>
      <Testimonial/>
      <Pricing/>

    </>
  )
}

export default Home  