import React from 'react'

function Header() {
  return (
    <>
    <header className='flex  items-center justify-evenly p-5 w-full fixed bg-white shadow-md z-10'>
        <div className='flex items-center gap-5'>
            <div className='bg-blue-600 h-10 w-10 rounded-full'></div>
           <a href="/"><h1 className='font-bold text-2xl'> Tax <span className='text-blue-600'>Pal</span></h1></a> 
        </div>
        <nav>
            <ul className='flex gap-10'> 
                <li><a href="/feature">Features </a></li>
                <li><a href="/testimonial">Testimonial </a></li>
                <li><a href="/pricing">Pricing </a></li>
            </ul>
        </nav>

        <div className='flex gap-5 items-center'>
            <h1 className='font-semibold'>Sign in</h1>
            <h1 className='font-semibold bg-linear-to-r from-blue-500 to-blue-400 text-white p-3 rounded-full '>Get started today</h1>
        </div>
    </header>
    </>
  )
}

export default Header