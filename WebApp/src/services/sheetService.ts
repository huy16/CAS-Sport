/**
 * CAS Sport — Google Sheets Service
 * 
 * After deploying the Google Apps Script, paste your Web App URL here.
 * See public/google-apps-script.js for setup instructions.
 */

// 🔧 PASTE YOUR GOOGLE APPS SCRIPT WEB APP URL HERE:
const SHEET_WEBHOOK_URL = '';

export interface TrackingRecord {
    name: string;
    department: string;
    sport: string;
    type: 'strava' | 'gps_checkin' | 'photo_upload';
    duration?: number;   // minutes
    distance?: number;   // km
    calories?: number;
    venue?: string;
    status?: string;
    notes?: string;
}

/**
 * Submit a tracking record to Google Sheets.
 * Falls back to localStorage if the webhook URL is not configured.
 */
export async function submitToSheet(record: TrackingRecord): Promise<{ success: boolean; message: string }> {
    // Always save to localStorage as backup
    saveToLocalStorage(record);

    if (!SHEET_WEBHOOK_URL) {
        console.warn('[CAS Sport] Google Sheets webhook URL not configured. Data saved to localStorage only.');
        return { success: true, message: 'Saved locally (Google Sheets not configured)' };
    }

    try {
        await fetch(SHEET_WEBHOOK_URL, {
            method: 'POST',
            mode: 'no-cors', // Apps Script requires no-cors
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(record),
        });

        // no-cors mode always returns opaque response, so we can't check status
        return { success: true, message: 'Submitted to Google Sheets' };
    } catch (error) {
        console.error('[CAS Sport] Failed to submit to Google Sheets:', error);
        return { success: false, message: 'Failed to submit. Data saved locally.' };
    }
}

/**
 * Save a tracking record to localStorage for offline/backup access.
 */
function saveToLocalStorage(record: TrackingRecord): void {
    const key = 'cas_sport_tracking';
    const existing = JSON.parse(localStorage.getItem(key) || '[]');

    // Deduplicate: skip if same sport + notes + distance + duration already exists
    const isDuplicate = existing.some((r: TrackingRecord) =>
        r.sport === record.sport &&
        r.notes === record.notes &&
        r.distance === record.distance &&
        r.duration === record.duration
    );
    if (isDuplicate) return;

    existing.push({
        ...record,
        timestamp: new Date().toISOString(),
        id: Date.now().toString(),
    });
    localStorage.setItem(key, JSON.stringify(existing));
}

/**
 * Get all tracking records from localStorage.
 */
export function getLocalRecords(): (TrackingRecord & { timestamp: string; id: string })[] {
    const key = 'cas_sport_tracking';
    return JSON.parse(localStorage.getItem(key) || '[]');
}

/**
 * Clear all local tracking records.
 */
export function clearLocalRecords(): void {
    localStorage.removeItem('cas_sport_tracking');
}
