import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Feature = ({ title, description, delay }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay }}
            className="p-8 bg-white dark:bg-coffee-900 rounded-2xl shadow-xl border border-coffee-100 dark:border-coffee-800"
        >
            <h3 className="text-xl font-serif font-bold text-coffee-800 dark:text-coffee-100 mb-3">{title}</h3>
            <p className="text-coffee-600 dark:text-coffee-300 leading-relaxed">{description}</p>
        </motion.div>
    );
};

const About = () => {
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, margin: "-100px" });

    return (
        <section id="about" className="py-24 md:py-32 bg-coffee-50 dark:bg-coffee-950 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-coffee-100/50 to-transparent dark:from-coffee-900/30 pointer-events-none" />

            <div ref={containerRef} className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Image Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 1 }}
                            className="space-y-4 mt-12"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1524350876685-274059332603?q=80&w=800&auto=format&fit=crop"
                                alt="Coffee Cherries"
                                className="rounded-2xl shadow-lg w-full h-64 object-cover"
                            />
                            <img
                                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop"
                                alt="Coffee Shop"
                                className="rounded-2xl shadow-lg w-full h-48 object-cover opacity-80"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="space-y-4"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1511537632536-b7a727c1255e?q=80&w=800&auto=format&fit=crop"
                                alt="Pour Over"
                                className="rounded-2xl shadow-lg w-full h-48 object-cover opacity-80"
                            />
                            <img
                                src="https://images.unsplash.com/photo-1442512595331-e89e7385a861?q=80&w=800&auto=format&fit=crop"
                                alt="Coffee Beans"
                                className="rounded-2xl shadow-lg w-full h-64 object-cover"
                            />
                        </motion.div>
                    </div>

                    {/* Text Content */}
                    <div>
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ duration: 1 }}
                            className="text-coffee-600 dark:text-coffee-400 font-medium tracking-widest uppercase text-sm mb-2 block"
                        >
                            Our Origin
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 1, delay: 0.1 }}
                            className="text-4xl md:text-5xl font-serif font-bold text-coffee-900 dark:text-coffee-50 mb-6"
                        >
                            Cultivated on the Slopes of Sindoro-Sumbing
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="text-lg text-coffee-700 dark:text-coffee-300 mb-8 leading-relaxed"
                        >
                            Temanggung coffee offers a unique taste profile, enriched by the volcanic soil of Mount Sindoro and Mount Sumbing. Our beans are hand-picked at optimum ripeness to ensure a cup that is both robust and aromatic.
                        </motion.p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Feature
                                title="Volcanic Soil"
                                description="Rich in minerals, providing the perfect foundation for complex flavors."
                                delay={0.3}
                            />
                            <Feature
                                title="High Elevation"
                                description="Grown at 800-1600 masl, allowing beans to develop slowly and sweeten."
                                delay={0.4}
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;
