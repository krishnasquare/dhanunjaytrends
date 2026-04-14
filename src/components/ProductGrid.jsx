import React, { useEffect, useState } from 'react';
import ProductCard from './ProductCard';
import { fetchProducts } from '../utils/googleSheets';
import { motion } from 'framer-motion';

const ProductGrid = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');
    const [visibleCount, setVisibleCount] = useState(8);


    useEffect(() => {
        const loadProducts = async () => {
            const data = await fetchProducts();
            setProducts(data);
            setLoading(false);
        };
        loadProducts();
    }, []);

    const categories = ['All', ...new Set(products.map(p => p.category))];
    const filteredProducts = filter === 'All' 
        ? products 
        : products.filter(p => p.category === filter);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px]">
                <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-primary-dark font-serif italic">Loading our finest collections...</p>
            </div>
        );
    }

    return (
        <section id="collections" className="py-20 max-w-7xl mx-auto px-4 md:px-8">

            <div className="text-center mb-16">
                <motion.span 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-2 block"
                >
                    Curated Collection
                </motion.span>
                <h2 className="text-4xl md:text-5xl font-serif text-primary-dark mb-8">Our Bestsellers</h2>
                
                {/* Category Filters */}
                <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-4 py-2 text-xs uppercase tracking-widest transition-all ${
                                filter === cat 
                                    ? 'text-gold border-b-2 border-gold font-bold' 
                                    : 'text-gray-500 hover:text-primary-dark'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <motion.div 
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10"
            >
                {filteredProducts.slice(0, visibleCount).map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </motion.div>

            {visibleCount < filteredProducts.length && (
                <div className="mt-16 text-center">
                    <button 
                        onClick={() => setVisibleCount(prev => prev + 8)}
                        className="px-12 py-4 border border-primary-dark/20 text-primary-dark hover:bg-primary-dark hover:text-white transition-all uppercase tracking-[0.2em] text-xs font-bold"
                    >
                        Explore More Collections
                    </button>
                </div>
            )}
        </section>

    );
};

export default ProductGrid;
