import { useContext } from 'react';
import { type AuthContextType } from '../contextTypes'; // adjust path as needed
import { AuthContext } from './authContext';

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}