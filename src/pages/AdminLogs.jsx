import React from 'react';
import { Link } from 'react-router-dom';

const MOCK_LOGS = [
    { id: 1, action: 'Order Placed', details: 'Order #ORD004 placed by Alice', timestamp: '2023-10-25 10:30 AM' },
    { id: 2, action: 'Product Updated', details: 'Price of Organic Honey updated', timestamp: '2023-10-25 09:15 AM' },
    { id: 3, action: 'Login', details: 'Admin user logged in', timestamp: '2023-10-25 09:00 AM' },
];

const AdminLogs = () => {
    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <div className="flex justify-between items-center mb-4">
                <h1 style={{ fontSize: '2rem' }}>System Logs</h1>
                <Link to="/admin" className="btn btn-outline">Back to Dashboard</Link>
            </div>

            <div style={{ backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                {MOCK_LOGS.map(log => (
                    <div key={log.id} style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>
                        <div className="flex justify-between mb-1">
                            <span style={{ fontWeight: 'bold' }}>{log.action}</span>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{log.timestamp}</span>
                        </div>
                        <p style={{ color: 'var(--text-main)' }}>{log.details}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminLogs;
