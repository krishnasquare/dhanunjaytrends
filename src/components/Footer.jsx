import { Mail, Phone, MapPin } from 'lucide-react';


import logo from '../assets/logo.png';

const Footer = () => {
    return (
        <footer className="bg-primary-dark text-white pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Info */}
                    <div className="col-span-1 lg:col-span-1">
                        <div className="flex items-center mb-6">
                            <img src={logo} alt="Dhanunjaytrends" className="h-10 w-auto brightness-200" />
                            <span className="ml-2 font-serif text-xl font-bold tracking-tighter">
                                DHANUNJAY<span className="text-gold">TRENDS</span>
                            </span>
                        </div>
                        <p className="text-luxury-silk/60 text-sm leading-relaxed mb-6">
                            Exquisite women's ethnic wear specializing in Sarees, Kurtis, 3-Piece Sets, and Bottoms. Quality fashion at budget-friendly prices.
                        </p>
                        <div className="flex space-x-4">
                            {/* Instagram */}
                            <a href="#" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold hover:border-gold transition-all text-white/70 hover:text-primary-dark">
                                <svg size={16} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram w-4 h-4"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                            </a>
                            {/* Facebook */}
                            <a href="#" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold hover:border-gold transition-all text-white/70 hover:text-primary-dark">
                                <svg size={16} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook w-4 h-4"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                            </a>
                        </div>


                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-serif text-lg text-gold mb-6 uppercase tracking-widest text-xs font-bold">Collections</h4>
                        <ul className="space-y-4 text-sm text-luxury-silk/60">
                            <li><a href="#" className="hover:text-gold transition-colors">Sarees & Kurtis</a></li>
                            <li><a href="#" className="hover:text-gold transition-colors">3-Piece Sets</a></li>
                            <li><a href="#" className="hover:text-gold transition-colors">Tops & Two-Piece Sets</a></li>
                            <li><a href="#" className="hover:text-gold transition-colors">Leggings & Bottoms</a></li>
                        </ul>
                    </div>

                    {/* Customer Care */}
                    <div>
                        <h4 className="font-serif text-lg text-gold mb-6 uppercase tracking-widest text-xs font-bold">Contact Us</h4>
                        <ul className="space-y-4 text-sm text-luxury-silk/60">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-gold flex-shrink-0" />
                                <span>14-40, Dhanalakshmi Nagar, <br />Vk Puram, Avilali, Tirupati, <br />Andhra Pradesh 517502</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-gold flex-shrink-0" />
                                <span>+91 93466 79545</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-gold flex-shrink-0" />
                                <span>tdhanabhagyam@gmail.com</span>
                            </li>
                        </ul>
                    </div>


                    {/* Newsletter */}
                    <div>
                        <h4 className="font-serif text-lg text-gold mb-6 uppercase tracking-widest text-xs font-bold">Newsletter</h4>
                        <p className="text-sm text-luxury-silk/60 mb-4">Subscribe to receive updates on new collections and exclusive offers.</p>
                        <form className="relative">
                            <input 
                                type="email" 
                                placeholder="Your Email Address" 
                                className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
                            />
                            <button className="absolute right-0 top-0 h-full px-4 text-gold hover:text-white transition-colors">
                                Join
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-white/40">
                    <p>© 2026 Dhanunjaytrends. All Rights Reserved.</p>
                    <div className="flex gap-8 mt-4 md:mt-0">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                        <a href="#">Sitemap</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
