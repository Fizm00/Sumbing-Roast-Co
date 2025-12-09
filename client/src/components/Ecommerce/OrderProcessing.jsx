import React from 'react';
import { motion } from 'framer-motion';
import { Coffee } from 'lucide-react';

const OrderProcessing = () => {
    return (
        <div className="fixed inset-0 z-[100] bg-coffee-50 dark:bg-black flex flex-col items-center justify-center">
            <div className="relative">
                {/* Ripples */}
                {[...Array(3)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute inset-0 border-2 border-coffee-600 dark:border-coffee-400 rounded-full"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 0, scale: 2 }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.4,
                            ease: "easeOut"
                        }}
                    />
                ))}

                {/* Icon */}
                <motion.div
                    className="relative z-10 w-24 h-24 bg-coffee-600 dark:bg-coffee-800 rounded-full flex items-center justify-center shadow-2xl"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    <Coffee size={40} className="text-white dark:text-coffee-100" />
                </motion.div>
            </div>

            <motion.h2
                className="mt-8 text-2xl font-serif font-bold text-coffee-900 dark:text-coffee-50"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                Brewing Your Order...
            </motion.h2>

            <motion.p
                className="mt-2 text-coffee-600 dark:text-coffee-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
            >
                Please wait while we confirm your details.
            </motion.p>
        </div>
    );
};

export default OrderProcessing;
