import React from 'react';
import { Link } from 'react-router-dom';

const MOCK_ORDERS = [
    { id: 'ORD001', customer: 'John Doe', total: 1500, status: 'Pending', date: '2023-10-25' },
    { id: 'ORD002', customer: 'Jane Smith', total: 2200, status: 'Shipped', date: '2023-10-24' },
    { id: 'ORD003', customer: 'Bob Johnson', total: 800, status: 'Delivered', date: '2023-10-23' },
];

const AdminOrders = () => {
    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <div className="flex justify-between items-center mb-4">
                <h1 style={{ fontSize: '2rem' }}>Orders</h1>
                <Link to="/admin" className="btn btn-outline">Back to Dashboard</Link>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                    <thead style={{ backgroundColor: '#f3f4f6' }}>
                        <tr>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Order ID</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Customer</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Date</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Total</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Status</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_ORDERS.map(order => (
                            <tr key={order.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '1rem' }}>{order.id}</td>
                                <td style={{ padding: '1rem' }}>{order.customer}</td>
                                <td style={{ padding: '1rem' }}>{order.date}</td>
                                <td style={{ padding: '1rem' }}>₹{order.total}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.5rem', borderRadius: '999px', fontSize: '0.875rem',
                                        backgroundColor: order.status === 'Delivered' ? '#dcfce7' : order.status === 'Shipped' ? '#e0f2fe' : '#fef9c3',
                                        color: order.status === 'Delivered' ? '#16a34a' : order.status === 'Shipped' ? '#0284c7' : '#ca8a04'
                                    }}>
                                        {order.status}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <button className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}>View</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminOrders;
