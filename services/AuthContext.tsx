import React, { createContext, useState, useContext } from 'react';
import authService from '../services/authService';

const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: any) => {
  const [user, setUser] = useState<{ email: string, isAdmin: boolean } | null>(null);

  const login = async (email: string, senha: string) => {
    const res = await authService.verificarLogin(email, senha);
    if (res.sucesso) {
      setUser({ email: res.email || email, isAdmin: !!res.isAdmin });
    }
    return res;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAdmin: user?.isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);