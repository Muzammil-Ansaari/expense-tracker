import React from 'react'
import { Link } from 'react-router-dom'
import Index from './Index'

const Notfound = () => {
  return (
    <div className='flex justify-center items-center min-h-screen'>
      <div className='text-center'>
        <h1 className='text-8xl font-bold'>404</h1>
        <p className='text-xl mt-4 mb-6 font-medium'>Sorry, we could not found this<br />page.</p>
        <Link to={"/"} className='bg-red-400 px-17 py-2 font-medium'>Back to homepage</Link>
      </div>
    </div>
  )
}

export default Notfound