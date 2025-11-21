import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { cart } = useCart();
    const { currentUser } = useAuth();
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/shop?search=${encodeURIComponent(searchTerm)}`);
        }
    };

    return (
        <nav style={{
            position: 'sticky', top: 0, zIndex: 100,
            backgroundColor: 'white',
            boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
            padding: '0.75rem 0'
        }}>
            <div className="container">
                <div className="flex items-center gap-4 justify-between">
                    {/* Logo */}
                    <Link to="/" className="logo" style={{
                        fontSize: '1.5rem', fontWeight: '800',
                        color: 'var(--primary)', letterSpacing: '-0.02em',
                        fontStyle: 'italic', flexShrink: 0
                    }}>
                        Zamzom
                    </Link>

                    {/* Search Bar - Flexible Width */}
                    <form onSubmit={handleSearch} style={{
                        flex: 1, maxWidth: '600px', position: 'relative',
                        display: 'flex', alignItems: 'center'
                    }}>
                        <div style={{
                            backgroundColor: '#f0f5ff',
                            borderRadius: '8px',
                            width: '100%',
                            display: 'flex', alignItems: 'center',
                            padding: '0.5rem 1rem'
                        }}>
                            <Search size={18} color="#717478" style={{ marginRight: '0.75rem' }} />
                            <input
                                type="text"
                                placeholder="Search for products, brands and more"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{
                                    border: 'none', background: 'transparent',
                                    width: '100%', outline: 'none', fontSize: '0.95rem',
                                    color: '#333'
                                }}
                            />
                        </div>
                    </form>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center gap-6">
                        <Link to={currentUser ? "/dashboard" : "/login"} className="flex items-center gap-2 font-medium hover:text-primary transition-colors">
                            <User size={20} />
                            <span>{currentUser ? "Account" : "Login"}</span>
                        </Link>

                        <Link to="/cart" className="flex items-center gap-2 font-medium hover:text-primary transition-colors">
                            <div style={{ position: 'relative' }}>
                                <ShoppingCart size={20} />
                                {cartCount > 0 && (
                                    <span style={{
                                        position: 'absolute', top: '-8px', right: '-8px',
                                        backgroundColor: '#ef4444', color: 'white',
                                        borderRadius: '50%', width: '16px', height: '16px',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: '0.7rem', fontWeight: 'bold'
                                    }}>{cartCount}</span>
                                )}
                            </div>
                            <span>Cart</span>
                        </Link>
                    </div>

                    {/* Mobile Cart Icon (Header only shows Cart on mobile, other nav is bottom) */}
                    <Link to="/cart" className="md:hidden relative p-2">
                        <ShoppingCart size={24} color="var(--text-main)" />
                        {cartCount > 0 && (
                            <span style={{
                                position: 'absolute', top: '0', right: '0',
                                backgroundColor: '#ef4444', color: 'white',
                                borderRadius: '50%', width: '16px', height: '16px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '0.7rem', fontWeight: 'bold'
                            }}>{cartCount}</span>
                        )}
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
