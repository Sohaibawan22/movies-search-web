import React from 'react'
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <div>
      <nav className='flex justify-between items-center bg-gray-800 text-white p-4 flex-col' >
       <h1 className='text-center text-2xl text-white font-bold my-4'>Movie Search App</h1>
        <ul className='flex justify-around gap-12'>
            <li>
              <Link 
                to="/" 
                className='px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:bg-gray-700'
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/series" 
                className='px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:bg-gray-700'
              >
                Series
              </Link>
            </li>
            <li>
              <Link 
                to="/movies" 
                className='px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:bg-gray-700'
              >
                Movies
              </Link>
            </li>
        </ul>
      </nav>
    </div>
  )
}