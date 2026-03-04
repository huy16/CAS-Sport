import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

import { CheckCircle, AlertTriangle, AlertOctagon, Check } from 'lucide-react';

const inactivityWarnings: any[] = [];

import Sidebar from '../components/Sidebar';

export default function Approvals() {
    const { requests, approveRequest, rejectRequest } = useAuth();

    // Derived state for the UI
    const pendingApprovals = requests.filter(r => r.status === 'pending');
    const approvedList = requests.filter(r => r.status === 'approved');

    const [warnings, setWarnings] = useState(inactivityWarnings);
    const [sentWarningIds, setSentWarningIds] = useState<number[]>([]);

    const handleSendWarning = (id: number) => {
        setSentWarningIds([...sentWarningIds, id]);
        setTimeout(() => {
            handleWarn(id);
            setSentWarningIds((prev) => prev.filter(wId => wId !== id));
        }, 1500);
    };

    const handleApprove = (id: number) => {
        approveRequest(id);
        // Show toast notification in a real app
    };

    const handleReject = (id: number) => {
        rejectRequest(id);
    };

    const handleWarn = (id: number) => {
        setWarnings(warnings.filter(w => w.id !== id));
    };

    return (
        <div className="dashboard-container">
            <Sidebar activePage="approvals" />

            {/* Main Content */}
            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <h2>Approvals & Compliance</h2>
                        <p className="dashboard-subtitle">Manage policy enrollments and monitor inactive participants.</p>
                    </div>
                </header>

                <div className="dashboard-content">
                    {/* Pending Approvals Section */}
                    <section className="approval-section">
                        <h3><AlertOctagon size={20} color="var(--color-primary)" /> Pending Enrollments ({pendingApprovals.length})</h3>

                        {pendingApprovals.length === 0 ? (
                            <div className="glass-card text-center text-muted p-2xl">
                                All caught up! No pending approvals.
                            </div>
                        ) : (
                            <div className="approval-grid">
                                {pendingApprovals.map(req => (
                                    <div key={req.id} className="glass-card approval-card">
                                        <div className="approval-header">
                                            <div className="approval-user">
                                                <div className={`user-avatar avatar-lg ${req.color}`}>{req.initials}</div>
                                                <div>
                                                    <div className="user-name">{req.name}</div>
                                                    <div className="user-dept">{req.dept}</div>
                                                </div>
                                            </div>
                                            <span className="badge badge-primary">{req.requestType}</span>
                                        </div>
                                        <div className="approval-details">
                                            <div><strong>Sport:</strong> {req.sport}</div>
                                            <div><strong>Requested Date:</strong> {req.date}</div>
                                        </div>
                                        <div className="approval-actions">
                                            <button onClick={() => handleApprove(req.id)} className="btn btn-approve">Approve</button>
                                            <button onClick={() => handleReject(req.id)} className="btn btn-reject">Reject</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>

                    {/* Approved Users Section */}
                    <section className="approval-section">
                        <h3><CheckCircle size={20} color="var(--color-success)" /> Recently Approved ({approvedList.length})</h3>

                        {approvedList.length === 0 ? (
                            <div className="glass-card text-center text-muted p-2xl">
                                No recently approved users.
                            </div>
                        ) : (
                            <div className="approval-grid">
                                {approvedList.map(req => (
                                    <div key={req.id} className="glass-card approval-card opacity-80">
                                        <div className="approval-header">
                                            <div className="approval-user">
                                                <div className={`user-avatar avatar-lg ${req.color}`}>{req.initials}</div>
                                                <div>
                                                    <div className="user-name">{req.name}</div>
                                                    <div className="user-dept">{req.dept}</div>
                                                </div>
                                            </div>
                                            <span className="badge badge-secondary">Approved</span>
                                        </div>
                                        <div className="approval-details">
                                            <div><strong>Sport:</strong> {req.sport}</div>
                                            <div><strong>Approved On:</strong> {req.date}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>

                    {/* Inactivity Warnings Section */}
                    <section className="approval-section">
                        <h3><AlertTriangle size={20} color="var(--color-warning)" /> Inactivity Warnings ({warnings.length})</h3>
                        <p className="dashboard-subtitle mb-md">Users who have taken early leave without tracking recent activity.</p>

                        {warnings.length === 0 ? (
                            <div className="glass-card text-center text-muted p-2xl">
                                No inactive users flagged.
                            </div>
                        ) : (
                            <div className="approval-grid">
                                {warnings.map(warn => (
                                    <div key={warn.id} className={`glass-card approval-card ${warn.severity === 'danger' ? 'danger-card' : 'warning-card'}`}>
                                        <div className="approval-header">
                                            <div className="approval-user">
                                                <div className={`user-avatar avatar-lg ${warn.color}`}>{warn.initials}</div>
                                                <div>
                                                    <div className="user-name">{warn.name}</div>
                                                    <div className="user-dept">{warn.dept}</div>
                                                </div>
                                            </div>
                                            {warn.severity === 'danger' ?
                                                <AlertOctagon size={24} color="var(--color-danger)" /> :
                                                <AlertTriangle size={24} color="var(--color-warning)" />
                                            }
                                        </div>
                                        <div className="approval-details">
                                            <div><strong>Registered Sport:</strong> {warn.sport}</div>
                                            <div className={warn.severity === 'danger' ? 'text-danger' : 'text-warning'}>
                                                <strong>Days Inactive:</strong> {warn.daysInactive} days
                                            </div>
                                            <div className="text-muted">Last Active: {warn.lastActive}</div>
                                        </div>
                                        <div className="approval-actions">
                                            <button
                                                className={`btn ${sentWarningIds.includes(warn.id) ? 'btn-approve' : 'btn-warn'} flex items-center justify-center gap-2`}
                                                onClick={() => handleSendWarning(warn.id)}
                                                disabled={sentWarningIds.includes(warn.id)}
                                            >
                                                {sentWarningIds.includes(warn.id) ? <><Check size={16} /> Notification Sent</> : 'Send Warning Email'}
                                            </button>
                                            <button onClick={() => handleWarn(warn.id)} className="btn btn-reject">Revoke Benefit</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>

                </div>
            </main>
        </div>
    );
}
