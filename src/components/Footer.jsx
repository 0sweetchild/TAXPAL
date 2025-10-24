import React from 'react'

function Footer() {
  return (
    <>
      <div className='  items-center flex flex-col p-20 justify-center gap-10'>
        <div className='flex items-center gap-5'>
            <div className='bg-blue-600 h-10 w-10 rounded-full'></div>
            <h1 className='font-bold text-2xl'> Tax <span className='text-blue-600'>Pal</span></h1>
        </div>
        <nav>
            <ul className='flex gap-10'> 
                <li>Features</li>
                <li>Testimonial</li>
                <li>Pricing</li>
            </ul>
        </nav>

    <div>
        <h1 className='text-sm text-gray-400 flex justify-start'>Copyright &copy; 2025 TaxPal, All rights reserved.</h1>
    </div>
    </div>
    </>
  )
}

export default Footer