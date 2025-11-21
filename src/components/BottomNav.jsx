import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Grid, ShoppingCart, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const BottomNav = () => {
    const location = useLocation();
    const { cart } = useCart();
    const { currentUser } = useAuth();
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    const isActive = (path) => location.pathname === path;

    return (
        <div className="md:hidden" style={{
            position: 'fixed', bottom: 0, left: 0, right: 0,
            backgroundColor: 'white',
            borderTop: '1px solid var(--border)',
            display: 'flex', justifyContent: 'space-around', alignItems: 'center',
            padding: '0.5rem 0',
            zIndex: 1000,
            boxShadow: '0 -2px 10px rgba(0,0,0,0.05)'
        }}>
            <NavItem to="/" icon={<Home size={24} />} label="Home" active={isActive('/')} />
            <NavItem to="/shop" icon={<Grid size={24} />} label="Categories" active={isActive('/shop')} />

            <Link to="/cart" style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                color: isActive('/cart') ? 'var(--primary)' : 'var(--text-muted)',
                textDecoration: 'none', position: 'relative'
            }}>
                <div style={{ position: 'relative' }}>
                    <ShoppingCart size={24} />
                    {cartCount > 0 && (
                        <span style={{
                            position: 'absolute', top: '-5px', right: '-8px',
                            backgroundColor: '#ef4444', color: 'white',
                            fontSize: '0.7rem', fontWeight: 'bold',
                            width: '16px', height: '16px', borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            {cartCount}
                        </span>
                    )}
                </div>
                <span style={{ fontSize: '0.7rem', marginTop: '2px' }}>Cart</span>
            </Link>

            <NavItem
                to={currentUser ? "/dashboard" : "/login"}
                icon={<User size={24} />}
                label="Account"
                active={isActive('/dashboard') || isActive('/login')}
            />
        </div>
    );
};

const NavItem = ({ to, icon, label, active }) => (
    <Link to={to} style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        color: active ? 'var(--primary)' : 'var(--text-muted)',
        textDecoration: 'none'
    }}>
        {icon}
        <span style={{ fontSize: '0.7rem', marginTop: '2px' }}>{label}</span>
    </Link>
);

export default BottomNav;
