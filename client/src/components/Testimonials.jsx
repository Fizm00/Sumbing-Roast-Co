import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        name: "Sarah Jenkins",
        role: "Coffee Enthusiast",
        text: "The Arabica Sindoro is absolutely divine. I've never tasted such bright and floral notes in a coffee before. A true gem from Indonesia.",
        image: "https://randomuser.me/api/portraits/women/1.jpg"
    },
    {
        name: "Michael Chen",
        role: "Barista",
        text: "As a barista, I appreciate quality beans. The consistency and roast profile of Temanggung's Robusta is perfect for my morning espresso.",
        image: "https://randomuser.me/api/portraits/men/2.jpg"
    },
    {
        name: "Emma Wilson",
        role: "Food Blogger",
        text: "I love the story behind these beans. You can really taste the passion and the volcanic terroir in every sip. Highly recommended!",
        image: "https://randomuser.me/api/portraits/women/3.jpg"
    }
];

const Testimonials = () => {
    return (
        <section className="py-24 bg-white dark:bg-black overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee-900 dark:text-coffee-50 mb-4">
                        What People Say
                    </h2>
                </motion.div>

                <div className="flex flex-col md:flex-row gap-8 justify-center">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="bg-coffee-50 dark:bg-coffee-900 p-8 rounded-2xl shadow-lg border border-coffee-100 dark:border-coffee-800 flex-1 relative"
                        >
                            <Quote className="absolute top-6 right-6 text-coffee-200 dark:text-coffee-800 w-12 h-12" />
                            <p className="text-coffee-700 dark:text-coffee-300 mb-6 italic relative z-10">"{t.text}"</p>
                            <div className="flex items-center gap-4">
                                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                                <div>
                                    <h4 className="font-serif font-bold text-coffee-900 dark:text-coffee-50">{t.name}</h4>
                                    <span className="text-xs text-coffee-500 uppercase tracking-wider">{t.role}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
