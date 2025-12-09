import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';

const NavBar = () => {
    const [visible, setVisible] = useState(false);
    const {setShowSearch, getCartCount} = useContext(ShopContext);

    return (
        <>
            {/* Full Width Luxury Navbar - FIXED */}
            <div className='w-screen bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50'>
                {/* Top Bar - Full width promotional banner */}
                <div className='w-screen bg-black text-white text-center py-2 text-sm font-light tracking-wider'>
                    <p>FREE SHIPPING ON ORDERS OVER $150 • NEW ARRIVALS NOW LIVE</p>
                </div>

                {/* Main Navigation - Full width container */}
                <div className='w-screen'>
                    <div className='max-w-full px-6 lg:px-12 xl:px-20'>
                        <div className='flex items-center justify-between py-4'>
                            {/* Left Side - Navigation Links */}
                            <ul className='hidden lg:flex items-center gap-8 text-sm font-medium tracking-wider'>
                                <NavLink to='/' className={({ isActive }) => 
                                    `text-gray-800 hover:text-black transition-all duration-300 relative group py-2 ${
                                        isActive ? 'text-black font-semibold' : ''
                                    }`
                                }>
                                    HOME
                                    <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300'></span>
                                </NavLink>
                                <NavLink to='/collection' className={({ isActive }) => 
                                    `text-gray-800 hover:text-black transition-all duration-300 relative group py-2 ${
                                        isActive ? 'text-black font-semibold' : ''
                                    }`
                                }>
                                    COLLECTION
                                    <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300'></span>
                                </NavLink>
                                <NavLink to='/new-arrivals' className={({ isActive }) => 
                                    `text-gray-800 hover:text-black transition-all duration-300 relative group py-2 ${
                                        isActive ? 'text-black font-semibold' : ''
                                    }`
                                }>
                                    NEW ARRIVALS
                                    <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300'></span>
                                </NavLink>
                                <NavLink to='/about' className={({ isActive }) => 
                                    `text-gray-800 hover:text-black transition-all duration-300 relative group py-2 ${
                                        isActive ? 'text-black font-semibold' : ''
                                    }`
                                }>
                                    ABOUT
                                    <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300'></span>
                                </NavLink>
                            </ul>

                            {/* Center Logo - Creative Text Style */}
                            <div className='absolute left-1/2 transform -translate-x-1/2 hidden lg:block'>
                                <Link to='/' className='group hover:scale-105 transition-all duration-300'>
                                    <div className='text-center'>
                                        <h1 className='text-3xl font-serif font-bold bg-gradient-to-r from-gray-900 via-black to-gray-700 bg-clip-text text-transparent tracking-widest'>
                                            SILA
                                        </h1>
                                        <div className='text-xs font-light tracking-[0.3em] text-gray-600 -mt-1 group-hover:text-black transition-colors duration-300'>
                                            STORE
                                        </div>
                                        <div className='w-12 h-px bg-gradient-to-r from-transparent via-black to-transparent mx-auto mt-1 opacity-60'></div>
                                    </div>
                                </Link>
                            </div>

                            {/* Right Side - Actions */}
                            <div className='flex items-center gap-6'>
                                <NavLink to='/contact' className='hidden lg:block text-gray-800 hover:text-black transition-all duration-300 relative group py-2 text-sm font-medium tracking-wider'>
                                    CONTACT
                                    <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300'></span>
                                </NavLink>

                                {/* Search Icon */}
                                <button 
                                    onClick={() => setShowSearch(true)} 
                                    className='p-2 hover:bg-gray-50 transition-all duration-200 rounded-full group'
                                    aria-label="Search"
                                >
                                    <img src={assets.search_icon} className='w-5 h-5 group-hover:scale-110 transition-transform duration-200' alt="Search" />
                                </button>
                                
                                {/* Profile Icon */}
                                <div className='relative group'>
                                    <Link to='/login' className='p-2 hover:bg-gray-50 transition-all duration-200 rounded-full block'>
                                        <img src={assets.profile_icon} className='w-5 h-5 group-hover:scale-110 transition-transform duration-200' alt="Account" />
                                    </Link>
                                    
                                    {/* Profile Dropdown */}
                                    <div className='absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200'>
                                        <div className='bg-white shadow-lg border border-gray-100 rounded-lg py-3 px-1 w-48'>
                                            <Link to='/profile' className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200'>
                                                My Account
                                            </Link>
                                            <Link to='/orders' className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200'>
                                                Order History
                                            </Link>
                                            <Link to='/wishlist' className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200'>
                                                Wishlist
                                            </Link>
                                            <div className='border-t border-gray-100 my-1'></div>
                                            <button className='block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200'>
                                                Sign Out
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Cart Icon */}
                                <Link to='/cart' className='relative p-2 hover:bg-gray-50 transition-all duration-200 rounded-full group'>
                                    <img src={assets.cart_icon} className='w-5 h-5 group-hover:scale-110 transition-transform duration-200' alt="Cart" />
                                    {getCartCount() > 0 && (
                                        <span className='absolute -top-1 -right-1 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium'>
                                            {getCartCount()}
                                        </span>
                                    )}
                                </Link>
                                
                                {/* Mobile Menu Button */}
                                <button 
                                    onClick={() => setVisible(true)} 
                                    className='lg:hidden p-2 hover:bg-gray-50 transition-all duration-200 rounded-full'
                                    aria-label="Menu"
                                >
                                    <img src={assets.menu_icon} className='w-5 h-5' alt="Menu" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Sidebar Menu - Full screen coverage */}
            <div className={`fixed inset-y-0 right-0 z-50 w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${
                visible ? 'translate-x-0' : 'translate-x-full'
            } lg:hidden`}>
                <div className='flex flex-col h-full'>
                    {/* Mobile Header */}
                    <div className='flex items-center justify-between p-6 border-b border-gray-100'>
                        <div className='flex items-center'>
                            <div className='text-center'>
                                <h2 className='text-xl font-serif font-bold bg-gradient-to-r from-gray-900 to-black bg-clip-text text-transparent tracking-widest'>
                                    SILA
                                </h2>
                                <div className='text-xs font-light tracking-[0.2em] text-gray-600 -mt-1'>
                                    STORE
                                </div>
                            </div>
                        </div>
                        <button 
                            onClick={() => setVisible(false)} 
                            className='p-2 hover:bg-gray-50 rounded-full transition-colors duration-200'
                            aria-label="Close menu"
                        >
                            <img src={assets.dropdown_icon} className='w-4 h-4 rotate-180' alt="Close" />
                        </button>
                    </div>
                    
                    {/* Mobile Navigation */}
                    <div className='flex-1 py-6'>
                        <NavLink 
                            to='/' 
                            onClick={() => setVisible(false)} 
                            className='block px-6 py-4 text-gray-800 hover:bg-gray-50 transition-colors duration-200 border-b border-gray-50'
                        >
                            <span className='font-medium tracking-wide'>HOME</span>
                        </NavLink>
                        <NavLink 
                            to='/collection' 
                            onClick={() => setVisible(false)} 
                            className='block px-6 py-4 text-gray-800 hover:bg-gray-50 transition-colors duration-200 border-b border-gray-50'
                        >
                            <span className='font-medium tracking-wide'>COLLECTION</span>
                        </NavLink>
                        <NavLink 
                            to='/new-arrivals' 
                            onClick={() => setVisible(false)} 
                            className='block px-6 py-4 text-gray-800 hover:bg-gray-50 transition-colors duration-200 border-b border-gray-50'
                        >
                            <span className='font-medium tracking-wide'>NEW ARRIVALS</span>
                        </NavLink>
                        <NavLink 
                            to='/about' 
                            onClick={() => setVisible(false)} 
                            className='block px-6 py-4 text-gray-800 hover:bg-gray-50 transition-colors duration-200 border-b border-gray-50'
                        >
                            <span className='font-medium tracking-wide'>ABOUT</span>
                        </NavLink>
                        <NavLink 
                            to='/contact' 
                            onClick={() => setVisible(false)} 
                            className='block px-6 py-4 text-gray-800 hover:bg-gray-50 transition-colors duration-200 border-b border-gray-50'
                        >
                            <span className='font-medium tracking-wide'>CONTACT</span>
                        </NavLink>
                    </div>

                    {/* Mobile Footer */}
                    <div className='p-6 border-t border-gray-100 bg-gray-50'>
                        <div className='flex items-center gap-4 mb-4'>
                            <Link to='/profile' className='flex-1 text-center py-3 text-sm font-medium text-gray-700 hover:text-black transition-colors duration-200'>
                                Account
                            </Link>
                            <Link to='/orders' className='flex-1 text-center py-3 text-sm font-medium text-gray-700 hover:text-black transition-colors duration-200'>
                                Orders
                            </Link>
                        </div>
                        <p className='text-center text-xs text-gray-500 tracking-wider'>
                            LUXURY • ELEGANCE • STYLE
                        </p>
                    </div>
                </div>
            </div>

            {/* Mobile Overlay - Full screen */}
            {visible && (
                <div 
                    className='fixed inset-0 bg-black bg-opacity-25 z-40 lg:hidden' 
                    onClick={() => setVisible(false)}
                ></div>
            )}
        </>
    )
}

export default NavBar