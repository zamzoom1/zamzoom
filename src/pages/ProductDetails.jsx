import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft } from 'lucide-react';

// Mock data (should be moved to a shared file or context)
const MOCK_PRODUCTS = [
    { id: 1, name: 'Organic Honey', price: 500, category: 'honey', description: 'Pure organic honey from the forest.', details: 'Our organic honey is harvested from the deep forests, ensuring no additives or preservatives. It is rich in antioxidants and perfect for a healthy diet.' },
    { id: 2, name: 'Raw Almonds', price: 800, category: 'nuts', description: 'Premium quality raw almonds.', details: 'These almonds are hand-picked and sun-dried to preserve their natural nutrients. Great for snacking or baking.' },
    // ... add more if needed
];

const ProductDetails = () => {
    const { id } = useParams();
    const product = MOCK_PRODUCTS.find(p => p.id === parseInt(id)) || MOCK_PRODUCTS[0]; // Fallback for demo

    if (!product) return <div className="container mt-4">Product not found</div>;

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <Link to="/shop" className="flex items-center gap-2 mb-4 text-muted hover:text-primary">
                <ArrowLeft size={20} /> Back to Shop
            </Link>

            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
                <div style={{ backgroundColor: '#f3f4f6', borderRadius: 'var(--radius-lg)', height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: '1.5rem', color: 'var(--text-muted)' }}>{product.name} Image</span>
                </div>

                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--secondary)' }}>{product.name}</h1>
                    <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '1.5rem' }}>₹{product.price}</p>

                    <p style={{ marginBottom: '2rem', lineHeight: '1.8', color: 'var(--text-main)' }}>
                        {product.details || product.description}
                    </p>

                    <div className="flex gap-4">
                        <button className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                            <ShoppingCart size={20} style={{ marginRight: '0.5rem' }} /> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
