import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '../../store/store'

import {
  addCrewMember,
  removeCrewMember,
  changeHealth,
  restoreHealth
} from '../../store/actions/crewSlice'

import './CrewList.css'

function CrewList() {
  const dispatch = useDispatch<AppDispatch>()

  const members = useSelector(
    (state: RootState) => state.crew.members
  )

  const [name, setName] = useState('')
  const [profession, setProfession] = useState('')

  const handleAdd = () => {
    if (name.trim() && profession.trim()) {
      dispatch(addCrewMember({
        id: Date.now(),
        name,
        profession,
        health: 100
      }))

      setName('')
      setProfession('')
    }
  }

  return (
    <div className="crew-list">
      <h2>Екіпаж ({members.length})</h2>

      <div className="crew-form">
        <input
          type="text"
          placeholder="Ім'я"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Професія"
          value={profession}
          onChange={(e) => setProfession(e.target.value)}
        />

        <button onClick={handleAdd}>Додати учасника</button>
      </div>

      {members.map(member => (
        <div className="crew-member" key={member.id}>
          <h3>{member.name}</h3>
          <p>Професія: {member.profession}</p>
          <p>Здоров'я: {member.health}</p>

          <button
            onClick={() => dispatch(changeHealth({
              id: member.id,
              health: Math.max(0, member.health - 10)
            }))}
          >
            -10 здоров'я
          </button>

          <button
            onClick={() => dispatch(restoreHealth(member.id))}
          >
            Відновити +10
          </button>

          <button
            onClick={() => dispatch(removeCrewMember(member.id))}
          >
            Звільнити
          </button>
        </div>
      ))}
    </div>
  )
}

export default CrewList