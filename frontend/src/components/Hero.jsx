import React, { useState, useEffect } from 'react'

// MAIN HERO - SILA STORE SUMMER COLLECTION
const Hero = () => {
  // Beautiful summer beach fashion images
  const backgroundImages = [
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2670&q=80', // Stylish summer fashion
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2670&q=80', // Chic summer outfit
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2670&q=80', // Summer fashion elegance
    'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2565&q=80', // Beach style fashion
    'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2574&q=80'  // Summer trendy clothing
  ]

  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Auto-rotate images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        (prevIndex + 1) % backgroundImages.length
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [backgroundImages.length])

  return (
    <div className='relative h-screen w-full overflow-hidden'>
      {/* Background Image */}
      <div className='absolute inset-0'>
        <img
          className='w-full h-full object-cover transition-opacity duration-1500 ease-in-out'
          src={backgroundImages[currentImageIndex]}
          alt="Sila Store Summer Fashion"
        />
        <div className='absolute inset-0 bg-black bg-opacity-25'></div>
      </div>

      {/* Brand Text Content - Bottom Left */}
      <div className='absolute bottom-16 left-8 sm:left-12 lg:left-16 text-white z-10'>
        <h1 className='text-4xl sm:text-5xl lg:text-6xl font-thin mb-2 tracking-widest uppercase'>
          Sila Store
        </h1>
        <h2 className='text-2xl sm:text-3xl lg:text-4xl font-thin mb-3 tracking-widest uppercase opacity-90'>
          Summer
        </h2>
        <p className='text-base sm:text-lg font-light opacity-80 tracking-widest uppercase'>
          Beach Collection
        </p>
      </div>

      {/* Subtle Navigation Dots */}
      <div className='absolute bottom-8 right-8 flex flex-col gap-3 z-10'>
        {backgroundImages.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-8 transition-all duration-500 ${
              index === currentImageIndex
                ? 'bg-white'
                : 'bg-white bg-opacity-40 hover:bg-opacity-60'
            }`}
            onClick={() => setCurrentImageIndex(index)}
          />
        ))}
      </div>
    </div>
  )
}

// BOTTOM HERO - SILA STORE NATURE FASHION (Enhanced with Elegant Typography)
const BottomHero = () => {
  // Beach and nature summer fashion images
  const backgroundImages = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2564&q=80', // Beach style model
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2574&q=80', // Summer elegance
    'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2574&q=80', // Nature fashion
    'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2570&q=80', // Outdoor summer style
    'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2564&q=80'  // Beach chic
  ]

  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Auto-rotate images every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % backgroundImages.length
      )
    }, 4000)

    return () => clearInterval(interval)
  }, [backgroundImages.length])

  return (
    <div className='relative h-screen w-full overflow-hidden'>
      {/* Background Images with smooth transitions */}
      {backgroundImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-2000 ease-in-out ${
            index === currentImageIndex 
              ? 'opacity-100 scale-100' 
              : 'opacity-0 scale-105'
          }`}
        >
          <img
            className='w-full h-full object-cover'
            src={image}
            alt={`Sila Store Summer Style ${index + 1}`}
          />
        </div>
      ))}

      {/* Elegant luxury overlay with sophisticated gradient */}
      <div className='absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-800/30 to-transparent'></div>
      <div className='absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-amber-900/20'></div>

      {/* Center Content - Enhanced Typography */}
      <div className='absolute inset-0 flex items-center justify-center z-10'>
        <div className='text-center px-8 max-w-5xl'>
          {/* Refined Brand Name */}
          <div className='relative mb-8'>
            <h1 className='text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extralight mb-2 tracking-[0.4em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-white to-amber-100 drop-shadow-2xl'>
              Sila Store
            </h1>
            <div className='absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-0.5 bg-gradient-to-r from-transparent via-amber-300 to-transparent'></div>
          </div>
          
          {/* Elegant Subtitle */}
          <p className='text-xl sm:text-2xl lg:text-3xl font-extralight mb-3 tracking-[0.25em] uppercase text-amber-100/90 drop-shadow-lg'>
            Haute Couture Summer
          </p>
          
          {/* Sophisticated Description */}
          <p className='text-base sm:text-lg lg:text-xl font-light mb-12 tracking-[0.2em] uppercase text-slate-200/80 drop-shadow-md'>
            Luxury Beach Fashion • Exclusive Style • Premium Collection
          </p>
          
          {/* Premium CTA Button */}
          <button className='group relative overflow-hidden border-2 border-amber-200/60 text-amber-100 px-14 py-5 tracking-[0.3em] uppercase font-extralight text-sm transition-all duration-700 hover:border-amber-200 hover:bg-gradient-to-r hover:from-amber-200/10 hover:to-amber-100/10 hover:text-amber-50 backdrop-blur-sm bg-black/20'>
            <span className='relative z-10 drop-shadow-sm'>Explore Luxury Collection</span>
            <div className='absolute inset-0 bg-gradient-to-r from-amber-400/0 via-amber-200/10 to-amber-400/0 translate-x-full group-hover:translate-x-0 transition-transform duration-700'></div>
          </button>
        </div>
      </div>

      {/* Bottom Left - Refined Collection Info */}
      <div className='absolute bottom-16 left-8 sm:left-12 lg:left-16 z-10'>
        <div className='flex items-center gap-6'>
          <div className='text-3xl font-thin tracking-[0.3em] text-amber-200/90 drop-shadow-lg'>
            {String(currentImageIndex + 1).padStart(2, '0')}
          </div>
          <div className='w-16 h-0.5 bg-gradient-to-r from-amber-300/80 to-transparent'></div>
          <div className='text-sm font-light tracking-[0.25em] uppercase text-slate-200/70'>
           Summer Collection
          </div>
        </div>
      </div>

      {/* Bottom Right - Enhanced Navigation Dots */}
      <div className='absolute bottom-8 right-8 flex gap-4 z-10'>
        {backgroundImages.map((_, index) => (
          <button
            key={index}
            className={`transition-all duration-500 rounded-full backdrop-blur-sm ${
              index === currentImageIndex
                ? 'w-14 h-3 bg-gradient-to-r from-amber-300 to-amber-100 shadow-lg'
                : 'w-3 h-3 bg-slate-300/40 hover:bg-amber-200/60 hover:shadow-md border border-slate-400/20'
            }`}
            onClick={() => setCurrentImageIndex(index)}
          />
        ))}
      </div>

      {/* Top Right - Refined Brand Info */}
      <div className='absolute top-16 right-8 sm:right-12 lg:right-16 z-10 hidden lg:block'>
        <div className='text-right backdrop-blur-sm bg-black/10 p-6 rounded-sm border border-slate-400/20'>
          <div className='text-sm font-light tracking-[0.4em] uppercase mb-3 text-amber-100/80'>
            Luxury
          </div>
          <div className='w-20 h-0.5 bg-gradient-to-l from-amber-300/60 to-transparent ml-auto mb-3'></div>
          <div className='text-sm font-light tracking-[0.4em] uppercase mb-3 text-amber-100/80'>
            Fashion
          </div>
          <div className='w-20 h-0.5 bg-gradient-to-l from-amber-300/60 to-transparent ml-auto mb-3'></div>
          <div className='text-sm font-light tracking-[0.4em] uppercase text-amber-100/80'>
            Couture
          </div>
        </div>
      </div>

      {/* Elegant floating elements */}
      <div className='absolute inset-0 pointer-events-none z-5'>
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className='absolute w-1 h-1 bg-amber-200/40 rounded-full animate-pulse'
            style={{
              top: `${15 + (i * 10)}%`,
              left: `${10 + (i * 12)}%`,
              animationDelay: `${i * 0.6}s`,
              animationDuration: `${3 + (i * 0.4)}s`
            }}
          ></div>
        ))}
      </div>
    </div>
  )
}

// EXPORT BOTH COMPONENTS
export default Hero
export { BottomHero }