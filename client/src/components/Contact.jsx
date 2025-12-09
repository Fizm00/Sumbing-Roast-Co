import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState(null); // null, 'loading', 'success', 'error'

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        try {
            await axios.post('http://localhost:5000/api/contact', formData);
            setStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
            setTimeout(() => setStatus(null), 5000);
        } catch (err) {
            console.error(err);
            setStatus('error');
            setTimeout(() => setStatus(null), 5000);
        }
    };

    return (
        <section id="contact" className="py-24 bg-coffee-50 dark:bg-coffee-950 relative">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none" />

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-coffee-600 dark:text-coffee-400 font-medium tracking-widest uppercase text-sm mb-2 block">Get in Touch</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee-900 dark:text-coffee-50">
                        Contact Us
                    </h2>
                </motion.div>

                <motion.form
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    onSubmit={handleSubmit}
                    className="bg-white dark:bg-coffee-900 p-8 md:p-12 rounded-3xl shadow-xl border border-coffee-100 dark:border-coffee-800"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium text-coffee-700 dark:text-coffee-300">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-xl bg-coffee-50 dark:bg-coffee-800 border border-coffee-200 dark:border-coffee-700 focus:outline-none focus:ring-2 focus:ring-coffee-500 transition-all"
                                placeholder="John Doe"
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-coffee-700 dark:text-coffee-300">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-xl bg-coffee-50 dark:bg-coffee-800 border border-coffee-200 dark:border-coffee-700 focus:outline-none focus:ring-2 focus:ring-coffee-500 transition-all"
                                placeholder="john@example.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-2 mb-6">
                        <label htmlFor="subject" className="text-sm font-medium text-coffee-700 dark:text-coffee-300">Subject</label>
                        <input
                            type="text"
                            id="subject"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl bg-coffee-50 dark:bg-coffee-800 border border-coffee-200 dark:border-coffee-700 focus:outline-none focus:ring-2 focus:ring-coffee-500 transition-all"
                            placeholder="Inquiry about..."
                        />
                    </div>

                    <div className="space-y-2 mb-8">
                        <label htmlFor="message" className="text-sm font-medium text-coffee-700 dark:text-coffee-300">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            rows={5}
                            className="w-full px-4 py-3 rounded-xl bg-coffee-50 dark:bg-coffee-800 border border-coffee-200 dark:border-coffee-700 focus:outline-none focus:ring-2 focus:ring-coffee-500 transition-all resize-none"
                            placeholder="Your message here..."
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={status === 'loading' || status === 'success'}
                        className="w-full py-4 bg-coffee-600 hover:bg-coffee-700 text-white rounded-xl font-bold tracking-wide transition-all shadow-lg shadow-coffee-500/30 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {status === 'loading' ? (
                            <span>Sending...</span>
                        ) : status === 'success' ? (
                            <>
                                <CheckCircle size={20} />
                                <span>Message Sent!</span>
                            </>
                        ) : status === 'error' ? (
                            <>
                                <AlertCircle size={20} />
                                <span>Failed. Try Again.</span>
                            </>
                        ) : (
                            <>
                                <Send size={20} />
                                <span>Send Message</span>
                            </>
                        )}
                    </button>
                </motion.form>
            </div>
        </section>
    );
};

export default Contact;
