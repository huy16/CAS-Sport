import { useState } from 'react';

import { Save, Check } from 'lucide-react';

const initialEmployeesData = [
    { id: 1, name: 'Nguyen Van A', dept: 'Engineering', email: 'a.nguyen@example.com', description: 'Backend Developer, enthusiastic about running.', initials: 'VA', color: 'user-color-1' },
    { id: 2, name: 'Tran Thi B', dept: 'Marketing', email: 'b.tran@example.com', description: 'Marketing Specialist, handles social media.', initials: 'TB', color: 'user-color-2' },
    { id: 3, name: 'Le Duc C', dept: 'Sales', email: 'c.le@example.com', description: 'Sales Exec. Prefers football on weekends.', initials: 'DC', color: 'user-color-3' },
    { id: 4, name: 'Pham Hai D', dept: 'Design', email: '', description: '', initials: 'HD', color: 'user-color-4' },
    { id: 5, name: 'Hoang Van E', dept: 'Operations', email: 'e.hoang@example.com', description: 'Operations Manager.', initials: 'VE', color: 'user-color-5' },
    { id: 6, name: 'Vu Thi F', dept: 'HR', email: '', description: '', initials: 'TF', color: 'user-color-1' },
];

import Sidebar from '../components/Sidebar';

export default function EmployeeSettings() {
    const [employees, setEmployees] = useState(initialEmployeesData);
    const [savedId, setSavedId] = useState<number | null>(null);

    const handleInputChange = (id: number, field: 'email' | 'description', value: string) => {
        setEmployees(employees.map(emp =>
            emp.id === id ? { ...emp, [field]: value } : emp
        ));
    };

    const handleSave = (id: number) => {
        // In a real app, this would send an API request
        setSavedId(id);
        setTimeout(() => setSavedId(null), 2000);
    };

    return (
        <div className="dashboard-container">
            <Sidebar activePage="employee-settings" />

            {/* Main Content */}
            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <h2>Employee Management</h2>
                        <p className="dashboard-subtitle">Configure email addresses and profile descriptions.</p>
                    </div>
                </header>

                <div className="dashboard-content">
                    <div className="glass-card">
                        <table className="settings-table">
                            <thead>
                                <tr>
                                    <th>Employee</th>
                                    <th>Email Address</th>
                                    <th>HR Description</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {employees.map((emp) => (
                                    <tr key={emp.id} className="settings-row">
                                        <td>
                                            <div className="approval-user">
                                                <div className={`user-avatar ${emp.color}`}>{emp.initials}</div>
                                                <div>
                                                    <div className="user-name">{emp.name}</div>
                                                    <div className="user-dept">{emp.dept}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <input
                                                type="email"
                                                className="form-input w-full"
                                                placeholder="Enter email..."
                                                value={emp.email}
                                                onChange={(e) => handleInputChange(emp.id, 'email', e.target.value)}
                                            />
                                        </td>
                                        <td>
                                            <textarea
                                                className="form-textarea w-full"
                                                placeholder="Enter description or notes..."
                                                value={emp.description}
                                                rows={2}
                                                onChange={(e) => handleInputChange(emp.id, 'description', e.target.value)}
                                            />
                                        </td>
                                        <td>
                                            <button
                                                className={`btn ${savedId === emp.id ? 'btn-approve' : 'btn-primary'} flex items-center gap-2`}
                                                onClick={() => handleSave(emp.id)}
                                            >
                                                {savedId === emp.id ? <><Check size={16} /> Saved</> : <><Save size={16} /> Save</>}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}
