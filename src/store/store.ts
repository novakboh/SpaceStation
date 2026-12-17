import { configureStore } from '@reduxjs/toolkit'
import stationReducer from './actions/stationSlice'
import crewReducer from './actions/crewSlice'
import missionsReducer from './actions/missionsSlice'

export const store = configureStore({
  reducer: {
    station: stationReducer,
    crew: crewReducer,
    missions: missionsReducer
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch