import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, Package, User, MapPin } from 'lucide-react';

const MOCK_USER_ORDERS = [
    { id: 'ORD001', total: 1500, status: 'Pending', date: '2023-10-25', items: ['Organic Honey', 'Raw Almonds'] },
];

const UserDashboard = () => {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 1.5rem' }}>
            <div className="flex justify-between items-center mb-8">
                <h1 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--secondary)' }}>My Account</h1>
                <button
                    onClick={handleLogout}
                    className="btn btn-outline"
                    style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', gap: '0.5rem', borderColor: 'var(--error)', color: 'var(--error)' }}
                >
                    <LogOut size={18} /> Logout
                </button>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Profile Card */}
                <div style={{
                    backgroundColor: 'var(--surface)', padding: '2rem',
                    borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)',
                    boxShadow: 'var(--shadow-sm)', height: 'fit-content'
                }}>
                    <div className="flex items-center gap-4 mb-6">
                        <div style={{
                            width: '60px', height: '60px', borderRadius: '50%',
                            backgroundColor: 'var(--primary-light)', color: 'var(--primary)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <User size={32} />
                        </div>
                        <div>
                            <h3 style={{ fontWeight: '600', fontSize: '1.1rem' }}>Hello, User</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{currentUser?.email}</p>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'flex-start', gap: '0.75rem', border: 'none', backgroundColor: 'var(--surface-alt)' }}>
                            <Package size={20} /> My Orders
                        </button>
                        <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'flex-start', gap: '0.75rem', border: 'none' }}>
                            <MapPin size={20} /> Saved Addresses
                        </button>
                    </div>
                </div>

                {/* Orders Section */}
                <div style={{ gridColumn: 'span 2' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>Recent Orders</h2>
                    <div className="flex flex-col gap-4">
                        {MOCK_USER_ORDERS.map(order => (
                            <div key={order.id} style={{
                                backgroundColor: 'var(--surface)', padding: '1.5rem',
                                borderRadius: 'var(--radius-md)', border: '1px solid var(--border)',
                                transition: 'transform 0.2s'
                            }}>
                                <div className="flex justify-between mb-3 pb-3 border-b border-gray-100">
                                    <div>
                                        <span style={{ fontWeight: 'bold', display: 'block' }}>Order #{order.id}</span>
                                        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{order.date}</span>
                                    </div>
                                    <span style={{
                                        padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.85rem', fontWeight: '500',
                                        backgroundColor: '#FEF3C7', color: '#D97706', height: 'fit-content'
                                    }}>
                                        {order.status}
                                    </span>
                                </div>

                                <div className="mb-3">
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                                        {order.items.join(', ')}
                                    </p>
                                </div>

                                <div className="flex justify-between items-center pt-2">
                                    <span style={{ fontWeight: '700', fontSize: '1.1rem' }}>₹{order.total}</span>
                                    <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                                        Track Order
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;
