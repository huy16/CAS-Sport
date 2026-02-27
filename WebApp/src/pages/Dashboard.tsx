import { useEffect, useState } from 'react';

import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
    PieChart, Pie, Cell, LineChart, Line, CartesianGrid
} from 'recharts';
import {
    Users, UserCheck, AlertTriangle, TrendingUp, Activity
} from 'lucide-react';

// Mock Data
const weeklyTrendData = [
    { name: 'Mon', participation: 85, target: 80 },
    { name: 'Tue', participation: 92, target: 80 },
    { name: 'Wed', participation: 88, target: 80 },
    { name: 'Thu', participation: 95, target: 80 },
    { name: 'Fri', participation: 75, target: 80 },
    { name: 'Sat', participation: 60, target: 80 },
    { name: 'Sun', participation: 65, target: 80 },
];

const sportDistributionData = [
    { name: 'Running', value: 45, color: '#FF5A00' },
    { name: 'Football', value: 25, color: '#0056D2' },
    { name: 'Badminton', value: 15, color: '#10B981' },
    { name: 'Cycling', value: 10, color: '#F59E0B' },
    { name: 'Swimming', value: 5, color: '#8B5CF6' },
];

const participationVsBenefitData = [
    { name: 'W1', earlyLeave: 120, tracked: 110 },
    { name: 'W2', earlyLeave: 125, tracked: 115 },
    { name: 'W3', earlyLeave: 130, tracked: 105 }, // Gap!
    { name: 'W4', earlyLeave: 128, tracked: 125 },
];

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
                            <div className="stat-value">128</div>
                            <div className="stat-trend positive">↑ 12% vs last month</div>
                        </div>
                        <div className="glass-card stat-card">
                            <div className="stat-icon-wrapper"><UserCheck size={24} color="var(--color-success)" /></div>
                            <div className="stat-title">Avg Active Days</div>
                            <div className="stat-value">3.2<span className="stat-unit">days/wk</span></div>
                            <div className="stat-trend neutral">→ Stable</div>
                        </div>
                        <div className="glass-card stat-card">
                            <div className="stat-icon-wrapper"><TrendingUp size={24} color="var(--color-secondary-light)" /></div>
                            <div className="stat-title">Total Distance</div>
                            <div className="stat-value">4,250<span className="stat-unit">km</span></div>
                            <div className="stat-trend positive">↑ 450km this week</div>
                        </div>
                        <div className="glass-card stat-card">
                            <div className="stat-icon-wrapper"><AlertTriangle size={24} color="var(--color-warning)" /></div>
                            <div className="stat-title">Missing Records</div>
                            <div className="stat-value warning">15</div>
                            <div className="stat-trend negative">Users took benefit without tracking</div>
                        </div>
                    </div>

                    {/* Charts Row */}
                    <div className="dashboard-two-col">
                        {/* Early Leave vs Tracked */}
                        <div className="glass-card chart-card">
                            <h3>Benefit Utilization vs Actual Tracking</h3>
                            <p className="card-desc">Comparing users who left early vs those who logged a workout.</p>
                            <div className="chart-wrapper">
                                <ResponsiveContainer width="100%" height={300}>
                                    <BarChart data={participationVsBenefitData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                                        <XAxis dataKey="name" stroke="var(--color-text-secondary)" tick={{ fill: 'var(--color-text-secondary)' }} />
                                        <YAxis stroke="var(--color-text-secondary)" tick={{ fill: 'var(--color-text-secondary)' }} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: 'var(--color-bg-elevated)', borderColor: 'var(--color-border)', color: '#fff' }}
                                            itemStyle={{ color: '#fff' }}
                                        />
                                        <Legend />
                                        <Bar dataKey="earlyLeave" name="Used Early Leave" fill="var(--color-secondary)" radius={[4, 4, 0, 0]} />
                                        <Bar dataKey="tracked" name="Tracked Workout" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Sport Distribution */}
                        <div className="glass-card chart-card">
                            <h3>Sport Distribution</h3>
                            <p className="card-desc">Popularity of registered sports across all departments.</p>
                            <div className="chart-wrapper pie-chart-wrapper">
                                <ResponsiveContainer width="100%" height={300}>
                                    <PieChart>
                                        <Pie
                                            data={sportDistributionData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={100}
                                            paddingAngle={5}
                                            dataKey="value"
                                            stroke="none"
                                        >
                                            {sportDistributionData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip
                                            contentStyle={{ backgroundColor: 'var(--color-bg-elevated)', borderColor: 'var(--color-border)', color: '#fff' }}
                                            itemStyle={{ color: '#fff' }}
                                        />
                                        <Legend layout="vertical" verticalAlign="middle" align="right" />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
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
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'var(--color-bg-elevated)', borderColor: 'var(--color-border)', color: '#fff' }}
                                    />
                                    <Legend />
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
                                <div className="leaderboard-item rank-1">
                                    <div className="rank-badge">1</div>
                                    <div className="user-info">
                                        <div className="user-avatar user-color-1">NB</div>
                                        <div className="user-details">
                                            <div className="user-name">Nguyen Van A</div>
                                            <div className="user-dept">Engineering</div>
                                        </div>
                                    </div>
                                    <div className="user-score">145 <span className="stat-unit">km</span></div>
                                </div>
                                <div className="leaderboard-item rank-2">
                                    <div className="rank-badge">2</div>
                                    <div className="user-info">
                                        <div className="user-avatar user-color-2">TD</div>
                                        <div className="user-details">
                                            <div className="user-name">Tran Thi B</div>
                                            <div className="user-dept">Marketing</div>
                                        </div>
                                    </div>
                                    <div className="user-score">112 <span className="stat-unit">km</span></div>
                                </div>
                                <div className="leaderboard-item rank-3">
                                    <div className="rank-badge">3</div>
                                    <div className="user-info">
                                        <div className="user-avatar user-color-3">LM</div>
                                        <div className="user-details">
                                            <div className="user-name">Le Duc C</div>
                                            <div className="user-dept">Sales</div>
                                        </div>
                                    </div>
                                    <div className="user-score">98 <span className="stat-unit">km</span></div>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card leaderboard-card">
                            <div className="leaderboard-header">
                                <h3>Attendance Board</h3>
                                <span className="badge badge-secondary">Hours (Football/Badminton)</span>
                            </div>
                            <div className="leaderboard-list">
                                <div className="leaderboard-item rank-1">
                                    <div className="rank-badge">1</div>
                                    <div className="user-info">
                                        <div className="user-avatar user-color-4">PK</div>
                                        <div className="user-details">
                                            <div className="user-name">Pham Hai D</div>
                                            <div className="user-dept">Design</div>
                                        </div>
                                    </div>
                                    <div className="user-score">12 <span className="stat-unit">hrs</span></div>
                                </div>
                                <div className="leaderboard-item rank-2">
                                    <div className="rank-badge">2</div>
                                    <div className="user-info">
                                        <div className="user-avatar user-color-5">HT</div>
                                        <div className="user-details">
                                            <div className="user-name">Hoang Van E</div>
                                            <div className="user-dept">Operations</div>
                                        </div>
                                    </div>
                                    <div className="user-score">10.5 <span className="stat-unit">hrs</span></div>
                                </div>
                                <div className="leaderboard-item rank-3">
                                    <div className="rank-badge">3</div>
                                    <div className="user-info">
                                        <div className="user-avatar user-color-1">VT</div>
                                        <div className="user-details">
                                            <div className="user-name">Vu Thi F</div>
                                            <div className="user-dept">HR</div>
                                        </div>
                                    </div>
                                    <div className="user-score">9 <span className="stat-unit">hrs</span></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Employee Activities Feed */}
                    <div className="glass-card" style={{ marginTop: 'var(--spacing-xl)' }}>
                        <div className="card-header">
                            <h3><Activity size={20} color="var(--color-primary)" /> Employee Activities</h3>
                        </div>
                        <div className="employee-activities-list">
                            {employeeActivities.length === 0 && (
                                <p className="text-muted text-center" style={{ padding: '24px' }}>No employee activities recorded yet.</p>
                            )}
                            {employeeActivities.map((act, idx) => (
                                <div key={idx} className="emp-activity-row">
                                    <div className="emp-activity-icon">
                                        {act.sport === 'Run' ? '🏃' : act.sport === 'Ride' ? '🚴' : act.sport === 'Swim' ? '🏊' : act.type === 'checkin' ? '📍' : act.type === 'photo' ? '📸' : '🏋️'}
                                    </div>
                                    <div className="emp-activity-info">
                                        <div className="emp-activity-name">{act.name || 'Employee'}</div>
                                        <div className="emp-activity-detail">
                                            <span className="emp-sport-tag">{act.sport}</span>
                                            {act.notes && <span className="text-muted"> · {act.notes}</span>}
                                        </div>
                                    </div>
                                    <div className="emp-activity-stats">
                                        {act.distance ? <span>{act.distance} km</span> : null}
                                        {act.duration ? <span>{act.duration} min</span> : null}
                                    </div>
                                    <div className="emp-activity-time">
                                        {new Date(act.timestamp).toLocaleDateString()}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
