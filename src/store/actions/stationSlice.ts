import { createSlice } from '@reduxjs/toolkit'

interface StationState {
  oxygen: number
  energy: number
  food: number
  credits: number
}

const initialState: StationState = {
  oxygen: 100,
  energy: 150,
  food: 80,
  credits: 500
}

const stationSlice = createSlice({
  name: 'station',
  initialState,
  reducers: {
    addOxygen: (state) => {
      state.oxygen += 20
    },
    spendOxygen: (state) => {
      state.oxygen -= 10
    },
    addEnergy: (state) => {
      state.energy += 30
    },
    spendEnergy: (state) => {
      state.energy -= 20
    },
    buyFood: (state) => {
      if (state.credits >= 50) {
        state.credits -= 50
        state.food += 30
      }
    },
    sellFood: (state) => {
      if (state.food >= 10) {
        state.food -= 10
        state.credits += 20
      }
    },
    addCredits: (state, action) => {
      state.credits += action.payload
    },
    spendCredits: (state, action) => {
      if (state.credits >= action.payload) {
        state.credits -= action.payload
      }
    }
  }
})

export const {
  addOxygen,
  spendOxygen,
  addEnergy,
  spendEnergy,
  buyFood,
  sellFood,
  addCredits,
  spendCredits
} = stationSlice.actions

export default stationSlice.reducer