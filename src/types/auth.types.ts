export interface AuthUser {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
}

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface ActionResult<T = void> {
  success: boolean;
  data?: T;
  error?: string;
}