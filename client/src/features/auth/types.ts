export type LoginData = {
  email: string;
  password: string;
};

export type LoginResponse = {
  access_token: string;
};

export type RegisterData = {
  name: string;
  email: string;
  password: string;
};

export type User = {
  id?: string;
  name?: string;
  email?: string;
  roles?: string[];
};

export type AuthFormData = {
  name: string;
  email: string;
  password: string;
};
