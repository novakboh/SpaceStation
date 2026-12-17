import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from '../../store/store'

import {
  addOxygen,
  spendOxygen,
  addEnergy,
  spendEnergy,
  buyFood,
  sellFood
} from '../../store/actions/stationSlice'

import './ResourcePanel.css'

function ResourcePanel() {
  const dispatch = useDispatch()

  const { oxygen, energy, food, credits } = useSelector(
    (state: RootState) => state.station
  )

  return (
    <div className="resource-panel">
      <h2>Ресурси станції</h2>

      <div className="resource">
        <h3>Кисень: {oxygen}</h3>
        <button onClick={() => dispatch(addOxygen())}>+20</button>
        <button onClick={() => dispatch(spendOxygen())}>-10</button>
      </div>

      <div className="resource">
        <h3>Енергія: {energy}</h3>
        <button onClick={() => dispatch(addEnergy())}>+30</button>
        <button onClick={() => dispatch(spendEnergy())}>-20</button>
      </div>

      <div className="resource">
        <h3>Їжа: {food}</h3>
        <button onClick={() => dispatch(buyFood())}>Купити їжу</button>
        <button onClick={() => dispatch(sellFood())}>Продати їжу</button>
      </div>

      <div className="resource">
        <h3>Кредити: {credits}</h3>
      </div>
    </div>
  )
}

export default ResourcePanel