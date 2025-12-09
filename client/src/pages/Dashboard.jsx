import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Package, Calendar, ChevronDown, ChevronUp, MapPin, CreditCard, FileText } from 'lucide-react';
import AnimatedBackground from '../components/AnimatedBackground';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [expandedOrder, setExpandedOrder] = useState(null);

    useEffect(() => {
        const fetchOrders = async () => {
            const token = localStorage.getItem('token');
            try {
                const res = await axios.get('http://localhost:5000/api/orders/myorders', {
                    headers: { 'x-auth-token': token }
                });
                setOrders(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        if (user) {
            fetchOrders();
        }
    }, [user]);

    const toggleOrder = (orderId) => {
        if (expandedOrder === orderId) {
            setExpandedOrder(null);
        } else {
            setExpandedOrder(orderId);
        }
    };

    return (
        <div className="min-h-screen bg-coffee-50 dark:bg-black pt-28 pb-12 px-6 relative overflow-hidden">
            <AnimatedBackground />
            <div className="max-w-4xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-serif font-bold text-coffee-900 dark:text-coffee-50">
                            Welcome Back, {user?.name}
                        </h1>
                        <p className="text-coffee-600 dark:text-coffee-400 mt-2">Here is your recent order history.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-8">
                    {/* Recent Orders */}
                    <div className="space-y-6">
                        {orders.length === 0 ? (
                            <div className="bg-white/80 dark:bg-coffee-900/80 backdrop-blur-md p-12 rounded-3xl shadow-sm text-center border border-coffee-100 dark:border-coffee-800">
                                <Package size={64} className="mx-auto text-coffee-300 dark:text-coffee-600 mb-6" />
                                <h3 className="text-xl font-bold text-coffee-900 dark:text-coffee-50 mb-2">No orders yet</h3>
                                <p className="text-coffee-600 dark:text-coffee-400">Head to the shop to discover our premium selection.</p>
                            </div>
                        ) : (
                            orders.map(order => (
                                <motion.div
                                    layout
                                    key={order._id}
                                    className="bg-white/80 dark:bg-coffee-900/80 backdrop-blur-md rounded-3xl shadow-sm border border-coffee-100 dark:border-coffee-800 overflow-hidden"
                                >
                                    <div
                                        onClick={() => toggleOrder(order._id)}
                                        className="p-8 cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                                    >
                                        <div className="flex flex-wrap justify-between items-center gap-4">
                                            <div className="flex items-center gap-4">
                                                <div className={`p-3 rounded-full ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                                                    <Package size={24} />
                                                </div>
                                                <div>
                                                    <div className="font-mono text-sm font-bold text-coffee-500 dark:text-coffee-400">#{order._id.slice(-6)}</div>
                                                    <div className="font-serif font-bold text-lg text-coffee-900 dark:text-coffee-50 capitalize">{order.status}</div>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-8">
                                                <div className="hidden md:block text-right">
                                                    <div className="text-xs text-coffee-500 dark:text-coffee-400 uppercase tracking-wider mb-1">Date</div>
                                                    <div className="flex items-center gap-2 text-coffee-900 dark:text-coffee-100 font-medium">
                                                        <Calendar size={14} />
                                                        <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-xs text-coffee-500 dark:text-coffee-400 uppercase tracking-wider mb-1">Total</div>
                                                    <div className="text-xl font-bold text-coffee-900 dark:text-coffee-50">${order.totalPrice.toFixed(2)}</div>
                                                </div>

                                                {expandedOrder === order._id ? <ChevronUp className="text-coffee-400" /> : <ChevronDown className="text-coffee-400" />}
                                            </div>
                                        </div>
                                    </div>

                                    <AnimatePresence>
                                        {expandedOrder === order._id && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="border-t border-coffee-100 dark:border-coffee-800 bg-coffee-50/50 dark:bg-black/20"
                                            >
                                                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    {/* Items List */}
                                                    <div>
                                                        <h4 className="text-sm font-bold uppercase tracking-wider text-coffee-500 dark:text-coffee-400 mb-4">Items</h4>
                                                        <div className="space-y-4">
                                                            {order.orderItems.map((item, i) => (
                                                                <div key={i} className="flex items-center gap-4">
                                                                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover shadow-sm" />
                                                                    <div>
                                                                        <h5 className="font-bold text-coffee-900 dark:text-coffee-50">{item.name}</h5>
                                                                        <p className="text-sm text-coffee-600 dark:text-coffee-400">Qty: {item.quantity} x ${item.price}</p>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    {/* Delivery Details */}
                                                    <div className="space-y-6">
                                                        <div>
                                                            <h4 className="text-sm font-bold uppercase tracking-wider text-coffee-500 dark:text-coffee-400 mb-2 flex items-center gap-2">
                                                                <MapPin size={14} /> Shipping To
                                                            </h4>
                                                            <p className="text-coffee-800 dark:text-coffee-200 text-sm leading-relaxed">
                                                                {order.shippingAddress || 'Address not available'}
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <h4 className="text-sm font-bold uppercase tracking-wider text-coffee-500 dark:text-coffee-400 mb-2 flex items-center gap-2">
                                                                <CreditCard size={14} /> Payment Method
                                                            </h4>
                                                            <p className="text-coffee-800 dark:text-coffee-200 text-sm">
                                                                {order.paymentMethod || 'Cash On Delivery'}
                                                            </p>
                                                        </div>
                                                        {order.notes && (
                                                            <div>
                                                                <h4 className="text-sm font-bold uppercase tracking-wider text-coffee-500 dark:text-coffee-400 mb-2 flex items-center gap-2">
                                                                    <FileText size={14} /> Order Notes
                                                                </h4>
                                                                <p className="text-coffee-800 dark:text-coffee-200 text-sm italic">
                                                                    "{order.notes}"
                                                                </p>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
