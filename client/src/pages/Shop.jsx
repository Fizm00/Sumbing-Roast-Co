import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { ShoppingBag, Star, Search, Coffee, Filter } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product, index }) => {
    const { addToCart } = useCart();

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="group relative bg-white/80 dark:bg-coffee-900/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg border border-coffee-100 dark:border-coffee-800 hover:shadow-2xl hover:shadow-coffee-500/20 transition-all duration-300 transform hover:-translate-y-2"
        >
            <div className="relative h-64 overflow-hidden">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-coffee-800 dark:text-coffee-100">
                    {product.roastLevel}
                </div>
            </div>

            <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-xl font-serif font-bold text-coffee-900 dark:text-coffee-50 mb-1">{product.name}</h3>
                        <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={14} className="fill-accent-gold text-yellow-500" />
                            ))}
                        </div>
                    </div>
                    <span className="text-2xl font-bold text-coffee-600 dark:text-coffee-400">${product.price}</span>
                </div>

                <p className="text-coffee-600 dark:text-coffee-300 text-sm mb-6 line-clamp-2">
                    {product.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                    {product.tastingNotes && product.tastingNotes.map((note, i) => (
                        <span key={i} className="text-xs px-2 py-1 bg-coffee-100 dark:bg-coffee-800 text-coffee-800 dark:text-coffee-200 rounded-md">
                            {note}
                        </span>
                    ))}
                </div>

                <button
                    onClick={() => addToCart(product)}
                    className="w-full py-3 bg-coffee-800 dark:bg-coffee-700 hover:bg-coffee-700 dark:hover:bg-coffee-600 text-white rounded-xl flex items-center justify-center gap-2 transition-colors font-medium"
                >
                    <ShoppingBag size={18} />
                    Add to Cart
                </button>
            </div>
        </motion.div>
    );
};

// Animated Background Blob
import AnimatedBackground from '../components/AnimatedBackground';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('All');

    // Fallback data
    const fallbackProducts = [
        {
            _id: '507f1f77bcf86cd799439011',
            name: 'Arabica Sindoro',
            description: 'Grown on the slopes of Mount Sindoro, featuring bright acidity and citrus notes.',
            price: 15.00,
            image: 'https://images.unsplash.com/photo-1559525839-4f34240be8b5?q=80&w=800&auto=format&fit=crop',
            roastLevel: 'Medium',
            tastingNotes: ['Citrus', 'Floral', 'Caramel']
        },
        {
            _id: '507f1f77bcf86cd799439012',
            name: 'Robusta Temanggung',
            description: 'Full-bodied with a chocolaty aroma, perfect for espresso blends.',
            price: 12.50,
            image: 'https://images.unsplash.com/photo-1610632380989-680fe40816c6?q=80&w=800&auto=format&fit=crop',
            roastLevel: 'Dark',
            tastingNotes: ['Chocolate', 'Nutty', 'Bold']
        },
        {
            _id: '507f1f77bcf86cd799439013',
            name: 'Peaberry Reserve',
            description: 'Rare single-bean coffee cherries, offering a complex and concentrated flavor profile.',
            price: 20.00,
            image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?q=80&w=800&auto=format&fit=crop',
            roastLevel: 'Light',
            tastingNotes: ['Berries', 'Honey', 'Spices']
        },
        {
            _id: '507f1f77bcf86cd799439014',
            name: 'Java Mocha',
            description: 'A classic blend with deep earthy tones and a smooth finish.',
            price: 14.00,
            image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop',
            roastLevel: 'Medium-Dark',
            tastingNotes: ['Earth', 'Spice', 'Cocoa']
        },
        {
            _id: '507f1f77bcf86cd799439015',
            name: 'Sumatra Mandheling',
            description: 'Syrupy body with hints of chocolate and brown sugar.',
            price: 16.50,
            image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop',
            roastLevel: 'Dark',
            tastingNotes: ['Chocolate', 'Brown Sugar', 'Herbal']
        },
        {
            _id: '507f1f77bcf86cd799439016',
            name: 'Bali Blue Moon',
            description: 'Smooth body with chocolate and vanilla bean notes.',
            price: 18.00,
            image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop',
            roastLevel: 'Medium',
            tastingNotes: ['Vanilla', 'Chocolate', 'Nutmeg']
        }
    ];

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/products');
                if (res.data.length > 0) {
                    setProducts(res.data);
                } else {
                    setProducts(fallbackProducts);
                }
            } catch (err) {
                setProducts(fallbackProducts);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filter === 'All' || product.roastLevel.includes(filter);
        return matchesSearch && matchesFilter;
    });

    const categories = ['All', 'Light', 'Medium', 'Dark'];

    return (
        <div className="min-h-screen bg-coffee-50 dark:bg-black pt-28 pb-12 px-6 relative overflow-hidden">
            <AnimatedBackground />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Hero / Header Section */}
                <div className="text-center mb-16 space-y-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center justify-center p-3 rounded-full bg-white dark:bg-coffee-900 shadow-sm mb-4"
                    >
                        <Coffee className="text-coffee-600 dark:text-coffee-400 mr-2" size={20} />
                        <span className="text-sm font-bold tracking-widest uppercase text-coffee-800 dark:text-coffee-200">Premium Selection</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-serif font-bold text-coffee-900 dark:text-coffee-50"
                    >
                        The Coffee Shop
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-coffee-600 dark:text-coffee-400 max-w-2xl mx-auto"
                    >
                        Curated beans from the finest harvests in Temanggung. Experience the authentic taste of Indonesian heritage.
                    </motion.p>
                </div>

                {/* Why Choose Us Features */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    <div className="bg-white/60 dark:bg-coffee-900/60 backdrop-blur-sm p-6 rounded-2xl border border-coffee-100 dark:border-coffee-800 text-center">
                        <div className="w-12 h-12 bg-coffee-100 dark:bg-coffee-800 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Coffee className="text-coffee-600 dark:text-coffee-400" size={24} />
                        </div>
                        <h3 className="font-serif font-bold text-lg text-coffee-900 dark:text-coffee-50 mb-2">Artisan Roasted</h3>
                        <p className="text-sm text-coffee-600 dark:text-coffee-400">Small batch roasting ensures peak flavor and freshness in every bag.</p>
                    </div>
                    <div className="bg-white/60 dark:bg-coffee-900/60 backdrop-blur-sm p-6 rounded-2xl border border-coffee-100 dark:border-coffee-800 text-center">
                        {/* Using Star as a placeholder icon for Quality */}
                        <div className="w-12 h-12 bg-coffee-100 dark:bg-coffee-800 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Star className="text-coffee-600 dark:text-coffee-400" size={24} />
                        </div>
                        <h3 className="font-serif font-bold text-lg text-coffee-900 dark:text-coffee-50 mb-2">Direct Trade</h3>
                        <p className="text-sm text-coffee-600 dark:text-coffee-400">We partner directly with farmers in Temanggung to ensure fair wages.</p>
                    </div>
                    <div className="bg-white/60 dark:bg-coffee-900/60 backdrop-blur-sm p-6 rounded-2xl border border-coffee-100 dark:border-coffee-800 text-center">
                        <div className="w-12 h-12 bg-coffee-100 dark:bg-coffee-800 rounded-full flex items-center justify-center mx-auto mb-4">
                            <ShoppingBag className="text-coffee-600 dark:text-coffee-400" size={24} />
                        </div>
                        <h3 className="font-serif font-bold text-lg text-coffee-900 dark:text-coffee-50 mb-2">Fast Shipping</h3>
                        <p className="text-sm text-coffee-600 dark:text-coffee-400">Orders shipped within 24 hours to guarantee the freshest delivery.</p>
                    </div>
                </div>

                {/* Filters & Search */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 bg-white/50 dark:bg-coffee-900/50 backdrop-blur-md p-4 rounded-2xl border border-coffee-100 dark:border-coffee-800">
                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${filter === cat
                                    ? 'bg-coffee-800 text-white shadow-lg shadow-coffee-500/30'
                                    : 'bg-white dark:bg-coffee-800 text-coffee-600 dark:text-coffee-400 hover:bg-coffee-100 dark:hover:bg-coffee-700'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full md:w-auto">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-coffee-400" size={20} />
                        <input
                            type="text"
                            placeholder="Find your flavor..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full md:w-80 pl-12 pr-4 py-3 bg-white dark:bg-coffee-900 border border-coffee-200 dark:border-coffee-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-coffee-500 transition-all text-coffee-900 dark:text-coffee-100 placeholder:text-coffee-300"
                        />
                    </div>
                </div>

                {/* Product Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {filteredProducts.map((product, index) => (
                        <ProductCard key={product._id} product={product} index={index} />
                    ))}
                </motion.div>

                {filteredProducts.length === 0 && (
                    <div className="text-center py-20 bg-white/50 dark:bg-coffee-900/50 rounded-3xl backdrop-blur-sm border border-dashed border-coffee-300 dark:border-coffee-700">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-coffee-100 dark:bg-coffee-800 mb-4">
                            <Filter className="text-coffee-400" size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-coffee-900 dark:text-coffee-50">No coffees found</h3>
                        <p className="text-coffee-500 dark:text-coffee-400">Try adjusting your filters or search terms.</p>
                        <button
                            onClick={() => { setFilter('All'); setSearchTerm(''); }}
                            className="mt-4 text-coffee-600 dark:text-coffee-300 font-bold underline"
                        >
                            Clear all filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Shop;
