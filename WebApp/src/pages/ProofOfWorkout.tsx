import { useState, useEffect } from 'react';
import { Activity, UploadCloud, MapPin, CheckCircle, Loader, XCircle, Camera, Clock, Zap, RefreshCw } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { submitToSheet, getLocalRecords } from '../services/sheetService';
import type { TrackingRecord } from '../services/sheetService';
import { useAuth } from '../context/AuthContext';
import { redirectToStrava, isStravaConnected, disconnectStrava, fetchStravaActivities, formatDistance, formatDuration, formatPace, setClientId, setClientSecret } from '../services/stravaService';
import type { StravaActivity } from '../services/stravaService';
import './proof-of-workout.css';

// Predefined sport venues
const venues = [
    { name: 'CAS Football Pitch', lat: 10.7769, lng: 106.7009, sport: 'Football' },
    { name: 'CAS Badminton Court', lat: 10.7785, lng: 106.6950, sport: 'Badminton' },
    { name: 'CAS Yoga Center', lat: 10.7800, lng: 106.7020, sport: 'Yoga' },
];

type CheckInStatus = 'idle' | 'loading' | 'success' | 'error';
type StravaStatus = 'disconnected' | 'connecting' | 'connected';

export default function ProofOfWorkout() {
    const [stravaStatus, setStravaStatus] = useState<StravaStatus>(() => {
        return isStravaConnected() ? 'connected' : 'disconnected';
    });
    const [stravaActivities, setStravaActivities] = useState<StravaActivity[]>([]);
    const [checkinStatus, setCheckinStatus] = useState<CheckInStatus>('idle');
    const [checkinMessage, setCheckinMessage] = useState('');
    const { currentUser } = useAuth();
    const [selectedVenue, setSelectedVenue] = useState(venues[0]);
    const [testMode, setTestMode] = useState(true);
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);
    const [uploadSport, setUploadSport] = useState('Football');
    const [submitStatus, setSubmitStatus] = useState<string | null>(null);
    const [recentRecords, setRecentRecords] = useState<ReturnType<typeof getLocalRecords>>([]);
    const [showStravaConfig, setShowStravaConfig] = useState(false);
    const [clientIdInput, setClientIdInput] = useState(localStorage.getItem('cas_strava_client_id') || '');
    const [clientSecretInput, setClientSecretInput] = useState(localStorage.getItem('cas_strava_client_secret') || '');
    const [isRefreshing, setIsRefreshing] = useState(false);

    useEffect(() => {
        setRecentRecords(getLocalRecords().slice(-10).reverse());
    }, [checkinStatus, submitStatus, stravaStatus]);

    // Load Strava activities when connected
    useEffect(() => {
        if (isStravaConnected()) {
            setStravaStatus('connected');
            fetchStravaActivities().then(activities => {
                setStravaActivities(activities);
                // Save to sheet on first load
                activities.forEach(act => {
                    const record: TrackingRecord = {
                        name: currentUser?.name || 'Current User',
                        department: currentUser?.department || 'Unknown',
                        sport: act.type,
                        type: 'strava',
                        duration: Math.round(act.moving_time / 60),
                        distance: parseFloat(formatDistance(act.distance)),
                        calories: act.calories,
                        status: 'synced',
                        notes: act.name,
                    };
                    submitToSheet(record);
                });
            });
        }
    }, []);

    // --- STRAVA ---
    const handleStravaConnect = () => {
        setShowStravaConfig(true); // Always show config dialog
    };

    const handleSaveClientId = () => {
        if (clientIdInput.trim()) {
            setClientId(clientIdInput.trim());
            if (clientSecretInput.trim()) {
                setClientSecret(clientSecretInput.trim());
            }
            setShowStravaConfig(false);
            redirectToStrava();
        }
    };

    const handleRefreshActivities = async () => {
        setIsRefreshing(true);
        const activities = await fetchStravaActivities();
        setStravaActivities(activities);
        setIsRefreshing(false);
    };

    const handleStravaDisconnect = () => {
        disconnectStrava();
        setStravaStatus('disconnected');
        setStravaActivities([]);
    };

    // --- GPS CHECK-IN ---
    const handleCheckin = () => {
        setCheckinStatus('loading');
        setCheckinMessage('Getting your location...');

        if (!navigator.geolocation) {
            setCheckinStatus('error');
            setCheckinMessage('Geolocation is not supported by your browser.');
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;

                if (testMode) {
                    // Test mode: always succeed
                    setCheckinStatus('success');
                    setCheckinMessage(`✅ Check-in successful at ${selectedVenue.name}! (Test Mode)`);
                    submitToSheet({
                        name: currentUser?.name || 'Current User',
                        department: currentUser?.department || 'Unknown',
                        sport: selectedVenue.sport,
                        type: 'gps_checkin',
                        venue: selectedVenue.name,
                        status: 'checked_in',
                        notes: `GPS: ${latitude.toFixed(4)}, ${longitude.toFixed(4)} (Test Mode)`,
                    });
                    setTimeout(() => setCheckinStatus('idle'), 4000);
                    return;
                }

                // Calculate distance to venue
                const dist = getDistanceKm(latitude, longitude, selectedVenue.lat, selectedVenue.lng);
                if (dist <= 0.2) { // within 200m
                    setCheckinStatus('success');
                    setCheckinMessage(`✅ Check-in successful at ${selectedVenue.name}!`);
                    submitToSheet({
                        name: currentUser?.name || 'Current User',
                        department: currentUser?.department || 'Unknown',
                        sport: selectedVenue.sport,
                        type: 'gps_checkin',
                        venue: selectedVenue.name,
                        status: 'checked_in',
                        notes: `GPS: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
                    });
                } else {
                    setCheckinStatus('error');
                    setCheckinMessage(`❌ You are ${(dist * 1000).toFixed(0)}m away from ${selectedVenue.name}. Must be within 200m.`);
                }
                setTimeout(() => setCheckinStatus('idle'), 4000);
            },
            (error) => {
                setCheckinStatus('error');
                setCheckinMessage(`❌ Location error: ${error.message}`);
                setTimeout(() => setCheckinStatus('idle'), 4000);
            },
            { enableHighAccuracy: true, timeout: 10000 }
        );
    };

    // --- PHOTO UPLOAD ---
    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (ev) => {
            setUploadedImage(ev.target?.result as string);
        };
        reader.readAsDataURL(file);
    };

    const handlePhotoSubmit = async () => {
        if (!uploadedImage) return;
        setSubmitStatus('submitting');

        await submitToSheet({
            name: currentUser?.name || 'Current User',
            department: currentUser?.department || 'Unknown',
            sport: uploadSport,
            type: 'photo_upload',
            status: 'pending_review',
            notes: 'Photo evidence uploaded',
        });

        setSubmitStatus('Photo submitted for HR review! ✅');
        setUploadedImage(null);
        setTimeout(() => setSubmitStatus(null), 3000);
    };

    return (
        <div className="dashboard-container">
            <Sidebar activePage="proof-of-workout" />

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <h2>Proof of Workout</h2>
                        <p className="dashboard-subtitle">Track your sports activities via Strava sync, GPS check-in, or photo upload.</p>
                    </div>
                </header>

                <div className="dashboard-content">
                    <div className="pow-grid">

                        {/* ========== STRAVA SECTION ========== */}
                        <section className="glass-card pow-section">
                            <div className="pow-section-header">
                                <div className="pow-icon-badge strava-badge"><Activity size={20} /></div>
                                <div>
                                    <h4>Automatic Tracking</h4>
                                    <p className="text-muted font-sm">Running, Cycling, Swimming</p>
                                </div>
                            </div>

                            {stravaStatus === 'disconnected' && !showStravaConfig && (
                                <div className="strava-connect-area">
                                    <p className="text-muted text-center">Connect your Strava account to automatically import your workout activities.</p>
                                    <button className="btn-sync btn-strava" onClick={handleStravaConnect}>
                                        <Activity size={20} /> Connect with Strava
                                    </button>
                                </div>
                            )}

                            {showStravaConfig && (
                                <div className="strava-config">
                                    <div className="config-header">
                                        <h5>🔧 Setup Strava Connection</h5>
                                    </div>
                                    <div className="config-steps">
                                        <p className="font-sm">1. Go to <a href="https://www.strava.com/settings/api" target="_blank" rel="noreferrer" className="text-primary">strava.com/settings/api</a></p>
                                        <p className="font-sm">2. Create an API Application</p>
                                        <p className="font-sm">3. Copy your <strong>Client ID</strong> and paste below:</p>
                                    </div>
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="Paste your Strava Client ID here"
                                        value={clientIdInput}
                                        onChange={(e) => setClientIdInput(e.target.value)}
                                        autoFocus
                                    />
                                    <input
                                        type="password"
                                        className="form-input"
                                        placeholder="Paste your Client Secret here"
                                        value={clientSecretInput}
                                        onChange={(e) => setClientSecretInput(e.target.value)}
                                    />
                                    <div className="config-actions">
                                        <button className="btn btn-primary" onClick={handleSaveClientId} disabled={!clientIdInput.trim()}>
                                            <CheckCircle size={16} /> Save & Connect
                                        </button>
                                        <button className="btn btn-ghost" onClick={() => setShowStravaConfig(false)}>
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}

                            {stravaStatus === 'connecting' && (
                                <div className="strava-connecting">
                                    <Loader size={32} className="spin-animation" />
                                    <p>Connecting to Strava...</p>
                                </div>
                            )}

                            {stravaStatus === 'connected' && (
                                <div className="strava-connected">
                                    <div className="strava-status-bar">
                                        <span className="strava-status-badge"><CheckCircle size={16} /> Connected</span>
                                        <div className="strava-bar-actions">
                                            <button className="btn btn-sm btn-ghost" onClick={handleRefreshActivities} disabled={isRefreshing}>
                                                <RefreshCw size={14} className={isRefreshing ? 'spin-animation' : ''} /> Refresh
                                            </button>
                                            <button className="btn btn-sm btn-ghost" onClick={handleStravaDisconnect}>Disconnect</button>
                                        </div>
                                    </div>
                                    <div className="strava-activities">
                                        <h5>Recent Activities</h5>
                                        {stravaActivities.length === 0 && <p className="text-muted">Loading activities...</p>}
                                        {stravaActivities.map(act => (
                                            <div key={act.id} className="activity-row">
                                                <div className="activity-icon">
                                                    {act.type === 'Run' ? '🏃' : act.type === 'Ride' ? '🚴' : act.type === 'Swim' ? '🏊' : '🏋️'}
                                                </div>
                                                <div className="activity-info">
                                                    <div className="activity-name">{act.name}</div>
                                                    <div className="activity-meta">{new Date(act.start_date).toLocaleDateString()} · {formatPace(act)}</div>
                                                </div>
                                                <div className="activity-stats">
                                                    <span>{formatDistance(act.distance)} km</span>
                                                    <span>{formatDuration(act.moving_time)}</span>
                                                    {act.calories && <span>{act.calories} cal</span>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </section>

                        {/* ========== GPS CHECK-IN SECTION ========== */}
                        <section className="glass-card pow-section">
                            <div className="pow-section-header">
                                <div className="pow-icon-badge checkin-badge"><MapPin size={20} /></div>
                                <div>
                                    <h4>GPS Check-in</h4>
                                    <p className="text-muted font-sm">Football, Badminton, Yoga</p>
                                </div>
                            </div>

                            <div className="checkin-area">
                                <div className="venue-selector">
                                    <label className="font-sm text-muted">Select Venue:</label>
                                    <select
                                        className="form-select"
                                        value={selectedVenue.name}
                                        onChange={(e) => setSelectedVenue(venues.find(v => v.name === e.target.value) || venues[0])}
                                    >
                                        {venues.map(v => (
                                            <option key={v.name} value={v.name}>{v.name} ({v.sport})</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="test-mode-toggle">
                                    <label className="toggle-label">
                                        <input
                                            type="checkbox"
                                            checked={testMode}
                                            onChange={(e) => setTestMode(e.target.checked)}
                                        />
                                        <span className="font-sm">Test Mode</span>
                                        <span className="text-muted font-sm">(allows any location)</span>
                                    </label>
                                </div>

                                <button
                                    className={`btn-checkin ${checkinStatus === 'success' ? 'btn-checkin-success' : checkinStatus === 'error' ? 'btn-checkin-error' : ''}`}
                                    onClick={handleCheckin}
                                    disabled={checkinStatus === 'loading'}
                                >
                                    {checkinStatus === 'loading' && <Loader size={20} className="spin-animation" />}
                                    {checkinStatus === 'success' && <CheckCircle size={20} />}
                                    {checkinStatus === 'error' && <XCircle size={20} />}
                                    {checkinStatus === 'idle' && <MapPin size={20} />}
                                    {checkinStatus === 'idle' ? 'Check In Now' : checkinMessage}
                                </button>
                            </div>
                        </section>

                        {/* ========== PHOTO UPLOAD SECTION ========== */}
                        <section className="glass-card pow-section">
                            <div className="pow-section-header">
                                <div className="pow-icon-badge photo-badge"><Camera size={20} /></div>
                                <div>
                                    <h4>Photo Evidence</h4>
                                    <p className="text-muted font-sm">Upload team photos for HR review</p>
                                </div>
                            </div>

                            <div className="photo-area">
                                <div className="sport-selector">
                                    <label className="font-sm text-muted">Sport Type:</label>
                                    <select className="form-select" value={uploadSport} onChange={(e) => setUploadSport(e.target.value)}>
                                        <option value="Football">Football</option>
                                        <option value="Badminton">Badminton</option>
                                        <option value="Yoga">Yoga</option>
                                        <option value="Gym">Gym</option>
                                    </select>
                                </div>

                                {!uploadedImage ? (
                                    <label className="upload-dropzone-interactive">
                                        <input type="file" accept="image/*" onChange={handleFileSelect} hidden />
                                        <UploadCloud size={40} className="upload-icon" />
                                        <p className="font-semibold">Click to upload photo</p>
                                        <p className="text-muted font-sm">JPG, PNG (max. 5MB)</p>
                                    </label>
                                ) : (
                                    <div className="photo-preview-area">
                                        <img src={uploadedImage} alt="Preview" className="photo-preview" />
                                        <div className="photo-actions">
                                            <button className="btn btn-primary" onClick={handlePhotoSubmit}>
                                                <CheckCircle size={16} /> Submit for Review
                                            </button>
                                            <button className="btn btn-ghost" onClick={() => setUploadedImage(null)}>
                                                <XCircle size={16} /> Cancel
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {submitStatus && (
                                    <div className="submit-feedback">{submitStatus}</div>
                                )}
                            </div>
                        </section>
                    </div>

                    {/* ========== RECENT ACTIVITY LOG ========== */}
                    {
                        recentRecords.length > 0 && (
                            <section className="glass-card pow-section" style={{ marginTop: '24px' }}>
                                <div className="pow-section-header">
                                    <div className="pow-icon-badge history-badge"><Clock size={20} /></div>
                                    <div>
                                        <h4>Recent Activity Log</h4>
                                        <p className="text-muted font-sm">Your locally saved tracking records</p>
                                    </div>
                                </div>
                                <div className="activity-log">
                                    {recentRecords.map((rec) => (
                                        <div key={rec.id} className="log-row">
                                            <div className="log-type-badge">
                                                {rec.type === 'strava' && <Zap size={14} />}
                                                {rec.type === 'gps_checkin' && <MapPin size={14} />}
                                                {rec.type === 'photo_upload' && <Camera size={14} />}
                                            </div>
                                            <div className="log-info">
                                                <span className="log-sport">{rec.sport}</span>
                                                <span className="log-notes">{rec.notes || rec.venue || ''}</span>
                                            </div>
                                            <div className="log-time">{new Date(rec.timestamp).toLocaleString()}</div>
                                            <div className={`log-status status-${rec.status}`}>{rec.status}</div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )
                    }
                </div >
            </main >
        </div >
    );
}

/** Haversine formula to get distance in km between two GPS points */
function getDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371;
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function deg2rad(deg: number): number {
    return deg * (Math.PI / 180);
}
