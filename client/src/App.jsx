import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Shop from './pages/Shop';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Checkout from './pages/Checkout';

// Context
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import CartDrawer from './components/Ecommerce/CartDrawer';
import PrivateRoute from './components/PrivateRoute';

// Home Component that contains the scrollable sections
const Home = () => (
    <>
        <Hero />
        <About />
        <Products />
        <Gallery />
        <Testimonials />
        <Contact />
    </>
);

function App() {
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        // Check system preference on load
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            setDarkMode(true);
        }
    }, []);

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    const toggleTheme = () => {
        setDarkMode(!darkMode);
    };

    return (
        <Router>
            <AuthProvider>
                <CartProvider>
                    <Layout darkMode={darkMode} toggleTheme={toggleTheme}>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/shop" element={<Shop />} />
                            <Route path="/dashboard" element={
                                <PrivateRoute>
                                    <Dashboard />
                                </PrivateRoute>
                            } />
                            <Route path="/profile" element={
                                <PrivateRoute>
                                    <Profile />
                                </PrivateRoute>
                            } />
                            <Route path="/checkout" element={
                                <PrivateRoute>
                                    <Checkout />
                                </PrivateRoute>
                            } />
                        </Routes>
                        <CartDrawer />
                    </Layout>
                </CartProvider>
            </AuthProvider>
        </Router>
    );
}

export default App;
