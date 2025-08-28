export interface User {
  id: number
  username: string
  email: string
  full_name: string
  is_verified: boolean
  createdAt: string
  updatedAt: string
  tenant: any
  is_super_admin: boolean
}

export interface LoginResponse {
  access_token: string
  user: User
}

export interface LoginRequest {
  email: string
  password: string
}

export interface Feature {
  id: number
  plan_id: number
  feature_key: string
  value: any
  limit_value: string | null
  limit_unit: string | null
  enabled: boolean
  description: string
  metadata: any
  created_by: number | null
  updated_by: number | null
  created_at: string
  updated_at: string
}

export interface Plan {
  id: number
  slug: string
  name: string
  description: string
  // <-- changed to number
  price: number
  billing_cycle: string
  trial_period_days: number
  is_public: boolean
  is_deprecated: boolean
  metadata: any
  created_by: number
  updated_by: number
  created_at: string
  updated_at: string
  features: Feature[]
}


export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  token: string | null
}

export interface PlansState {
  plans: Plan[]
  currentPlan: Plan | null
  isLoading: boolean
  error: string | null
}

export interface FeaturesState {
  features: Feature[]
  isLoading: boolean
  error: string | null
}

export interface ApiError {
  message: string
  status?: number
}
