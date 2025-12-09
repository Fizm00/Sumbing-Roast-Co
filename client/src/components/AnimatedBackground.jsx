import React from 'react';
import { motion } from 'framer-motion';

const Blob = ({ className, delay }) => (
    <motion.div
        className={`absolute rounded-full blur-3xl opacity-50 dark:opacity-40 pointer-events-none ${className}`}
        animate={{
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
            rotate: [0, 10, -10, 0]
        }}
        transition={{
            duration: 8,
            repeat: Infinity,
            delay: delay,
            ease: "easeInOut"
        }}
    />
);

const AnimatedBackground = () => {
    return (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
            <Blob className="w-[500px] h-[500px] bg-coffee-300 dark:bg-coffee-900/40 -top-20 -left-20" delay={0} />
            <Blob className="w-[400px] h-[400px] bg-accent-gold/20 top-1/2 -right-20" delay={2} />
            <Blob className="w-[600px] h-[600px] bg-coffee-200/50 dark:bg-coffee-800/30 -bottom-32 left-1/3" delay={4} />
            {/* Extra subtle texture overlay */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 mix-blend-overlay"></div>
        </div>
    );
};

export default AnimatedBackground;
