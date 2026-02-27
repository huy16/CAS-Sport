import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { exchangeCodeForToken } from '../services/stravaService';
import { Loader, CheckCircle, XCircle } from 'lucide-react';

/**
 * Strava OAuth callback handler.
 * Strava redirects here with ?code=xxx after user authorizes.
 */
export default function StravaCallback() {
    const navigate = useNavigate();
    const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
    const [message, setMessage] = useState('Connecting to Strava...');
    const exchangeAttempted = useRef(false);

    useEffect(() => {
        // Prevent double execution in React StrictMode
        if (exchangeAttempted.current) return;
        exchangeAttempted.current = true;

        const params = new URLSearchParams(window.location.search);
        const code = params.get('code');
        const error = params.get('error');

        if (error) {
            setStatus('error');
            setMessage('Authorization was denied. Please try again.');
            setTimeout(() => navigate('/proof-of-workout'), 3000);
            return;
        }

        if (!code) {
            setStatus('error');
            setMessage('No authorization code received.');
            setTimeout(() => navigate('/proof-of-workout'), 3000);
            return;
        }

        // Exchange code for token
        exchangeCodeForToken(code)
            .then((token) => {
                if (token) {
                    setStatus('success');
                    setMessage('Successfully connected to Strava! Redirecting...');
                } else {
                    setStatus('error');
                    setMessage('Token exchange failed. Check your Client ID and Secret.');
                }
                setTimeout(() => navigate('/proof-of-workout'), 2000);
            })
            .catch((err) => {
                console.error('Strava callback error:', err);
                setStatus('error');
                setMessage('Connection error. Please try again.');
                setTimeout(() => navigate('/proof-of-workout'), 2000);
            });
    }, [navigate]);

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100vh',
            gap: '16px',
            background: 'var(--bg-primary)',
            color: 'var(--text-primary)',
        }}>
            {status === 'loading' && <Loader size={48} className="spin-animation" />}
            {status === 'success' && <CheckCircle size={48} color="#10B981" />}
            {status === 'error' && <XCircle size={48} color="#EF4444" />}
            <h2>{message}</h2>
        </div>
    );
}
