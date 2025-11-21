import React, { useState } from 'react';

const TrackOrder = () => {
    const [orderId, setOrderId] = useState('');
    const [status, setStatus] = useState(null);

    const handleTrack = (e) => {
        e.preventDefault();
        // Mock tracking logic
        if (orderId) {
            setStatus({
                id: orderId,
                status: 'In Transit',
                location: 'New Delhi Hub',
                expectedDelivery: '2023-10-28'
            });
        }
    };

    return (
        <div className="container" style={{ padding: '4rem 1rem', maxWidth: '600px' }}>
            <h1 className="text-center" style={{ fontSize: '2rem', marginBottom: '2rem' }}>Track Your Order</h1>

            <form onSubmit={handleTrack} className="flex gap-2 mb-8">
                <input
                    type="text"
                    placeholder="Enter Order ID"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    required
                    style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}
                />
                <button className="btn btn-primary">Track</button>
            </form>

            {status && (
                <div style={{
                    backgroundColor: 'var(--surface)', padding: '2rem',
                    borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)',
                    textAlign: 'center'
                }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Order Status: {status.status}</h3>
                    <p style={{ marginBottom: '0.5rem' }}>Current Location: {status.location}</p>
                    <p style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Expected Delivery: {status.expectedDelivery}</p>

                    <div style={{ marginTop: '2rem' }}>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Shipped via India Post</p>
                        <a href="https://www.indiapost.gov.in/_layouts/15/dop.portal.tracking/trackconsignment.aspx" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ fontSize: '0.9rem' }}>
                            Track on India Post Website
                        </a>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TrackOrder;
