export type UserDispatch = React.Dispatch<AuthAction>;

export type User = {
    id: number;
    name: string;
    email: string;
}

export type AuthAction = {
    type: string;
    payload: {
        id: string,
        user: User
    }
}

export interface UserState {
    auth: boolean;
    user: User;
}

export interface AuthContextType {
    user: UserState;
    userDispatch: UserDispatch;
}

export interface AuthProviderProps {
  children: React.ReactNode;
}

export interface RouteState {
    route: string;
    params: string[];
}

export interface RouteContextType {
    route: RouteState,
    routeDispatch: RouteDispatch
}

export type RouteDispatch = React.Dispatch<RouteAction>;

export type RouteAction = {
    type: string;
    payload: {
        route: string,
        params: string[]
    }
}

export interface RouteProviderProps {
    children: React.ReactNode;
}

export interface AppProviderProps {
    children: React.ReactNode;
}