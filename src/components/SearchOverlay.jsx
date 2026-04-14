import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search as SearchIcon, ArrowRight } from 'lucide-react';
import { fetchProducts } from '../utils/googleSheets';
import { Link } from 'react-router-dom';

const SearchOverlay = ({ isOpen, onClose }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [allProducts, setAllProducts] = useState([]);

    useEffect(() => {
        const loadAll = async () => {
            const data = await fetchProducts();
            setAllProducts(data);
        };
        if (isOpen) loadAll();
    }, [isOpen]);

    useEffect(() => {
        if (query.trim().length > 1) {
            const filtered = allProducts.filter(p => 
                p.name.toLowerCase().includes(query.toLowerCase()) || 
                p.category.toLowerCase().includes(query.toLowerCase())
            ).slice(0, 5);
            setResults(filtered);
        } else {
            setResults([]);
        }
    }, [query, allProducts]);

    // Handle ESC key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-md flex flex-col p-4 md:p-10"
                >
                    <div className="max-w-4xl mx-auto w-full pt-10 md:pt-20">
                        <div className="flex justify-between items-center mb-12">
                            <span className="font-serif text-3xl font-bold tracking-tight">Search Collection</span>
                            <button 
                                onClick={onClose}
                                className="p-3 hover:bg-gray-100 rounded-full transition-colors"
                            >
                                <X size={32} />
                            </button>
                        </div>

                        <div className="relative group">
                            <input 
                                autoFocus
                                type="text"
                                placeholder="What are you looking for?"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                className="w-full bg-transparent border-b-2 border-primary-dark pb-6 text-2xl md:text-5xl font-serif focus:outline-none focus:border-gold transition-colors placeholder:text-gray-200"
                            />
                            <SearchIcon className="absolute right-0 top-1/2 -translate-y-full text-gray-300 md:w-10 md:h-10" />
                        </div>

                        <div className="mt-16">
                            {results.length > 0 ? (
                                <div className="grid grid-cols-1 gap-8">
                                    <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400">Suggestions</h4>
                                    {results.map((product) => (
                                        <Link 
                                            key={product.id} 
                                            to={`/product/${product.id}`}
                                            onClick={onClose}
                                            className="group flex items-center gap-6 p-4 hover:bg-luxury-cream transition-all rounded-lg"
                                        >
                                            <img src={product.images[0]} className="w-20 h-24 object-cover rounded-sm shadow-md" alt="" />
                                            <div className="flex-1">
                                                <p className="text-[10px] uppercase tracking-widest text-gold mb-1">{product.category}</p>
                                                <h3 className="font-serif text-xl group-hover:text-gold transition-colors">{product.name}</h3>
                                                <p className="font-bold">₹{product.price.toLocaleString()}</p>
                                            </div>
                                            <ArrowRight className="text-gray-300 group-hover:text-gold group-hover:translate-x-2 transition-all" />
                                        </Link>
                                    ))}
                                </div>
                            ) : query.trim().length > 1 ? (
                                <p className="text-center text-gray-400 font-serif italic py-10">No results found for "{query}"</p>
                            ) : (
                                <div className="space-y-6">
                                    <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400">Popular Searches</h4>
                                    <div className="flex flex-wrap gap-3">
                                        {['silk', 'banarasi', 'kanchipuram', 'cotton', 'wedding'].map(term => (
                                            <button 
                                                key={term}
                                                onClick={() => setQuery(term)}
                                                className="px-6 py-2 border border-gray-100 hover:border-gold hover:text-gold rounded-full transition-all text-xs uppercase tracking-widest font-bold"
                                            >
                                                {term}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default SearchOverlay;
