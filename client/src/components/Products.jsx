import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { ShoppingBag, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product, index }) => {
    const { addToCart } = useCart();

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative bg-white dark:bg-coffee-900 rounded-3xl overflow-hidden shadow-lg border border-coffee-100 dark:border-coffee-800 hover:shadow-2xl hover:shadow-coffee-500/20 transition-all duration-300 transform hover:-translate-y-2"
        >
            <div className="relative h-64 overflow-hidden">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-coffee-800 dark:text-coffee-100">
                    {product.roastLevel} Roast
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

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fallback data if API fails or backend not running yet
    const fallbackProducts = [
        {
            _id: '1',
            name: 'Arabica Sindoro',
            description: 'Grown on the slopes of Mount Sindoro, featuring bright acidity and citrus notes.',
            price: 15.00,
            image: 'https://images.unsplash.com/photo-1559525839-4f34240be8b5?q=80&w=800&auto=format&fit=crop',
            roastLevel: 'Medium',
            tastingNotes: ['Citrus', 'Floral', 'Caramel']
        },
        {
            _id: '2',
            name: 'Robusta Temanggung',
            description: 'Full-bodied with a chocolaty aroma, perfect for espresso blends.',
            price: 12.50,
            image: 'https://images.unsplash.com/photo-1610632380989-680fe40816c6?q=80&w=800&auto=format&fit=crop',
            roastLevel: 'Dark',
            tastingNotes: ['Chocolate', 'Nutty', 'Bold']
        },
        {
            _id: '3',
            name: 'Peaberry Reserve',
            description: 'Rare single-bean coffee cherries, offering a complex and concentrated flavor profile.',
            price: 20.00,
            image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?q=80&w=800&auto=format&fit=crop',
            roastLevel: 'Light',
            tastingNotes: ['Berries', 'Honey', 'Spices']
        }
    ];

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // Updated to point to backend, but handle errors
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

    return (
        <section id="products" className="py-24 bg-white dark:bg-black relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-serif font-bold text-coffee-900 dark:text-coffee-50 mb-4"
                    >
                        Our Signature Beans
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-coffee-600 dark:text-coffee-400 max-w-2xl mx-auto"
                    >
                        Discover the rich flavors of Temanggung. From the bright acidity of Arabica to the bold body of Robusta.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product, index) => (
                        <ProductCard key={product._id} product={product} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Products;
