import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, MessageCircle, ShieldCheck, Truck, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const Checkout = () => {
    const { cart, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);

    const [formData, setFormData] = useState({
        email: '',
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        pincode: '',
        phone: ''
    });

    if (cart.length === 0) {
        return (
            <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-serif mb-6">Your bag is empty</h2>
                <Link to="/" className="text-gold border-b border-gold uppercase tracking-widest text-xs font-bold">Return to Shopping</Link>
            </div>
        );
    }

    const handlePlaceOrder = (e) => {
        e.preventDefault();
        
        // Generate WhatsApp Message
        const phoneNumber = "919876543210"; // Replace with your WhatsApp number
        let message = `*New Order - Dhanunjaytrends*\n\n`;
        message += `*Customer Details:*\n`;
        message += `Name: ${formData.firstName} ${formData.lastName}\n`;
        message += `Phone: ${formData.phone}\n`;
        message += `Address: ${formData.address}, ${formData.city} - ${formData.pincode}\n\n`;
        message += `*Items:*\n`;
        
        cart.forEach(item => {
            message += `- ${item.name} (${item.quantity}x) - ₹${(item.price * item.quantity).toLocaleString()}\n`;
        });
        
        message += `\n*Total Amount: ₹${cartTotal.toLocaleString()}*\n`;
        message += `\n_Please confirm my order. Thanks!_`;
        
        const encMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encMessage}`;
        
        window.open(whatsappUrl, '_blank');
        
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            clearCart();
            navigate('/order-success');
        }, 1000);
    };

    return (
        <div className="pt-24 pb-20 bg-luxury-silk min-h-screen">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary-dark mb-10 transition-colors uppercase tracking-widest text-[10px] font-bold">
                    <ChevronLeft size={14} /> Back to Store
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* Left Side: Forms */}
                    <div className="lg:col-span-7 space-y-10">
                        <section>
                            <h2 className="text-2xl font-serif mb-8 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-primary-dark text-white text-sm flex items-center justify-center font-sans">1</span>
                                Contact Information
                            </h2>
                            <div className="space-y-4">
                                <input 
                                    type="email" 
                                    placeholder="Email Address"
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    className="w-full bg-white border border-gray-100 p-4 focus:outline-none focus:border-gold transition-colors"
                                    required
                                />
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif mb-8 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-primary-dark text-white text-sm flex items-center justify-center font-sans">2</span>
                                Shipping Address
                            </h2>
                            <div className="grid grid-cols-2 gap-4">
                                <input 
                                    type="text" 
                                    placeholder="First Name"
                                    value={formData.firstName}
                                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                                    className="w-full bg-white border border-gray-100 p-4 focus:outline-none focus:border-gold transition-colors"
                                    required
                                />
                                <input 
                                    type="text" 
                                    placeholder="Last Name"
                                    value={formData.lastName}
                                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                                    className="w-full bg-white border border-gray-100 p-4 focus:outline-none focus:border-gold transition-colors"
                                    required
                                />
                                <input 
                                    type="text" 
                                    placeholder="Address"
                                    value={formData.address}
                                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                                    className="col-span-2 w-full bg-white border border-gray-100 p-4 focus:outline-none focus:border-gold transition-colors"
                                    required
                                />
                                <input 
                                    type="text" 
                                    placeholder="City"
                                    value={formData.city}
                                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                                    className="w-full bg-white border border-gray-100 p-4 focus:outline-none focus:border-gold transition-colors"
                                    required
                                />
                                <input 
                                    type="text" 
                                    placeholder="PIN Code"
                                    value={formData.pincode}
                                    onChange={(e) => setFormData({...formData, pincode: e.target.value})}
                                    className="w-full bg-white border border-gray-100 p-4 focus:outline-none focus:border-gold transition-colors"
                                    required
                                />
                                <input 
                                    type="tel" 
                                    placeholder="Phone Number"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                    className="col-span-2 w-full bg-white border border-gray-100 p-4 focus:outline-none focus:border-gold transition-colors"
                                    required
                                />
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-serif mb-8 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-primary-dark text-white text-sm flex items-center justify-center font-sans">3</span>
                                Method of Order
                            </h2>
                            <div className="border border-gold bg-gold/5 p-6 rounded-sm space-y-4">
                                <div className="flex items-center gap-3">
                                    <MessageCircle className="text-gold" />
                                    <span className="font-bold text-sm uppercase tracking-widest">WhatsApp Direct Order</span>
                                </div>
                                <p className="text-xs text-gray-500 leading-relaxed">
                                    Your order details will be sent to our WhatsApp. We will confirm the availability and sharing payment details there for a personalized experience.
                                </p>
                            </div>
                        </section>
                    </div>


                    {/* Right Side: Summary */}
                    <div className="lg:col-span-5">
                        <div className="sticky top-32 bg-white p-8 shadow-2xl shadow-primary/5 rounded-sm">
                            <h3 className="text-xl font-serif mb-8 border-b pb-4">Order Summary</h3>
                            
                            <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2">
                                {cart.map((item) => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="relative">
                                            <img src={item.images[0]} className="w-16 h-20 object-cover rounded-sm" />
                                            <span className="absolute -top-2 -right-2 bg-primary-dark text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                                                {item.quantity}
                                            </span>
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="text-sm font-bold text-primary-dark leading-tight mb-1">{item.name}</h4>
                                            <p className="text-[10px] uppercase tracking-widest text-gray-400">{item.category}</p>
                                        </div>
                                        <span className="text-sm font-bold">₹{(item.price * item.quantity).toLocaleString()}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-4 border-t pt-6 mb-8">
                                <div className="flex justify-between text-sm text-gray-500">
                                    <span>Subtotal</span>
                                    <span>₹{cartTotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-500">
                                    <span>Shipping</span>
                                    <span className="text-green-600 font-bold uppercase text-[10px]">Free</span>
                                </div>
                                <div className="flex justify-between text-xl font-serif pt-4 border-t">
                                    <span>Total</span>
                                    <span className="text-gold font-bold">₹{cartTotal.toLocaleString()}</span>
                                </div>
                            </div>

                            <button 
                                type="submit"
                                disabled={isProcessing}
                                className="w-full bg-primary-dark text-white py-5 flex items-center justify-center gap-3 hover:bg-primary transition-all uppercase tracking-[0.2em] text-xs font-bold disabled:bg-gray-400"
                            >
                                {isProcessing ? (
                                    <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <>
                                        <MessageCircle size={18} />
                                        Place Order via WhatsApp
                                    </>
                                )}
                            </button>

                            <div className="mt-8 flex items-center justify-center gap-6 opacity-30">
                                <ShieldCheck size={20} />
                                <Lock size={20} />
                                <Truck size={20} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
