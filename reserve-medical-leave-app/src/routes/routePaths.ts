export const routePaths = {
  dashboard: '/',
  employees: '/employees',
  employeeNew: '/employees/new',
  leaveRequest: '/leave/request',
  leaveBalance: '/leave/balance',
  leaveRules: '/leave/rules',
  reports: '/reports',
  settings: '/settings',
} as const;

export type RoutePathKey = keyof typeof routePaths;
