import { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('assistivekart_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register' | 'forgot'

  useEffect(() => {
    if (user) {
      localStorage.setItem('assistivekart_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('assistivekart_user');
    }
  }, [user]);

  const openAuthModal = (mode = 'login') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setAuthModalOpen(false);
  };

  const loginUser = async (email, password) => {
    const res = await api.login(email, password);
    if (res.user) {
      setUser(res.user);
      closeAuthModal();
    }
    return res;
  };

  const registerUser = async (name, email, password) => {
    const res = await api.register(name, email, password);
    if (res.user) {
      setUser(res.user);
      closeAuthModal();
    }
    return res;
  };

  const sendForgotPasswordOTP = async (email) => {
    return await api.sendForgotPasswordOTP(email);
  };

  const resetPasswordWithOTP = async (email, otp, newPassword) => {
    return await api.resetPasswordWithOTP(email, otp, newPassword);
  };

  const logoutUser = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        authModalOpen,
        authMode,
        setAuthMode,
        openAuthModal,
        closeAuthModal,
        loginUser,
        registerUser,
        sendForgotPasswordOTP,
        resetPasswordWithOTP,
        logoutUser,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
