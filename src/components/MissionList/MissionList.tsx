import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '../../store/store'

import {
  startMission,
  completeMission
} from '../../store/actions/missionsSlice'

import {
  spendCredits,
  addCredits
} from '../../store/actions/stationSlice'

import './MissionList.css'

function MissionList() {
  const dispatch = useDispatch<AppDispatch>()

  const missions = useSelector(
    (state: RootState) => state.missions.missions
  )

  const credits = useSelector(
    (state: RootState) => state.station.credits
  )

  const handleStart = (id: number, cost: number) => {
    if (credits >= cost) {
      dispatch(spendCredits(cost))
      dispatch(startMission(id))
    }
  }

  const handleComplete = (id: number, reward: number) => {
    dispatch(completeMission(id))
    dispatch(addCredits(reward))
  }

  return (
    <div className="mission-list">
      <h2>Космічні місії</h2>

      {missions.map(mission => (
        <div className="mission" key={mission.id}>
          <h3>{mission.name}</h3>

          <p>{mission.description}</p>
          <p>Вартість запуску: {mission.cost} кредитів</p>
          <p>Винагорода: {mission.reward} кредитів</p>

          <p>
            Статус: {
              mission.status === 'available'
                ? 'Доступна'
                : mission.status === 'inProgress'
                  ? 'Виконується'
                  : 'Завершена'
            }
          </p>

          {mission.status === 'available' && (
            <button
              disabled={credits < mission.cost}
              onClick={() => handleStart(mission.id, mission.cost)}
            >
              Запустити місію
            </button>
          )}

          {mission.status === 'inProgress' && (
            <button
              onClick={() => handleComplete(mission.id, mission.reward)}
            >
              Завершити місію
            </button>
          )}
        </div>
      ))}
    </div>
  )
}

export default MissionList