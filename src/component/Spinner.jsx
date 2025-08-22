import React from 'react'
import Spin from '../assets/spin.gif'; // Adjust the path as necessary

export default function Spinner() {
  return (
    <div>
       <div className="spin mx-auto
        flex justify-center items-center h-screen">
        <img className='bg-slate-900' src={Spin} alt="loading" />
      </div>
    </div>
  )
}
