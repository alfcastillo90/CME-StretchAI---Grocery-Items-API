export interface User {
  id: number;
  email: string;
  password: string;
  created_at: Date;
  updated_at: Date;
}

export interface GroceryItem {
  id: number;
  user_id: number;
  name: string;
  quantity: number;
  store: string;
  created_at: Date;
  updated_at: Date;
}

export interface RegisterRequest {
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface CreateItemRequest {
  name: string;
  quantity: number;
  store: string;
}

export interface UpdateItemRequest {
  name?: string;
  quantity?: number;
  store?: string;
}

export interface AuthPayload {
  userId: number;
  email: string;
}

import { Request } from 'express';

export interface AuthenticatedRequest extends Request {
  user?: AuthPayload;
}
