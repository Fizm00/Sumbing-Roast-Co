import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Save, ArrowLeft, LogOut } from 'lucide-react';
import AnimatedBackground from '../components/AnimatedBackground';

const Profile = () => {
    const { user, updateProfile, logout } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            setName(user.name);
            setEmail(user.email);
        }
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus('');
        try {
            await updateProfile(name, email);
            setStatus('success');
            setTimeout(() => setStatus(''), 2000);
        } catch (err) {
            setStatus('error');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-coffee-50 dark:bg-black pt-28 pb-12 px-6 relative overflow-hidden">
            <AnimatedBackground />

            <div className="max-w-2xl mx-auto relative z-10">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-coffee-600 dark:text-coffee-400 mb-8 hover:text-coffee-900 dark:hover:text-coffee-200 transition-colors"
                >
                    <ArrowLeft size={20} /> Back
                </button>

                <div className="bg-white/80 dark:bg-coffee-900/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-coffee-100 dark:border-coffee-800">
                    <div className="text-center mb-10">
                        <div className="w-24 h-24 bg-coffee-100 dark:bg-coffee-800 rounded-full flex items-center justify-center mx-auto mb-4">
                            <User size={40} className="text-coffee-600 dark:text-coffee-400" />
                        </div>
                        <h1 className="text-3xl font-serif font-bold text-coffee-900 dark:text-coffee-50">My Profile</h1>
                        <p className="text-coffee-600 dark:text-coffee-400">Manage your account settings</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-coffee-700 dark:text-coffee-300 flex items-center gap-2">
                                <User size={16} /> Full Name
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-coffee-950 border border-coffee-200 dark:border-coffee-700 focus:ring-2 focus:ring-coffee-500 outline-none transition-all text-coffee-900 dark:text-coffee-100"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-coffee-700 dark:text-coffee-300 flex items-center gap-2">
                                <Mail size={16} /> Email Address
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-coffee-950 border border-coffee-200 dark:border-coffee-700 focus:ring-2 focus:ring-coffee-500 outline-none transition-all text-coffee-900 dark:text-coffee-100"
                                required
                            />
                        </div>

                        {status === 'success' && (
                            <div className="p-3 bg-green-100 text-green-700 rounded-xl text-center text-sm font-medium animate-pulse">
                                Profile updated successfully!
                            </div>
                        )}

                        {status === 'error' && (
                            <div className="p-3 bg-red-100 text-red-700 rounded-xl text-center text-sm font-medium">
                                Failed to update profile. Try again.
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-coffee-600 hover:bg-coffee-700 text-white rounded-xl font-bold transition-all transform active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-coffee-500/30"
                        >
                            <Save size={20} />
                            {loading ? 'Saving...' : 'Save Changes'}
                        </button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-coffee-100 dark:border-coffee-800">
                        <button
                            onClick={handleLogout}
                            className="w-full py-3 border-2 border-red-100 dark:border-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                        >
                            <LogOut size={20} />
                            Log Out
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
