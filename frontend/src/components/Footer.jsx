import React from 'react'

const Footer = () => {
  return (
    <div className='bg-black text-white relative overflow-hidden'>
      {/* Sophisticated Background Pattern */}
      <div className='absolute inset-0 opacity-5'>
        <div className='absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl'></div>
        <div className='absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl'></div>
        <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white rounded-full blur-2xl'></div>
      </div>
      
      <div className='relative px-6 py-16 max-w-7xl mx-auto'>
        {/* Newsletter Section */}  
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-light mb-4 text-white tracking-wide'>
            Stay Connected
          </h2>
          <p className='text-gray-300 mb-8 max-w-2xl mx-auto font-light leading-relaxed'>
            Subscribe to our newsletter for exclusive updates, product launches, and luxury fashion insights.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 max-w-md mx-auto'>
            <input 
              type="email" 
              placeholder="Enter your email address"
              className='flex-1 px-6 py-3 rounded-sm bg-gray-800/80 backdrop-blur-sm border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-white focus:border-white transition-all'
            />
            <button className='px-8 py-3 bg-white hover:bg-gray-100 text-black font-medium rounded-sm transition-all duration-300 hover:shadow-lg transform hover:-translate-y-0.5'>
              Subscribe
            </button>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12'>
          {/* Brand Section */}
          <div className='lg:col-span-2'>
            <div className='mb-6 hover:opacity-80 transition-opacity duration-300 cursor-pointer'>
              <h2 className='text-3xl font-light text-white tracking-widest'>SILA STORE</h2>
              <div className='w-24 h-0.5 bg-gradient-to-r from-white to-transparent mt-2'></div>
            </div>
            <p className='text-gray-300 leading-relaxed mb-6 max-w-md font-light'>
              Thank you for choosing Sila Store . We're committed to delivering exceptional luxury fashion and professional service. Your satisfaction is our priority.
            </p>
            
            {/* Social Media Icons */}
            <div className='flex gap-4'>
              <div className='w-12 h-12 bg-gray-800 hover:bg-white rounded-sm flex items-center justify-center transition-all duration-300 cursor-pointer group'>
                <span className='text-white group-hover:text-black font-medium text-sm'>f</span>
              </div>
              <div className='w-12 h-12 bg-gray-800 hover:bg-white rounded-sm flex items-center justify-center transition-all duration-300 cursor-pointer group'>
                <span className='text-white group-hover:text-black font-medium text-sm'>@</span>
              </div>
              <div className='w-12 h-12 bg-gray-800 hover:bg-white rounded-sm flex items-center justify-center transition-all duration-300 cursor-pointer group'>
                <span className='text-white group-hover:text-black font-medium text-sm'>in</span>
              </div>
              <div className='w-12 h-12 bg-gray-800 hover:bg-white rounded-sm flex items-center justify-center transition-all duration-300 cursor-pointer group'>
                <span className='text-white group-hover:text-black font-medium text-sm'>T</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className='text-xl font-medium mb-6 text-white border-b border-gray-700 pb-2 tracking-wide'>
              Company
            </h3>
            <ul className='space-y-3'>
              <li>
                <a href='#' className='text-gray-300 hover:text-white transition-all duration-300 inline-block font-light hover:translate-x-1'>
                  Home
                </a>
              </li>
              <li>
                <a href='#' className='text-gray-300 hover:text-white transition-all duration-300 inline-block font-light hover:translate-x-1'>
                  About Us
                </a>
              </li>
              <li>
                <a href='#' className='text-gray-300 hover:text-white transition-all duration-300 inline-block font-light hover:translate-x-1'>
                  Collection
                </a>
              </li>
              <li>
                <a href='#' className='text-gray-300 hover:text-white transition-all duration-300 inline-block font-light hover:translate-x-1'>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className='text-xl font-medium mb-6 text-white border-b border-gray-700 pb-2 tracking-wide'>
              Contact Information
            </h3>
            <ul className='space-y-3'>
              <li>
                <a href="tel:+21699902538" className='text-gray-300 hover:text-white transition-all duration-300 inline-block font-light hover:translate-x-1'>
                  📞 +216 99 902 538
                </a>
              </li>
              <li>
                <a href="mailto:SilastudioElit777k@yahoo.com" className='text-gray-300 hover:text-white transition-all duration-300 inline-block font-light hover:translate-x-1 break-all'>
                  ✉️ Sila777k@yahoo.com
                </a>
              </li>
              <li className='text-gray-300 font-light'>
                📍 Tunis, Tunisia
              </li>
              <li className='text-gray-300 font-light'>
                🕒 Premium Support 24/7
              </li>
            </ul>
          </div>
        </div>

        {/* Features Section */}
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12 py-8 border-t border-b border-gray-700'>
          <div className='text-center group'>
            <div className='w-16 h-16 bg-gray-800 group-hover:bg-white rounded-sm flex items-center justify-center mx-auto mb-4 transition-all duration-300 transform group-hover:-translate-y-1'>
              <span className='text-2xl group-hover:scale-110 transition-transform'>🚚</span>
            </div>
            <h4 className='font-medium mb-2 text-white group-hover:text-gray-100 transition-colors'>Luxury Delivery</h4>
            <p className='text-gray-400 text-sm font-light'>Free shipping on orders over 100 TND</p>
          </div>
          <div className='text-center group'>
            <div className='w-16 h-16 bg-gray-800 group-hover:bg-white rounded-sm flex items-center justify-center mx-auto mb-4 transition-all duration-300 transform group-hover:-translate-y-1'>
              <span className='text-2xl group-hover:scale-110 transition-transform'>🔄</span>
            </div>
            <h4 className='font-medium mb-2 text-white group-hover:text-gray-100 transition-colors'>Premium Returns</h4>
            <p className='text-gray-400 text-sm font-light'>14 days hassle-free returns</p>
          </div>
          <div className='text-center group'>
            <div className='w-16 h-16 bg-gray-800 group-hover:bg-white rounded-sm flex items-center justify-center mx-auto mb-4 transition-all duration-300 transform group-hover:-translate-y-1'>
              <span className='text-2xl group-hover:scale-110 transition-transform'>🔒</span>
            </div>
            <h4 className='font-medium mb-2 text-white group-hover:text-gray-100 transition-colors'>Secure Luxury</h4>
            <p className='text-gray-400 text-sm font-light'>Premium encrypted payments</p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className='text-center py-8 border-t border-gray-700'>
          <p className='text-gray-300 font-light'>
            © 2025 <span className='font-medium text-white'>Sila Store</span>. All rights reserved.
          </p>
          <p className='text-gray-500 text-sm mt-2 font-light'>
            Luxury fashion, exceptional elegance
          </p>
        </div>
      </div>
      
      {/* Bottom Gradient Line */}
      <div className='absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent'></div>
    </div>
  )
}

export default Footer