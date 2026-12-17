import ResourcePanel from '../ResourcePanel/ResourcePanel'
import CrewList from '../CrewList/CrewList'
import MissionList from '../MissionList/MissionList'

import './StationDashboard.css'

function StationDashboard() {
  return (
    <div className="station-dashboard">
      <h1>Космічна станція</h1>

      <div className="dashboard-content">
        <ResourcePanel />
        <CrewList />
        <MissionList />
      </div>
    </div>
  )
}

export default StationDashboard