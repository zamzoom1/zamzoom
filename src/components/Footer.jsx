import React from 'react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--secondary)', color: 'white', padding: '3rem 0', marginTop: 'auto' }}>
            <div className="container grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                <div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--primary)' }}>Zamzom</h3>
                    <p style={{ color: '#D1D5DB' }}>Premium honey, nuts, and natural products delivered to your doorstep.</p>
                </div>
                <div>
                    <h4 style={{ fontWeight: 'bold', marginBottom: '1rem' }}>Quick Links</h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <li><a href="/shop" style={{ color: '#D1D5DB' }}>Shop</a></li>
                        <li><a href="/track-order" style={{ color: '#D1D5DB' }}>Track Order</a></li>
                        <li><a href="/admin" style={{ color: '#D1D5DB' }}>Admin Login</a></li>
                    </ul>
                </div>
                <div>
                    <h4 style={{ fontWeight: 'bold', marginBottom: '1rem' }}>Contact</h4>
                    <p style={{ color: '#D1D5DB' }}>Email: team.zamzom@gmail.com</p>
                </div>
            </div>
            <div className="text-center" style={{ marginTop: '3rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem', color: '#9CA3AF' }}>
                &copy; {new Date().getFullYear()} Zamzom. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
