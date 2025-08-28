import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { FeaturesState, Feature } from "../../types"

const initialState: FeaturesState = {
  features: [],
  isLoading: false,
  error: null,
}

const featuresSlice = createSlice({
  name: "features",
  initialState,
  reducers: {
    setFeatures: (state, action: PayloadAction<Feature[]>) => {
      state.features = action.payload
    },
    addFeature: (state, action: PayloadAction<Feature>) => {
      state.features.push(action.payload)
    },
    updateFeature: (state, action: PayloadAction<Feature>) => {
      const index = state.features.findIndex((feature) => feature.id === action.payload.id)
      if (index !== -1) {
        state.features[index] = action.payload
      }
    },
    deleteFeature: (state, action: PayloadAction<string>) => {
      state.features = state.features.filter((feature) => feature.id !== action.payload)
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
  },
})

export const { setFeatures, addFeature, updateFeature, deleteFeature, setLoading, setError } = featuresSlice.actions
export default featuresSlice.reducer
