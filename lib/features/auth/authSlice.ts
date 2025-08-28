import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import type { AuthState, LoginRequest } from "../../types"
import { apiService } from "../../api"

const getInitialAuthState = (): AuthState => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("access_token")
    const userStr = localStorage.getItem("user")

    if (token && userStr) {
      try {
        const user = JSON.parse(userStr)
        return {
          user,
          isAuthenticated: true,
          isLoading: false,
          error: null,
          token,
        }
      } catch {
        // Clear invalid data
        localStorage.removeItem("access_token")
        localStorage.removeItem("user")
      }
    }
  }

  return {
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
    token: null,
  }
}

const initialState: AuthState = getInitialAuthState()

export const loginAsync = createAsyncThunk("auth/login", async (credentials: LoginRequest, { rejectWithValue }) => {
  try {
    const response = await apiService.login(credentials)

    // Store token and user in localStorage
    localStorage.setItem("access_token", response.access_token)
    localStorage.setItem("user", JSON.stringify(response.user))

    return response
  } catch (error) {
    const message = error instanceof Error ? error.message : "Login failed"
    return rejectWithValue(message)
  }
})

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.isAuthenticated = false
      state.user = null
      state.error = null
      state.token = null

      if (typeof window !== "undefined") {
        localStorage.removeItem("access_token")
        localStorage.removeItem("user")
      }
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAsync.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.isLoading = false
        state.isAuthenticated = true
        state.user = action.payload.user
        state.token = action.payload.access_token
        state.error = null
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.isLoading = false
        state.isAuthenticated = false
        state.user = null
        state.token = null
        state.error = action.payload as string
      })
  },
})

export const { logout, clearError } = authSlice.actions
export default authSlice.reducer
