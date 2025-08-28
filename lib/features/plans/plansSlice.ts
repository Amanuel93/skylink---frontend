import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit"
import type { PlansState, Plan, Feature } from "../../types"
import { apiService } from "../../api"

export const fetchPlans = createAsyncThunk("plans/fetchPlans", async (_, { rejectWithValue }) => {
  try {
    const plans = await apiService.getAllPlans()
    return plans
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch plans"
    return rejectWithValue(message)
  }
})

export const createPlanAsync = createAsyncThunk(
  "plans/createPlan",
  async (planData: Partial<Plan>, { rejectWithValue }) => {
    try {
      const plan = await apiService.createPlan(planData)
      return plan
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to create plan"
      return rejectWithValue(message)
    }
  },
)

export const updatePlanAsync = createAsyncThunk(
  "plans/updatePlan",
  async ({ id, planData }: { id: number; planData: Partial<Plan> }, { rejectWithValue }) => {
    try {
      const plan = await apiService.updatePlan(id, planData)
      return plan
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to update plan"
      return rejectWithValue(message)
    }
  },
)

export const deletePlanAsync = createAsyncThunk("plans/deletePlan", async (id: number, { rejectWithValue }) => {
  try {
    await apiService.deletePlan(id)
    return id
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to delete plan"
    return rejectWithValue(message)
  }
})

const initialState: PlansState = {
  plans: [],
  currentPlan: null,
  isLoading: false,
  error: null,
}

const plansSlice = createSlice({
  name: "plans",
  initialState,
  reducers: {
    addPlan: (state, action: PayloadAction<Plan>) => {
      state.plans.push(action.payload)
    },
    updatePlan: (state, action: PayloadAction<Plan>) => {
      const index = state.plans.findIndex((plan) => plan.id === action.payload.id)
      if (index !== -1) {
        state.plans[index] = action.payload
      }
    },
    updatePlanFeatures: (state, action: PayloadAction<{ planId: number; features: Feature[] }>) => {
      const plan = state.plans.find((p) => p.id === action.payload.planId)
      if (plan) {
        plan.features = action.payload.features
      }
    },
    setCurrentPlan: (state, action: PayloadAction<Plan | null>) => {
      state.currentPlan = action.payload
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch plans
      .addCase(fetchPlans.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchPlans.fulfilled, (state, action) => {
        state.isLoading = false
        state.plans = action.payload
        state.error = null
      })
      .addCase(fetchPlans.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Create plan
      .addCase(createPlanAsync.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(createPlanAsync.fulfilled, (state, action) => {
        state.isLoading = false
        state.plans.push(action.payload)
        state.error = null
      })
      .addCase(createPlanAsync.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Update plan
      .addCase(updatePlanAsync.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(updatePlanAsync.fulfilled, (state, action) => {
        state.isLoading = false
        const index = state.plans.findIndex((plan) => plan.id === action.payload.id)
        if (index !== -1) {
          state.plans[index] = action.payload
        }
        state.error = null
      })
      .addCase(updatePlanAsync.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Delete plan
      .addCase(deletePlanAsync.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(deletePlanAsync.fulfilled, (state, action) => {
        state.isLoading = false
        state.plans = state.plans.filter((plan) => plan.id !== action.payload)
        state.error = null
      })
      .addCase(deletePlanAsync.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
  },
})

export const { addPlan, updatePlan, updatePlanFeatures, setCurrentPlan, clearError } = plansSlice.actions
export default plansSlice.reducer
