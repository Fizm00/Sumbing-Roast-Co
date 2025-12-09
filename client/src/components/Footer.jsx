import React from 'react';
import { Coffee, Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-coffee-900 text-coffee-100 py-12 border-t border-coffee-800">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* Brand */}
                <div className="col-span-1 md:col-span-1">
                    <div className="flex items-center gap-2 mb-4">
                        <Coffee className="w-6 h-6 text-coffee-400" />
                        <span className="text-xl font-serif font-bold text-coffee-50">Temanggung</span>
                    </div>
                    <p className="text-coffee-300 text-sm leading-relaxed">
                        Bringing the finest single-origin coffee from the highlands of Temanggung, Indonesia to your cup.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-serif font-bold text-coffee-50 mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-coffee-300 hover:text-coffee-100 transition-colors">Home</a></li>
                        <li><a href="#about" className="text-coffee-300 hover:text-coffee-100 transition-colors">Our Story</a></li>
                        <li><a href="#products" className="text-coffee-300 hover:text-coffee-100 transition-colors">Shop Coffee</a></li>
                        <li><a href="#contact" className="text-coffee-300 hover:text-coffee-100 transition-colors">Contact Us</a></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h3 className="text-lg font-serif font-bold text-coffee-50 mb-4">Contact</h3>
                    <ul className="space-y-3">
                        <li className="flex items-center gap-3 text-coffee-300">
                            <MapPin size={18} className="text-coffee-400" />
                            <span>Temanggung, Central Java, ID</span>
                        </li>
                        <li className="flex items-center gap-3 text-coffee-300">
                            <Phone size={18} className="text-coffee-400" />
                            <span>+62 812 3456 7890</span>
                        </li>
                        <li className="flex items-center gap-3 text-coffee-300">
                            <Mail size={18} className="text-coffee-400" />
                            <span>hello@temanggung.coffee</span>
                        </li>
                    </ul>
                </div>

                {/* Social */}
                <div>
                    <h3 className="text-lg font-serif font-bold text-coffee-50 mb-4">Follow Us</h3>
                    <div className="flex gap-4">
                        <a href="#" className="p-2 bg-coffee-800 rounded-full hover:bg-coffee-700 transition-colors">
                            <Instagram size={20} />
                        </a>
                        <a href="#" className="p-2 bg-coffee-800 rounded-full hover:bg-coffee-700 transition-colors">
                            <Facebook size={20} />
                        </a>
                        <a href="#" className="p-2 bg-coffee-800 rounded-full hover:bg-coffee-700 transition-colors">
                            <Twitter size={20} />
                        </a>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 pt-8 mt-8 border-t border-coffee-800 text-center text-coffee-400 text-xs">
                &copy; {new Date().getFullYear()} Temanggung Coffee. all rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
