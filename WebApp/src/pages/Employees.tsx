import { useState } from 'react';

import { Search, Filter } from 'lucide-react';

// Mock Data
const employeesData: any[] = [];

import Sidebar from '../components/Sidebar';

export default function Employees() {
    const [searchTerm, setSearchTerm] = useState('');
    const [deptFilter, setDeptFilter] = useState('All');
    const [sportFilter, setSportFilter] = useState('All');

    const filteredEmployees = employeesData.filter((emp: any) => {
        const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDept = deptFilter === 'All' || emp.dept === deptFilter;
        const matchesSport = sportFilter === 'All' || emp.sports.includes(sportFilter);
        return matchesSearch && matchesDept && matchesSport;
    });

    return (
        <div className="dashboard-container">
            <Sidebar activePage="employees" />

            {/* Main Content */}
            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <h2>Employee Directory</h2>
                        <p className="dashboard-subtitle">Manage "Sport Cards" and track individual participation.</p>
                    </div>
                </header>

                <div className="dashboard-content">
                    {/* HR Filters Bar */}
                    <div className="filters-bar">
                        <div className="filter-group">
                            <Filter size={18} color="var(--color-text-secondary)" />
                            <span className="filter-label">Filter by:</span>
                        </div>

                        <div className="filter-group">
                            <select
                                className="filter-select"
                                value={deptFilter}
                                onChange={(e) => setDeptFilter(e.target.value)}
                                aria-label="Filter by department"
                                title="Department Filter"
                            >
                                <option value="All">All Departments</option>
                                <option value="HR">HR</option>
                                <option value="CPS">CPS</option>
                                <option value="ICS">ICS</option>
                                <option value="QLDA">QLDA</option>
                                <option value="Cơ Khí">Cơ Khí</option>
                                <option value="Nông Nghiệp">Nông Nghiệp</option>
                            </select>
                        </div>

                        <div className="filter-group">
                            <select
                                className="filter-select"
                                value={sportFilter}
                                onChange={(e) => setSportFilter(e.target.value)}
                                aria-label="Filter by sport"
                                title="Sport Filter"
                            >
                                <option value="All">All Sports</option>
                                <option value="Running">Running</option>
                                <option value="Cycling">Cycling</option>
                                <option value="Football">Football</option>
                                <option value="Badminton">Badminton</option>
                                <option value="Swimming">Swimming</option>
                                <option value="None">Not Registered</option>
                            </select>
                        </div>

                        <div className="search-wrapper">
                            <Search className="search-icon" size={18} />
                            <input
                                type="text"
                                className="search-input"
                                placeholder="Search employees..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Sport Cards Grid */}
                    <div className="profiles-grid">
                        {filteredEmployees.map((emp: any) => (
                            <div key={emp.id} className="glass-card sport-card">
                                <div className="sport-card-header">
                                    <div className="avatar-wrapper">
                                        <div className={`sport-card-avatar ${emp.color}`}>
                                            {emp.initials}
                                        </div>
                                        <div className={`status-dot status-${emp.status}`} title={`Status: ${emp.status}`}></div>
                                    </div>
                                    <div className="user-details">
                                        <h3 className="user-name">{emp.name}</h3>
                                        <span className="user-dept">{emp.dept}</span>
                                        <div className="tag-list">
                                            {emp.sports.map((sport: string) => (
                                                <span key={sport} className="sport-tag">{sport}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="sport-card-stats">
                                    <div className="mini-stat">
                                        <span className="mini-stat-label">Total Time</span>
                                        <span className="mini-stat-val text-gradient">{emp.hours} hrs</span>
                                    </div>
                                    <div className="mini-stat">
                                        <span className="mini-stat-label">Total Distance</span>
                                        <span className="mini-stat-val text-gradient">{emp.distance} km</span>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {filteredEmployees.length === 0 && (
                            <div className="full-width text-center text-muted p-2xl">
                                No employees found matching the current filters.
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
