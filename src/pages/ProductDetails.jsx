import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchProducts } from '../utils/googleSheets';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';
import { motion, AnimatePresence } from 'framer-motion';

import { ShoppingCart, Heart, ChevronLeft, ChevronRight, MessageCircle, Share2, ShieldCheck, Truck, RotateCcw } from 'lucide-react';


const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeImage, setActiveImage] = useState(0);
    const { addToCart } = useCart();
    const { showNotification } = useNotification();


    useEffect(() => {
        const loadProduct = async () => {
            const products = await fetchProducts();
            const found = products.find(p => p.id.toString() === id);
            setProduct(found);
            setLoading(false);
            if (found) {
                document.title = `${found.name} | Dhanunjaytrends`;
            }
        };
        loadProduct();
    }, [id]);


    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (!product) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen font-serif">
                <h2 className="text-3xl mb-4">Saree Not Found</h2>
                <Link to="/" className="text-gold border-b border-gold uppercase tracking-widest text-xs font-bold">Back to Collections</Link>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 md:px-8">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary-dark mb-10 transition-colors uppercase tracking-widest text-[10px] font-bold">
                <ChevronLeft size={14} /> Back to Collection
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                {/* Image Gallery */}
                <div className="space-y-4">
                    <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 rounded-sm">
                        <AnimatePresence mode="wait">
                            <motion.img
                                key={activeImage}
                                src={product.images[activeImage]}
                                alt={product.name}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                                className="w-full h-full object-cover"
                            />
                        </AnimatePresence>
                        
                        {product.isNew && (
                            <div className="absolute top-6 left-6 bg-gold text-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest z-10">
                                New Arrival
                            </div>
                        )}

                        <div className="absolute inset-y-0 left-0 flex items-center">
                            <button 
                                onClick={() => setActiveImage(prev => (prev - 1 + product.images.length) % product.images.length)}
                                className="p-4 text-white/50 hover:text-white transition-colors"
                            >
                                <ChevronLeft size={32} />
                            </button>
                        </div>
                        <div className="absolute inset-y-0 right-0 flex items-center">
                            <button 
                                onClick={() => setActiveImage(prev => (prev + 1) % product.images.length)}
                                className="p-4 text-white/50 hover:text-white transition-colors"
                            >
                                <ChevronRight size={32} />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-5 gap-4">
                        {product.images.map((img, idx) => (
                            <button 
                                key={idx}
                                onClick={() => setActiveImage(idx)}
                                className={`aspect-square rounded-sm overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-gold' : 'border-transparent opacity-60'}`}
                            >
                                <img src={img} className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div className="sticky top-32">
                    <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block">{product.category}</span>
                    <h1 className="text-4xl md:text-5xl font-serif text-primary-dark mb-6 leading-tight">{product.name}</h1>
                    
                    <div className="flex items-center gap-6 mb-8">
                        <span className="text-3xl font-light text-primary-dark">₹{product.price.toLocaleString()}</span>
                        <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-full">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                            In Stock
                        </div>
                    </div>

                    <p className="text-gray-600 leading-relaxed mb-10 text-lg">
                        {product.description}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 mb-12">
                        <button 
                            onClick={() => {
                                addToCart(product);
                                showNotification(`${product.name} added to bag!`);
                            }}
                            className="flex-1 bg-primary-dark text-white py-5 px-8 flex items-center justify-center gap-3 hover:bg-primary transition-all uppercase tracking-[0.2em] text-xs font-bold shadow-xl shadow-primary/10"
                        >
                            <ShoppingCart size={18} />
                            Add to Bag
                        </button>
                        <button 
                            onClick={() => {
                                const phoneNumber = "919346679545";
                                const message = `*Hi Dhanunjaytrends!*\n\nI am interested in buying this saree:\n*Product:* ${product.name}\n*Price:* ₹${product.price}\n*Link:* ${window.location.href}\n\nPlease help me with the order.`;
                                window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
                            }}
                            className="flex-1 border border-green-600 text-green-700 py-5 px-8 flex items-center justify-center gap-3 hover:bg-green-50 transition-all uppercase tracking-[0.2em] text-xs font-bold"
                        >

                            <MessageCircle size={18} />
                            Chat to Buy
                        </button>
                    </div>


                    {/* Trust Badges */}
                    <div className="grid grid-cols-3 gap-6 py-8 border-y border-gray-100">
                        <div className="flex flex-col items-center text-center gap-3">
                            <ShieldCheck className="text-gold" size={24} />
                            <span className="text-[10px] uppercase tracking-widest font-bold">100% Authentic</span>
                        </div>
                        <div className="flex flex-col items-center text-center gap-3">
                            <Truck className="text-gold" size={24} />
                            <span className="text-[10px] uppercase tracking-widest font-bold">Free Shipping</span>
                        </div>
                        <div className="flex flex-col items-center text-center gap-3">
                            <RotateCcw className="text-gold" size={24} />
                            <span className="text-[10px] uppercase tracking-widest font-bold">Easy Returns</span>
                        </div>
                    </div>

                    <div className="mt-12 space-y-6">
                        <p className="text-xs text-gray-400 leading-loose italic">
                            * Handloom products may have slight irregularities in weave or color, which is a hallmark of handmade craftsmanship.
                        </p>
                    </div>
                </div>
            </div>

            {/* Reviews Section */}
            <div className="mt-24 pt-20 border-t border-gray-100">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block">Client Whispers</span>
                        <h2 className="text-4xl font-serif text-primary-dark tracking-tight">Product <span className="italic">Reviews</span></h2>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex text-gold">
                            {[1, 2, 3, 4, 5].map(i => <span key={i}>★</span>)}
                        </div>
                        <span className="text-sm font-bold">4.9 / 5.0</span>
                        <span className="text-gray-400 text-xs ml-2">(128 reviews)</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {[
                        { name: "Priya S.", date: "2 days ago", comment: "The quality of the silk is beyond words. Truly a royal feel.", rating: 5 },
                        { name: "Anita K.", date: "1 week ago", comment: "Beautifully packaged and the color is exactly as shown. Highly recommend!", rating: 5 },
                        { name: "Meera R.", date: "2 weeks ago", comment: "A bit of a delay in shipping but the product is worth the wait.", rating: 4 }
                    ].map((review, i) => (
                        <div key={i} className="space-y-4">
                            <div className="flex text-gold text-xs">
                                {[...Array(review.rating)].map((_, i) => <span key={i}>★</span>)}
                            </div>
                            <p className="text-gray-600 italic leading-relaxed">"{review.comment}"</p>
                            <div>
                                <p className="text-sm font-bold text-primary-dark">{review.name}</p>
                                <p className="text-[10px] text-gray-400 uppercase tracking-widest">{review.date}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};


export default ProductDetails;
