export const ROUTES = {
  PUBLIC: {
    HOME: '/',
    LOGIN: '/login',
    REGISTER: '/register',
  },
  PRIVATE: {
    DASHBOARD: '/dashboard',
    USERS: '/users',
    SETTINGS: '/settings',
  },
} as const;
