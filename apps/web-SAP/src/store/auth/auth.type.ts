export type UserRole =
  | "SUPER_ADMIN"
  | "HR_ADMIN"
  | "BRANCH_HR"
  | "MANAGER"
  | "EMPLOYEE";

export type AuthUser = {
  id: string;
  email: string;
  role: UserRole;
  name?: string | null;
};

export type NormalizedLoginResponse = {
  accessToken: string;
  refreshToken: string | null;
  user: AuthUser;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse =
  | {
      accessToken: string;
      refreshToken: string;
      user: AuthUser;
    }
  | {
      success: boolean;
      data: {
        accessToken: string;
        refreshToken: string;
        user: AuthUser;
      };
    };