import React, { createContext, useContext, useEffect, useReducer, useRef } from 'react';
import * as SecureStore from 'expo-secure-store';
import { loginRequest } from '../api/auth';
import { AuthUser } from '../types';

// ─── State ───────────────────────────────────────────────────────────────────
interface AuthState {
  user: AuthUser | null;
  loading: boolean;
}

type AuthAction =
  | { type: 'RESTORE'; payload: AuthUser | null }
  | { type: 'SIGN_IN'; payload: AuthUser }
  | { type: 'SIGN_OUT' };

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'RESTORE': return { user: action.payload, loading: false };
    case 'SIGN_IN': return { user: action.payload, loading: false };
    case 'SIGN_OUT': return { user: null, loading: false };
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────
interface AuthContextValue {
  state: AuthState;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  skipAsGuest: () => void;
}

const AuthContext = createContext<AuthContextValue>(null!);

// ─── Provider ────────────────────────────────────────────────────────────────
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, { user: null, loading: true });

  useEffect(() => {
    (async () => {
      try {
        const token = await SecureStore.getItemAsync('jwt');
        const raw = await SecureStore.getItemAsync('user');
        if (token && raw) {
          dispatch({ type: 'RESTORE', payload: JSON.parse(raw) as AuthUser });
        } else {
          dispatch({ type: 'RESTORE', payload: null });
        }
      } catch {
        dispatch({ type: 'RESTORE', payload: null });
      }
    })();
  }, []);

  const signIn = async (email: string, password: string) => {
    const { data } = await loginRequest(email, password);
    await SecureStore.setItemAsync('jwt', data.token);
    await SecureStore.setItemAsync('user', JSON.stringify(data.user));
    dispatch({ type: 'SIGN_IN', payload: data.user });
  };

  const signOut = async () => {
    await SecureStore.deleteItemAsync('jwt');
    await SecureStore.deleteItemAsync('user');
    dispatch({ type: 'SIGN_OUT' });
  };

  // Allows students to browse without logging in
  const skipAsGuest = () => {
    dispatch({ type: 'RESTORE', payload: null });
  };

  return (
    <AuthContext.Provider value={{ state, signIn, signOut, skipAsGuest }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
