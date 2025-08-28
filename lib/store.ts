import { configureStore } from "@reduxjs/toolkit"
import authSlice from "./features/auth/authSlice"
import plansSlice from "./features/plans/plansSlice"
import featuresSlice from "./features/features/featuresSlice"

export const store = configureStore({
  reducer: {
    auth: authSlice,
    plans: plansSlice,
    features: featuresSlice,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
