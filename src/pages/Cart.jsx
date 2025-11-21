import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus } from 'lucide-react';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, total } = useCart();

    if (cart.length === 0) {
        return (
            <div className="container text-center" style={{ padding: '4rem 1rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>Your cart is empty</h2>
                <Link to="/shop" className="btn btn-primary">Start Shopping</Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Shopping Cart</h1>

            <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div className="cart-items">
                    {cart.map(item => (
                        <div key={item.id} style={{
                            display: 'flex', gap: '1rem', padding: '1rem',
                            borderBottom: '1px solid var(--border)',
                            alignItems: 'center'
                        }}>
                            <div style={{ width: '80px', height: '80px', backgroundColor: '#f3f4f6', borderRadius: 'var(--radius-md)' }}></div>

                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontWeight: '600' }}>{item.name}</h3>
                                <p style={{ color: 'var(--primary)', fontWeight: 'bold' }}>₹{item.price}</p>
                            </div>

                            <div className="flex items-center gap-2">
                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ padding: '0.25rem' }}><Minus size={16} /></button>
                                <span style={{ width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ padding: '0.25rem' }}><Plus size={16} /></button>
                            </div>

                            <button onClick={() => removeFromCart(item.id)} style={{ color: 'var(--error)' }}>
                                <Trash2 size={20} />
                            </button>
                        </div>
                    ))}
                </div>

                <div style={{
                    backgroundColor: 'var(--surface)', padding: '1.5rem',
                    borderRadius: 'var(--radius-lg)', height: 'fit-content',
                    border: '1px solid var(--border)'
                }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Order Summary</h3>
                    <div className="flex justify-between mb-4">
                        <span>Subtotal</span>
                        <span>₹{total}</span>
                    </div>
                    <div className="flex justify-between mb-4" style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>
                        <span>Total</span>
                        <span>₹{total}</span>
                    </div>
                    <Link to="/checkout" className="btn btn-primary" style={{ width: '100%' }}>
                        Proceed to Checkout
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Cart;
