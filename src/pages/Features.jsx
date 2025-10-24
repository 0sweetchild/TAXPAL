import React from 'react'

function Features() {
  return (
    <>
    <div className='h-screen w-screen bg-linear-to-r from-blue-500 to-blue-400 p-10'>
        <div className='p-20 gap-5 text-center'>
            <h1 className='text-white font-semibold text-4xl '>Everything you need to run your books.</h1>
            <p className='text-white mt-3'>Well everything you need aren't that picky about minor details like tax compliance</p>
          </div>
<div className='flex'>
          <div className=''>
            <div className='  ml-20  m-4 p-10 rounded-lg shadow-lg  hover:scale-105 transition-all duration-300 bg-white hover:text-black'>
              <h1 className='font-semibold text-2xl text-blue-500'>Payroll</h1>
              <p className='text-gray-400 text-justify'>Keep track of everyone's salaries and whatever or not they've been paid. Direct deposit not supported.</p>
            </div>

            <div className=' ml-20   m-4 p-10 rounded-lg shadow-lg  hover:scale-105 transition-all duration-300 bg-white hover:text-black'>
              <h1 className='font-semibold text-2xl text-blue-500'>Claim expenses</h1>
              <p className='text-gray-400 text-justify'>All of your receipts into one place, as long as you don't mind typing in the date by hand.</p>
            </div>
        

            
          </div>
          <img src="https://cdn.dribbble.com/userupload/10538315/file/original-01e9d3bf06fceb759d57f0cc879f2476.png?format=webp&resize=400x300&vertical=center" alt="" className='object-cover mb-5 ' />
          </div>

          

          
    </div>
    </>
  )
}

export default Features