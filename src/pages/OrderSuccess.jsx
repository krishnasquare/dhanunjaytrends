import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const OrderSuccess = () => {
    return (
        <div className="pt-32 pb-20 flex flex-col items-center justify-center min-h-screen px-4 bg-white overflow-hidden relative">
            {/* Animated Background Elements */}
            <motion.div 
                animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 180, 270, 360],
                    opacity: [0.1, 0.2, 0.1]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-gold/10 rounded-full"
            />

            <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', damping: 15 }}
                className="mb-8 text-gold"
            >
                <CheckCircle2 size={120} strokeWidth={1} />
            </motion.div>

            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-center max-w-lg"
            >
                <span className="text-gold font-medium tracking-[0.4em] uppercase text-[10px] mb-4 block">Order Successful</span>
                <h1 className="text-5xl md:text-6xl font-serif text-primary-dark mb-6 tracking-tight">Thank You for Your <span className="italic">Purchase</span></h1>
                <p className="text-gray-500 mb-10 leading-relaxed">
                    Your order has been placed successfully. We are preparing it with care. You will receive a confirmation email with your tracking details shortly.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 items-center justify-center border-t border-gray-100 pt-10">
                    <Link 
                        to="/" 
                        className="bg-primary-dark text-white px-10 py-4 font-bold uppercase tracking-widest text-[10px] hover:bg-gold hover:text-primary-dark transition-all flex items-center gap-2"
                    >
                        <ShoppingBag size={14} /> Continue Shopping
                    </Link>
                    <button 
                        className="text-primary-dark font-bold uppercase tracking-widest text-[10px] group flex items-center gap-2"
                    >
                        Track Order <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-20 text-[10px] uppercase tracking-[0.3em] text-gray-300 font-bold"
            >
                Order ID: #DT-{Math.floor(Math.random() * 900000) + 100000}
            </motion.div>
        </div>
    );
};

export default OrderSuccess;
