import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fetchHeroSlides } from '../utils/googleSheets';

const Hero = () => {
    const [slides, setSlides] = useState([]);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadHero = async () => {
            const data = await fetchHeroSlides();
            setSlides(data);
            setLoading(false);
        };
        loadHero();
    }, []);

    useEffect(() => {
        if (slides.length === 0) return;
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, [slides]);

    if (loading || slides.length === 0) return null;


    return (
        <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden bg-primary-dark">
            {/* Slide Backgrounds */}
            <AnimatePresence mode="wait">
                <motion.div 
                    key={currentSlide}
                    initial={{ scale: 1.25, opacity: 0 }}
                    animate={{ scale: 1.05, opacity: 1 }}
                    exit={{ scale: 1.1, opacity: 0 }}
                    transition={{ duration: 2.5, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary-dark/60 to-transparent z-10" />
                    <motion.div
                        animate={{ 
                            x: [0, -20, 0],
                            y: [0, -10, 0]
                        }}
                        transition={{ 
                            duration: 20, 
                            repeat: Infinity, 
                            ease: "linear" 
                        }}
                        className="w-full h-full"
                    >
                        <img 
                            src={slides[currentSlide].image} 
                            alt="Luxury Saree Hero" 
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                </motion.div>
            </AnimatePresence>


            {/* Content */}
            <div className="relative z-20 max-w-7xl mx-auto px-4 md:px-8 w-full">
                <div className="max-w-2xl">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentSlide}
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 30 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <span className="text-gold font-medium tracking-[0.4em] uppercase text-xs mb-4 block">
                                {slides[currentSlide].subtitle}
                            </span>
                            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-white leading-[0.9] mb-8">
                                {slides[currentSlide].title1} <br />
                                <span className="gold-text italic block mt-2">{slides[currentSlide].title2}</span>
                            </h1>
                            <p className="text-luxury-silk/70 text-lg font-light mb-12 max-w-md leading-relaxed">
                                Handcrafted masterpieces that narrate stories of heritage and exquisite craftsmanship.
                            </p>
                            
                            <div className="flex flex-col sm:flex-row gap-6">
                                <motion.button 
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' })}
                                    className="px-12 py-5 bg-gold text-primary-dark font-bold text-xs uppercase tracking-[0.2em] rounded-sm hover:bg-white transition-all shadow-xl shadow-gold/10"
                                >
                                    Explore Store
                                </motion.button>
                                <motion.button 
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                                    className="px-12 py-5 border border-white/30 text-white font-bold text-xs uppercase tracking-[0.2em] rounded-sm hover:bg-white/10 transition-all backdrop-blur-sm"
                                >
                                    Our Story
                                </motion.button>
                            </div>

                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Slide Indicators */}
            <div className="absolute bottom-12 right-8 md:right-12 z-30 flex flex-col gap-4">
                {slides.map((_, idx) => (
                    <button 
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className="group flex items-center gap-4"
                    >
                        <span className={`text-[10px] font-bold transition-all ${currentSlide === idx ? 'text-gold' : 'text-white/20'}`}>
                            0{idx + 1}
                        </span>
                        <div className={`h-0.5 transition-all duration-500 ${currentSlide === idx ? 'w-12 bg-gold' : 'w-4 bg-white/20 group-hover:w-8 group-hover:bg-white/40'}`} />
                    </button>
                ))}
            </div>


            {/* Scroll Indicator */}
            <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-12 z-20 hidden lg:block"
            >
                <div className="flex items-center gap-4 rotate-90 origin-left translate-y-12">
                    <span className="text-white/30 text-[9px] uppercase tracking-[0.3em] font-bold">Discover More</span>
                    <div className="w-12 h-[1px] bg-white/30" />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;

