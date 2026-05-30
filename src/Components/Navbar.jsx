    import React from 'react'
    import { Link } from 'react-router-dom'

    const Navbar = () => {
    return (
        <div className='flex items-center justify-between border-2 border-gray-100 h-17'>
            <h1 className='text-2xl font-bold'>Logo</h1>
            <ul className='flex gap-6'>
                <Link to='/'><li className='text-1xl font-mono hover:text-gray-400'>Home</li></Link>
                <Link to='/about'><li className='text-1xl font-mono hover:text-gray-400'>About</li></Link>
                <Link to='/services'><li className='text-1xl font-mono hover:text-gray-400'>Services</li></Link>
                <Link to='/blog'><li className='text-1xl font-mono hover:text-gray-400'>Blog</li></Link>
                <Link to='/contact'><li className='text-1xl font-mono hover:text-gray-400'>Contact</li></Link>
            </ul>
            <button className='px-2 py-2 border-2 border-black rounded-3xl bg-black text-white cursor-poiner'>Contact me</button>
            
        </div>
    )
    }

    export default Navbar
