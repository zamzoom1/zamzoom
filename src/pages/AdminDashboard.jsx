import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingBag, FileText } from 'lucide-react';

const AdminDashboard = () => {
    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Admin Dashboard</h1>

            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                <div style={{ backgroundColor: 'var(--surface)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                    <div className="flex items-center gap-4 mb-4">
                        <div style={{ padding: '1rem', backgroundColor: '#e0f2fe', borderRadius: '50%', color: '#0284c7' }}>
                            <ShoppingBag size={24} />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '600' }}>Total Sales</h3>
                            <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>₹12,500</p>
                        </div>
                    </div>
                </div>

                <div style={{ backgroundColor: 'var(--surface)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                    <div className="flex items-center gap-4 mb-4">
                        <div style={{ padding: '1rem', backgroundColor: '#dcfce7', borderRadius: '50%', color: '#16a34a' }}>
                            <Package size={24} />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '600' }}>Total Orders</h3>
                            <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>45</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid mt-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <Link to="/admin/orders" className="btn btn-outline" style={{ justifyContent: 'flex-start', gap: '0.5rem' }}>
                    <Package size={20} /> Manage Orders
                </Link>
                <Link to="/admin/products" className="btn btn-outline" style={{ justifyContent: 'flex-start', gap: '0.5rem' }}>
                    <LayoutDashboard size={20} /> Manage Products
                </Link>
                <Link to="/admin/logs" className="btn btn-outline" style={{ justifyContent: 'flex-start', gap: '0.5rem' }}>
                    <FileText size={20} /> View Logs
                </Link>
            </div>
        </div>
    );
};

export default AdminDashboard;
