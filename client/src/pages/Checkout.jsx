import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, MapPin, CreditCard, FileText, DollarSign, CheckCircle } from 'lucide-react';
import AnimatedBackground from '../components/AnimatedBackground';
import OrderProcessing from '../components/Ecommerce/OrderProcessing';
import { motion } from 'framer-motion';

const Checkout = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [address, setAddress] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('Cash On Delivery');
    const [notes, setNotes] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        setIsProcessing(true);

        try {
            const token = localStorage.getItem('token');
            const orderData = {
                orderItems: cartItems.map(item => ({
                    name: item.name,
                    quantity: item.qty,
                    image: item.image,
                    price: item.price,
                    product: item._id
                })),
                itemsPrice: cartTotal,
                totalPrice: cartTotal,
                shippingAddress: address,
                paymentMethod: paymentMethod,
                notes: notes
            };

            await axios.post('http://localhost:5000/api/orders', orderData, {
                headers: { 'x-auth-token': token }
            });

            // Simulate brewing time for animation
            setTimeout(() => {
                clearCart();
                setIsProcessing(false);
                navigate('/dashboard');
            }, 3000);

        } catch (err) {
            console.error(err);
            setIsProcessing(false);
            alert('Order Failed. Please try again.');
        }
    };

    if (cartItems.length === 0 && !isProcessing) {
        return (
            <div className="min-h-screen bg-coffee-50 dark:bg-black pt-28 pb-12 px-6 flex flex-col items-center justify-center text-center">
                <AnimatedBackground />
                <h2 className="text-3xl font-serif font-bold text-coffee-900 dark:text-coffee-50 mb-4 z-10">Cart is Empty</h2>
                <button onClick={() => navigate('/shop')} className="text-coffee-600 underline z-10">Go Shopping</button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-coffee-50 dark:bg-black pt-28 pb-12 px-6 relative overflow-hidden">
            <AnimatedBackground />

            {isProcessing && <OrderProcessing />}

            <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Left Column: Form */}
                <div>
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-coffee-600 dark:text-coffee-400 mb-8 hover:text-coffee-900 dark:hover:text-coffee-200 transition-colors"
                    >
                        <ArrowLeft size={20} /> Back to Cart
                    </button>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white/80 dark:bg-coffee-900/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-coffee-100 dark:border-coffee-800"
                    >
                        <h1 className="text-3xl font-serif font-bold text-coffee-900 dark:text-coffee-50 mb-8">Checkout Details</h1>

                        <form onSubmit={handlePlaceOrder} className="space-y-6">
                            {/* Address */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-coffee-700 dark:text-coffee-300 flex items-center gap-2">
                                    <MapPin size={18} /> Shipping Address
                                </label>
                                <textarea
                                    required
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    placeholder="Enter your full delivery address..."
                                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-coffee-950 border border-coffee-200 dark:border-coffee-700 focus:ring-2 focus:ring-coffee-500 outline-none transition-all text-coffee-900 dark:text-coffee-100 h-32 resize-none"
                                />
                            </div>

                            {/* Payment Method */}
                            <div className="space-y-4">
                                <label className="text-sm font-bold text-coffee-700 dark:text-coffee-300 flex items-center gap-2">
                                    <CreditCard size={18} /> Payment Method
                                </label>

                                <div className="space-y-4">
                                    {/* E-Wallets */}
                                    <div>
                                        <h4 className="text-xs font-bold text-coffee-500 uppercase tracking-wider mb-2">E-Wallets</h4>
                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                            {[
                                                { name: 'ShopeePay', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/Shopee.svg' },
                                                { name: 'GoPay', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/86/Gopay_logo.svg' },
                                                { name: 'Dana', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/72/Logo_dana_blue.svg' },
                                                { name: 'OVO', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/eb/Logo_ovo_purple.svg' },
                                                { name: 'LinkAja', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/85/LinkAja.svg' }
                                            ].map((method) => (
                                                <button
                                                    type="button"
                                                    key={method.name}
                                                    onClick={() => setPaymentMethod(method.name)}
                                                    className={`py-3 px-3 rounded-xl border transition-all font-medium text-xs flex flex-col items-center justify-center gap-2 h-20 ${paymentMethod === method.name
                                                        ? 'bg-coffee-50 dark:bg-coffee-800 border-coffee-600 ring-1 ring-coffee-600'
                                                        : 'bg-white dark:bg-coffee-950 border-coffee-200 dark:border-coffee-700 hover:border-coffee-400'
                                                        }`}
                                                >
                                                    <img src={method.logo} alt={method.name} className="h-6 object-contain" />
                                                    <span className={`text-[10px] ${paymentMethod === method.name ? 'text-coffee-700 dark:text-coffee-200 font-bold' : 'text-coffee-600 dark:text-coffee-400'}`}>{method.name}</span>
                                                    {paymentMethod === method.name && <div className="absolute top-2 right-2 text-coffee-600"><CheckCircle size={14} /></div>}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Bank Transfer */}
                                    <div>
                                        <h4 className="text-xs font-bold text-coffee-500 uppercase tracking-wider mb-2">Bank Transfer</h4>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                            {[
                                                { name: 'BCA', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5c/Bank_Central_Asia.svg' },
                                                { name: 'BRI', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/BANK_BRI_logo.svg/1200px-BANK_BRI_logo.svg.png' },
                                                { name: 'Mandiri', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Bank_Mandiri_logo_2016.svg' },
                                                { name: 'BNI', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/97/Logo_BNI_46.png' }
                                            ].map((method) => (
                                                <button
                                                    type="button"
                                                    key={method.name}
                                                    onClick={() => setPaymentMethod(method.name)}
                                                    className={`py-3 px-3 rounded-xl border transition-all font-medium text-xs flex flex-col items-center justify-center gap-2 h-20 relative ${paymentMethod === method.name
                                                        ? 'bg-coffee-50 dark:bg-coffee-800 border-coffee-600 ring-1 ring-coffee-600'
                                                        : 'bg-white dark:bg-coffee-950 border-coffee-200 dark:border-coffee-700 hover:border-coffee-400'
                                                        }`}
                                                >
                                                    <img src={method.logo} alt={method.name} className="h-6 max-w-[80%] object-contain" />
                                                    <span className={`text-[10px] ${paymentMethod === method.name ? 'text-coffee-700 dark:text-coffee-200 font-bold' : 'text-coffee-600 dark:text-coffee-400'}`}>{method.name}</span>
                                                    {paymentMethod === method.name && <div className="absolute top-2 right-2 text-coffee-600"><CheckCircle size={14} /></div>}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Credit Cards & COD */}
                                    <div>
                                        <h4 className="text-xs font-bold text-coffee-500 uppercase tracking-wider mb-2">Other Methods</h4>
                                        <div className="grid grid-cols-2 gap-3">
                                            {[
                                                { name: 'Credit/Debit Card', icon: <CreditCard className="text-coffee-600" size={24} /> },
                                                { name: 'Cash On Delivery', icon: <DollarSign className="text-coffee-600" size={24} /> }
                                            ].map((method) => (
                                                <button
                                                    type="button"
                                                    key={method.name}
                                                    onClick={() => setPaymentMethod(method.name)}
                                                    className={`py-3 px-3 rounded-xl border transition-all font-medium text-xs flex items-center justify-center gap-3 h-16 relative ${paymentMethod === method.name
                                                        ? 'bg-coffee-50 dark:bg-coffee-800 border-coffee-600 ring-1 ring-coffee-600'
                                                        : 'bg-white dark:bg-coffee-950 border-coffee-200 dark:border-coffee-700 hover:border-coffee-400'
                                                        }`}
                                                >
                                                    {method.icon}
                                                    <span className={`${paymentMethod === method.name ? 'text-coffee-700 dark:text-coffee-200 font-bold' : 'text-coffee-600 dark:text-coffee-400'}`}>{method.name}</span>
                                                    {paymentMethod === method.name && <div className="absolute top-2 right-2 text-coffee-600"><CheckCircle size={14} /></div>}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Notes */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-coffee-700 dark:text-coffee-300 flex items-center gap-2">
                                    <FileText size={18} /> Order Notes (Optional)
                                </label>
                                <textarea
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    placeholder="Special requests, packaging instructions, etc."
                                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-coffee-950 border border-coffee-200 dark:border-coffee-700 focus:ring-2 focus:ring-coffee-500 outline-none transition-all text-coffee-900 dark:text-coffee-100 h-24 resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-4 bg-coffee-800 hover:bg-coffee-700 text-white rounded-xl font-bold text-lg tracking-wide transition-all shadow-lg shadow-coffee-900/20 flex items-center justify-center gap-2 mt-8"
                            >
                                <DollarSign size={20} /> Place Order - ${cartTotal.toFixed(2)}
                            </button>
                        </form>
                    </motion.div>
                </div>

                {/* Right Column: Order Summary */}
                <div className="lg:sticky lg:top-32 h-fit">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white/60 dark:bg-coffee-900/60 backdrop-blur-md p-8 rounded-3xl border border-coffee-100 dark:border-coffee-800"
                    >
                        <h2 className="text-2xl font-serif font-bold text-coffee-900 dark:text-coffee-50 mb-6">Order Summary</h2>
                        <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                            {cartItems.map((item) => (
                                <div key={item._id} className="flex gap-4 items-center">
                                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                                    <div className="flex-1">
                                        <h4 className="font-bold text-coffee-900 dark:text-coffee-50 text-sm">{item.name}</h4>
                                        <p className="text-xs text-coffee-500 dark:text-coffee-400">Qty: {item.qty}</p>
                                    </div>
                                    <div className="font-bold text-coffee-900 dark:text-coffee-50">${(item.price * item.qty).toFixed(2)}</div>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-coffee-200 dark:border-coffee-700 pt-4 flex justify-between items-center">
                            <span className="font-bold text-lg text-coffee-900 dark:text-coffee-50">Total</span>
                            <span className="font-bold text-2xl text-coffee-900 dark:text-coffee-50">${cartTotal.toFixed(2)}</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
