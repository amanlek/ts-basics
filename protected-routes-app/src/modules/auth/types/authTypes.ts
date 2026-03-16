export const AUTH_ACTIONS = {
  LOGIN: "LOGIN",
  LOGOUT: "LOGOUT",
} as const;

export type AuthState = {
  isLoggedIn: boolean;
};

export type AuthAction =
  | { type: typeof AUTH_ACTIONS.LOGIN }
  | { type: typeof AUTH_ACTIONS.LOGOUT };

