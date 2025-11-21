import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, TrendingUp, Clock, ShieldCheck } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const Home = () => {
    const categories = [
        { id: 'honey', name: 'Honey', color: '#FEF3C7', icon: '🍯' },
        { id: 'nuts', name: 'Nuts', color: '#FCE7F3', icon: '🥜' },
        { id: 'seeds', name: 'Seeds', color: '#D1FAE5', icon: '🌱' },
        { id: 'oils', name: 'Oils', color: '#E0F2FE', icon: '🫒' },
        { id: 'spices', name: 'Spices', color: '#FFEDD5', icon: '🌶️' },
    ];

    // Mock data for "Deal of the Day"
    const deals = [
        { id: 1, name: 'Pure Raw Honey', price: 450, originalPrice: 600, category: 'honey', image: null, rating: 4.8 },
        { id: 2, name: 'Premium Almonds', price: 800, originalPrice: 1200, category: 'nuts', image: null, rating: 4.9 },
        { id: 3, name: 'Organic Cashews', price: 950, originalPrice: 1100, category: 'nuts', image: null, rating: 4.7 },
        { id: 4, name: 'Wild Forest Honey', price: 550, originalPrice: 750, category: 'honey', image: null, rating: 4.9 },
    ];

    return (
        <div style={{ paddingBottom: '5rem' }}> {/* Padding for bottom nav on mobile */}

            {/* Visual Category Navigation (Mobile Priority) */}
            <div className="no-scrollbar" style={{
                backgroundColor: 'white',
                padding: '1rem 0',
                overflowX: 'auto',
                borderBottom: '1px solid var(--border)',
                position: 'sticky', top: '60px', zIndex: 40
            }}>
                <div className="container" style={{
                    display: 'flex', gap: '1.5rem',
                    padding: '0 1rem',
                    minWidth: 'max-content',
                    justifyContent: 'center' // Center on desktop, scroll on mobile if needed
                }}>
                    {categories.map((cat) => (
                        <Link key={cat.id} to={`/shop?category=${cat.id}`} style={{
                            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
                            textDecoration: 'none', minWidth: '64px'
                        }}>
                            <div style={{
                                backgroundColor: cat.color,
                                width: '64px', height: '64px',
                                borderRadius: '50%',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '1.75rem',
                                boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                                transition: 'transform 0.2s'
                            }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            >
                                {cat.icon}
                            </div>
                            <span style={{ fontSize: '0.75rem', fontWeight: '500', color: 'var(--text-muted)' }}>{cat.name}</span>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Hero Section */}
            <section style={{ position: 'relative', backgroundColor: '#FFFBEB', overflow: 'hidden' }}>
                <div style={{
                    position: 'absolute', top: 0, right: 0, width: '50%', height: '100%',
                    backgroundColor: '#FEF3C7', borderTopLeftRadius: '999px', borderBottomLeftRadius: '999px',
                    opacity: 0.5, transform: 'translateX(25%)'
                }}></div>

                <div className="container" style={{ padding: '2rem 1.5rem', position: 'relative', zIndex: 10 }}>
                    <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
                        <div style={{ flex: 1, textAlign: 'center', padding: '2rem 0' }}>
                            <span style={{
                                display: 'inline-block', padding: '0.25rem 1rem',
                                backgroundColor: '#FFEDD5', color: '#C2410C',
                                borderRadius: '999px', fontSize: '0.875rem', fontWeight: '600',
                                marginBottom: '1rem'
                            }}>
                                100% Natural & Organic
                            </span>
                            <h1 style={{
                                fontSize: 'clamp(2.5rem, 5vw, 3.75rem)', fontWeight: '800',
                                color: 'var(--secondary)', marginBottom: '1rem', lineHeight: '1.1'
                            }}>
                                Nature's Sweetest <br /> <span style={{ color: 'var(--primary)' }}>Gifts for You</span>
                            </h1>
                            <p style={{ fontSize: '1.125rem', color: '#4B5563', marginBottom: '2rem', maxWidth: '500px', margin: '0 auto 2rem' }}>
                                Premium quality honey, nuts, and dry fruits sourced directly from the finest farms.
                            </p>
                            <Link to="/shop" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                                Shop Now <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
                            </Link>
                        </div>

                        <div style={{ flex: 1, position: 'relative', width: '100%' }}>
                            <div style={{
                                position: 'relative', zIndex: 10,
                                backgroundColor: 'white', padding: '1rem',
                                borderRadius: '1rem', boxShadow: 'var(--shadow-xl)',
                                transform: 'rotate(2deg)', transition: 'transform 0.5s'
                            }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'rotate(0deg)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'rotate(2deg)'}
                            >
                                <div style={{
                                    aspectRatio: '16/9', backgroundColor: '#F3F4F6',
                                    borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: '#9CA3AF'
                                }}>
                                    Product Image Placeholder
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Deal of the Day Section */}
            <section style={{ padding: '2rem 0', backgroundColor: '#EFF6FF' }}>
                <div className="container">
                    <div className="flex justify-between items-end mb-6">
                        <div>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1F2937', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Clock color="#2563EB" /> Deal of the Day
                            </h2>
                            <p style={{ fontSize: '0.875rem', color: '#6B7280', marginTop: '0.25rem' }}>24 Hours Only!</p>
                        </div>
                        <Link to="/shop" className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>View All</Link>
                    </div>

                    <div className="no-scrollbar" style={{
                        display: 'flex', overflowX: 'auto', gap: '1rem',
                        paddingBottom: '1rem', scrollSnapType: 'x mandatory'
                    }}>
                        {deals.map((product) => (
                            <div key={product.id} style={{ minWidth: '280px', scrollSnapAlign: 'start' }}>
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust Badges */}
            <section style={{ padding: '2rem 0', borderBottom: '1px solid var(--border)' }}>
                <div className="container grid grid-cols-3 gap-4 text-center" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{
                            width: '40px', height: '40px', backgroundColor: '#DCFCE7',
                            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#16A34A'
                        }}>
                            <ShieldCheck size={20} />
                        </div>
                        <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#374151' }}>100% Secure</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{
                            width: '40px', height: '40px', backgroundColor: '#DBEAFE',
                            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#2563EB'
                        }}>
                            <TrendingUp size={20} />
                        </div>
                        <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#374151' }}>Top Quality</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{
                            width: '40px', height: '40px', backgroundColor: '#FFEDD5',
                            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#EA580C'
                        }}>
                            <Star size={20} />
                        </div>
                        <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#374151' }}>Best Rated</span>
                    </div>
                </div>
            </section>

            {/* Featured Categories Grid */}
            <section style={{ padding: '3rem 0' }}>
                <div className="container">
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1F2937', marginBottom: '2rem' }}>Shop by Category</h2>
                    <div style={{
                        display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem'
                    }}>
                        {categories.slice(0, 4).map((cat) => (
                            <Link key={cat.id} to={`/shop?category=${cat.id}`} style={{
                                position: 'relative', overflow: 'hidden', borderRadius: '0.75rem',
                                aspectRatio: '1/1', backgroundColor: '#F3F4F6', display: 'block'
                            }} className="group">
                                <div style={{
                                    position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.2)',
                                    zIndex: 10, transition: 'background-color 0.3s'
                                }} className="group-hover:bg-black/30"></div>
                                <div style={{
                                    position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    zIndex: 20
                                }}>
                                    <span style={{ color: 'white', fontSize: '1.25rem', fontWeight: '700' }}>{cat.name}</span>
                                </div>
                                <div style={{ backgroundColor: cat.color, width: '100%', height: '100%' }}></div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
