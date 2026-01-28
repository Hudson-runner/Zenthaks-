import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Players from './pages/Players.tsx';
import PlayerMissions from './pages/PlayerMissions.tsx';
import Missions from './pages/Missions.tsx'; // Import the new Missions component
import './App.css';

function App() {
  return (
    <div className="App">
      <nav>
        <ul>
          <li>
            <Link to="/">Jogadores</Link> {/* Updated to Portuguese */}
          </li>
          <li>
            <Link to="/missions">Missões</Link> {/* Add link to Missions page */}
          </li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Players />} />
        <Route path="/player/:playerId/missions" element={<PlayerMissions />} />
        <Route path="/missions" element={<Missions />} /> {/* Add route for Missions page */}
      </Routes>
    </div>
  );
}

export default App;
