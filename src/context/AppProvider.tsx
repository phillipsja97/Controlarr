import { useReducer } from 'react';
import { RouteContext, initialRoute } from './routing/routeContext';
import type { AppProviderProps } from './contextTypes';
import { AuthContext, initialUser } from './authentication/authContext';
import { AuthReducer } from './authentication/authReducer';
import { RouteReducer } from './routing/routeReducer'

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [user, userDispatch] = useReducer(AuthReducer, { ...initialUser });
  const [route, routeDispatch] = useReducer(RouteReducer, { ...initialRoute });

  return (
    <AuthContext.Provider value={{ user, userDispatch}}>
      <RouteContext.Provider value={{ route, routeDispatch}}>
        {children}
      </RouteContext.Provider>
    </AuthContext.Provider>
  )
}