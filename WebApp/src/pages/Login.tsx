import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame, Mail, Lock, User, Building, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { UserAccount } from '../context/AuthContext';
import './login.css';

export default function Login() {
    const { login, register, getAccounts } = useAuth();
    const navigate = useNavigate();

    const [isRegister, setIsRegister] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Form fields
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [department, setDepartment] = useState('');
    const [role, setRole] = useState<'hr' | 'employee'>('employee');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!email.trim() || !password.trim()) {
            setError('Please enter email and password.');
            return;
        }

        const accounts = getAccounts();
        const user = accounts.find(
            a => a.email.toLowerCase() === email.toLowerCase() && a.password === password
        );

        if (!user) {
            setError('Invalid email or password.');
            return;
        }

        login(user.role, user);
        if (user.role === 'hr') {
            navigate('/dashboard');
        } else {
            navigate('/proof-of-workout');
        }
    };

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!name.trim() || !email.trim() || !password.trim()) {
            setError('Please fill in all required fields.');
            return;
        }

        if (password.length < 4) {
            setError('Password must be at least 4 characters.');
            return;
        }

        const newAccount: UserAccount = {
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password,
            role,
            department: department.trim() || undefined,
        };

        const result = register(newAccount);
        if (result.success) {
            setSuccess('Account created! You can now log in.');
            setTimeout(() => {
                setIsRegister(false);
                setSuccess('');
                setName('');
                setDepartment('');
            }, 1500);
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card glass-card">
                <div className="login-header">
                    <Flame className="brand-icon" size={48} />
                    <h1 className="login-title"><span className="brand-highlight">CAS</span> Sport</h1>
                    <p className="login-subtitle">
                        {isRegister ? 'Create your account' : 'Welcome back! Sign in to continue'}
                    </p>
                </div>

                <form className="login-form" onSubmit={isRegister ? handleRegister : handleLogin}>
                    {isRegister && (
                        <div className="form-group">
                            <label className="form-label"><User size={14} /> Full Name</label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                autoFocus
                            />
                        </div>
                    )}

                    <div className="form-group">
                        <label className="form-label"><Mail size={14} /> Email</label>
                        <input
                            type="email"
                            className="form-input"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoFocus={!isRegister}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label"><Lock size={14} /> Password</label>
                        <div className="password-wrapper">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                className="form-input"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label="Toggle password visibility"
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </div>

                    {isRegister && (
                        <>
                            <div className="form-group">
                                <label className="form-label"><Building size={14} /> Department</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="e.g. Engineering, HR, Sales"
                                    value={department}
                                    onChange={(e) => setDepartment(e.target.value)}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Role</label>
                                <div className="role-selector">
                                    <button
                                        type="button"
                                        className={`role-btn ${role === 'employee' ? 'active' : ''}`}
                                        onClick={() => setRole('employee')}
                                    >
                                        <User size={16} /> Employee
                                    </button>
                                    <button
                                        type="button"
                                        className={`role-btn ${role === 'hr' ? 'active' : ''}`}
                                        onClick={() => setRole('hr')}
                                    >
                                        <Building size={16} /> HR Admin
                                    </button>
                                </div>
                            </div>
                        </>
                    )}

                    {error && <div className="form-error">{error}</div>}
                    {success && <div className="form-success">{success}</div>}

                    <button type="submit" className="btn btn-primary login-btn">
                        {isRegister ? 'Create Account' : 'Sign In'}
                    </button>
                </form>

                <div className="login-footer">
                    <p>
                        {isRegister ? 'Already have an account?' : "Don't have an account?"}
                        <button
                            className="link-btn"
                            onClick={() => { setIsRegister(!isRegister); setError(''); setSuccess(''); }}
                        >
                            {isRegister ? 'Sign In' : 'Register'}
                        </button>
                    </p>
                </div>

                {!isRegister && (
                    <div className="login-hint">
                        <p>Demo accounts: <code>hr@cas.com</code> / <code>huy@cas.com</code> — Password: <code>cas123</code></p>
                    </div>
                )}
            </div>
        </div>
    );
}
