import { useState, useEffect, createContext, useContext } from 'react';
import { authApi } from '../services/api.ts';

interface User {
  id: number;
  username: string;
  role: number;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  error: string | null;
  login: (username: string, password: string) => Promise<void>;
  register: (data: {
    username: string;
    password: string;
    studentId?: string;
    realName?: string;
    phone?: string;
  }) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (username: string, password: string) => {
    try {
      const response: any = await authApi.login(username, password);
      if (response.code === 200) {
        const { token, username: uname, role, id } = response.data;
        localStorage.setItem('token', token);
        setUser({ id: id || 0, username: uname, role });
        setIsAuthenticated(true);
        setError(null);
      } else {
        setError(response.msg || '登录失败');
        throw new Error(response.msg);
      }
    } catch (err: any) {
      setError(err.response?.data?.msg || '登录失败');
      throw err;
    }
  };

  const register = async (data: {
    username: string;
    password: string;
    studentId?: string;
    realName?: string;
    phone?: string;
  }) => {
    try {
      const response: any = await authApi.register(data);
      if (response.code === 200) {
        setError(null);
      } else {
        setError(response.msg || '注册失败');
        throw new Error(response.msg);
      }
    } catch (err: any) {
      setError(err.response?.data?.msg || '注册失败');
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setIsAuthenticated(false);
  };

  const clearError = () => {
    setError(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, error, login, register, logout, clearError }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};