import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { Filter, Search } from 'lucide-react';

const MOCK_PRODUCTS = [
    { id: 1, name: 'Organic Honey', price: 500, category: 'honey', description: 'Pure organic honey from the forest.' },
    { id: 2, name: 'Raw Almonds', price: 800, category: 'nuts', description: 'Premium quality raw almonds.' },
    { id: 3, name: 'Cashew Nuts', price: 950, category: 'nuts', description: 'Crunchy and delicious cashew nuts.' },
    { id: 4, name: 'Wild Honey', price: 600, category: 'honey', description: 'Wild honey with medicinal properties.' },
    { id: 5, name: 'Walnuts', price: 1200, category: 'nuts', description: 'Fresh walnuts for a healthy heart.' },
    { id: 6, name: 'Saffron', price: 2500, category: 'spices', description: 'Premium kashmiri saffron.' },
];

const Shop = () => {
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');

    const filteredProducts = MOCK_PRODUCTS.filter(p => {
        const matchesCategory = filter === 'all' || p.category === filter;
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const categories = ['all', 'honey', 'nuts', 'spices'];

    return (
        <div className="container" style={{ padding: '2rem 1.5rem' }}>
            <div className="mb-8">
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1.5rem', color: 'var(--secondary)' }}>Shop</h1>

                {/* Search Bar */}
                <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
                    <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={{
                            width: '100%', padding: '1rem 1rem 1rem 3rem',
                            borderRadius: 'var(--radius-full)', border: '1px solid var(--border)',
                            fontSize: '1rem', backgroundColor: 'var(--surface)',
                            boxShadow: 'var(--shadow-sm)'
                        }}
                    />
                </div>

                {/* Mobile Horizontal Scroll Filters */}
                <div style={{
                    display: 'flex', gap: '0.75rem', overflowX: 'auto',
                    paddingBottom: '0.5rem', scrollbarWidth: 'none', msOverflowStyle: 'none'
                }}>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            style={{
                                padding: '0.5rem 1.25rem',
                                borderRadius: '999px',
                                backgroundColor: filter === cat ? 'var(--primary)' : 'var(--surface)',
                                color: filter === cat ? 'white' : 'var(--text-main)',
                                border: filter === cat ? 'none' : '1px solid var(--border)',
                                whiteSpace: 'nowrap',
                                fontWeight: '500',
                                transition: 'all 0.2s',
                                textTransform: 'capitalize'
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1.5rem' }}>
                {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {filteredProducts.length === 0 && (
                <div className="text-center" style={{ padding: '4rem 0', color: 'var(--text-muted)' }}>
                    <p>No products found.</p>
                </div>
            )}
        </div>
    );
};

export default Shop;
