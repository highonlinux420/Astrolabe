export type UserRole = 'admin' | 'visitor';

export interface User {
  username: string;
  displayName: string;
  role: UserRole;
}
