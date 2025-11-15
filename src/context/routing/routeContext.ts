import { createContext } from 'react';
import { type RouteState, type RouteContextType } from '../contextTypes';

export const initialRoute: RouteState = {
    route: "/",
    params: []
}

export const RouteContext = createContext<RouteContextType>({
    route: initialRoute,
    routeDispatch: () => {}
})