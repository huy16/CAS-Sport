import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import { Target, CheckCircle, Clock, XCircle } from 'lucide-react';

const SPORTS = ['Running', 'Cycling', 'Swimming', 'Yoga', 'Badminton', 'Football', 'Tennis'];

export default function RegisterSport() {
    const { currentUser, submitRequest, requests } = useAuth();
    const [sport, setSport] = useState('Running');
    const [requestType, setRequestType] = useState<'New Enrollment' | 'Change Sport' | 'Renewal'>('New Enrollment');
    const [registrationDate, setRegistrationDate] = useState(new Date().toISOString().split('T')[0]);
    const [submitted, setSubmitted] = useState(false);

    const myRequests = requests.filter(r => r.userId === currentUser?.email);
    const pendingCount = myRequests.filter(r => r.status === 'pending').length;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!currentUser) return;

        // Block request if there is already a pending one to prevent spam
        if (pendingCount > 0) {
            alert('You already have a pending request. Please wait for HR approval.');
            return;
        }

        const initials = currentUser.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

        submitRequest({
            userId: currentUser.email,
            name: currentUser.name,
            dept: currentUser.department || 'Unknown',
            sport,
            requestType,
            date: registrationDate,
            initials,
            color: 'user-color-' + (Math.floor(Math.random() * 5) + 1)
        });

        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <div className="dashboard-container">
            <Sidebar activePage="register-sport" />

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <h2>Register Sport</h2>
                        <p className="dashboard-subtitle">Enroll in a new sport or change your current one.</p>
                    </div>
                </header>

                <div className="dashboard-content grid-col-2">
                    <div className="glass-card p-xl h-fit">
                        <h3 className="mb-lg flex items-center gap-sm">
                            <Target size={20} className="text-primary" />
                            Submit a new Request
                        </h3>
                        {submitted ? (
                            <div className="text-center py-2xl">
                                <CheckCircle size={64} className="mx-auto text-success mb-md" />
                                <h3 className="text-xl mb-sm">Request Submitted!</h3>
                                <p className="text-muted">Your request has been sent to HR for approval.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-lg">


                                <div className="form-group">
                                    <label htmlFor="sport" className="form-label mb-sm block">Select Sport</label>
                                    <select
                                        id="sport"
                                        className="form-input w-full p-md rounded-lg bg-dark-bg border border-neutral-700"
                                        value={sport}
                                        onChange={(e) => setSport(e.target.value)}
                                    >
                                        {SPORTS.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="registrationDate" className="form-label mb-sm block">Requested Date</label>
                                    <input
                                        type="date"
                                        id="registrationDate"
                                        className="form-input w-full p-md rounded-lg bg-dark-bg border border-neutral-700 text-white"
                                        value={registrationDate}
                                        onChange={(e) => setRegistrationDate(e.target.value)}
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-full flex items-center justify-center gap-sm p-md text-lg"
                                    disabled={pendingCount > 0}
                                >
                                    <Target size={20} />
                                    {pendingCount > 0 ? 'Pending Request Exists' : 'Submit Request'}
                                </button>
                            </form>
                        )}
                    </div>

                    <div className="glass-card p-xl h-fit">
                        <h3 className="mb-lg">My Request History</h3>
                        {myRequests.length === 0 ? (
                            <div className="text-center py-2xl text-muted text-sm">
                                You haven't made any requests yet.
                            </div>
                        ) : (
                            <div className="space-y-md">
                                {myRequests.map(req => (
                                    <div key={req.id} className="p-md rounded-lg border border-neutral-700 bg-neutral-900/50 flex items-center justify-between">
                                        <div>
                                            <div className="font-medium text-white flex items-center gap-sm">
                                                {req.sport}
                                                <span className="badge badge-secondary scale-90 origin-left">{req.requestType}</span>
                                            </div>
                                            <div className="text-sm text-muted mt-xs">Requested on: {req.date}</div>
                                        </div>
                                        <div>
                                            {req.status === 'pending' && <span className="badge badge-primary flex items-center gap-xs"><Clock size={12} /> Pending</span>}
                                            {req.status === 'approved' && <span className="badge badge-success flex items-center gap-xs"><CheckCircle size={12} /> Approved</span>}
                                            {req.status === 'rejected' && <span className="badge badge-danger flex items-center gap-xs"><XCircle size={12} /> Rejected</span>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
