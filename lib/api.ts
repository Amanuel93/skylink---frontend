import type { LoginRequest, LoginResponse, Plan } from "./types"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000"
const ADMIN_API_BASE_URL = process.env.NEXT_PUBLIC_ADMIN_API_BASE_URL || "http://localhost:3005"

class ApiService {
  private getAuthToken(): string | null {
    if (typeof window === "undefined") {
      return null
    }
    return localStorage.getItem("access_token")
  }

  private async request<T>(url: string, options: RequestInit = {}): Promise<T> {
    const token = this.getAuthToken()

    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    }

    try {
      const response = await fetch(url, config)

      if (!response.ok) {
        if (response.status === 401 && typeof window !== "undefined") {
          localStorage.removeItem("access_token")
          localStorage.removeItem("user")
          // Optionally redirect to login or dispatch logout action
        }

        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      if (error instanceof Error) {
        throw error
      }
      throw new Error("Network error occurred")
    }
  }

  // Auth endpoints
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    return this.request<LoginResponse>(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      body: JSON.stringify(credentials),
    })
  }

  // Plans endpoints
  async getAllPlans(): Promise<Plan[]> {
    return this.request<Plan[]>(`${ADMIN_API_BASE_URL}/admin/plans`)
  }

  async getPlan(id: number): Promise<Plan> {
    return this.request<Plan>(`${ADMIN_API_BASE_URL}/admin/plans/${id}`)
  }

  async createPlan(plan: Partial<Plan>): Promise<Plan> {
    return this.request<Plan>(`${ADMIN_API_BASE_URL}/admin/plans`, {
      method: "POST",
      body: JSON.stringify(plan),
    })
  }

  async updatePlan(id: number, plan: Partial<Plan>): Promise<Plan> {
    return this.request<Plan>(`${ADMIN_API_BASE_URL}/admin/plans/${id}`, {
      method: "PUT",
      body: JSON.stringify(plan),
    })
  }

  async deletePlan(id: number): Promise<void> {
    return this.request<void>(`${ADMIN_API_BASE_URL}/admin/plans/${id}`, {
      method: "DELETE",
    })
  }

  
}

export const apiService = new ApiService()
