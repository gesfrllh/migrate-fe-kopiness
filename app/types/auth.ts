import type { UUIDTypes } from "uuid";

export interface AuthLogin {
  email: string,
  password: string,
}

export interface AuthUser {
  id: UUIDTypes,
  email: string,
  name: string,
  username: string,
  token: string,
}