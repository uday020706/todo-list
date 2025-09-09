import React from 'react'

const Navbar = () => {
  return (
   <nav className='flex justify-between bg-violet-950 text-white mx-auto py-2'>
    <div className="logo mx-5 font-extrabold cursor-pointer">iTask</div>
    <ul className='flex gap-11 px-15'>
        <li className='cursor-pointer hover:font-bold transition-all'>Home</li>
        <li className='cursor-pointer hover:font-bold transition-all'>Your Task</li>
    </ul>
   </nav>
  )
}

export default Navbar
