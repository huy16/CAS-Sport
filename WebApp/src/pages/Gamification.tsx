import { Target, Zap, Shield, Trophy, Users, Activity } from 'lucide-react';

import Sidebar from '../components/Sidebar';

export default function Gamification() {
    return (
        <div className="dashboard-container">
            <Sidebar activePage="gamification" />

            {/* Main Content */}
            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <h2>Gamification & Rewards</h2>
                        <p className="dashboard-subtitle">Active challenges, department battles, and points system.</p>
                    </div>
                </header>

                <div className="dashboard-content">
                    {/* Active Challenges */}
                    <div className="approval-section">
                        <h3><Target size={20} color="var(--color-primary)" /> Active Challenges</h3>

                        <div className="challenges-grid">
                            {/* Challenge 1 */}
                            <div className="glass-card challenge-card">
                                <div className="challenge-banner">
                                    <div className="challenge-badge">
                                        <Shield size={14} /> Global
                                    </div>
                                    <h4 className="challenge-title">Summer Fat Burn - 10,000 km</h4>
                                    <p className="challenge-desc">Company-wide goal for October</p>
                                </div>
                                <div className="challenge-content">
                                    <div className="progress-container">
                                        <div className="progress-header">
                                            <span>Progress</span>
                                            <span>6,450 km / 10,000 km</span>
                                        </div>
                                        <div className="progress-bar">
                                            <div className="progress-fill w-64-5"></div>
                                        </div>
                                    </div>
                                    <div className="text-center text-muted font-sm-mt-md">
                                        15 Days Remaining
                                    </div>
                                </div>
                            </div>

                            {/* Challenge 2 */}
                            <div className="glass-card challenge-card">
                                <div className="challenge-banner bg-gradient-orange-blue">
                                    <div className="challenge-badge">
                                        <Zap size={14} /> PvP
                                    </div>
                                    <h4 className="challenge-title">Engineering vs Sales</h4>
                                    <p className="challenge-desc">Most Active Hours Weekly</p>
                                </div>
                                <div className="challenge-content">
                                    <div className="progress-container mb-0">
                                        <div className="progress-bar h-12px">
                                            <div className="progress-fill w-60-orange-l"></div>
                                            <div className="w-40-blue-l-h-100"></div>
                                        </div>
                                    </div>
                                    <div className="challenge-teams">
                                        <div className="team-stat">
                                            <span className="team-score c-orange">142h</span>
                                            <span className="team-name">Engineering</span>
                                        </div>
                                        <div className="team-stat">
                                            <span className="team-score c-blue">98h</span>
                                            <span className="team-name">Sales</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Points & Badges System */}
                    <div className="points-section">
                        <h3><Trophy size={20} color="#FFD700" /> Points System</h3>
                        <p className="dashboard-subtitle mb-md">How users earn points for the internal leaderboard.</p>

                        <div className="points-grid">
                            <div className="glass-card point-card">
                                <div className="point-icon"><Activity size={20} /></div>
                                <div className="point-info">
                                    <h4>+10 Pts</h4>
                                    <p>Per logged activity</p>
                                </div>
                            </div>
                            <div className="glass-card point-card">
                                <div className="point-icon"><Shield size={20} /></div>
                                <div className="point-info">
                                    <h4>+50 Pts</h4>
                                    <p>Weekly streak (3+ days)</p>
                                </div>
                            </div>
                            <div className="glass-card point-card">
                                <div className="point-icon"><Target size={20} /></div>
                                <div className="point-info">
                                    <h4>+100 Pts</h4>
                                    <p>Challenge completion</p>
                                </div>
                            </div>
                            <div className="glass-card point-card">
                                <div className="point-icon"><Users size={20} /></div>
                                <div className="point-info">
                                    <h4>+25 Pts</h4>
                                    <p>Organize team game</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}
