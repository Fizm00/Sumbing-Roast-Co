import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, Sun, Moon, Coffee, ShoppingBag, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';

const Navbar = ({ darkMode, toggleTheme }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const { scrollY } = useScroll();
    const { user } = useAuth();
    const { toggleCart, cartCount } = useCart();
    const location = useLocation();

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious();
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    const isShopPage = location.pathname.startsWith('/shop') || location.pathname.startsWith('/dashboard');

    const links = isShopPage ? [
        { name: 'Home', href: '/' },
        { name: 'Shop', href: '/shop' },
        { name: 'Dashboard', href: '/dashboard' },
    ] : [
        { name: 'Home', href: '/' },
        { name: 'Shop', href: '/shop' },
        { name: 'About', href: '/#about' },
        { name: 'Products', href: '/#products' },
        { name: 'Gallery', href: '/#gallery' },
        { name: 'Contact', href: '/#contact' },
    ];

    // Handle anchor scrolling if on home page
    const handleNavClick = (e, href) => {
        if (href.startsWith('/#')) {
            const id = href.substring(2);
            const element = document.getElementById(id);
            if (element) {
                e.preventDefault();
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <motion.nav
            variants={{
                visible: { y: 0 },
                hidden: { y: -100 },
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed z-50 w-full px-6 py-4 bg-white/80 dark:bg-coffee-950/80 backdrop-blur-md border-b border-coffee-200 dark:border-coffee-800"
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 group">
                    <Coffee className="w-8 h-8 text-coffee-600 dark:text-coffee-400 group-hover:rotate-12 transition-transform duration-300" />
                    <span className="text-2xl font-serif font-bold text-coffee-900 dark:text-coffee-50">
                        Temanggung
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            to={link.href}
                            onClick={(e) => handleNavClick(e, link.href)}
                            className="text-sm font-medium text-coffee-800 dark:text-coffee-200 hover:text-coffee-600 dark:hover:text-coffee-400 transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}

                    <button
                        onClick={toggleCart}
                        className="text-coffee-800 dark:text-coffee-200 hover:text-coffee-600 dark:hover:text-coffee-400 transition-colors relative"
                    >
                        <ShoppingBag size={22} />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                                {cartCount}
                            </span>
                        )}
                    </button>

                    {user ? (
                        <Link
                            to="/profile"
                            className="text-coffee-800 dark:text-coffee-200 hover:text-coffee-600 dark:hover:text-coffee-400 transition-colors flex items-center gap-2"
                        >
                            <User size={22} />
                            <span className="text-sm font-medium">{user.name.split(' ')[0]}</span>
                        </Link>
                    ) : (
                        <Link
                            to="/login"
                            className="px-4 py-2 bg-coffee-800 hover:bg-coffee-700 text-white rounded-full text-sm font-medium transition-colors"
                        >
                            Login
                        </Link>
                    )}

                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full bg-coffee-100 dark:bg-coffee-800 text-coffee-800 dark:text-coffee-200 hover:bg-coffee-200 dark:hover:bg-coffee-700 transition-colors"
                    >
                        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden flex items-center gap-4">
                    <button
                        onClick={toggleCart}
                        className="text-coffee-800 dark:text-coffee-200 relative"
                    >
                        <ShoppingBag size={22} />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                                {cartCount}
                            </span>
                        )}
                    </button>

                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full bg-coffee-100 dark:bg-coffee-800 text-coffee-800 dark:text-coffee-200 transition-colors"
                    >
                        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="p-2 text-coffee-900 dark:text-coffee-50"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-coffee-50 dark:bg-coffee-900 overflow-hidden"
                >
                    <div className="flex flex-col p-4 gap-4">
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                onClick={(e) => {
                                    setIsOpen(false);
                                    handleNavClick(e, link.href);
                                }}
                                className="text-lg font-serif text-coffee-900 dark:text-coffee-100 hover:pl-2 transition-all p-2 bg-white/50 dark:bg-black/20 rounded-md"
                            >
                                {link.name}
                            </Link>
                        ))}
                        {!user && (
                            <Link
                                to="/login"
                                onClick={() => setIsOpen(false)}
                                className="text-lg font-serif text-coffee-900 dark:text-coffee-100 hover:pl-2 transition-all p-2 bg-white/50 dark:bg-black/20 rounded-md"
                            >
                                Login
                            </Link>
                        )}
                        {user && (
                            <Link
                                to="/dashboard"
                                onClick={() => setIsOpen(false)}
                                className="text-lg font-serif text-coffee-900 dark:text-coffee-100 hover:pl-2 transition-all p-2 bg-white/50 dark:bg-black/20 rounded-md"
                            >
                                My Account
                            </Link>
                        )}
                    </div>
                </motion.div>
            )}
        </motion.nav>
    );
};

export default Navbar;
