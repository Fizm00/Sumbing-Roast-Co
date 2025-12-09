import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const CartDrawer = () => {
    const { isCartOpen, toggleCart, cartItems, removeFromCart, updateQty, cartTotal } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleCheckout = () => {
        if (!user) {
            toggleCart();
            navigate('/login');
            return;
        }
        toggleCart();
        navigate('/checkout');
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 20, stiffness: 100 }}
                        className="fixed right-0 top-0 h-full w-full md:w-[450px] bg-white dark:bg-coffee-950 z-[70] shadow-2xl flex flex-col"
                    >
                        <div className="p-6 md:p-8 flex items-center justify-between border-b border-coffee-100 dark:border-coffee-800">
                            <h2 className="text-2xl font-serif font-bold text-coffee-900 dark:text-coffee-50">Your Cart</h2>
                            <button
                                onClick={toggleCart}
                                className="p-2 hover:bg-coffee-100 dark:hover:bg-coffee-800 rounded-full transition-colors"
                            >
                                <X size={24} className="text-coffee-600 dark:text-coffee-300" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
                            {cartItems.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                    <span className="text-6xl">☕</span>
                                    <p className="text-coffee-600 dark:text-coffee-400 font-medium">Your cart is empty.</p>
                                    <button
                                        onClick={toggleCart}
                                        className="text-coffee-800 dark:text-coffee-200 underline hover:text-coffee-600 dark:hover:text-coffee-100"
                                    >
                                        Start Shopping
                                    </button>
                                </div>
                            ) : (
                                cartItems.map((item) => (
                                    <div key={item._id} className="flex gap-4 p-4 bg-coffee-50 dark:bg-black/20 rounded-xl">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-20 h-20 object-cover rounded-lg"
                                        />
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div className="flex justify-between items-start">
                                                <h3 className="font-serif font-bold text-coffee-900 dark:text-coffee-50">{item.name}</h3>
                                                <button
                                                    onClick={() => removeFromCart(item._id)}
                                                    className="text-red-400 hover:text-red-600 transition-colors"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                            <p className="text-sm text-coffee-600 dark:text-coffee-400">${item.price}</p>

                                            <div className="flex items-center gap-3">
                                                <button
                                                    onClick={() => updateQty(item._id, item.qty - 1)}
                                                    className="p-1 bg-white dark:bg-coffee-800 rounded-md hover:bg-coffee-200 transition-colors"
                                                >
                                                    <Minus size={14} className="text-coffee-800 dark:text-coffee-200" />
                                                </button>
                                                <span className="text-sm font-medium w-4 text-center text-coffee-900 dark:text-coffee-100">{item.qty}</span>
                                                <button
                                                    onClick={() => updateQty(item._id, item.qty + 1)}
                                                    className="p-1 bg-white dark:bg-coffee-800 rounded-md hover:bg-coffee-200 transition-colors"
                                                >
                                                    <Plus size={14} className="text-coffee-800 dark:text-coffee-200" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {cartItems.length > 0 && (
                            <div className="p-6 md:p-8 bg-coffee-50 dark:bg-coffee-900 border-t border-coffee-200 dark:border-coffee-800">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-coffee-600 dark:text-coffee-300">Subtotal</span>
                                    <span className="text-2xl font-bold text-coffee-900 dark:text-coffee-50">${cartTotal.toFixed(2)}</span>
                                </div>
                                <button
                                    onClick={handleCheckout}
                                    className="w-full py-4 bg-coffee-800 hover:bg-coffee-700 text-white rounded-xl font-bold tracking-wide transition-all shadow-lg shadow-coffee-900/20"
                                >
                                    {user ? 'Checkout Now' : 'Login to Checkout'}
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
