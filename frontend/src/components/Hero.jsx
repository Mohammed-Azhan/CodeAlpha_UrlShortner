import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCompass, faCopy, faCheck, faLink, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import Loader from './Loader';
import axios from 'axios';

const Hero = () => {
  const [clipborad, setClipboard] = useState(false);
  const [shorted, setShorted] = useState(false);
  const [error, setError] = useState(false);
  const [loader, setLoader] = useState(false);
  const [url, setUrl] = useState("");

  const handleChange = (e) => {
    setUrl(e.target.value);
  }

  const shortUrl = async () => {
    if (error) {
      setError(false)
    }
    if (validateUrl(url)) {
      setLoader(true);
      try {
        const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/shortenurl`, { url: url });
        if (response.data.status) {
          setLoader(false);
          setUrl(response.data.url);
          setShorted(true);
        } else {
          setLoader(false);
          setError("Failed to shorten URL");
        }
      } catch (err) {
        setLoader(false);
        setError("Network Error");
      }
    }
    else {
      setError("Invalid URL format. Include http:// or https://");
    }
  }

  const hadleMore = () => {
    setShorted(false);
    setClipboard(false);
    setUrl("");
    setError(false);
  }

  const validateUrl = (url) => {
    try {
      const checkurl = new URL(url);
      if (checkurl.protocol === "http:" || checkurl.protocol === "https:") {
        return true;
      }
      return false;
    }
    catch (e) {
      return false;
    }
  }

  const handleCopy = () => {
    if (shorted) {
      navigator.clipboard.writeText(url);
      setClipboard(true);
      setTimeout(() => setClipboard(false), 2000);
    }
  }

  return (
    <>
      {loader ? <Loader></Loader> : null}
      <div className='relative min-h-screen flex items-center justify-center bg-gray-950 overflow-hidden pt-16'>
        
        {/* Animated background blobs */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-700"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        
        <div className='relative w-full max-w-2xl px-6 z-10'>
          
          <div className="glass-panel p-10 md:p-14 rounded-3xl shadow-[0_0_40px_rgba(168,85,247,0.15)] flex flex-col items-center">
            
            <div className="mb-8 flex justify-center items-center space-x-4">
              <div className="bg-gradient-to-tr from-purple-600 to-blue-500 p-3 rounded-2xl shadow-lg shadow-purple-500/30">
                <FontAwesomeIcon className='text-white text-3xl' icon={faLink} />
              </div>
            </div>
            
            <div className='flex flex-col items-center justify-center mb-10'>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400 text-center mb-4">
                Simplify Your Links
              </h1>
              <p className="text-lg text-gray-400 max-w-[450px] text-center leading-relaxed">
                Create modern, trackable, and memorable short links in seconds.
              </p>
            </div>

            {error ? 
              <div className='bg-red-500/10 border border-red-500/50 mb-6 w-full rounded-xl animate-fade-in'>
                <h1 className='text-red-400 p-3 text-center text-sm font-medium'>{error}</h1>
              </div> 
            : null}

            <div className="w-full relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative flex flex-col md:flex-row items-center gap-3 w-full bg-gray-900/80 p-2 rounded-2xl ring-1 ring-white/10 backdrop-blur-sm">
                
                <input 
                  type="text" 
                  className='w-full bg-transparent p-4 border-none outline-none text-white placeholder-gray-500 text-lg' 
                  value={url} 
                  onChange={(e) => handleChange(e)} 
                  placeholder={shorted ? 'Your shortened link' : 'Paste your long URL here...'} 
                  readOnly={shorted}
                />
                
                {shorted ? 
                  <div className='flex items-center gap-2 w-full md:w-auto p-1'>
                    <button 
                      className={`flex-1 md:flex-none flex items-center justify-center gap-2 text-white px-6 py-3 rounded-xl transition-all duration-300 font-medium ${clipborad ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 shadow-lg shadow-purple-500/25'}`} 
                      onClick={handleCopy}
                    >
                      <FontAwesomeIcon icon={clipborad ? faCheck : faCopy} /> 
                      {clipborad ? 'Copied!' : 'Copy'}
                    </button>
                    <button 
                      className='flex-1 md:flex-none text-gray-300 bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-3 rounded-xl transition-all duration-300 font-medium' 
                      onClick={hadleMore}
                    >
                      New
                    </button>
                  </div> 
                :
                  <button 
                    className='w-full md:w-auto flex items-center justify-center gap-2 text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 px-8 py-3 m-1 rounded-xl transition-all duration-300 font-medium shadow-lg shadow-purple-500/25 whitespace-nowrap' 
                    onClick={shortUrl}
                  >
                    Shorten <FontAwesomeIcon icon={faArrowRight} />
                  </button> 
                }
              </div> 
            </div>

            <div className="mt-12 text-center">
              {shorted ? 
                <h1 className='text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 text-xl font-medium animate-pulse'>Ready to share! ✨</h1> 
              : 
                <h1 className='text-gray-500 text-sm font-medium'>No sign up required. Free to use.</h1>
              }
            </div>
            
          </div>
        </div>
      </div>
    </>
  )
}

export default Hero
