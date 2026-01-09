import React from 'react'

const Navbar = () => {
  return (
    <>
    <div className='w-full flex justify-between h-20 items-center bg-gray-300 shadow px-5'>
        <div className='w-[10%] h-full flex items-center'>
            <h1 className='cursor-pointer font-bold text-zinc-800'>
                LOGO
            </h1>
        </div>
        <div className='w-[50%]'>
            <ul className='w-full h-full flex gap-6 list-none items-center cursor-pointer font-bold text-zinc-800'>
                <li>HOME</li>
                <li>ABOUT</li>
                <li>CONTACT</li>
            </ul>
        </div>
    </div>
    </>
  )
}

export default Navbar