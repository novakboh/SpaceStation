import { createSlice } from '@reduxjs/toolkit'

type MissionStatus = 'available' | 'inProgress' | 'completed'

interface Mission {
  id: number
  name: string
  description: string
  cost: number
  reward: number
  status: MissionStatus
}

interface MissionsState {
  missions: Mission[]
}

const initialState: MissionsState = {
  missions: [
    {
      id: 1,
      name: 'Дослідження Марса',
      description: 'Дослідити поверхню Марса.',
      cost: 100,
      reward: 200,
      status: 'available'
    },
    {
      id: 2,
      name: 'Пошук ресурсів',
      description: 'Знайти нові ресурси в космосі.',
      cost: 150,
      reward: 300,
      status: 'available'
    },
    {
      id: 3,
      name: 'Розвідка галактики',
      description: 'Дослідити невідому галактику.',
      cost: 200,
      reward: 400,
      status: 'available'
    }
  ]
}

const missionsSlice = createSlice({
  name: 'missions',
  initialState,
  reducers: {
    startMission: (state, action) => {
      const mission = state.missions.find(
        mission => mission.id === action.payload
      )

      if (mission && mission.status === 'available') {
        mission.status = 'inProgress'
      }
    },

    completeMission: (state, action) => {
      const mission = state.missions.find(
        mission => mission.id === action.payload
      )

      if (mission && mission.status === 'inProgress') {
        mission.status = 'completed'
      }
    }
  }
})

export const { startMission, completeMission } = missionsSlice.actions

export default missionsSlice.reducer