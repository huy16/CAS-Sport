import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

type Role = 'hr' | 'employee' | null;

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
    login: (role: Role, user?: UserAccount) => void;
    logout: () => void;
    register: (account: UserAccount) => { success: boolean; message: string };
    getAccounts: () => UserAccount[];
}

const ACCOUNTS_KEY = 'cas_sport_accounts';
const SESSION_KEY = 'cas_sport_session';

// Default accounts
const DEFAULT_ACCOUNTS: UserAccount[] = [
    { name: 'HR Admin', email: 'hr@cas.com', password: 'cas123', role: 'hr', department: 'HR' },
    { name: 'Phan Nhật Huy', email: 'huy@cas.com', password: 'cas123', role: 'employee', department: 'Engineering' },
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

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [role, setRole] = useState<Role>(null);
    const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);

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

    // Initialize from local storage on first load
    React.useEffect(() => {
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
        <AuthContext.Provider value={{ role, currentUser, login, logout, register, getAccounts }}>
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
