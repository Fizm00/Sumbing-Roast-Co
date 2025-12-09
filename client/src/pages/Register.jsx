import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Coffee, ArrowRight, Eye, EyeOff } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (password.length < 6) {
                setError('Password must be at least 6 characters long');
                return;
            }
            if (!/[A-Z]/.test(password)) {
                setError('Password must contain at least one uppercase letter');
                return;
            }
            await register(name, email, password);
            navigate('/shop');
        } catch (err) {
            setError('Registration failed. Try again.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-coffee-50 dark:bg-black p-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-coffee-500/20 rounded-full blur-[100px]" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md bg-white dark:bg-coffee-900 p-8 rounded-3xl shadow-2xl border border-coffee-100 dark:border-coffee-800 relative z-10"
            >
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-coffee-100 dark:bg-coffee-800 mb-6">
                        <Coffee className="w-8 h-8 text-coffee-600 dark:text-coffee-300" />
                    </div>
                    <h2 className="text-3xl font-serif font-bold text-coffee-900 dark:text-coffee-50">Join Us</h2>
                    <p className="text-coffee-500 dark:text-coffee-400 mt-2">Create your account to order</p>
                </div>

                {error && (
                    <div className="bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 p-4 rounded-xl mb-6 text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-coffee-700 dark:text-coffee-300">Full Name</label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-coffee-50 dark:bg-coffee-800 border border-coffee-200 dark:border-coffee-700 focus:outline-none focus:ring-2 focus:ring-coffee-500 transition-all text-coffee-900 dark:text-coffee-100"
                            placeholder="John Doe"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-coffee-700 dark:text-coffee-300">Email Address</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-coffee-50 dark:bg-coffee-800 border border-coffee-200 dark:border-coffee-700 focus:outline-none focus:ring-2 focus:ring-coffee-500 transition-all text-coffee-900 dark:text-coffee-100"
                            placeholder="name@example.com"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-coffee-700 dark:text-coffee-300">Password</label>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl bg-coffee-50 dark:bg-coffee-800 border border-coffee-200 dark:border-coffee-700 focus:outline-none focus:ring-2 focus:ring-coffee-500 transition-all text-coffee-900 dark:text-coffee-100 pr-12"
                                placeholder="••••••••"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-coffee-500 hover:text-coffee-700 dark:text-coffee-400 dark:hover:text-coffee-200"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                        <p className="text-xs text-coffee-500 dark:text-coffee-400 mt-1">Must be at least 6 characters & 1 uppercase letter</p>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 bg-coffee-600 hover:bg-coffee-700 text-white rounded-xl font-bold tracking-wide transition-all shadow-lg shadow-coffee-500/30 flex items-center justify-center gap-2 group"
                    >
                        <span>Create Account</span>
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>

                <p className="mt-8 text-center text-sm text-coffee-600 dark:text-coffee-400">
                    Already have an account?{' '}
                    <Link to="/login" className="font-bold text-coffee-800 dark:text-coffee-200 hover:underline">
                        Sign in
                    </Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Register;
