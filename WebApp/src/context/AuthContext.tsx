import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

type Role = 'hr' | 'employee' | null;

export interface SportRequest {
    id: number;
    userId: string; // email as ID
    name: string;
    dept: string;
    sport: string;
    requestType: 'New Enrollment' | 'Change Sport' | 'Renewal';
    date: string;
    status: 'pending' | 'approved' | 'rejected';
    initials: string;
    color: string;
}

export interface UserAccount {
    name: string;
    email: string;
    password: string;
    role: Role;
    department?: string;
}

interface AuthContextType {
    role: Role;
    currentUser: UserAccount | null;
    requests: SportRequest[];
    login: (role: Role, user?: UserAccount) => void;
    logout: () => void;
    register: (account: UserAccount) => { success: boolean; message: string };
    getAccounts: () => UserAccount[];
    submitRequest: (request: Omit<SportRequest, 'id' | 'status'>) => void;
    approveRequest: (id: number) => void;
    rejectRequest: (id: number) => void;
}

const ACCOUNTS_KEY = 'cas_sport_accounts';
const SESSION_KEY = 'cas_sport_session';
const REQUESTS_KEY = 'cas_sport_requests';

// Default accounts
const DEFAULT_ACCOUNTS: UserAccount[] = [
    { name: 'HR Admin', email: 'hr@cas.com', password: 'cas123', role: 'hr', department: 'HR' },
    { name: 'Phan Nhật Huy', email: 'huy@cas.com', password: 'cas123', role: 'employee', department: 'ICS' },
];

function loadAccounts(): UserAccount[] {
    const saved = localStorage.getItem(ACCOUNTS_KEY);
    if (saved) return JSON.parse(saved);
    // Initialize with defaults
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(DEFAULT_ACCOUNTS));
    return DEFAULT_ACCOUNTS;
}

function saveAccounts(accounts: UserAccount[]): void {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

function loadRequests(): SportRequest[] {
    const saved = localStorage.getItem(REQUESTS_KEY);
    if (saved) return JSON.parse(saved);
    return [];
}

function saveRequests(requests: SportRequest[]): void {
    localStorage.setItem(REQUESTS_KEY, JSON.stringify(requests));
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [role, setRole] = useState<Role>(null);
    const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
    const [requests, setRequests] = useState<SportRequest[]>([]);

    const login = (newRole: Role, user?: UserAccount) => {
        setRole(newRole);
        setCurrentUser(user || null);
        localStorage.setItem('cas_sport_role', newRole || '');
        if (user) {
            localStorage.setItem(SESSION_KEY, JSON.stringify(user));
        }
    };

    const logout = () => {
        setRole(null);
        setCurrentUser(null);
        localStorage.removeItem('cas_sport_role');
        localStorage.removeItem(SESSION_KEY);
    };

    const register = (account: UserAccount): { success: boolean; message: string } => {
        const accounts = loadAccounts();
        const exists = accounts.some(a => a.email.toLowerCase() === account.email.toLowerCase());
        if (exists) {
            return { success: false, message: 'Email already registered.' };
        }
        accounts.push(account);
        saveAccounts(accounts);
        return { success: true, message: 'Account created successfully!' };
    };

    const getAccounts = (): UserAccount[] => loadAccounts();

    const submitRequest = (requestData: Omit<SportRequest, 'id' | 'status'>) => {
        const newRequest: SportRequest = {
            ...requestData,
            id: Date.now(),
            status: 'pending'
        };
        const updatedRequests = [newRequest, ...requests];
        setRequests(updatedRequests);
        saveRequests(updatedRequests);
    };

    const approveRequest = (id: number) => {
        const updatedRequests = requests.map(req =>
            req.id === id ? { ...req, status: 'approved' as const } : req
        );
        setRequests(updatedRequests);
        saveRequests(updatedRequests);
    };

    const rejectRequest = (id: number) => {
        const updatedRequests = requests.map(req =>
            req.id === id ? { ...req, status: 'rejected' as const } : req
        );
        setRequests(updatedRequests);
        saveRequests(updatedRequests);
    };

    // Initialize from local storage on first load
    React.useEffect(() => {
        setRequests(loadRequests());
        const savedRole = localStorage.getItem('cas_sport_role') as Role;
        const savedSession = localStorage.getItem(SESSION_KEY);
        if (savedRole === 'hr' || savedRole === 'employee') {
            setRole(savedRole);
            if (savedSession) {
                try {
                    setCurrentUser(JSON.parse(savedSession));
                } catch { /* ignore */ }
            }
        }
    }, []);

    return (
        <AuthContext.Provider value={{
            role, currentUser, requests,
            login, logout, register, getAccounts,
            submitRequest, approveRequest, rejectRequest
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
