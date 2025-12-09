import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

    return (
        <section ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Parallax */}
            <motion.div
                style={{ y, scale, opacity }}
                className="absolute inset-0 z-0"
            >
                <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=2560&auto=format&fit=crop')" }}
                />
                <div className="absolute inset-0 bg-black/40 dark:bg-black/60" /> {/* Overlay */}
            </motion.div>

            {/* Hero Content */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="inline-block py-1 px-3 rounded-full bg-coffee-500/20 text-coffee-100 backdrop-blur-sm border border-coffee-400/30 text-sm font-medium tracking-wider mb-6"
                >
                    PREMIUM JAVA INDONESIA
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight"
                >
                    Essence of <br />
                    <span className="text-coffee-300 italic">Temanggung</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed"
                >
                    Experience the authentic taste of high-altitude coffee, cultivated with passion in the volcanic soils of Central Java.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="flex flex-col md:flex-row gap-4 justify-center"
                >
                    <a href="#products" className="px-8 py-4 bg-coffee-600 hover:bg-coffee-700 text-white rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-coffee-900/20 font-medium">
                        Discover Our Coffee
                    </a>
                    <a href="#about" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-full transition-all duration-300 font-medium">
                        Our Story
                    </a>
                </motion.div>
            </div>

            {/* Floating Elements (Decorative) */}
            <motion.div
                animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-10 md:left-20 w-12 h-12 md:w-20 md:h-20 bg-coffee-500/30 rounded-full blur-xl"
            />
            <motion.div
                animate={{ y: [0, 30, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 8, repeat: Infinity, delay: 1, ease: "easeInOut" }}
                className="absolute bottom-1/4 right-10 md:right-20 w-16 h-16 md:w-32 md:h-32 bg-leaf/20 rounded-full blur-2xl"
            />

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-white/60 text-xs uppercase tracking-widest">Scroll</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-0.5 h-12 bg-gradient-to-b from-white/80 to-transparent"
                />
            </motion.div>
        </section>
    );
};

export default Hero;
