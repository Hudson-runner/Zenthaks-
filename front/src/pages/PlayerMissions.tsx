import React, { useEffect, useState, FormEvent } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api/api.ts';
import MissionCard from '../components/MissionCard.tsx';


interface MissionDetails {
  id: number; // 
  titulo: string;
  descricao: string;
  recompensa: string;
  status: 'PENDENTE' | 'ATIVA' | 'CONCLUIDA' | 'CANCELADA';
}


interface AssignedMission {
  id: number; 
  jogadorId: number;
  missaoId: number; 
  progresso: 'NAO_INICIADA' | 'ATIVA' | 'CONCLUIDA' | 'CANCELADA'; 
  concluidaEm: string | null;
  missao: MissionDetails; 
}

const PlayerMissions: React.FC = () => {
  const { playerId } = useParams<{ playerId: string }>();
  const [assignedMissions, setAssignedMissions] = useState<AssignedMission[]>([]);
  const [availableMissions, setAvailableMissions] = useState<MissionDetails[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMissionId, setSelectedMissionId] = useState<string>('');
  const [assigningMission, setAssigningMission] = useState<boolean>(false);
  const [assignError, setAssignError] = useState<string | null>(null);

  useEffect(() => {
    fetchAssignedMissions();
    fetchAllMissions();
  }, [playerId]);

  const fetchAssignedMissions = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get<AssignedMission[]>(`/players/${playerId}/missions`);
      setAssignedMissions(response.data);
    } catch (err) {
      setError('Failed to fetch player missions.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllMissions = async () => {
    try {
      const response = await api.get<MissionDetails[]>('/missions'); 
      setAvailableMissions(response.data);
    } catch (err) {
      console.error('Failed to fetch all missions:', err);
    }
  };

  const handleStartMission = async (assignedMissionId: number) => {
    try {
      await api.patch(`/players/${playerId}/missions/${assignedMissionId}/start`);
      fetchAssignedMissions(); 
    } catch (err) {
      console.error('Failed to start mission:', err);
      
    }
  };

  const handleCompleteMission = async (assignedMissionId: number) => {
    try {
      await api.patch(`/players/${playerId}/missions/${assignedMissionId}/complete`);
      fetchAssignedMissions(); 
    } catch (err) {
      console.error('Failed to complete mission:', err);
      
    }
  };

  const handleAssignMission = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedMissionId) return;

    try {
      setAssigningMission(true);
      setAssignError(null);
      await api.post(`/players/${playerId}/missions/${selectedMissionId}/assign`);
      setSelectedMissionId(''); 
      fetchAssignedMissions(); 
    } catch (err) {
      setAssignError('Failed to assign mission.');
      console.error(err);
    } finally {
      setAssigningMission(false);
    }
  };

  if (loading) return <div>Carregando missões...</div>;
  if (error) return <div>Erro: {error}</div>;

  return (
    <div>
      <h1>Missões para Jogador {playerId}</h1>

      <form onSubmit={handleAssignMission}>
        <select
          value={selectedMissionId}
          onChange={(e) => setSelectedMissionId(e.target.value)}
          disabled={assigningMission}
        >
          <option value="">Selecione uma missão para atribuir</option>
          {availableMissions.map((mission) => (
            <option key={mission.id} value={mission.id}>
              {mission.titulo}
            </option>
          ))}
        </select>
        <button type="submit" disabled={assigningMission || !selectedMissionId}>
          {assigningMission ? 'Atribuindo...' : 'Atribuir Missão'}
        </button>
        {assignError && <p style={{ color: 'red' }}>{assignError}</p>}
      </form>

      <div className="mission-list">
        {assignedMissions.map((assignedMission) => (
          <MissionCard
            key={assignedMission.id} 
            mission={assignedMission.missao} 
            assignedMissionStatus={assignedMission.progresso}
            onStart={() => handleStartMission(assignedMission.id)}
            onComplete={() => handleCompleteMission(assignedMission.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default PlayerMissions;
