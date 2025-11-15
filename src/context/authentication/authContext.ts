import { createContext } from 'react';
import { type AuthContextType, type UserState } from '../contextTypes';

export const initialUser: UserState = {
    auth: false,
    user: {
        id: 0,
        name: "",
        email: ""
    }
}

export const AuthContext = createContext<AuthContextType>({
    user: initialUser,
    userDispatch: () => {}
})