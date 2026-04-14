import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import Categories from '../components/Categories';
import { motion } from 'framer-motion';
import { fetchSiteConfig } from '../utils/googleSheets';

const Home = () => {
    const [config, setConfig] = useState(null);

    useEffect(() => {
        const loadConfig = async () => {
            const data = await fetchSiteConfig();
            setConfig(data);
        };
        loadConfig();
    }, []);

    if (!config) return null;

  return (
    <>
      <Hero />

      {/* Categories Section */}
      <Categories />

      {/* Luxury Feature Section */}
      <section className="py-24 bg-white overflow-hidden" id="about">

        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="relative"
            >
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-luxury-cream z-0" />
              <img 
                src={config.AboutImage} 
                alt="Artisan weaving" 
                className="relative z-10 w-full rounded-sm shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-gold p-8 text-primary-dark z-20 hidden md:block">
                <p className="font-serif text-3xl font-bold">{config.AboutYears}</p>
                <p className="text-[10px] uppercase tracking-widest font-bold">Years of Heritage</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block">Our Heritage</span>
              <h2 className="text-4xl md:text-5xl font-serif text-primary-dark mb-8 leading-tight">{config.AboutTitle}</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                {config.AboutText}
              </p>

              <div className="grid grid-cols-2 gap-8 mb-10">
                <div>
                  <h4 className="font-bold text-primary-dark uppercase tracking-widest text-xs mb-2">Sustainable</h4>
                  <p className="text-sm text-gray-500">Eco-friendly dyes and organic silk fibers.</p>
                </div>
                <div>
                  <h4 className="font-bold text-primary-dark uppercase tracking-widest text-xs mb-2">Authentic</h4>
                  <p className="text-sm text-gray-500">Certified GI tagged handloom products.</p>
                </div>
              </div>
              <button className="text-primary-dark font-bold uppercase tracking-widest text-xs border-b-2 border-gold pb-2 hover:text-gold transition-colors">
                Learn about our weavers
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Grid Section */}
      <div id="collections">
        <ProductGrid />
      </div>

      {/* Banner Section */}
      <section className="py-20 bg-primary-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
           <img src="https://images.unsplash.com/photo-1566548971834-3bec6f1469e2?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">Ready to find your perfect match?</h2>
          <p className="text-luxury-silk/60 mb-10 max-w-xl mx-auto">Join our inner circle for early access to limited edition drops and styling sessions.</p>
          <div className="flex justify-center gap-4">
             <button className="bg-gold text-primary-dark px-10 py-4 font-bold uppercase tracking-widest text-xs hover:bg-gold-dark transition-all">Sign Up Now</button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
