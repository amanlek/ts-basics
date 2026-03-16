import { useReducer } from "react";
import {
  AUTH_ACTIONS,
  type AuthState,
  type AuthAction,
} from "../types/authTypes";

const initialState: AuthState = {
  isLoggedIn: localStorage.getItem("isLoggedIn")==="true",
};

function authReducer(state: AuthState, action: AuthAction) {
  switch (action.type) {
    case AUTH_ACTIONS.LOGIN:
      localStorage.setItem("isLoggedIn", "true");
      return { isLoggedIn: true };

    case AUTH_ACTIONS.LOGOUT:
      localStorage.removeItem("isLoggedIn");
      return { isLoggedIn: false };

    default:
      return state;
  }
}

export function useAuth() {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const login = () => {
    dispatch({ type: AUTH_ACTIONS.LOGIN });
  };

  const logout = () => {
    dispatch({ type: AUTH_ACTIONS.LOGOUT });
  };

  return {
    isLoggedIn: state.isLoggedIn,
    login,
    logout,
  };
}
