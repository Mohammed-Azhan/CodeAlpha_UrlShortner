import React from 'react'

const Footer = () => {
  return (
    <footer className='bg-gray-950 w-full p-6 border-t border-white/5'>
      <div className="max-w-screen-xl mx-auto flex flex-col items-center justify-center">
        <p className='text-gray-500 text-sm font-medium tracking-wide'>
          Copyright © {new Date().getFullYear()} Azhan @ Shortner
        </p>
      </div>
    </footer>
  )
}

export default Footer
