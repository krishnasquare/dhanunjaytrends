import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { fetchCategories } from '../utils/googleSheets';

const Categories = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadCategories = async () => {
            const data = await fetchCategories();
            setCategories(data);
            setLoading(false);
        };
        loadCategories();
    }, []);

    if (loading || categories.length === 0) return null;

    return (
        <section className="py-24 bg-luxury-silk">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block">Handpicked Classics</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-primary-dark tracking-tight">Browse by <span className="italic">Collection</span></h2>
                    </div>
                    <button className="text-[10px] uppercase tracking-[0.2em] font-bold border-b border-gold pb-1 hover:text-gold transition-colors">
                        View All Categories
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {categories.map((cat, idx) => (
                        <motion.div 
                            key={cat.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="group relative cursor-pointer"
                        >
                            <div className="relative aspect-[3/4] overflow-hidden mb-6">
                                <img 
                                    src={cat.image} 
                                    alt={cat.name} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                />
                                <div className="absolute inset-0 bg-primary-dark/10 group-hover:bg-primary-dark/30 transition-colors duration-500" />
                                <div className="absolute bottom-6 left-6 right-6">
                                    <span className="text-white text-[10px] uppercase tracking-[0.3em] font-bold mb-2 block opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                                        {cat.count}
                                    </span>
                                </div>
                            </div>
                            <h3 className="text-2xl font-serif text-primary-dark mb-3 group-hover:text-gold transition-colors flex items-center gap-3">
                                {cat.name}
                                <ArrowRight className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" size={20} />
                            </h3>
                            <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                                {cat.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Categories;
