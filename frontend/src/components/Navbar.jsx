import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLink } from '@fortawesome/free-solid-svg-icons';

const Navbar = () => {
  return (
    <nav className="fixed w-full z-20 top-0 start-0 glass-panel border-b border-white/10 transition-all duration-300">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse group">
          <div className="bg-gradient-to-tr from-purple-600 to-blue-500 p-2 rounded-lg shadow-lg shadow-purple-500/30 group-hover:scale-105 transition-transform">
            <FontAwesomeIcon className="text-white text-xl" icon={faLink} />
          </div>
          <span className="self-center text-2xl font-bold whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
            Shortner
          </span>
        </a>
        <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
          <a href="https://github.com/Mohammed-Azhan" target="_blank" rel="noreferrer" className="text-white bg-white/10 hover:bg-white/20 border border-white/20 focus:ring-4 focus:outline-none focus:ring-purple-300/50 font-medium rounded-full text-sm px-6 py-2.5 text-center transition-all duration-300 hover:shadow-[0_0_15px_rgba(168,85,247,0.4)]">
            GitHub
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
