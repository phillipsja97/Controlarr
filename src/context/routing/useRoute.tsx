import { useContext } from 'react';
import { type RouteContextType } from '../contextTypes'; // adjust path as needed
import { RouteContext } from './routeContext';

export function useRoute(): RouteContextType {
  const context = useContext(RouteContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}