import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, MessageSquare, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartDrawer = ({ isOpen, onClose }) => {
    const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
    const [step, setStep] = useState('cart'); // 'cart' or 'checkout'
    const [formData, setFormData] = useState({ name: '', phone: '' });

    const handleWhatsAppOrder = () => {
        if (!formData.name || !formData.phone) return alert('Please enter your Name and Phone Number');

        const phoneNumber = "919346679545";

        let message = `*Dhanunjaytrends - New WhatsApp Order*\n\n`;
        message += `*Customer Details*\n`;
        message += `Name: ${formData.name}\n`;
        message += `Phone: ${formData.phone}\n\n`;
        message += `*Items*\n`;
        
        cart.forEach(item => {
            message += `- ${item.name} (${item.quantity}x) - ₹${(item.price * item.quantity).toLocaleString()} (Stock: ${item.stock > 0 ? 'Available' : 'Out of Stock'})\n`;
        });

        
        message += `\n*Total Amount: ₹${cartTotal.toLocaleString()}*\n`;
        message += `\n_Please confirm availability and sharing payment details._`;
        
        window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
        
        // Cleanup after order
        clearCart();
        onClose();
        setStep('cart');
        setFormData({ name: '', phone: '' });
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
                    />
                    
                    {/* Drawer */}
                    <motion.div 
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-y-0 right-0 w-full max-w-md bg-white z-[110] shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-luxury-silk">
                            <div>
                                <h2 className="font-serif text-2xl text-primary-dark tracking-tight">
                                    {step === 'cart' ? 'Shopping Bag' : 'Direct Order'}
                                </h2>
                                <p className="text-[9px] uppercase tracking-[0.2em] text-gold font-bold mt-1">
                                    {step === 'cart' ? `${cart.length} items selected` : 'Complete details to order'}
                                </p>
                            </div>
                            <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors border border-transparent hover:border-gray-100">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-6">
                            {step === 'cart' ? (
                                cart.length === 0 ? (
                                    <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center">
                                            <ShoppingBag size={32} className="text-gray-200" />
                                        </div>
                                        <p className="text-gray-500 font-serif italic text-lg">Your bag is empty</p>
                                        <button 
                                            onClick={onClose}
                                            className="text-gold border-b border-gold uppercase tracking-[0.2em] text-[10px] font-bold pt-2"
                                        >Start Browsing</button>
                                    </div>
                                ) : (
                                    <div className="space-y-6">
                                        {cart.map((item) => (
                                            <div key={item.id} className="flex gap-4 group">
                                                <div className="w-24 h-32 bg-gray-50 rounded-sm overflow-hidden flex-shrink-0 border border-gray-100">
                                                    <img src={item.images[0]} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                                                </div>
                                                <div className="flex-1 flex flex-col h-32 py-1">
                                                    <div className="flex justify-between items-start mb-auto">
                                                        <h3 className="font-serif text-primary-dark text-sm leading-snug pr-4">{item.name}</h3>
                                                        <button 
                                                            onClick={() => removeFromCart(item.id)}
                                                            className="text-gray-300 hover:text-red-500 transition-colors"
                                                        >
                                                            <X size={14} />
                                                        </button>
                                                    </div>
                                                    
                                                    <div className="flex items-center justify-between mt-auto">
                                                        <div className="flex items-center bg-gray-50 rounded-sm border border-gray-100">
                                                            <button 
                                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                                className="px-3 py-1 text-primary-dark hover:bg-gray-100 transition-colors"
                                                            >-</button>
                                                            <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                                                            <button 
                                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                                className="px-3 py-1 text-primary-dark hover:bg-gray-100 transition-colors"
                                                            >+</button>
                                                        </div>
                                                        <div className="flex flex-col items-end">
                                                            <span className="font-semibold text-primary-dark text-sm">₹{(item.price * item.quantity).toLocaleString()}</span>
                                                            <span className={`text-[9px] uppercase tracking-widest font-bold ${item.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                                                                {item.stock > 0 ? `In Stock (${item.stock})` : 'Out of Stock'}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )
                            ) : (
                                <div className="space-y-8 py-4 animate-in fade-in slide-in-from-right-4">
                                    <div className="bg-primary-dark/5 p-5 rounded-sm border border-primary-dark/10">
                                        <div className="flex items-center gap-3 mb-2">
                                            <MessageSquare className="text-gold" size={20} />
                                            <h4 className="text-primary-dark text-sm font-bold uppercase tracking-widest">WhatsApp Checkout</h4>
                                        </div>
                                        <p className="text-xs text-gray-500 leading-relaxed font-medium">
                                            Complete your details to send this selection directly to our experts on WhatsApp. We will confirm availability instantly.
                                        </p>
                                    </div>
                                    
                                    <div className="space-y-5">
                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">Full Name</label>
                                            <input 
                                                type="text"
                                                value={formData.name}
                                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                                placeholder="Enter your name"
                                                className="w-full bg-white border border-gray-200 p-4 text-sm focus:outline-none focus:border-gold transition-colors italic"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">WhatsApp Phone Number</label>
                                            <input 
                                                type="tel"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                                placeholder="+91 00000 00000"
                                                className="w-full bg-white border border-gray-200 p-4 text-sm focus:outline-none focus:border-gold transition-colors"
                                            />
                                        </div>
                                    </div>
                                    
                                    <div className="pt-4 space-y-4">
                                        <p className="text-[10px] text-gray-400 uppercase tracking-widest leading-loose">
                                            By clicking below, a WhatsApp message will be prepared with your order details.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        {cart.length > 0 && (
                            <div className="p-6 border-t border-gray-100 bg-luxury-silk/30">
                                <div className="flex justify-between items-end mb-6">
                                    <span className="text-gray-400 text-[10px] uppercase tracking-[0.2em] font-bold">Total Estimate</span>
                                    <span className="text-2xl font-serif text-primary-dark">₹{cartTotal.toLocaleString()}</span>
                                </div>
                                
                                {step === 'cart' ? (
                                    <button 
                                        onClick={() => setStep('checkout')}
                                        className="w-full bg-primary-dark text-white py-5 flex items-center justify-center gap-3 hover:bg-gold hover:text-primary-dark transition-all uppercase tracking-[0.2em] text-xs font-bold shadow-xl shadow-primary/10 group"
                                    >
                                        Place Order via WhatsApp
                                        <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
                                    </button>
                                ) : (
                                    <div className="flex gap-3">
                                        <button 
                                            onClick={() => setStep('cart')}
                                            className="px-6 border border-gray-200 text-gray-400 hover:text-primary-dark transition-colors text-xs font-bold uppercase tracking-widest"
                                        >
                                            Edit
                                        </button>
                                        <button 
                                            onClick={handleWhatsAppOrder}
                                            className="flex-1 bg-green-600 text-white py-5 flex items-center justify-center gap-3 hover:bg-green-700 transition-all uppercase tracking-[0.2em] text-xs font-bold shadow-xl shadow-green-600/20"
                                        >
                                            <MessageSquare size={18} />
                                            Send Details Now
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
