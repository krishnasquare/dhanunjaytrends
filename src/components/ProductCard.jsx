import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Eye, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const { addToCart } = useCart();
    const { showNotification } = useNotification();
    const navigate = useNavigate();


    const handleQuickView = (e) => {
        e.stopPropagation();
        navigate(`/product/${product.id}`);
    };

    return (
        <motion.div 
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
                setIsHovered(false);
                setCurrentImageIndex(0);
            }}
            onClick={() => navigate(`/product/${product.id}`)}
            className="group relative bg-white product-card-hover cursor-pointer"
        >
            {/* Image Container */}
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                <AnimatePresence mode="wait">
                    <motion.img
                        key={currentImageIndex}
                        src={product.images[currentImageIndex]}
                        alt={product.name}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="w-full h-full object-cover"
                    />
                </AnimatePresence>

                {/* Badge */}
                {product.isNew && (
                    <div className="absolute top-4 left-4 bg-gold text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest z-10">
                        New
                    </div>
                )}

                {/* Quick Actions overlay */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
                    className="absolute inset-x-0 bottom-0 p-4 flex flex-col gap-2 z-20"
                >
                    <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            addToCart(product);
                            showNotification(`${product.name} added to cart!`);
                        }}

                        className="w-full bg-primary-dark text-white py-3 flex items-center justify-center gap-2 hover:bg-primary transition-colors text-xs uppercase tracking-widest font-bold"
                    >
                        <ShoppingCart size={16} />
                        Add to Cart
                    </button>
                    <button 
                        onClick={handleQuickView}
                        className="w-full bg-white text-primary-dark py-3 flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors text-xs uppercase tracking-widest font-bold border border-primary-dark/10"
                    >
                        <Eye size={16} />
                        Quick View
                    </button>
                </motion.div>

                {/* Mini Image Selectors (if multiple images) */}
                {product.images.length > 1 && isHovered && (
                    <div className="absolute top-1/2 -translate-y-1/2 right-2 flex flex-col gap-1 z-20">
                        {product.images.map((_, idx) => (
                            <button
                                key={idx}
                                onMouseEnter={(e) => {
                                    e.stopPropagation();
                                    setCurrentImageIndex(idx);
                                }}
                                onClick={(e) => e.stopPropagation()}
                                className={`w-1.5 h-1.5 rounded-full transition-all ${idx === currentImageIndex ? 'bg-gold h-4' : 'bg-white/50'}`}
                            />
                        ))}
                    </div>
                )}

                {/* Wishlist Button */}
                <button 
                    onClick={(e) => e.stopPropagation()}
                    className="absolute top-4 right-4 p-2 rounded-full glass-morphism text-primary-dark hover:text-gold transition-colors z-20"
                >
                    <Heart size={18} />
                </button>
            </div>

            {/* Content */}
            <div className="p-4 text-center">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-1">{product.category}</p>
                <h3 className="font-serif text-lg text-primary-dark mb-2 group-hover:text-gold transition-colors">
                    {product.name}
                </h3>
                <div className="flex items-center justify-center gap-2">
                    <span className="text-primary-dark font-semibold">₹{product.price.toLocaleString()}</span>
                    <span className="text-gray-400 line-through text-sm">₹{(product.price * 1.2).toLocaleString()}</span>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;

