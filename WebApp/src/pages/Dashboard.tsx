import { useEffect, useState } from 'react';

import {
    LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, Legend as RechartsLegend
} from 'recharts';
import {
    Users, UserCheck, AlertTriangle, TrendingUp, Activity
} from 'lucide-react';

// Mock Data Templates (Empty for production)
const weeklyTrendData = [
    { name: 'Mon', participation: 0, target: 80 },
    { name: 'Tue', participation: 0, target: 80 },
    { name: 'Wed', participation: 0, target: 80 },
    { name: 'Thu', participation: 0, target: 80 },
    { name: 'Fri', participation: 0, target: 80 },
    { name: 'Sat', participation: 0, target: 80 },
    { name: 'Sun', participation: 0, target: 80 },
];

const sportDistributionData: any[] = [];
const participationVsBenefitData: any[] = [];

import Sidebar from '../components/Sidebar';

export default function Dashboard() {
    const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

    // Read employee tracking records from shared localStorage
    const [employeeActivities, setEmployeeActivities] = useState<Array<{
        sport: string; type: string; duration?: number; distance?: number;
        notes?: string; timestamp: string; name: string;
    }>>([]);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date().toLocaleTimeString());
        }, 1000);

        // Load employee tracking records from shared localStorage
        try {
            const records = JSON.parse(localStorage.getItem('cas_sport_tracking') || '[]');
            setEmployeeActivities(records.reverse().slice(0, 20));
        } catch { /* ignore parse errors */ }

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="dashboard-container">
            <Sidebar activePage="dashboard" />

            {/* Main Content */}
            <main className="dashboard-main">
                {/* Header */}
                <header className="dashboard-header">
                    <div>
                        <h2>HR Command Center</h2>
                        <p className="dashboard-subtitle">Monitoring company health and sport benefits utilization.</p>
                    </div>
                    <div className="header-actions">
                        <div className="time-display">{currentTime}</div>
                        <button className="btn btn-primary btn-sm">Export Report</button>
                    </div>
                </header>

                {/* Content Grid */}
                <div className="dashboard-content">
                    {/* Stats Row */}
                    <div className="stats-grid">
                        <div className="glass-card stat-card">
                            <div className="stat-icon-wrapper"><Users size={24} color="var(--color-primary)" /></div>
                            <div className="stat-title">Total Participants</div>
                            <div className="stat-value">0</div>
                            <div className="stat-trend neutral">— No Data</div>
                        </div>
                        <div className="glass-card stat-card">
                            <div className="stat-icon-wrapper"><UserCheck size={24} color="var(--color-success)" /></div>
                            <div className="stat-title">Avg Active Days</div>
                            <div className="stat-value">0<span className="stat-unit">days/wk</span></div>
                            <div className="stat-trend neutral">— No Data</div>
                        </div>
                        <div className="glass-card stat-card">
                            <div className="stat-icon-wrapper"><TrendingUp size={24} color="var(--color-secondary-light)" /></div>
                            <div className="stat-title">Total Distance</div>
                            <div className="stat-value">0<span className="stat-unit">km</span></div>
                            <div className="stat-trend neutral">— No Data</div>
                        </div>
                        <div className="glass-card stat-card">
                            <div className="stat-icon-wrapper"><AlertTriangle size={24} color="var(--color-warning)" /></div>
                            <div className="stat-title">Missing Records</div>
                            <div className="stat-value">0</div>
                            <div className="stat-trend neutral">— No Data</div>
                        </div>
                    </div>

                    {/* Charts Row */}
                    <div className="dashboard-two-col">
                        {/* Early Leave vs Tracked */}
                        <div className="glass-card chart-card">
                            <h3>Benefit Utilization vs Actual Tracking</h3>
                            <p className="card-desc">Comparing users who left early vs those who logged a workout.</p>
                            <div className="chart-wrapper">
                                <div className="custom-bar-chart">
                                    {participationVsBenefitData.length === 0 ? (
                                        <div className="text-center text-muted p-md">No data available</div>
                                    ) : (
                                        participationVsBenefitData.map((data, index) => {
                                            const maxVal = 150; // Arbitrary max for scaling
                                            const leavePct = (data.earlyLeave / maxVal) * 100;
                                            const trackedPct = (data.tracked / maxVal) * 100;
                                            return (
                                                <div className="custom-grouped-row" key={index}>
                                                    <div className="custom-bar-label font-display">{data.name}</div>
                                                    <div className="custom-grouped-track-wrapper">
                                                        <div className="custom-grouped-track">
                                                            <div className="custom-grouped-fill" style={{ width: `${leavePct}%` }} className={`custom-grouped-fill bg-secondary`}>
                                                                {data.earlyLeave}
                                                            </div>
                                                        </div>
                                                        <div className="custom-grouped-track">
                                                            <div className="custom-grouped-fill" style={{ width: `${trackedPct}%` }} className={`custom-grouped-fill bg-primary`}>
                                                                {data.tracked}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>
                                <div className="chart-legend">
                                    <div className="legend-item">
                                        <div className="legend-color bg-secondary"></div>
                                        Used Early Leave
                                    </div>
                                    <div className="legend-item">
                                        <div className="legend-color bg-primary"></div>
                                        Tracked Workout
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sport Distribution */}
                        <div className="glass-card chart-card">
                            <h3>Sport Distribution</h3>
                            <p className="card-desc">Popularity of registered sports across all departments.</p>
                            <div className="chart-wrapper">
                                <div className="custom-bar-chart">
                                    {sportDistributionData.map((data, index) => {
                                        const maxPercent = sportDistributionData.reduce((acc, curr) => curr.value > acc ? curr.value : acc, 0);
                                        const pct = (data.value / maxPercent) * 100; // Relative to the max item
                                        return (
                                            <div className="custom-bar-row" key={index}>
                                                <div className="custom-bar-label">{data.name}</div>
                                                <div className="custom-bar-track-wrapper">
                                                    <div className="custom-bar-track">
                                                        <div
                                                            className="custom-bar-fill"
                                                            style={{ width: `${pct}%`, background: data.color }}
                                                        ></div>
                                                    </div>
                                                </div>
                                                <div className="custom-bar-value">{data.value}%</div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Employee Activities Feed (Moved Up) */}
                    <div className="glass-card mt-xl mb-xl">
                        <div className="card-header">
                            <h3><Activity size={20} color="var(--color-primary)" /> Lịch Sử Hoạt Động (Strava / GPS)</h3>
                            <p className="card-desc">Dữ liệu nhân viên đồng bộ từ ứng dụng tập luyện và check-in thực tế.</p>
                        </div>
                        <div className="employee-activities-list" style={{ maxHeight: '350px', overflowY: 'auto' }}>
                            {employeeActivities.length === 0 && (
                                <p className="text-muted text-center p-xl">Chưa có hoạt động nào được đồng bộ.</p>
                            )}
                            {employeeActivities.map((act, idx) => (
                                <div key={idx} className="emp-activity-row">
                                    <div className="emp-activity-icon">
                                        {act.type === 'strava' ? '🔥' : act.type === 'gps_checkin' ? '📍' : act.type === 'photo_upload' ? '📸' : '🏃'}
                                    </div>
                                    <div className="emp-activity-info">
                                        <div className="emp-activity-name">{act.name || 'Nhân viên'} <span className="text-xs text-muted ml-sm">({act.sport})</span></div>
                                        <div className="emp-activity-detail">
                                            <span className={`badge ${act.type === 'strava' ? 'badge-primary' : 'badge-secondary'}`}>
                                                {act.type === 'strava' ? 'Strava' : act.type === 'gps_checkin' ? 'GPS' : 'Photo'}
                                            </span>
                                            {act.notes && <span className="text-muted ml-sm text-sm">· {act.notes}</span>}
                                        </div>
                                    </div>
                                    <div className="emp-activity-stats font-bold text-success">
                                        {act.distance ? <span>{act.distance} km</span> : null}
                                        {act.duration && !act.distance ? <span>{act.duration} phút</span> : null}
                                    </div>
                                    <div className="emp-activity-time text-xs ml-md text-right">
                                        {new Date(act.timestamp).toLocaleString('vi-VN')}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Weekly Engagement Chart */}
                    <div className="glass-card chart-card full-width">
                        <h3>Company Weekly Engagement Trend</h3>
                        <div className="chart-wrapper">
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={weeklyTrendData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                                    <XAxis dataKey="name" stroke="var(--color-text-secondary)" />
                                    <YAxis stroke="var(--color-text-secondary)" />
                                    <RechartsTooltip
                                        contentStyle={{ backgroundColor: 'var(--color-bg-elevated)', borderColor: 'var(--color-border)', color: '#fff' }}
                                    />
                                    <RechartsLegend />
                                    <Line type="monotone" dataKey="participation" name="Active Members" stroke="var(--color-primary)" strokeWidth={3} dot={{ r: 4, fill: 'var(--color-primary)' }} activeDot={{ r: 6 }} />
                                    <Line type="monotone" dataKey="target" name="Company Target" stroke="var(--color-success)" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Leaderboards */}
                    <div className="dashboard-two-col">
                        <div className="glass-card leaderboard-card">
                            <div className="leaderboard-header">
                                <h3>Performance Board</h3>
                                <span className="badge badge-primary">Distance (Running/Cycling)</span>
                            </div>
                            <div className="leaderboard-list">
                                <div className="text-center text-muted p-md">No data available</div>
                            </div>
                        </div>

                        <div className="glass-card leaderboard-card">
                            <div className="leaderboard-header">
                                <h3>Attendance Board</h3>
                                <span className="badge badge-secondary">Hours (Football/Badminton)</span>
                            </div>
                            <div className="leaderboard-list">
                                <div className="text-center text-muted p-md">No data available</div>
                            </div>
                        </div>
                    </div>


                </div>
            </main>
        </div>
    );
}
