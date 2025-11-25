export interface login {
  email: string,
  password: string,
}

export interface register extends login {
  username: string,
  confirmPassword: string,
}

export interface user {
  id: string,
  email: string,
  name: string,
  bornDate: string,
  username: string,
  token: string,
}