import { Link, useNavigate } from 'react-router-dom';
import { Activity, Users, UserCog, Award, FileText, Settings, Flame, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
    activePage: 'dashboard' | 'employees' | 'employee-settings' | 'gamification' | 'approvals' | 'proof-of-workout';
}

export default function Sidebar({ activePage }: SidebarProps) {
    const { role, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = (e: React.MouseEvent) => {
        e.preventDefault();
        logout();
        navigate('/login');
    };

    return (
        <aside className="dashboard-sidebar">
            <div className="brand dashboard-brand">
                <Flame className="brand-icon" size={24} />
                <span className="brand-highlight">CAS</span> Sport
            </div>

            <nav className="sidebar-nav">
                {/* HR Only Links */}
                {role === 'hr' && (
                    <>
                        <Link to="/dashboard" className={`sidebar-link ${activePage === 'dashboard' ? 'active' : ''}`}>
                            <Activity className="btn-icon" size={18} /> Overview
                        </Link>
                        <Link to="/employees" className={`sidebar-link ${activePage === 'employees' ? 'active' : ''}`}>
                            <Users className="btn-icon" size={18} /> Employees
                        </Link>
                        <Link to="/employee-settings" className={`sidebar-link ${activePage === 'employee-settings' ? 'active' : ''}`}>
                            <UserCog className="btn-icon" size={18} /> Management
                        </Link>
                        <Link to="/approvals" className={`sidebar-link ${activePage === 'approvals' ? 'active' : ''}`}>
                            <FileText className="btn-icon" size={18} /> Approvals
                        </Link>
                    </>
                )}

                {/* Shared / Employee Links */}
                <Link to="/gamification" className={`sidebar-link ${activePage === 'gamification' ? 'active' : ''}`}>
                    <Award className="btn-icon" size={18} /> Gamification
                </Link>
                {role === 'employee' && (
                    <Link to="/proof-of-workout" className={`sidebar-link ${activePage === 'proof-of-workout' ? 'active' : ''}`}>
                        <Settings className="btn-icon" size={18} /> Sync Apps
                    </Link>
                )}
            </nav>

            <div className="sidebar-footer sidebar-footer-container">
                <Link to="/" className="sidebar-link">← Back to Home</Link>
                <a href="#" onClick={handleLogout} className="sidebar-link sidebar-logout">
                    <LogOut size={16} /> Logout
                </a>
            </div>
        </aside>
    );
}
