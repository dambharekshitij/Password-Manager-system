import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-green-300 flex justify-between items-center px-4 mx-0 py-4 w-full'>
        <div className='logo font-bold'>
            <span className='text-green-700'>&lt;</span>
         <span>Pass</span><span className='text-green-700'>OP/&gt;</span>
        </div>
        <ul>
            <li className='flex gap-4'>
                <a className='hover:font-bold' href='#'>Home</a>
                <a className='hover:font-bold' href='#'>Contact</a>
                <a className='hover:font-bold' href='#'>About</a>
                <a className='hover:font-bold' href='#'>sign in</a>
            </li>
        </ul>
    </nav>
  )
}

export default Navbar
