import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Flame } from 'lucide-react';

export default function Home() {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    return (
        <>
            <nav className="navbar">
                <Link to="/" className="brand">
                    <Flame className="brand-icon" size={32} />
                    <span className="brand-highlight">CAS</span> Sport Tracking
                </Link>
                <div className="nav-links">
                    <a href="#features" className="nav-link">Features</a>
                    <Link to="/dashboard" className="nav-link">Dashboard</Link>
                </div>
                <Link to="/dashboard" className="btn btn-primary">Get Started</Link>
            </nav>

            <main>
                <section className={`hero ${isLoaded ? 'loaded' : ''}`}>
                    <div className="container">
                        <div className="hero-content">
                            <div className="hero-badge">
                                <span>🚀</span> New Web Experience
                            </div>
                            <h1 className="hero-title">
                                Next-Generation <br />
                                <span className="text-gradient">Sport Tracking</span>
                            </h1>
                            <p className="hero-subtitle">
                                Comprehensive analytics, real-time dashboards, and tracking tools
                                designed for performance. Welcome to the new web-first approach for CAS.
                            </p>
                            <div className="hero-actions">
                                <Link to="/dashboard" className="btn btn-primary">Open Dashboard</Link>
                                <a href="#features" className="btn btn-secondary">Learn More</a>
                            </div>
                        </div>
                        <div className="hero-graphic"></div>
                    </div>
                </section>

                <section id="features" className="section">
                    <div className="container">
                        <h2>Why Web First?</h2>
                        <p>Moving to a modern web application provides universal access, faster updates, and a richer data visualization experience.</p>

                        <div className="glass-grid">
                            <div className="glass-card">
                                <div className="card-icon">⚡</div>
                                <h3 className="card-title">Lightning Fast</h3>
                                <p className="card-desc">Optimized response times with Vite and modern React.</p>
                            </div>
                            <div className="glass-card">
                                <div className="card-icon">📊</div>
                                <h3 className="card-title">Rich Analytics</h3>
                                <p className="card-desc">Advanced data visualization right in your browser.</p>
                            </div>
                            <div className="glass-card">
                                <div className="card-icon">🌐</div>
                                <h3 className="card-title">Universal Access</h3>
                                <p className="card-desc">Access your data from any device, anywhere, anytime.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}
