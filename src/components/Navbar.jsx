import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, Search, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link, useLocation } from 'react-router-dom';
import SearchOverlay from './SearchOverlay';
import logo from '../assets/logo.png';

const Navbar = ({ onCartOpen }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const { cartCount } = useCart();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menu on navigation
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Collections', href: '/#collections' },
        { name: 'New Arrivals', href: '/#new-arrivals' },
        { name: 'About Us', href: '/#about' },
    ];

    return (
        <>
            <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-lg py-2' : 'bg-transparent py-4'}`}>
                <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
                    {/* Mobile Menu Icon */}
                    <button 
                        className="md:hidden text-primary-dark p-2"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    {/* Logo */}
                    <Link to="/" className="flex-shrink-0 flex items-center group">
                        <img src={logo} alt="Dhanunjaytrends" className="h-10 md:h-12 w-auto object-contain transition-transform group-hover:scale-105" />
                        <span className="hidden lg:block ml-2 font-serif text-xl font-bold text-primary-dark tracking-tighter transition-colors group-hover:text-gold">
                            DHANUNJAY<span className="text-gold group-hover:text-primary-dark">TRENDS</span>
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-10">
                        {navLinks.map((link) => (
                            <a 
                                key={link.name} 
                                href={link.href}
                                className="text-primary-dark font-medium hover:text-gold transition-colors text-[11px] uppercase tracking-[0.2em] font-bold"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    {/* Icons */}
                    <div className="flex items-center space-x-2 md:space-x-5">
                        <button 
                             onClick={() => setIsSearchOpen(true)}
                             className="text-primary-dark hover:text-gold p-2 transition-colors"
                        >
                            <Search size={20} />
                        </button>
                        <button className="text-primary-dark hover:text-gold p-2 transition-colors hidden sm:block">
                            <User size={20} />
                        </button>
                        <button 
                            onClick={onCartOpen}
                            className="relative text-primary-dark hover:text-gold p-2 transition-colors"
                        >
                            <ShoppingBag size={22} />
                            {cartCount > 0 && (
                                <motion.span 
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute top-0 right-0 bg-gold text-white text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center border-2 border-white shadow-sm"
                                >
                                    {cartCount}
                                </motion.span>
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation Sidebar */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <>
                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setIsMenuOpen(false)}
                                className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 md:hidden"
                            />
                            <motion.div 
                                initial={{ x: '-100%' }}
                                animate={{ x: 0 }}
                                exit={{ x: '-100%' }}
                                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                                className="fixed inset-y-0 left-0 w-80 bg-white z-[60] md:hidden flex flex-col p-8"
                            >
                                <div className="flex justify-between items-center mb-12">
                                    <span className="font-serif text-2xl font-bold">Dhanunjaytrends</span>
                                    <button onClick={() => setIsMenuOpen(false)} className="text-primary-dark">
                                        <X size={28} />
                                    </button>
                                </div>
                                <div className="flex flex-col space-y-8">
                                    {navLinks.map((link, idx) => (
                                        <motion.a 
                                            key={link.name}
                                            href={link.href}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.1 * idx }}
                                            onClick={() => setIsMenuOpen(false)}
                                            className="text-2xl font-serif text-primary-dark hover:text-gold transition-colors"
                                        >
                                            {link.name}
                                        </motion.a>
                                    ))}
                                </div>
                                <div className="mt-auto border-t border-gray-100 pt-8 space-y-6">
                                    <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Customer Support</p>
                                    <div className="flex gap-4">
                                        <a href="#" className="p-3 bg-gray-50 rounded-full hover:bg-gold/10 hover:text-gold transition-colors">
                                            <svg size={20} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram w-5 h-5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                                        </a>
                                        <a href="#" className="p-3 bg-gray-50 rounded-full hover:bg-gold/10 hover:text-gold transition-colors">
                                            <svg size={20} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook w-5 h-5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                                        </a>
                                    </div>
                                    <p className="text-xs text-gray-500 font-medium">hello@dhanunjaytrends.com</p>
                                </div>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>

            </nav>
            
            <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
        </>
    );
};

export default Navbar;

