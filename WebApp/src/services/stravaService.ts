/**
 * CAS Sport — Strava Integration Service
 * 
 * Users configure their Strava Client ID through the UI.
 * The Client ID is stored in localStorage.
 * 
 * HOW TO GET A CLIENT ID:
 * 1. Go to https://www.strava.com/settings/api
 * 2. Create an API Application
 * 3. Copy the Client ID
 * 4. Paste it in the app when prompted
 */

// Client ID is stored in localStorage, not hardcoded
function getClientId(): string {
    return localStorage.getItem('cas_strava_client_id') || '';
}

export function setClientId(id: string): void {
    localStorage.setItem('cas_strava_client_id', id);
}

export function hasClientId(): boolean {
    return !!getClientId();
}

// Token proxy URL from localStorage
function getTokenProxy(): string {
    return localStorage.getItem('cas_strava_token_proxy') || '';
}

const REDIRECT_URI = `${window.location.origin}/strava-callback`;
const STRAVA_AUTH_URL = 'https://www.strava.com/oauth/authorize';

export interface StravaActivity {
    id: number;
    name: string;
    type: string;
    distance: number;
    moving_time: number;
    elapsed_time: number;
    start_date: string;
    average_speed: number;
    max_speed: number;
    calories?: number;
}

/**
 * Redirect the user to Strava's OAuth authorization page.
 * Returns false if Client ID is not configured (caller should show config UI).
 */
export function redirectToStrava(): boolean {
    const clientId = getClientId();
    if (!clientId) {
        return false; // Signal caller to show config dialog
    }

    const params = new URLSearchParams({
        client_id: clientId,
        redirect_uri: REDIRECT_URI,
        response_type: 'code',
        scope: 'activity:read_all',
        approval_prompt: 'auto',
    });

    window.location.href = `${STRAVA_AUTH_URL}?${params.toString()}`;
    return true;
}

/**
 * Save/get Client Secret (needed for direct token exchange).
 */
export function setClientSecret(secret: string): void {
    localStorage.setItem('cas_strava_client_secret', secret);
}

export function hasClientSecret(): boolean {
    return !!localStorage.getItem('cas_strava_client_secret');
}

function getClientSecret(): string {
    return localStorage.getItem('cas_strava_client_secret') || '';
}

/**
 * Exchange the authorization code for an access token.
 * Uses direct POST to Strava (for personal/testing use).
 */
export async function exchangeCodeForToken(code: string): Promise<string | null> {
    const proxy = getTokenProxy();

    // Option 1: Use Apps Script proxy if configured
    if (proxy) {
        try {
            const response = await fetch(proxy, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'strava_token', code, redirect_uri: REDIRECT_URI }),
            });
            const data = await response.json();
            if (data.access_token) {
                localStorage.setItem('cas_strava_token', data.access_token);
                localStorage.setItem('cas_strava_athlete', JSON.stringify(data.athlete || {}));
                return data.access_token;
            }
        } catch (error) {
            console.error('Proxy token exchange failed:', error);
        }
        return null;
    }

    // Option 2: Direct exchange (for personal testing)
    const clientId = getClientId();
    const clientSecret = getClientSecret();

    if (clientId && clientSecret) {
        try {
            const body = new URLSearchParams({
                client_id: clientId,
                client_secret: clientSecret,
                code: code,
                grant_type: 'authorization_code',
            });
            // Don't set Content-Type manually — URLSearchParams sets it automatically
            // This avoids CORS preflight
            const response = await fetch('https://www.strava.com/oauth/token', {
                method: 'POST',
                body: body,
            });
            const data = await response.json();
            if (data.access_token) {
                localStorage.setItem('cas_strava_token', data.access_token);
                if (data.refresh_token) {
                    localStorage.setItem('cas_strava_refresh_token', data.refresh_token);
                }
                localStorage.setItem('cas_strava_athlete', JSON.stringify(data.athlete || {}));
                return data.access_token;
            } else {
                console.error('Strava token error:', data);
            }
        } catch (error) {
            console.error('Direct token exchange failed:', error);
        }
        return null;
    }

    // Fallback: no secret, use mock
    console.warn('[CAS Sport] No Client Secret configured. Using mock data.');
    localStorage.setItem('cas_strava_token', 'mock_token');
    return 'mock_token';
}

/**
 * Fetch recent activities from Strava.
 */
export async function fetchStravaActivities(): Promise<StravaActivity[]> {
    const token = localStorage.getItem('cas_strava_token');

    if (!token || token === 'mock_token') {
        // Return mock data if no real token
        return getMockActivities();
    }

    try {
        const response = await fetch('https://www.strava.com/api/v3/athlete/activities?per_page=10', {
            headers: { Authorization: `Bearer ${token}` },
        });

        if (response.status === 401) {
            // Token expired
            disconnectStrava();
            return [];
        }

        const activities: StravaActivity[] = await response.json();
        return activities;
    } catch (error) {
        console.error('Failed to fetch Strava activities:', error);
        return getMockActivities();
    }
}

/**
 * Check if Strava is connected.
 */
export function isStravaConnected(): boolean {
    return !!localStorage.getItem('cas_strava_token');
}

/**
 * Disconnect Strava.
 */
export function disconnectStrava(): void {
    localStorage.removeItem('cas_strava_token');
    localStorage.removeItem('cas_strava_athlete');
}

/**
 * Get stored athlete info.
 */
export function getStravaAthlete(): { firstname?: string; lastname?: string } {
    try {
        return JSON.parse(localStorage.getItem('cas_strava_athlete') || '{}');
    } catch {
        return {};
    }
}

/**
 * Format distance from meters to km.
 */
export function formatDistance(meters: number): string {
    return (meters / 1000).toFixed(1);
}

/**
 * Format time from seconds to "Xm" or "Xh Xm".
 */
export function formatDuration(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    if (mins < 60) return `${mins} min`;
    const hours = Math.floor(mins / 60);
    const remainMins = mins % 60;
    return `${hours}h ${remainMins}m`;
}

/**
 * Format pace based on activity type.
 */
export function formatPace(activity: StravaActivity): string {
    if (activity.type === 'Run') {
        if (activity.average_speed <= 0) return '-';
        const paceSeconds = 1000 / activity.average_speed;
        const mins = Math.floor(paceSeconds / 60);
        const secs = Math.floor(paceSeconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}/km`;
    }
    return `${(activity.average_speed * 3.6).toFixed(1)} km/h`;
}

// Mock data fallback
function getMockActivities(): StravaActivity[] {
    return [
        { id: 1, name: 'Morning Run', type: 'Run', distance: 5200, moving_time: 1680, elapsed_time: 1800, start_date: '2024-01-15T06:30:00Z', average_speed: 3.1, max_speed: 4.2, calories: 320 },
        { id: 2, name: 'Evening Cycling', type: 'Ride', distance: 22500, moving_time: 3300, elapsed_time: 3600, start_date: '2024-01-14T17:00:00Z', average_speed: 6.8, max_speed: 9.5, calories: 480 },
        { id: 3, name: 'Pool Session', type: 'Swim', distance: 1500, moving_time: 2400, elapsed_time: 2700, start_date: '2024-01-13T07:00:00Z', average_speed: 0.63, max_speed: 1.0, calories: 350 },
        { id: 4, name: 'Weekend Long Run', type: 'Run', distance: 10000, moving_time: 3120, elapsed_time: 3300, start_date: '2024-01-12T06:00:00Z', average_speed: 3.2, max_speed: 4.0, calories: 620 },
    ];
}
