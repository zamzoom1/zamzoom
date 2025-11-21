import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    // Calculate discount if originalPrice exists
    const hasDiscount = product.originalPrice && product.originalPrice > product.price;
    const discountPercentage = hasDiscount
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    return (
        <div className="product-card" style={{
            backgroundColor: 'var(--surface)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-sm)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            position: 'relative',
            border: '1px solid var(--border)',
            height: '100%', display: 'flex', flexDirection: 'column'
        }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
            }}
        >
            <Link to={`/product/${product.id}`} style={{ display: 'block', position: 'relative' }}>
                <div style={{
                    height: '180px',
                    backgroundColor: '#F3F4F6',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    position: 'relative'
                }}>
                    {/* Placeholder for image */}
                    <span style={{ color: 'var(--text-muted)', fontWeight: '500' }}>{product.name}</span>

                    {/* Discount Badge */}
                    {hasDiscount && (
                        <span style={{
                            position: 'absolute', top: '10px', left: '10px',
                            backgroundColor: '#10B981', color: 'white',
                            padding: '0.25rem 0.5rem', borderRadius: '4px',
                            fontSize: '0.7rem', fontWeight: 'bold'
                        }}>
                            {discountPercentage}% OFF
                        </span>
                    )}
                </div>
            </Link>

            <div style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ marginBottom: '0.5rem' }}>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', textTransform: 'capitalize', marginBottom: '4px' }}>{product.category}</p>
                    <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <h3 style={{
                            fontSize: '1rem', fontWeight: '600', lineHeight: '1.4', marginBottom: '0.25rem',
                            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'
                        }}>{product.name}</h3>
                    </Link>
                </div>

                <div className="mt-auto">
                    <div className="flex items-center gap-2 mb-3">
                        <span style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)' }}>₹{product.price}</span>
                        {hasDiscount && (
                            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>₹{product.originalPrice}</span>
                        )}
                    </div>

                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            addToCart(product);
                        }}
                        style={{
                            backgroundColor: 'var(--primary)',
                            color: 'white',
                            width: '100%', padding: '0.5rem',
                            borderRadius: 'var(--radius-sm)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                            fontWeight: '600', fontSize: '0.9rem',
                            transition: 'background-color 0.2s'
                        }}
                    >
                        <ShoppingCart size={16} /> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
