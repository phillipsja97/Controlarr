import { useReducer } from 'react';
import { type RouteProviderProps, type RouteState, type RouteAction } from '../contextTypes';
import { RouteContext, initialRoute } from './routeContext';

export function RouteReducer(state: RouteState, action: RouteAction): RouteState {
    switch (action.type) {
        case 'set': {
            return {
                route: action.payload.route,
                params: action.payload.params,
            };
        }
        default: {
            return state;
        }
    }
}

export const RouteProvider: React.FC<RouteProviderProps> = ({ children }) => {
  const [route, routeDispatch] = useReducer(RouteReducer, { ...initialRoute });

  return (
    <RouteContext.Provider value={{ route, routeDispatch}}>
      {children}
    </RouteContext.Provider>
  );
};
