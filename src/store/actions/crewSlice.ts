import { createSlice } from '@reduxjs/toolkit'

interface CrewMember {
  id: number
  name: string
  profession: string
  health: number
}

interface CrewState {
  members: CrewMember[]
}

const initialState: CrewState = {
  members: []
}

const crewSlice = createSlice({
  name: 'crew',
  initialState,
  reducers: {
    addCrewMember: (state, action) => {
      state.members.push(action.payload)
    },
    removeCrewMember: (state, action) => {
      state.members = state.members.filter(
        member => member.id !== action.payload
      )
    },
    changeHealth: (state, action) => {
      const member = state.members.find(
        member => member.id === action.payload.id
      )

      if (member) {
        member.health = action.payload.health

        if (member.health <= 0) {
            state.members = state.members.filter(member => member.id !== action.payload.id)
        }
      }
    },
    restoreHealth: (state, action) => {
      const member = state.members.find(
        member => member.id === action.payload
      )

      if (member) {
        member.health = Math.min(member.health + 10, 100)
      }
    }
  }
})

export const {
  addCrewMember,
  removeCrewMember,
  changeHealth,
  restoreHealth
} = crewSlice.actions

export default crewSlice.reducer