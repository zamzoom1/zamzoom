import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit, Trash2, Plus } from 'lucide-react';

const MOCK_PRODUCTS = [
    { id: 1, name: 'Organic Honey', price: 500, category: 'honey', stock: 50 },
    { id: 2, name: 'Raw Almonds', price: 800, category: 'nuts', stock: 30 },
    { id: 3, name: 'Cashew Nuts', price: 950, category: 'nuts', stock: 25 },
];

const AdminProducts = () => {
    const [products, setProducts] = useState(MOCK_PRODUCTS);

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            setProducts(products.filter(p => p.id !== id));
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <div className="flex justify-between items-center mb-4">
                <h1 style={{ fontSize: '2rem' }}>Products</h1>
                <div className="flex gap-2">
                    <Link to="/admin" className="btn btn-outline">Back to Dashboard</Link>
                    <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Plus size={20} /> Add Product
                    </button>
                </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                    <thead style={{ backgroundColor: '#f3f4f6' }}>
                        <tr>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>ID</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Name</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Category</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Price</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Stock</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => (
                            <tr key={product.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '1rem' }}>{product.id}</td>
                                <td style={{ padding: '1rem' }}>{product.name}</td>
                                <td style={{ padding: '1rem' }}>{product.category}</td>
                                <td style={{ padding: '1rem' }}>₹{product.price}</td>
                                <td style={{ padding: '1rem' }}>{product.stock}</td>
                                <td style={{ padding: '1rem' }}>
                                    <div className="flex gap-2">
                                        <button className="btn btn-outline" style={{ padding: '0.25rem 0.5rem' }}><Edit size={16} /></button>
                                        <button className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', color: 'var(--error)', borderColor: 'var(--error)' }} onClick={() => handleDelete(product.id)}><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminProducts;
