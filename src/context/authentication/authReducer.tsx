import { useReducer } from 'react';
import { type AuthProviderProps, type UserState, type AuthAction } from '../contextTypes';
import { AuthContext, initialUser } from './authContext';

export function AuthReducer(state: UserState, action: AuthAction): UserState {
    switch (action.type) {
        case 'authenticate': {
            return {
                auth: true,
                user: action.payload.user,
            };
        }
        case 'unauthenticate': {
            return {
                auth: false,
                user: {id: 0, name: "", email: ""},
            };
        }
        default: {
            return state;
        }
    }
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, userDispatch] = useReducer(AuthReducer, { ...initialUser });

  return (
    <AuthContext.Provider value={{ user, userDispatch}}>
      {children}
    </AuthContext.Provider>
  );
};
